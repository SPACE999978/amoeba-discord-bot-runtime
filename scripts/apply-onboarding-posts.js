import { existsSync } from "node:fs";

import {
  AttachmentBuilder,
  ChannelType,
  Client,
  Events,
  GatewayIntentBits,
  PermissionFlagsBits,
} from "discord.js";

import { config, validateConfig } from "../src/config.js";
import { channelAliases, serverDesign } from "../src/server-design.js";
import {
  buildOnboardingPayload,
  onboardingBannerPath,
  onboardingMarker,
  onboardingPosts,
  selfSelectRoles,
  serializedOnboardingPayload,
  verifiedRole,
} from "../src/onboarding-posts.js";

const apply = process.argv.includes("--apply");
const skipInaccessible = process.argv.includes("--skip-inaccessible");
const refreshImages = process.argv.includes("--refresh-images");

const bannerFileName = "amoeba-onboarding-banner.png";
const bannerPath = onboardingBannerPath(config.rootDir);
const requiredPostPermissions = [
  PermissionFlagsBits.ViewChannel,
  PermissionFlagsBits.SendMessages,
  PermissionFlagsBits.ReadMessageHistory,
  PermissionFlagsBits.ManageMessages,
  PermissionFlagsBits.EmbedLinks,
  PermissionFlagsBits.AttachFiles,
];
const gateDeny = {
  SendMessages: false,
  CreatePublicThreads: false,
  SendMessagesInThreads: false,
};
const gateAllow = {
  ViewChannel: true,
  SendMessages: true,
  ReadMessageHistory: true,
  CreatePublicThreads: true,
  SendMessagesInThreads: true,
};

validateConfig();

if (!config.guildId) {
  throw new Error("DISCORD_GUILD_ID is required when applying onboarding posts.");
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
  ],
});

function isAccessError(error) {
  const code = error?.code || error?.rawError?.code;
  return code === 50001 || code === 50013 || code === 50035;
}

async function tryDiscordEdit(label, action) {
  try {
    return await action();
  } catch (error) {
    if (skipInaccessible && isAccessError(error)) {
      console.warn(`! skipped ${label}: ${error.message}`);
      return null;
    }

    throw error;
  }
}

function findChannel(guild, name, type = ChannelType.GuildText) {
  return guild.channels.cache.find((channel) => channel.name === name && channel.type === type);
}

function findChannelByNames(guild, names, type = ChannelType.GuildText) {
  for (const name of names) {
    const match = findChannel(guild, name, type);
    if (match) {
      return match;
    }
  }
  return null;
}

function managedMessageSignature(message) {
  return JSON.stringify({
    embeds: message.embeds.map((embed) => {
      const data = embed.toJSON();
      delete data.image;
      return data;
    }),
    components: message.components.map((row) => row.toJSON()),
  });
}

function isManagedMessage(message, post) {
  if (message.author?.id !== client.user?.id) {
    return false;
  }

  return message.embeds.some((embed) => embed.footer?.text?.startsWith(onboardingMarker(post.id)));
}

function existingImageUrl(message) {
  return message?.embeds.find((embed) => embed.image?.url)?.image?.url || null;
}

async function ensurePostChannelAccess(channel, post) {
  const permissions = channel.permissionsFor(client.user?.id);
  const missing = requiredPostPermissions.filter((permission) => !permissions?.has(permission));

  if (!missing.length) {
    return;
  }

  console.log(`~ permissions #${channel.name}:${post.id}${apply ? "" : " (dry-run)"}`);

  if (!apply) {
    return;
  }

  await tryDiscordEdit(`permissions #${channel.name}:${post.id}`, () =>
    channel.permissionOverwrites.edit(
      client.user.id,
      {
        ViewChannel: true,
        SendMessages: true,
        ReadMessageHistory: true,
        ManageMessages: true,
        EmbedLinks: true,
        AttachFiles: true,
      },
      { reason: "Amoeba Farm managed onboarding posts" },
    ),
  );
}

async function fetchManagedMessage(channel, post) {
  const pinned = await tryDiscordEdit(`fetch pinned messages in #${channel.name}`, () => channel.messages.fetchPinned());
  const pinnedMatch = pinned?.find((message) => isManagedMessage(message, post));

  if (pinnedMatch) {
    return pinnedMatch;
  }

  const recent = await tryDiscordEdit(`fetch recent messages in #${channel.name}`, () => channel.messages.fetch({ limit: 100 }));
  return recent?.find((message) => isManagedMessage(message, post)) || null;
}

function payloadForPost(post, existingMessage = null) {
  const imageUrl = post.showBanner
    ? refreshImages
      ? null
      : existingImageUrl(existingMessage)
    : null;
  const payload = buildOnboardingPayload(post, config, {
    imageUrl: imageUrl || (post.showBanner && existsSync(bannerPath) ? `attachment://${bannerFileName}` : null),
  });

  if (post.showBanner && (!imageUrl || refreshImages) && existsSync(bannerPath)) {
    payload.files = [new AttachmentBuilder(bannerPath, { name: bannerFileName })];
  }

  return payload;
}

