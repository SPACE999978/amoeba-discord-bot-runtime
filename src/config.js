import path from "node:path";
import { fileURLToPath } from "node:url";

import dotenv from "dotenv";

dotenv.config();

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function optionalEnv(name) {
  return process.env[name]?.trim() || null;
}

function optionalBooleanEnv(name, fallback = false) {
  const value = optionalEnv(name);

  if (value == null) {
    return fallback;
  }

  if (/^(1|true|yes|on)$/i.test(value)) {
    return true;
  }

  if (/^(0|false|no|off)$/i.test(value)) {
    return false;
  }

  throw new Error(`${name} must be true or false.`);
}

const appUrl = optionalEnv("AMOEBA_APP_URL") || "https://oauth.amoeba.farm";
const telegramBotToken = optionalEnv("TELEGRAM_BOT_TOKEN");
const telegramAnnouncementsChatId =
  optionalEnv("TELEGRAM_ANNOUNCEMENTS_CHAT_ID") || optionalEnv("TELEGRAM_CHANNEL_ID");

export const config = {
  rootDir,
  token: process.env.DISCORD_TOKEN?.trim() ?? "",
  clientId: optionalEnv("DISCORD_CLIENT_ID"),
  guildId: process.env.DISCORD_GUILD_ID?.trim() || null,
  guildName: process.env.DISCORD_GUILD_NAME?.trim() || "Amoeba Farm",
  modLogChannelId: process.env.MOD_LOG_CHANNEL_ID?.trim() || null,
  warningsFile: path.resolve(rootDir, process.env.WARNINGS_FILE?.trim() || "data/warnings.json"),
  links: {
    app: appUrl,
    markets: optionalEnv("AMOEBA_MARKETS_URL") || `${appUrl}/markets`,
    docs: optionalEnv("AMOEBA_DOCS_URL") || `${appUrl}/terms`,
    oracle: optionalEnv("AMOEBA_ORACLE_URL") || `${appUrl}/terms`,
    bounties: optionalEnv("AMOEBA_BOUNTIES_URL") || `${appUrl}/terms`,
    petri: optionalEnv("PETRI_DOCS_URL") || `${appUrl}/terms`,
    risk: optionalEnv("AMOEBA_RISK_URL") || `${appUrl}/terms`,
    support: optionalEnv("AMOEBA_SUPPORT_URL") || `${appUrl}/account`,
  },
  announcements: {
    discordChannelId: optionalEnv("DISCORD_ANNOUNCEMENTS_CHANNEL_ID"),
    discordInviteUrl:
      optionalEnv("AMOEBA_DISCORD_INVITE_URL") || optionalEnv("DISCORD_INVITE_URL"),
  },
  telegramAnnouncements: {
    enabled: optionalBooleanEnv(
      "TELEGRAM_ANNOUNCEMENTS_ENABLED",
      Boolean(telegramBotToken && telegramAnnouncementsChatId),
    ),
    botToken: telegramBotToken,
    botUsername: optionalEnv("TELEGRAM_BOT_USERNAME"),
    chatId: telegramAnnouncementsChatId,
    channelUrl: optionalEnv("TELEGRAM_ANNOUNCEMENTS_CHANNEL_URL"),
    apiBaseUrl: optionalEnv("TELEGRAM_BOT_API_BASE_URL") || "https://api.telegram.org",
    parseMode: optionalEnv("TELEGRAM_ANNOUNCEMENTS_PARSE_MODE"),
  },
};

export function validateConfig() {
  const missing = [];

  if (!config.token) {
    missing.push("DISCORD_TOKEN");
  }

  if (!config.guildId && !config.guildName) {
    missing.push("DISCORD_GUILD_ID or DISCORD_GUILD_NAME");
  }

  if (missing.length) {
    throw new Error(`Missing required environment value(s): ${missing.join(", ")}`);
  }
}
