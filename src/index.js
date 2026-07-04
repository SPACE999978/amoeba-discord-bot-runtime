import {
  ActivityType,
  Client,
  Events,
  GatewayIntentBits,
  Partials,
} from "discord.js";

import { commandData, handleCommand } from "./commands.js";
import { config, validateConfig } from "./config.js";
import { ModerationStore } from "./moderation-store.js";
import { handleRoleButtonInteraction } from "./onboarding-posts.js";

validateConfig();

const store = new ModerationStore(config.warningsFile);
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
  ],
  partials: [Partials.Channel],
});

async function resolveTargetGuild() {
  if (config.guildId) {
    return client.guilds.fetch(config.guildId);
  }

  const exact = client.guilds.cache.find(
    (guild) => guild.name.toLowerCase() === config.guildName.toLowerCase(),
  );

  if (exact) {
    return exact;
  }

  const guilds = await client.guilds.fetch();
  const match = guilds.find(
    (guild) => guild.name.toLowerCase() === config.guildName.toLowerCase(),
  );

  if (!match) {
    const names = guilds.map((guild) => guild.name).join(", ");
    throw new Error(`Could not find guild "${config.guildName}". Visible guilds: ${names || "none"}`);
  }

  return client.guilds.fetch(match.id);
}

client.once(Events.ClientReady, async () => {
  if (!client.user) {
    throw new Error("Discord client is ready but user is unavailable.");
  }

  const guild = await resolveTargetGuild();
  await guild.commands.set(commandData);
  client.user.setPresence({
    activities: [{ name: "Amoeba Farm market and oracle routes", type: ActivityType.Watching }],
    status: "online",
  });

  console.log(`Logged in as ${client.user.tag}`);
  console.log(`Registered ${commandData.length} command(s) in ${guild.name} (${guild.id})`);
});

client.on("interactionCreate", async (interaction) => {
  if (await handleRoleButtonInteraction(interaction)) {
    return;
  }

  await handleCommand(interaction, { store, config });
});

client.on("error", (error) => {
  console.error("Discord client error:", error);
});

process.on("SIGINT", async () => {
  console.log("Shutting down...");
  client.destroy();
  process.exit(0);
});

await client.login(config.token);