async function ensureRole(guild, roleDefinition) {
  await guild.roles.fetch();
  const existing = guild.roles.cache.find((role) => role.name === roleDefinition.name);

  if (!existing) {
    console.log(`+ role ${roleDefinition.name}${apply ? "" : " (dry-run)"}`);

    if (apply) {
      await tryDiscordEdit(`role ${roleDefinition.name}`, () =>
        guild.roles.create({
          name: roleDefinition.name,
          color: roleDefinition.color,
          mentionable: false,
          reason: "Amoeba Farm onboarding role picker",
        }),
      );
    }
    return;
  }

  if (existing.color !== roleDefinition.color) {
    console.log(`~ role ${roleDefinition.name}: color${apply ? "" : " (dry-run)"}`);

    if (apply) {
      await tryDiscordEdit(`role ${roleDefinition.name}`, () =>
        existing.edit({
          color: roleDefinition.color,
          mentionable: false,
          reason: "Amoeba Farm onboarding role picker",
        }),
      );
    }
    return;
  }

  console.log(`= role ${roleDefinition.name}`);
}

async function ensureVerificationGate(guild, verifiedDiscordRole) {
  const gatedChannels = serverDesign.flatMap((category) => {
    if (category.private) {
      return [];
    }

    return category.channels
      .filter((channel) => !channel.readOnly && channel.name !== "verify")
      .filter((channel) => channel.type === ChannelType.GuildText || channel.type === ChannelType.GuildForum)
      .map((channel) => ({ name: channel.name, type: channel.type }));
  });

  for (const channelDefinition of gatedChannels) {
    const channel = findChannelByNames(
      guild,
      [channelDefinition.name, ...(channelAliases[channelDefinition.name] || [])],
      channelDefinition.type,
    );

    if (!channel) {
      console.warn(`! missing gated channel #${channelDefinition.name}`);
      continue;
    }

    console.log(`~ verification gate #${channel.name}${apply ? "" : " (dry-run)"}`);

    if (!apply) {
      continue;
    }

    await tryDiscordEdit(`verification deny #${channel.name}`, () =>
      channel.permissionOverwrites.edit(
        guild.roles.everyone.id,
        gateDeny,
        { reason: "Amoeba Farm verification gate" },
      ),
    );
    await tryDiscordEdit(`verification allow #${channel.name}`, () =>
      channel.permissionOverwrites.edit(
        verifiedDiscordRole.id,
        gateAllow,
        { reason: "Amoeba Farm verification gate" },
      ),
    );
  }
}

async function ensureOnboardingPost(guild, post) {
  const channel = findChannelByNames(
    guild,
    [post.channel, ...(channelAliases[post.channel] || [])],
  );

  if (!channel) {
    console.warn(`! missing channel #${post.channel}`);
    return;
  }

  if (!channel.isTextBased()) {
    console.warn(`! skipped #${channel.name}: channel is not text-based`);
    return;
  }

  await ensurePostChannelAccess(channel, post);

  const existing = await fetchManagedMessage(channel, post);
  const expectedSignature = serializedOnboardingPayload(post, config);

  if (!existing) {
    console.log(`+ onboarding #${channel.name}:${post.id}${apply ? "" : " (dry-run)"}`);

    if (apply) {
      const message = await tryDiscordEdit(`send onboarding post #${channel.name}:${post.id}`, () =>
        channel.send(payloadForPost(post)),
      );

      if (message && !message.pinned) {
        await tryDiscordEdit(`pin onboarding post #${channel.name}:${post.id}`, () =>
          message.pin("Amoeba Farm managed onboarding post"),
        );
      }
    }
    return;
  }

  const currentSignature = managedMessageSignature(existing);

  if (currentSignature !== expectedSignature || (post.showBanner && refreshImages)) {
    console.log(`~ onboarding #${channel.name}:${post.id}${apply ? "" : " (dry-run)"}`);

    if (apply) {
      await tryDiscordEdit(`edit onboarding post #${channel.name}:${post.id}`, () =>
        existing.edit(payloadForPost(post, existing)),
      );
    }
  } else {
    console.log(`= onboarding #${channel.name}:${post.id}`);
  }

  if (!existing.pinned) {
    console.log(`~ pin #${channel.name}:${post.id}${apply ? "" : " (dry-run)"}`);

    if (apply) {
      await tryDiscordEdit(`pin onboarding post #${channel.name}:${post.id}`, () =>
        existing.pin("Amoeba Farm managed onboarding post"),
      );
    }
  }
}

client.once(Events.ClientReady, async () => {
  try {
    const guild = await client.guilds.fetch(config.guildId);
    await guild.channels.fetch();
    await guild.roles.fetch();

    console.log(`${apply ? "Applying" : "Dry-run"} Amoeba Farm onboarding posts to ${guild.name} (${guild.id})`);

    await ensureRole(guild, verifiedRole);
    await guild.roles.fetch();
    const verifiedDiscordRole = guild.roles.cache.find((role) => role.name === verifiedRole.name);

    if (!verifiedDiscordRole) {
      throw new Error(`Could not find or create ${verifiedRole.name} role.`);
    }

    await ensureVerificationGate(guild, verifiedDiscordRole);

    for (const roleDefinition of selfSelectRoles) {
      await ensureRole(guild, roleDefinition);
    }

    for (const post of onboardingPosts) {
      await ensureOnboardingPost(guild, post);
    }

    console.log(apply ? "Onboarding apply finished." : "Dry-run finished. Re-run with --apply to post and pin.");
  } catch (error) {
    console.error("Onboarding apply failed:", error);
    process.exitCode = 1;
  } finally {
    client.destroy();
  }
});

client.on("error", (error) => {
  console.error("Discord client error:", error);
});

await client.login(config.token);
