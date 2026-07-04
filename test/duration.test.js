import assert from "node:assert/strict";
import test from "node:test";

import { commandData, parseDuration } from "../src/commands.js";

test("parseDuration supports expected units", () => {
  assert.equal(parseDuration("30s"), 30_000);
  assert.equal(parseDuration("15m"), 15 * 60_000);
  assert.equal(parseDuration("2h"), 2 * 60 * 60_000);
  assert.equal(parseDuration("7d"), 7 * 24 * 60 * 60_000);
});

test("parseDuration rejects invalid and oversized durations", () => {
  assert.throws(() => parseDuration("tomorrow"), /duration/i);
  assert.throws(() => parseDuration("0m"), /greater than zero/i);
  assert.throws(() => parseDuration("29d"), /28 days/i);
});

test("expected slash commands are registered", () => {
  const names = commandData.map((command) => command.name).sort();
  assert.deepEqual(names, [
    "ban",
    "bounties",
    "bounty",
    "challenge",
    "clear-warnings",
    "docs",
    "expiry",
    "faq",
    "help",
    "kick",
    "links",
    "market",
    "oracle",
    "petri",
    "ping",
    "purge",
    "risk",
    "roles",
    "serverinfo",
    "source",
    "submit-source",
    "submit-update",
    "support",
    "timeout",
    "unban",
    "untimeout",
    "userinfo",
    "warn",
    "warnings",
  ]);
});
