import { deepEqual, equal, match, ok, throws } from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import {
  DEFAULT_ASSIGNEE,
  decideIssueAction,
  deltaBetween,
  parseFingerprint,
  renderIssueBody,
  resolveRegenIssue,
  runRegenIssueCli,
  upsertRegenIssue,
} from "./upsert-regen-issue.mjs";

const TITLE = "regen blocked";

/** Record every `gh` invocation and answer the issue lookup from `issues`. */
function ghRecorder(issues) {
  const calls = [];
  const runGh = (args) => {
    calls.push(args);
    if (args[0] === "issue" && args[1] === "list") return JSON.stringify(issues);
    return "";
  };
  return { calls, runGh };
}

function memoryBody(initial = "") {
  const store = { body: initial };
  return {
    store,
    readBodyFile: () => store.body,
    writeBodyFile: (_path, body) => {
      store.body = body;
    },
  };
}

test("no matching open issue means create", () => {
  deepEqual(decideIssueAction([{ title: "something else", number: 1 }], TITLE), {
    kind: "create",
  });
});

test("a matching open issue is reused by exact title", () => {
  deepEqual(decideIssueAction([{ title: TITLE, number: 7, body: "b" }], TITLE), {
    kind: "update",
    issueNumber: 7,
    body: "b",
  });
});

test("a non-array issue list is a hard error", () => {
  throws(() => decideIssueAction(null, TITLE), /must be an array/u);
});

test("fingerprint round-trips through the body, sorted and deduplicated", () => {
  const body = renderIssueBody("evidence", ["b", "a", "b", " a "]);
  deepEqual(parseFingerprint(body), ["a", "b"]);
});

test("re-rendering replaces the old fingerprint rather than stacking them", () => {
  const body = renderIssueBody(renderIssueBody("evidence", ["a"]), ["c"]);
  deepEqual(parseFingerprint(body), ["c"]);
  equal(body.match(/regen-blocked:/gu).length, 1);
});

test("a body with no fingerprint reads as an empty set", () => {
  deepEqual(parseFingerprint("no marker here"), []);
});

test("a malformed fingerprint is a hard error, not a silent empty set", () => {
  throws(
    () => parseFingerprint("<!-- regen-blocked:[1,2] -->"),
    /array of strings/u,
  );
});

test("delta names both directions", () => {
  deepEqual(deltaBetween(["a", "b"], ["b", "c"]), {
    added: ["c"],
    cleared: ["a"],
  });
});

test("first block creates an issue assigned to the owner", () => {
  const { calls, runGh } = ghRecorder([]);
  const file = memoryBody("blocked: input.lang removed");
  const result = upsertRegenIssue({
    title: TITLE,
    bodyFile: "body.md",
    items: ["input.lang removed"],
    runGh,
    ...file,
  });
  deepEqual(result, { kind: "create" });
  const create = calls.find((args) => args[1] === "create");
  ok(create, "expected an issue create");
  deepEqual(create.slice(-2), ["--assignee", DEFAULT_ASSIGNEE]);
  deepEqual(parseFingerprint(file.store.body), ["input.lang removed"]);
});

test("an unchanged block refreshes the body and posts no comment", () => {
  const existing = renderIssueBody("old evidence", ["input.lang removed"]);
  const { calls, runGh } = ghRecorder([
    { title: TITLE, number: 12, body: existing },
  ]);
  const file = memoryBody("new evidence, newer run link");
  const result = upsertRegenIssue({
    title: TITLE,
    bodyFile: "body.md",
    items: ["input.lang removed"],
    runGh,
    ...file,
  });
  deepEqual(result, { kind: "unchanged", issueNumber: 12 });
  ok(calls.some((args) => args[1] === "edit"));
  ok(!calls.some((args) => args[1] === "comment"));
  match(file.store.body, /newer run link/u);
});

test("a grown block comments the delta on the same issue", () => {
  const existing = renderIssueBody("old", ["a"]);
  const { calls, runGh } = ghRecorder([
    { title: TITLE, number: 12, body: existing },
  ]);
  const result = upsertRegenIssue({
    title: TITLE,
    bodyFile: "body.md",
    items: ["a", "b"],
    runGh,
    ...memoryBody("new"),
  });
  deepEqual(result, {
    kind: "change",
    issueNumber: 12,
    added: ["b"],
    cleared: [],
  });
  const comment = calls.find((args) => args[1] === "comment");
  ok(comment);
  match(comment[4], /Newly blocking: b/u);
});

test("recovery closes the issue so the next failure notifies again", () => {
  const { calls, runGh } = ghRecorder([
    { title: TITLE, number: 12, body: renderIssueBody("old", ["a"]) },
  ]);
  const result = resolveRegenIssue({
    title: TITLE,
    comment: "regen released v0.37.0",
    runGh,
  });
  deepEqual(result, { kind: "resolved", issueNumber: 12 });
  deepEqual(
    calls.map((args) => args[1]),
    ["list", "comment", "close"],
  );
});

test("recovery with no open issue does nothing", () => {
  const { calls, runGh } = ghRecorder([]);
  deepEqual(resolveRegenIssue({ title: TITLE, comment: "ok", runGh }), {
    kind: "noop",
  });
  deepEqual(
    calls.map((args) => args[1]),
    ["list"],
  );
});

