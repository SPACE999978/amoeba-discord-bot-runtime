import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("runtime scripts listen to the installed Discord.js ready event", async () => {
  const files = [
    "../src/index.js",
    "../scripts/apply-server-design.js",
    "../scripts/apply-onboarding-posts.js",
  ];

  for (const file of files) {
    const source = await readFile(new URL(file, import.meta.url), "utf8");

    assert.match(source, /import\s+\{[\s\S]*\bEvents\b[\s\S]*\}\s+from "discord\.js"/);
    assert.match(source, /client\.once\(Events\.ClientReady,/);
  }
});
