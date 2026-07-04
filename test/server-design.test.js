import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { ChannelType } from "discord.js";

import {
  categoryAliases,
  channelAliases,
  channelTopics,
  serverDesign,
} from "../src/server-design.js";

function allChannels() {
  return serverDesign.flatMap((category) =>
    category.channels.map((channel) => ({
      category: category.name,
      private: Boolean(category.private),
      ...channel,
    })),
  );
}

test("server design includes the intended public lanes", () => {
  const names = allChannels().map((channel) => channel.name);

  for (const expected of [
    "verify",
    "welcome",
    "roles",
    "scam-warning",
    "bot-commands",
    "announcements",
    "market-chat",
    "ramx",
    "source-proposals",
    "source-challenges",
    "bug-reports",
    "support-tickets",
  ]) {
    assert.ok(names.includes(expected), `missing #${expected}`);
  }
});

test("structured work channels are forums", () => {
  const byName = new Map(allChannels().map((channel) => [channel.name, channel]));

  for (const expected of [
    "source-proposals",
    "source-challenges",
    "game-updates",
    "bug-reports",
    "feature-requests",
    "support-tickets",
  ]) {
    assert.equal(byName.get(expected)?.type, ChannelType.GuildForum, `#${expected} should be a forum`);
  }
});

test("protocol-adjacent and private channels have topics", () => {
  for (const expected of [
    "verify",
    "official-links",
    "roles",
    "scam-warning",
    "bot-commands",
    "oracle-status",
    "audit-log-feed",
    "risk-and-payoffs",
    "incident-room",
  ]) {
    assert.ok(channelTopics[expected], `missing topic for #${expected}`);
  }
});

test("migration aliases cover the current visible server structure", () => {
  assert.ok(categoryAliases["🧭 START HERE"].includes("START HERE"));
  assert.ok(categoryAliases["💬 PUBLIC"].includes("COMMUNITY"));
  assert.ok(categoryAliases["📈 MARKETS"].includes("PRODUCTS"));
  assert.ok(categoryAliases["🧫 ORACLE LAB"].includes("MARKET / ORACLE"));
  assert.ok(categoryAliases["💻 PETRI / DEV"].includes("BUILD"));
  assert.ok(categoryAliases["🔒 TEAM"].includes("STAFF ONLY"));

  assert.ok(channelAliases.verify.includes("verification"));
  assert.ok(channelAliases["rules-and-risk"].includes("rules"));
  assert.ok(channelAliases.roles.includes("role-picker"));
  assert.ok(channelAliases["official-links"].includes("links"));
  assert.ok(channelAliases["scam-warning"].includes("security-warning"));
  assert.ok(channelAliases["bot-commands"].includes("commands"));
  assert.ok(channelAliases["market-launches"].includes("roadmap"));
  assert.ok(channelAliases["release-notes"].includes("changelog"));
  assert.ok(channelAliases["monthly-expiries"].includes("monthlies"));
  assert.ok(channelAliases["market-chat"].includes("price-talk"));
  assert.ok(channelAliases["mod-chat"].includes("staff"));
  assert.ok(channelAliases["launch-war-room"].includes("launch-plan"));
});

test("server design apply skips channels when an editable category is unavailable", async () => {
  const source = await readFile(new URL("../scripts/apply-server-design.js", import.meta.url), "utf8");

  assert.match(source, /apply && !categoryChannel/);
  assert.match(source, /no editable category/);
});

test("server design apply reconciles forum channel topics", async () => {
  const source = await readFile(new URL("../scripts/apply-server-design.js", import.meta.url), "utf8");

  assert.match(source, /ChannelType\.GuildForum/);
});