test("the CLI reports a missing option instead of half-filing an issue", () => {
  const { calls, runGh } = ghRecorder([]);
  const errors = [];
  const code = runRegenIssueCli({
    argv: ["node", "cli", "--title", TITLE],
    runGh,
    log: () => {},
    logError: (line) => errors.push(line),
  });
  equal(code, 1);
  deepEqual(calls, []);
  match(errors[0], /missing required option --items/u);
});

test("the CLI splits --items on newlines so an item may carry a comma", () => {
  const bodyFile = join(mkdtempSync(join(tmpdir(), "regen-issue-")), "body.md");
  writeFileSync(bodyFile, "evidence");
  const { calls, runGh } = ghRecorder([]);
  const code = runRegenIssueCli({
    argv: [
      "node",
      "cli",
      "--title",
      TITLE,
      "--body-file",
      bodyFile,
      "--items",
      "yelp.search: input.limit default changed, from null to 20\ntiktok.video: input required fields changed",
    ],
    runGh,
    log: () => {},
  });
  equal(code, 0);
  ok(calls.some((args) => args[1] === "create"));
  deepEqual(parseFingerprint(readFileSync(bodyFile, "utf8")), [
    "tiktok.video: input required fields changed",
    "yelp.search: input.limit default changed, from null to 20",
  ]);
});

test("retries transient GitHub GraphQL 500 errors on issue updates", () => {
  const existing = renderIssueBody("old", ["a"]);
  let commentAttempts = 0;
  const sleeps = [];
  const runGh = (args) => {
    if (args[1] === "list") {
      return JSON.stringify([{ title: TITLE, number: 12, body: existing }]);
    }
    if (args[1] === "comment") {
      commentAttempts += 1;
      if (commentAttempts === 1) {
        const err = new Error("Command failed: gh issue comment 12");
        err.stderr = "GraphQL: Something went wrong while executing your query";
        throw err;
      }
    }
    return "";
  };
  const result = upsertRegenIssue({
    title: TITLE,
    bodyFile: "body.md",
    items: ["a", "b"],
    runGh,
    sleepSync: (ms) => sleeps.push(ms),
    ...memoryBody("new"),
  });
  deepEqual(result, {
    kind: "change",
    issueNumber: 12,
    added: ["b"],
    cleared: [],
  });
  equal(commentAttempts, 2);
  deepEqual(sleeps, [500]);
});

test("does not duplicate an issue when create returns GraphQL 500 after succeeding", () => {
  let createAttempts = 0;
  let listCalls = 0;
  const sleeps = [];
  const runGh = (args) => {
    if (args[1] === "list") {
      listCalls += 1;
      // Absent before create; already present when re-checked after the 500.
      return JSON.stringify(
        listCalls === 1 ? [] : [{ title: TITLE, number: 111, body: "created" }],
      );
    }
    if (args[1] === "create") {
      createAttempts += 1;
      const err = new Error("Command failed: gh issue create");
      err.stderr = "GraphQL: Something went wrong while executing your query";
      throw err;
    }
    return "";
  };
  const result = upsertRegenIssue({
    title: TITLE,
    bodyFile: "body.md",
    items: ["a"],
    runGh,
    sleepSync: (ms) => sleeps.push(ms),
    ...memoryBody("evidence"),
  });
  deepEqual(result, { kind: "create" });
  equal(createAttempts, 1);
  equal(listCalls, 2);
  deepEqual(sleeps, [500]);
});

test("does not retry non-transient gh errors", () => {
  let calls = 0;
  const sleeps = [];
  throws(
    () =>
      upsertRegenIssue({
        title: TITLE,
        bodyFile: "body.md",
        items: ["a"],
        runGh: () => {
          calls += 1;
          const err = new Error("HTTP 422: Validation Failed");
          throw err;
        },
        sleepSync: (ms) => sleeps.push(ms),
        ...memoryBody("evidence"),
      }),
    /HTTP 422/u,
  );
  equal(calls, 1);
  deepEqual(sleeps, []);
});

test("only a successful release closes the regen incident", () => {
  const workflow = (name) =>
    readFileSync(new URL(`../.github/workflows/${name}`, import.meta.url), "utf8");
  const title = (text) => /^ {2}REGEN_ISSUE_TITLE: (".+")$/mu.exec(text)?.[1];
  const regen = workflow("regen.yml");
  const release = workflow("release.yml");
  ok(title(regen));
  equal(title(release), title(regen));
  // regen and accept dispatch the release before its result is known, so neither closes.
  ok(!regen.includes("--resolve"));
  ok(!workflow("accept-catalog-refresh.yml").includes("--resolve"));
  const report = release.slice(release.indexOf("\n  report:"));
  match(report, /^ {4}if: \$\{\{ !cancelled\(\) \}\}$/mu);
  match(report, /if: needs\.github-release\.result == 'success'\n[\s\S]*?--resolve/u);
  match(report, /if: needs\.github-release\.result != 'success'\n[\s\S]*?--body-file/u);
});
