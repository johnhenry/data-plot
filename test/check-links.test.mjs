import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cp, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));

test("the link check does not depend on where the repo is checked out", async () => {
  const dir = await mkdtemp(join(tmpdir(), "data-plot-"));
  try {
    const copy = join(dir, "src", "demo", "data-plot");
    const skip = new Set(["node_modules", ".git", "test-results", "playwright-report"]);
    await cp(ROOT, copy, { recursive: true, filter: (path) => !skip.has(basename(path)) });
    const run = spawnSync(process.execPath, [join(copy, "scripts/check-links.mjs")], { encoding: "utf8" });
    assert.equal(run.status, 0, run.stderr);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
