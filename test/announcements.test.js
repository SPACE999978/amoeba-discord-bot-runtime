import assert from "node:assert/strict";
import test from "node:test";

import {
  buildAnnouncementPreview,
  buildDiscordAnnouncementPayload,
  buildTelegramAnnouncementText,
  normalizeAnnouncementInput,
  validateTelegramAnnouncementConfig,
} from "../src/announcements.js";

const config = {
  announcements: {
    discordInviteUrl: "https://discord.gg/HnvdFzqPTg",
  },
  links: {
    app: "https://oauth.amoeba.farm",
  },
  telegramAnnouncements: {
    enabled: true,
    chatId: "-1004430236403",
    channelUrl: "https://t.me/+I3oPuPews71hZTkx",
    botToken: "test-token",
  },
};

test("Telegram announcements include the Discord routing header", () => {
  const text = buildTelegramAnnouncementText(
    {
      title: "RAMX Source Freeze",
      body: "The July RAMX source map is frozen for review.",
    },
    { discordInviteUrl: config.announcements.discordInviteUrl },
  );

  assert.match(text, /^Amoeba Farm Announcement/);
  assert.match(text, /RAMX Source Freeze/);
  assert.match(text, /Discord is where discussion, support, roles, oracle work, and market chat happen:/);
  assert.match(text, /https:\/\/discord\.gg\/HnvdFzqPTg/);
  assert.ok(text.length < 4096);
});

test("Discord announcement payload disables broad mention parsing", () => {
  const payload = buildDiscordAnnouncementPayload(
    {
      title: "Release Notes",
      body: "Petri docs were updated.",
    },
    { appUrl: config.links.app },
  );

  assert.deepEqual(payload.allowedMentions, { parse: [] });
  assert.equal(payload.embeds.length, 1);
  assert.equal(payload.embeds[0].title, "Release Notes");
  assert.match(payload.embeds[0].footer.text, /Canonical market/);
});

test("announcement input rejects broad pings", () => {
  assert.throws(
    () => normalizeAnnouncementInput({ title: "Launch", body: "hi @everyone" }),
    /@everyone or @here/,
  );
});

test("preview includes Telegram only when enabled", () => {
  const preview = buildAnnouncementPreview(
    { title: "Oracle Status", body: "Challenge window opened." },
    config,
  );

  assert.equal(preview.telegram.chatId, "-1004430236403");
  assert.match(preview.telegram.text, /Join|Discord is where/);

  const disabledPreview = buildAnnouncementPreview(
    { title: "Oracle Status", body: "Challenge window opened." },
    {
      ...config,
      telegramAnnouncements: { ...config.telegramAnnouncements, enabled: false },
    },
  );

  assert.equal(disabledPreview.telegram, null);
});

test("Telegram enabled mode requires token, chat id, and Discord invite", () => {
  assert.throws(
    () => validateTelegramAnnouncementConfig({
      announcements: {},
      telegramAnnouncements: { enabled: true },
    }),
    /TELEGRAM_BOT_TOKEN, TELEGRAM_ANNOUNCEMENTS_CHAT_ID, AMOEBA_DISCORD_INVITE_URL/,
  );
});
