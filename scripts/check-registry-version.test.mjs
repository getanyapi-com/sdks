import { deepEqual, equal, match, ok, rejects } from "node:assert/strict";
import { test } from "node:test";
import {
  main,
  queryRegistryVersion,
  registryUrls,
} from "./check-registry-version.mjs";

function jsonResponse(status, payload) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "content-type": "application/json" },
  });
}

test("builds exact-version registry URLs", () => {
  deepEqual(registryUrls("1.2.3"), {
    npm: "https://registry.npmjs.org/%40getanyapi%2Fsdk/1.2.3",
    pypi: "https://pypi.org/pypi/getanyapi/1.2.3/json",
  });
});

test("reports each exact version as present", async () => {
  const state = await queryRegistryVersion("1.2.3", async (url) =>
    String(url).includes("pypi")
      ? jsonResponse(200, { info: { version: "1.2.3" } })
      : jsonResponse(200, { version: "1.2.3" }),
  );
  deepEqual(state, { npm: true, pypi: true });
});

test("treats only HTTP 404 as a missing exact version", async () => {
  const state = await queryRegistryVersion("1.2.3", async (url) =>
    String(url).includes("pypi")
      ? jsonResponse(404, { message: "Not Found" })
      : jsonResponse(200, { version: "1.2.3" }),
  );
  deepEqual(state, { npm: true, pypi: false });
});

test("rejects persistent registry errors instead of misclassifying them as missing", async () => {
  const clock = fakeClock();
  let calls = 0;
  await rejects(
    queryRegistryVersion(
      "1.2.3",
      async () => {
        calls += 1;
        return jsonResponse(503, {});
      },
      { sleepImpl: clock.sleepImpl },
    ),
    /HTTP 503/,
  );
  ok(calls >= 3, `expected retries on 503, got ${calls} call(s)`);
});

test("retries transient 503 and network errors during registry-state query", async () => {
  const clock = fakeClock();
  const counts = { npm: 0, pypi: 0 };
  const state = await queryRegistryVersion(
    "1.2.3",
    async (url) => {
      if (String(url).includes("pypi")) {
        counts.pypi += 1;
        if (counts.pypi === 1) throw new TypeError("fetch failed");
        return jsonResponse(404, { message: "Not Found" });
      }
      counts.npm += 1;
      if (counts.npm === 1) return jsonResponse(503, {});
      return jsonResponse(200, { version: "1.2.3" });
    },
    { sleepImpl: clock.sleepImpl },
  );
  deepEqual(state, { npm: true, pypi: false });
  deepEqual(counts, { npm: 2, pypi: 2 });
});

test("fails immediately on non-transient HTTP 4xx during registry-state query", async () => {
  const clock = fakeClock();
  let npmCalls = 0;
  await rejects(
    queryRegistryVersion(
      "1.2.3",
      async (url) => {
        if (String(url).includes("pypi")) {
          return jsonResponse(200, { info: { version: "1.2.3" } });
        }
        npmCalls += 1;
        return jsonResponse(403, { error: "Forbidden" });
      },
      { sleepImpl: clock.sleepImpl },
    ),
    /HTTP 403/,
  );
  equal(npmCalls, 1);
  deepEqual(clock.sleeps, []);
});

test("rejects a successful response for a different version", async () => {
  await rejects(
    queryRegistryVersion("1.2.3", async (url) =>
      String(url).includes("pypi")
        ? jsonResponse(200, { info: { version: "1.2.4" } })
        : jsonResponse(200, { version: "1.2.3" }),
    ),
    /returned version/,
  );
});

const PIP_INDEX_URL = "https://pypi.org/simple/getanyapi/";

/** A clock that only moves when the wait sleeps, so a deadline passes instantly. */
function fakeClock() {
  let time = 0;
  const sleeps = [];
  return {
    sleeps,
    now: () => time,
    sleepImpl: async (duration) => {
      sleeps.push(duration);
      time += duration;
    },
  };
}

