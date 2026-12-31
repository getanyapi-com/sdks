import { equal, match, ok } from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { test } from "node:test";
import { DEADLINE_MS, INTERVAL_MS } from "./check-registry-version.mjs";

const readWorkflow = (name) =>
  readFile(new URL(`../.github/workflows/${name}`, import.meta.url), "utf8");

test("release workflow waits for both registries before the smokes", async () => {
  const workflow = await readWorkflow("release.yml");
  const verifyJob = workflow.slice(
    workflow.indexOf("  verify-published:"),
    workflow.indexOf("  npm-smoke:"),
  );
  match(
    verifyJob,
    /needs\.publish-npm\.result == 'success' \|\| needs\.publish-npm\.result == 'skipped'/,
  );
  match(
    verifyJob,
    /needs\.publish-pypi\.result == 'success' \|\| needs\.publish-pypi\.result == 'skipped'/,
  );
  match(verifyJob, /ref: \$\{\{ github\.workflow_sha \}\}/);
  match(
    verifyJob,
    /node scripts\/check-registry-version\.mjs "\$VERSION" --wait\n/,
  );
});

test("release workflow reaches terminal proof after skipped publishes", async () => {
  const workflow = await readWorkflow("release.yml");
  const npmSmokeJob = workflow.slice(
    workflow.indexOf("  npm-smoke:"),
    workflow.indexOf("  pypi-smoke:"),
  );
  const pypiSmokeJob = workflow.slice(
    workflow.indexOf("  pypi-smoke:"),
    workflow.indexOf("  github-release:"),
  );
  const releaseJob = workflow.slice(workflow.indexOf("  github-release:"));
  const smokeCondition =
    /if: \$\{\{ always\(\) && needs\.verify\.result == 'success' && needs\.verify-published\.result == 'success' \}\}/;

  match(npmSmokeJob, smokeCondition);
  match(pypiSmokeJob, smokeCondition);
  match(
    releaseJob,
    /if: \$\{\{ always\(\) && needs\.verify\.result == 'success' && needs\.npm-smoke\.result == 'success' && needs\.pypi-smoke\.result == 'success' \}\}/,
  );
});

test("the npm and PyPI smoke installs retry on the same policy as the registry wait", async () => {
  const workflow = await readWorkflow("release.yml");
  const npmSmokeJob = workflow.slice(
    workflow.indexOf("  npm-smoke:"),
    workflow.indexOf("  pypi-smoke:"),
  );
  const pypiSmokeJob = workflow.slice(
    workflow.indexOf("  pypi-smoke:"),
    workflow.indexOf("  github-release:"),
  );
  const deadlineRe = new RegExp(`DEADLINE_S: ${DEADLINE_MS / 1000}\n`);
  const intervalRe = new RegExp(`INTERVAL_S: ${INTERVAL_MS / 1000}\n`);

  match(npmSmokeJob, deadlineRe);
  match(npmSmokeJob, intervalRe);
  match(
    npmSmokeJob,
    /until npm install --prefer-online "@getanyapi\/sdk@\$VERSION"; do/,
  );

  match(pypiSmokeJob, deadlineRe);
  match(pypiSmokeJob, intervalRe);
  match(
    pypiSmokeJob,
    /until "\$smoke_dir\/venv\/bin\/python" -m pip install --no-cache-dir "getanyapi==\$VERSION"; do/,
  );
});

test("regen defers doc-only patch refreshes on repository_dispatch to nightly schedule", async () => {
  const workflow = await readWorkflow("regen.yml");
  match(
    workflow,
    /if: github\.event_name == 'repository_dispatch' && steps\.classify\.outputs\.bump == 'patch'/,
  );
  const releaseSteps = workflow.slice(
    workflow.indexOf("test gate on the regenerated tree"),
    workflow.indexOf("open or update the blocked-regen issue"),
  );
  const matches = releaseSteps.match(
    /if: steps\.classify\.outputs\.bump == 'minor' \|\| \(steps\.classify\.outputs\.bump == 'patch' && github\.event_name != 'repository_dispatch'\)/g,
  );
  equal(matches?.length, 3);
  match(releaseSteps, /if: steps\.push\.outputs\.pushed == 'true'/);
});

test("regen checks out live main, pushes main before tagging, and requeues once if main moved", async () => {
  const workflow = await readWorkflow("regen.yml");
  const checkoutStep = workflow.slice(
    workflow.indexOf("uses: actions/checkout@"),
    workflow.indexOf("uses: pnpm/action-setup@"),
  );
  match(checkoutStep, /ref: main\b/);
  const pushStep = workflow.slice(
    workflow.indexOf("- name: commit, tag, push"),
    workflow.indexOf("- name: trigger release.yml for the new tag"),
  );
  const pushMainIdx = pushStep.indexOf("git push origin HEAD:main");
  const tagIdx = pushStep.indexOf('git tag "v$NEXT"');
  ok(pushMainIdx > 0 && tagIdx > pushMainIdx, "must push main before tagging");
  match(pushStep, /gh workflow run regen\.yml --ref main -f requeued=true/);
});

test("every outside action is pinned to a commit", async () => {
  const names = await readdir(new URL("../.github/workflows/", import.meta.url));
  for (const name of names) {
    for (const [, action] of (await readWorkflow(name)).matchAll(/uses: (\S+)/g)) {
      if (!action.startsWith("./")) match(action, /@[0-9a-f]{40}$/, `${name}: ${action}`);
    }
  }
});

test("a job that may publish only publishes what verify built", async () => {
  const workflow = await readWorkflow("release.yml");
  const jobs = workflow.slice(workflow.indexOf("\njobs:\n")).split(/\n(?=  [a-z-]+:\n)/);
  const publishing = jobs.filter((job) => job.includes("id-token: write"));
  equal(publishing.length, 2);
  for (const job of publishing) {
    match(job, /uses: actions\/download-artifact@/);
    ok(!/actions\/checkout@|npm install|npm ci|pnpm |pip install|run build/.test(job), job.split("\n")[1]);
  }
});
