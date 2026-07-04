import { REST, Routes } from "discord.js";

export const ANNOUNCEMENT_CHANNEL_NAME = "announcements";
export const MAX_ANNOUNCEMENT_TITLE_LENGTH = 120;
export const MAX_ANNOUNCEMENT_BODY_LENGTH = 3200;
export const MAX_TELEGRAM_MESSAGE_LENGTH = 4096;

function cleanText(value) {
  return String(value ?? "").replace(/\r\n/g, "\n").trim();
}

function rejectBroadMentions(text) {
  if (/@(?:everyone|here)\b/i.test(text)) {
    throw new Error("Announcements cannot include @everyone or @here.");
  }
}

export function normalizeAnnouncementInput(input) {
  const title = cleanText(input?.title);
  const body = cleanText(input?.body);

  if (!title) {
    throw new Error("Announcement title is required.");
  }

  if (!body) {
    throw new Error("Announcement body is required.");
  }

  if (title.length > MAX_ANNOUNCEMENT_TITLE_LENGTH) {
    throw new Error(`Announcement title must be ${MAX_ANNOUNCEMENT_TITLE_LENGTH} characters or fewer.`);
  }

  if (body.length > MAX_ANNOUNCEMENT_BODY_LENGTH) {
    throw new Error(`Announcement body must be ${MAX_ANNOUNCEMENT_BODY_LENGTH} characters or fewer.`);
  }

  rejectBroadMentions(title);
  rejectBroadMentions(body);

  return { title, body };
}

export function buildTelegramAnnouncementText(input, options = {}) {
  const { title, body } = normalizeAnnouncementInput(input);
  const discordInviteUrl = cleanText(options.discordInviteUrl);

  if (!discordInviteUrl) {
    throw new Error("A Discord invite URL is required for Telegram announcements.");
  }

  const text = [
    "Amoeba Farm Announcement",
    "",
    title,
    "",
    body,
    "",
    "Discord is where discussion, support, roles, oracle work, and market chat happen:",
    discordInviteUrl,
  ].join("\n");

  if (text.length > MAX_TELEGRAM_MESSAGE_LENGTH) {
    throw new Error(`Telegram announcement is too long (${text.length}/${MAX_TELEGRAM_MESSAGE_LENGTH}).`);
  }

  return text;
}

export function buildDiscordAnnouncementPayload(input, options = {}) {
  const { title, body } = normalizeAnnouncementInput(input);
  const appUrl = cleanText(options.appUrl);

  return {
    embeds: [
      {
        title,
        description: body,
        color: 0x4fd8ff,
        footer: {
          text: appUrl
            ? `Canonical market, oracle, bounty, and settlement state lives in the app/docs: ${appUrl}`
            : "Canonical market, oracle, bounty, and settlement state lives in the app/docs.",
        },
        timestamp: new Date().toISOString(),
      },
    ],
    allowedMentions: { parse: [] },
  };
}

export function buildAnnouncementPreview(input, config) {
  const discordPayload = buildDiscordAnnouncementPayload(input, {
    appUrl: config.links?.app,
  });
  const telegramText = config.telegramAnnouncements?.enabled
    ? buildTelegramAnnouncementText(input, {
        discordInviteUrl: config.announcements?.discordInviteUrl,
      })
    : null;

  return {
    discord: {
      channel: config.announcements?.discordChannelId || `#${ANNOUNCEMENT_CHANNEL_NAME}`,
      embed: discordPayload.embeds[0],
    },
    telegram: telegramText
      ? {
          chatId: config.telegramAnnouncements.chatId,
          channelUrl: config.telegramAnnouncements.channelUrl,
          text: telegramText,
        }
      : null,
  };
}

export function createDiscordRest(token) {
  return new REST({ version: "10" }).setToken(token);
}

export async function resolveDiscordAnnouncementChannelId(rest, config) {
  if (config.announcements?.discordChannelId) {
    return config.announcements.discordChannelId;
  }

  if (!config.guildId) {
    throw new Error("DISCORD_GUILD_ID is required when DISCORD_ANNOUNCEMENTS_CHANNEL_ID is not set.");
  }

  const channels = await rest.get(Routes.guildChannels(config.guildId));
  const channel = channels.find(
    (candidate) => candidate.name === ANNOUNCEMENT_CHANNEL_NAME,
  );

  if (!channel) {
    throw new Error(`Could not find #${ANNOUNCEMENT_CHANNEL_NAME} in guild ${config.guildId}.`);
  }

  return channel.id;
}

export async function sendDiscordAnnouncement({ rest, config, title, body }) {
  const channelId = await resolveDiscordAnnouncementChannelId(rest, config);
  const payload = buildDiscordAnnouncementPayload({ title, body }, {
    appUrl: config.links?.app,
  });

  const message = await rest.post(Routes.channelMessages(channelId), {
    body: payload,
  });

  return {
    channelId,
    messageId: message.id,
    url: config.guildId
      ? `https://discord.com/channels/${config.guildId}/${channelId}/${message.id}`
      : null,
  };
}

export function validateTelegramAnnouncementConfig(config) {
  const telegram = config.telegramAnnouncements;

  if (!telegram?.enabled) {
    return;
  }

  const missing = [];

  if (!telegram.botToken) {
    missing.push("TELEGRAM_BOT_TOKEN");
  }

  if (!telegram.chatId) {
    missing.push("TELEGRAM_ANNOUNCEMENTS_CHAT_ID");
  }

  if (!config.announcements?.discordInviteUrl) {
    missing.push("AMOEBA_DISCORD_INVITE_URL");
  }

  if (missing.length) {
    throw new Error(`Missing Telegram announcement value(s): ${missing.join(", ")}`);
  }
}

export async function sendTelegramAnnouncement({ config, title, body }) {
  validateTelegramAnnouncementConfig(config);

  if (!config.telegramAnnouncements.enabled) {
    return null;
  }

  const telegram = config.telegramAnnouncements;
  const text = buildTelegramAnnouncementText(
    { title, body },
    { discordInviteUrl: config.announcements.discordInviteUrl },
  );
  const url = `${telegram.apiBaseUrl}/bot${telegram.botToken}/sendMessage`;
  const requestBody = {
    chat_id: telegram.chatId,
    text,
    disable_web_page_preview: false,
  };

  if (telegram.parseMode) {
    requestBody.parse_mode = telegram.parseMode;
  }

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(requestBody),
  });
  const data = await response.json().catch(() => ({}));

  if (!response.ok || data.ok === false) {
    const description = data.description || response.statusText;
    throw new Error(`Telegram sendMessage failed: ${description}`);
  }

  return {
    chatId: telegram.chatId,
    messageId: data.result?.message_id ?? null,
    channelUrl: telegram.channelUrl,
  };
}