/** npm and pip's index each miss the exact version for their first N polls. */
function propagatingRegistries({ npmMisses, pipMisses }) {
  const calls = { npm: 0, pip: 0 };
  const pipHeaders = [];
  const fetchImpl = async (url, init) => {
    if (String(url) === PIP_INDEX_URL) {
      calls.pip += 1;
      pipHeaders.push(init.headers);
      const versions = calls.pip > pipMisses ? ["1.2.2", "1.2.3"] : ["1.2.2"];
      return jsonResponse(200, { versions });
    }
    calls.npm += 1;
    return calls.npm > npmMisses
      ? jsonResponse(200, { version: "1.2.3" })
      : jsonResponse(404, { error: "Not found" });
  };
  return { calls, fetchImpl, pipHeaders };
}

test("the wait polls until each registry serves the exact version", async () => {
  const clock = fakeClock();
  const registries = propagatingRegistries({ npmMisses: 2, pipMisses: 1 });
  await main(["1.2.3", "--wait"], {
    ...clock,
    fetchImpl: registries.fetchImpl,
    writeOutput: () => {},
  });
  equal(clock.sleeps.length, 2);
  // pip's index is not polled again once it serves the version.
  deepEqual(registries.calls, { npm: 3, pip: 2 });
  // The same Accept as pip, so the check reads the page variant pip installs from.
  match(
    registries.pipHeaders[0].accept,
    /^application\/vnd\.pypi\.simple\.v1\+json, /,
  );
});

test("the wait fails at its deadline naming the registry and version", async () => {
  const clock = fakeClock();
  const registries = propagatingRegistries({
    npmMisses: Infinity,
    pipMisses: 0,
  });
  const error = await main(["1.2.3", "--wait"], {
    ...clock,
    fetchImpl: registries.fetchImpl,
    writeOutput: () => {},
  }).catch((reason) => reason);
  const stated =
    /^npm @getanyapi\/sdk@1\.2\.3: not visible after (\d+) s$/.exec(
      error?.message,
    );
  ok(stated, `unexpected outcome: ${error}`);
  // The last poll lands on the deadline the message states, not before it.
  equal(clock.now(), Number(stated[1]) * 1000);
});

test("the wait does not sleep when both registries already serve the version", async () => {
  const clock = fakeClock();
  const registries = propagatingRegistries({ npmMisses: 0, pipMisses: 0 });
  await main(["1.2.3", "--wait"], {
    ...clock,
    fetchImpl: registries.fetchImpl,
    writeOutput: () => {},
  });
  deepEqual(clock.sleeps, []);
});

test("the wait survives transient 5xx and network errors until visible", async () => {
  const clock = fakeClock();
  const calls = { npm: 0, pip: 0 };
  await main(["1.2.3", "--wait"], {
    ...clock,
    fetchImpl: async (url) => {
      if (String(url) === PIP_INDEX_URL) {
        calls.pip += 1;
        if (calls.pip === 1) return jsonResponse(503, {});
        return jsonResponse(200, { versions: ["1.2.3"] });
      }
      calls.npm += 1;
      if (calls.npm === 1) throw new TypeError("fetch failed");
      if (calls.npm === 2) return jsonResponse(404, {});
      return jsonResponse(200, { version: "1.2.3" });
    },
    writeOutput: () => {},
  });
  deepEqual(calls, { npm: 3, pip: 2 });
  equal(clock.sleeps.length, 2);
});

test("the wait reports the last transient error when it times out", async () => {
  const clock = fakeClock();
  const error = await main(["1.2.3", "--wait"], {
    ...clock,
    fetchImpl: async (url) =>
      String(url) === PIP_INDEX_URL
        ? jsonResponse(200, { versions: ["1.2.3"] })
        : jsonResponse(503, {}),
    writeOutput: () => {},
  }).catch((reason) => reason);
  match(
    error?.message,
    /^npm @getanyapi\/sdk@1\.2\.3: not visible after \d+ s \(last error: npm registry query failed with HTTP 503\)$/,
  );
});

test("rejects unknown CLI options before querying a registry", async () => {
  await rejects(main(["1.2.3", "--requre-both"]), /unknown option/);
});
