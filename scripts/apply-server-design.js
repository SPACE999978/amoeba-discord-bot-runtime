import { ChannelType, Client, Events, GatewayIntentBits } from "discord.js";

import { config, validateConfig } from "../src/config.js";
import {
  categoryAliases,
  categoryPermissionOverwrites,
  channelAliases,
  channelPermissionOverwrites,
  channelTopics,
  serverDesign,
} from "../src/server-design.js";

const apply = process.argv.includes("--apply");
const skipPermissions = process.argv.includes("--skip-permissions");
const skipInaccessible = process.argv.includes("--skip-inaccessible");

validateConfig();

if (!config.guildId) {
  throw new Error("DISCORD_GUILD_ID is required when applying the server design.");
}

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

function kind(type) {
  return type === ChannelType.GuildForum ? "forum" : "text";
}

function isAccessError(error) {
  const code = error?.code || error?.rawError?.code;
  return code === 50001 || code === 50013;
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

function findChannel(guild, name, type) {
  return guild.channels.cache.find((channel) => channel.name === name && channel.type === type);
}

function findChannelByNames(guild, names, type) {
  for (const name of names) {
    const match = findChannel(guild, name, type);
    if (match) {
      return match;
    }
  }
  return null;
}

async function ensureCategory(guild, category) {
  const existing = findChannelByNames(
    guild,
    [category.name, ...(categoryAliases[category.name] || [])],
    ChannelType.GuildCategory,
  );

  if (existing) {
    if (existing.name !== category.name) {
      console.log(`~ category ${existing.name} -> ${category.name}${apply ? "" : " (dry-run)"}`);

      if (apply) {
        const updates = {
          name: category.name,
        };

        if (!skipPermissions) {
          updates.permissionOverwrites = categoryPermissionOverwrites(guild, category, client.user?.id);
        }

        await tryDiscordEdit(`category ${existing.name}`, () => existing.edit(updates));
      }
    } else {
      console.log(`= category ${category.name}`);
    }

    return existing;
  }

  console.log(`+ category ${category.name}${apply ? "" : " (dry-run)"}`);

  if (!apply) {
    return null;
  }

  return tryDiscordEdit(`category ${category.name}`, () => guild.channels.create({
    name: category.name,
    type: ChannelType.GuildCategory,
    ...(skipPermissions ? {} : { permissionOverwrites: categoryPermissionOverwrites(guild, category, client.user?.id) }),
  }));
}

async function ensureChannel(guild, categoryChannel, category, channel) {
  if (apply && !categoryChannel) {
    console.warn(`! skipped channel #${channel.name}: no editable category for ${category.name}`);
    return;
  }

  const topic = channelTopics[channel.name] || null;
  const existing = findChannelByNames(
    guild,
    [channel.name, ...(channelAliases[channel.name] || [])],
    channel.type,
  );
  const parentName = categoryChannel?.name || category.name;

  if (!existing) {
    console.log(`+ ${kind(channel.type)} #${channel.name} under ${parentName}${apply ? "" : " (dry-run)"}`);

    if (!apply) {
      return;
    }

    await tryDiscordEdit(`channel #${channel.name}`, () => guild.channels.create({
      name: channel.name,
      type: channel.type,
      parent: categoryChannel?.id,
      topic,
      ...(skipPermissions ? {} : { permissionOverwrites: channelPermissionOverwrites(guild, channel, client.user?.id) }),
    }));
    return;
  }

  const updates = {};

  if (existing.name !== channel.name) {
    updates.name = channel.name;
  }

  if (categoryChannel && existing.parentId !== categoryChannel.id) {
    updates.parent = categoryChannel.id;
  }

  if (topic && (existing.topic !== topic || channel.type === ChannelType.GuildForum)) {
    updates.topic = topic;
  }

  if (Object.keys(updates).length === 0) {
    console.log(`= ${kind(channel.type)} #${channel.name}`);
    return;
  }

  console.log(`~ ${kind(channel.type)} #${channel.name}: ${Object.keys(updates).join(", ")}${apply ? "" : " (dry-run)"}`);

  if (apply) {
    await tryDiscordEdit(`channel #${existing.name}`, () => existing.edit(updates));
  }
}

client.once(Events.ClientReady, async () => {
  try {
    const guild = await client.guilds.fetch(config.guildId);
    await guild.channels.fetch();

    console.log(`${apply ? "Applying" : "Dry-run"} Amoeba Farm Discord server design to ${guild.name} (${guild.id})`);

    for (const category of serverDesign) {
      const categoryChannel = await ensureCategory(guild, category);

      for (const channel of category.channels) {
        await ensureChannel(guild, categoryChannel, category, channel);
      }
    }

    console.log(apply ? "Server design apply finished." : "Dry-run finished. Re-run with --apply to make changes.");
  } catch (error) {
    console.error("Server design apply failed:", error);
    process.exitCode = 1;
  } finally {
    client.destroy();
  }
});

client.on("error", (error) => {
  console.error("Discord client error:", error);
});

await client.login(config.token);
