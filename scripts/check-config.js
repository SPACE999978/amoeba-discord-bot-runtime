import { config, validateConfig } from "../src/config.js";

validateConfig();

function describeSecret(value) {
  return value ? `set (${value.length} chars)` : "missing";
}

console.log(
  JSON.stringify(
    {
      discordToken: describeSecret(config.token),
      discordClientId: config.clientId || "missing",
      discordGuildId: config.guildId || "missing",
      discordGuildName: config.guildName,
      modLogChannelId: config.modLogChannelId || "not set",
      warningsFile: config.warningsFile,
      links: config.links,
      announcements: {
        discordChannelId: config.announcements.discordChannelId || "resolve by #announcements",
        discordInviteUrl: config.announcements.discordInviteUrl || "not set",
      },
      telegramAnnouncements: {
        enabled: config.telegramAnnouncements.enabled,
        botToken: describeSecret(config.telegramAnnouncements.botToken),
        botUsername: config.telegramAnnouncements.botUsername || "not set",
        chatId: config.telegramAnnouncements.chatId || "not set",
        channelUrl: config.telegramAnnouncements.channelUrl || "not set",
        apiBaseUrl: config.telegramAnnouncements.apiBaseUrl,
        parseMode: config.telegramAnnouncements.parseMode || "plain text",
      },
    },
    null,
    2,
  ),
);
