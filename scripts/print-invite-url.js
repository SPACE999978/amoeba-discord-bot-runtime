import { PermissionFlagsBits } from "discord.js";

import { config } from "../src/config.js";

const permissions = [
  PermissionFlagsBits.ViewChannel,
  PermissionFlagsBits.SendMessages,
  PermissionFlagsBits.EmbedLinks,
  PermissionFlagsBits.AttachFiles,
  PermissionFlagsBits.ReadMessageHistory,
  PermissionFlagsBits.ManageChannels,
  PermissionFlagsBits.ManageRoles,
  PermissionFlagsBits.ManageMessages,
  PermissionFlagsBits.KickMembers,
  PermissionFlagsBits.BanMembers,
  PermissionFlagsBits.ModerateMembers,
].reduce((total, permission) => total | permission, 0n);

if (!config.clientId) {
  throw new Error("DISCORD_CLIENT_ID is required to generate an invite URL.");
}

const url = new URL("https://discord.com/oauth2/authorize");
url.searchParams.set("client_id", config.clientId);
url.searchParams.set("permissions", permissions.toString());
url.searchParams.set("integration_type", "0");
url.searchParams.set("scope", "bot applications.commands");

console.log(url.toString());
