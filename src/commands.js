import {
  ChannelType,
  EmbedBuilder,
  PermissionFlagsBits,
  SlashCommandBuilder,
  time,
} from "discord.js";

import { buildRoleComponents, buildRolePickerEmbed } from "./onboarding-posts.js";

const MAX_TIMEOUT_MS = 28 * 24 * 60 * 60 * 1000;

const MARKET_COPY = {
  ramx: {
    label: "RAMX",
    summary: "Monthly RAM benchmark exposure with fixed maximum loss and transparent oracle settlement.",
  },
  nandx: {
    label: "NANDX",
    summary: "Monthly NAND benchmark exposure for watching memory-cycle repricing directly.",
  },
  shelfx: {
    label: "SHELFX",
    summary: "Composite hardware/input basket discussion for the broader Amoeba Farm market surface.",
  },
};

function canonicalFooter(config) {
  return {
    text: `Discord is informational. Canonical market, oracle, bounty, and settlement state lives in the app/docs: ${config.links.app}`,
  };
}

function linkField(name, value) {
  return {
    name,
    value: value || "Use #official-links for the current canonical destination.",
    inline: false,
  };
}

function routingEmbed(config, title, description) {
  return new EmbedBuilder()
    .setTitle(title)
    .setDescription(description)
    .setColor(0x4fd8ff)
    .setFooter(canonicalFooter(config))
    .setTimestamp(new Date());
}

function sourceTemplate() {
  return [
    "## Source Proposal",
    "",
    "**Source identity:**",
    "**URL / locator:**",
    "**Market / bucket:**",
    "**Observed value:**",
    "**Timestamp:**",
    "**Evidence link / archive / screenshot:**",
    "**Why this source should count:**",
    "**Known limitations:**",
    "",
    "A Discord post is discussion only. Submit through the official app/Petri flow when available.",
  ].join("\n");
}

function challengeTemplate() {
  return [
    "## Source Challenge",
    "",
    "**Source or proposal ID:**",
    "**Narrow claim being challenged:**",
    "**Evidence:**",
    "**Timestamp / archive:**",
    "**Requested outcome:**",
    "**Why the current state is wrong or stale:**",
    "",
    "Keep the claim bounded and evidence-first. Official challenge state lives outside Discord.",
  ].join("\n");
}

function updateTemplate() {
  return [
    "## Source Update",
    "",
    "**Source or proposal ID:**",
    "**Market / bucket:**",
    "**Previous value or state:**",
    "**New observed value or state:**",
    "**Timestamp:**",
    "**Live link / archive / evidence:**",
    "**Why this update is reproducible:**",
    "**Known limitations:**",
    "",
    "A Discord post is discussion only. Submit through the official app/Petri flow when available.",
  ].join("\n");
}

export function parseDuration(input) {
  const value = String(input ?? "").trim().toLowerCase();
  const match = value.match(/^(\d+)\s*(s|sec|secs|second|seconds|m|min|mins|minute|minutes|h|hr|hrs|hour|hours|d|day|days)$/);

  if (!match) {
    throw new Error("Use a duration like 30m, 2h, or 7d.");
  }

  const amount = Number(match[1]);
  const unit = match[2];
  const multiplier =
    unit.startsWith("s") ? 1000 :
    unit.startsWith("m") ? 60 * 1000 :
    unit.startsWith("h") ? 60 * 60 * 1000 :
    24 * 60 * 60 * 1000;
  const ms = amount * multiplier;

  if (!Number.isSafeInteger(ms) || ms <= 0) {
    throw new Error("Duration must be greater than zero.");
  }

  if (ms > MAX_TIMEOUT_MS) {
    throw new Error("Discord timeouts can be at most 28 days.");
  }

  return ms;
}

function commandHelp() {
  return [
    "`/ping` - check bot latency",
    "`/help` - show commands",
    "`/roles` - open the self-select role picker",
    "`/faq` - show basic project answers",
    "`/links` - show canonical Amoeba Farm links",
    "`/market market:ramx|nandx|shelfx` - route to a market surface",
    "`/expiry current` - route to current expiry and settlement windows",
    "`/oracle status` - route to canonical oracle status",
    "`/oracle recipe` - route to oracle methodology/recipe docs",
    "`/bounty` - route to open contribution tasks",
    "`/bounties open` - route to open oracle/contribution work",
    "`/source template` - show the source proposal template",
    "`/submit-source` - show source submission help",
    "`/submit-update` - show source update help",
    "`/challenge template` - show the source challenge template",
    "`/petri install` - route to Petri/CLI starting points",
    "`/docs` - show canonical docs and app links",
    "`/risk` - show fixed-risk and financial-advice reminders",
    "`/support` - show safe support routing",
    "`/serverinfo` - show server stats",
    "`/userinfo [user]` - show account/server details",
    "`/ban user [reason] [delete_message_days]` - ban a member",
    "`/unban user_id [reason]` - remove a ban",
    "`/kick user [reason]` - kick a member",
    "`/timeout user duration [reason]` - timeout a member, e.g. `30m`, `2h`, `7d`",
    "`/untimeout user [reason]` - remove timeout",
    "`/purge amount [reason]` - bulk-delete recent messages",
    "`/warn user reason` - record a warning",
    "`/warnings user` - list warnings",
    "`/clear-warnings user` - clear warnings",
  ].join("\n");
}

export const commandBuilders = [
  new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Check whether the bot is online."),

  new SlashCommandBuilder()
    .setName("help")
    .setDescription("Show Amoeba bot commands."),

  new SlashCommandBuilder()
    .setName("roles")
    .setDescription("Open the Amoeba Farm self-select role picker."),

  new SlashCommandBuilder()
    .setName("faq")
    .setDescription("Show basic Amoeba Farm answers."),

  new SlashCommandBuilder()
    .setName("links")
    .setDescription("Show canonical Amoeba Farm links."),

  new SlashCommandBuilder()
    .setName("market")
    .setDescription("Route to an Amoeba Farm market.")
    .addStringOption((option) =>
      option
        .setName("market")
        .setDescription("Market to inspect")
        .setRequired(true)
        .addChoices(
          { name: "RAMX", value: "ramx" },
          { name: "NANDX", value: "nandx" },
          { name: "SHELFX", value: "shelfx" },
        ),
    ),

  new SlashCommandBuilder()
    .setName("expiry")
    .setDescription("Route to expiry and settlement information.")
    .addSubcommand((subcommand) =>
      subcommand
        .setName("current")
        .setDescription("Show the current monthly expiry routing."),
    ),

  new SlashCommandBuilder()
    .setName("oracle")
    .setDescription("Route to oracle status and methodology.")
    .addSubcommand((subcommand) =>
      subcommand
        .setName("status")
        .setDescription("Show where to verify current oracle status."),
    )
    .addSubcommand((subcommand) =>
      subcommand
        .setName("recipe")
        .setDescription("Show where to read the oracle recipe/methodology."),
    ),

  new SlashCommandBuilder()
    .setName("bounties")
    .setDescription("Route to oracle and contribution bounties.")
    .addSubcommand((subcommand) =>
      subcommand
        .setName("open")
        .setDescription("Show where to find open bounties."),
    ),

  new SlashCommandBuilder()
    .setName("bounty")
    .setDescription("Route to open Amoeba Farm contribution tasks."),

  new SlashCommandBuilder()
    .setName("source")
    .setDescription("Source proposal utilities.")
    .addSubcommand((subcommand) =>
      subcommand
        .setName("template")
        .setDescription("Show the source proposal template."),
    ),

  new SlashCommandBuilder()
    .setName("submit-source")
    .setDescription("Show how to prepare a source submission."),

  new SlashCommandBuilder()
    .setName("submit-update")
    .setDescription("Show how to prepare a source update."),

  new SlashCommandBuilder()
    .setName("challenge")
    .setDescription("Source challenge utilities.")
    .addSubcommand((subcommand) =>
      subcommand
        .setName("template")
        .setDescription("Show the source challenge template."),
    ),

  new SlashCommandBuilder()
    .setName("petri")
    .setDescription("Route to Petri CLI/operator help.")
    .addSubcommand((subcommand) =>
      subcommand
        .setName("install")
        .setDescription("Show Petri/CLI starting points."),
    ),

  new SlashCommandBuilder()
    .setName("docs")
    .setDescription("Show canonical Amoeba Farm links."),

  new SlashCommandBuilder()
    .setName("risk")
    .setDescription("Show risk and financial-advice reminders."),

  new SlashCommandBuilder()
    .setName("support")
    .setDescription("Show safe support routing."),

  new SlashCommandBuilder()
    .setName("serverinfo")
    .setDescription("Show basic server information."),

  new SlashCommandBuilder()
    .setName("userinfo")
    .setDescription("Show Discord user and member information.")
    .addUserOption((option) =>
      option.setName("user").setDescription("User to inspect").setRequired(false),
    ),

  new SlashCommandBuilder()
    .setName("ban")
    .setDescription("Ban a member from the server.")
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
    .addUserOption((option) =>
      option.setName("user").setDescription("Member to ban").setRequired(true),
    )
    .addStringOption((option) =>
      option.setName("reason").setDescription("Reason for the ban").setRequired(false),
    )
    .addIntegerOption((option) =>
      option
        .setName("delete_message_days")
        .setDescription("Delete recent messages from this user, 0-7 days")
        .setRequired(false)
        .setMinValue(0)
        .setMaxValue(7),
    ),

  new SlashCommandBuilder()
    .setName("unban")
    .setDescription("Remove a server ban by user ID.")
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
    .addStringOption((option) =>
      option.setName("user_id").setDescription("Discord user ID to unban").setRequired(true),
    )
    .addStringOption((option) =>
      option.setName("reason").setDescription("Reason for the unban").setRequired(false),
    ),

  new SlashCommandBuilder()
    .setName("kick")
    .setDescription("Kick a member from the server.")
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers)
    .addUserOption((option) =>
      option.setName("user").setDescription("Member to kick").setRequired(true),
    )
    .addStringOption((option) =>
      option.setName("reason").setDescription("Reason for the kick").setRequired(false),
    ),

  new SlashCommandBuilder()
    .setName("timeout")
    .setDescription("Temporarily mute a member.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption((option) =>
      option.setName("user").setDescription("Member to timeout").setRequired(true),
    )
    .addStringOption((option) =>
      option
        .setName("duration")
        .setDescription("Timeout duration, e.g. 30m, 2h, 7d")
        .setRequired(true),
    )
    .addStringOption((option) =>
      option.setName("reason").setDescription("Reason for the timeout").setRequired(false),
    ),

  new SlashCommandBuilder()
    .setName("untimeout")
    .setDescription("Remove a member timeout.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption((option) =>
      option.setName("user").setDescription("Member to restore").setRequired(true),
    )
    .addStringOption((option) =>
      option.setName("reason").setDescription("Reason for removing timeout").setRequired(false),
    ),

  new SlashCommandBuilder()
    .setName("purge")
    .setDescription("Delete recent messages in this channel.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
    .addIntegerOption((option) =>
      option
        .setName("amount")
        .setDescription("Number of recent messages to delete, 1-100")
        .setRequired(true)
        .setMinValue(1)
        .setMaxValue(100),
    )
    .addStringOption((option) =>
      option.setName("reason").setDescription("Reason for the purge").setRequired(false),
    ),

  new SlashCommandBuilder()
    .setName("warn")
    .setDescription("Record a member warning.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption((option) =>
      option.setName("user").setDescription("Member to warn").setRequired(true),
    )
    .addStringOption((option) =>
      option.setName("reason").setDescription("Warning reason").setRequired(true),
    ),

  new SlashCommandBuilder()
    .setName("warnings")
    .setDescription("List warnings for a member.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption((option) =>
      option.setName("user").setDescription("Member to inspect").setRequired(true),
    ),

  new SlashCommandBuilder()
    .setName("clear-warnings")
    .setDescription("Clear warnings for a member.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption((option) =>
      option.setName("user").setDescription("Member to clear").setRequired(true),
    ),
];

export const commandData = commandBuilders.map((builder) => builder.toJSON());

function formatReason(interaction, reason) {
  const suppliedReason = reason?.trim() || "No reason provided";
  return `${suppliedReason} | by ${interaction.user.tag} (${interaction.user.id})`;
}

async function reply(interaction, payload) {
  if (interaction.deferred || interaction.replied) {
    return interaction.editReply(payload);
  }
  return interaction.reply({ ...payload, ephemeral: payload.ephemeral ?? true });
}

function assertGuild(interaction) {
  if (!interaction.inGuild() || !interaction.guild) {
    throw new Error("This command only works inside a server.");
  }
}

function hasPermission(member, permission) {
  return member?.permissions?.has(permission) ?? false;
}

function requirePermission(interaction, permission, label) {
  if (!hasPermission(interaction.member, permission)) {
    throw new Error(`You need ${label} permission to use this command.`);
  }

  if (!interaction.appPermissions?.has(permission)) {
    throw new Error(`The bot needs ${label} permission to do that.`);
  }
}

async function fetchTargetMember(interaction, user) {
  try {
    return await interaction.guild.members.fetch(user.id);
  } catch {
    return null;
  }
}

async function assertCanActOnMember(interaction, targetUser, action) {
  const targetMember = await fetchTargetMember(interaction, targetUser);

  if (!targetMember) {
    return null;
  }

  if (targetMember.id === interaction.client.user.id) {
    throw new Error(`I cannot ${action} myself.`);
  }

  if (targetMember.id === interaction.user.id) {
    throw new Error(`You cannot ${action} yourself.`);
  }

  const actor = await interaction.guild.members.fetch(interaction.user.id);
  const botMember = await interaction.guild.members.fetchMe();

  if (targetMember.id === interaction.guild.ownerId) {
    throw new Error(`I cannot ${action} the server owner.`);
  }

  if (targetMember.roles.highest.comparePositionTo(botMember.roles.highest) >= 0) {
    throw new Error(`My highest role must be above ${targetUser.tag}'s highest role.`);
  }

  if (
    actor.id !== interaction.guild.ownerId &&
    targetMember.roles.highest.comparePositionTo(actor.roles.highest) >= 0
  ) {
    throw new Error(`Your highest role must be above ${targetUser.tag}'s highest role.`);
  }

  return targetMember;
}

async function logModerationAction(interaction, config, embed) {
  if (!config.modLogChannelId) {
    return;
  }

  try {
    const channel = await interaction.guild.channels.fetch(config.modLogChannelId);
    if (channel?.isTextBased()) {
      await channel.send({ embeds: [embed] });
    }
  } catch (error) {
    console.warn(`Could not write mod log: ${error.message}`);
  }
}

function actionEmbed({ interaction, title, target, reason, color = 0xe6b450 }) {
  return new EmbedBuilder()
    .setTitle(title)
    .setColor(color)
    .addFields(
      { name: "Target", value: `${target.tag ?? target.id} (${target.id})`, inline: false },
      { name: "Moderator", value: `${interaction.user.tag} (${interaction.user.id})`, inline: false },
      { name: "Reason", value: reason || "No reason provided", inline: false },
    )
    .setTimestamp(new Date());
}

export async function handleCommand(interaction, { store, config }) {
  if (!interaction.isChatInputCommand()) {
    return;
  }

  try {
    assertGuild(interaction);

    const { commandName } = interaction;

    if (commandName === "ping") {
      const latency = Date.now() - interaction.createdTimestamp;
      await reply(interaction, { content: `Pong. Latency: ${latency}ms.` });
      return;
    }

    if (commandName === "help") {
      await reply(interaction, { content: commandHelp() });
      return;
    }

    if (commandName === "roles") {
      await reply(interaction, {
        embeds: [buildRolePickerEmbed()],
        components: buildRoleComponents(),
      });
      return;
    }

    if (commandName === "faq") {
      await reply(interaction, {
        embeds: [
          routingEmbed(
            config,
            "Amoeba Farm FAQ",
            "Amoeba Farm is building a public price, oracle, and risk layer for standardized hardware and industrial inputs, starting with memory markets.",
          ).addFields(
            {
              name: "What should I do first?",
              value: "Read #rules-and-risk, pick roles in #roles, then choose a lane in #start-here.",
              inline: false,
            },
            {
              name: "Where is official state?",
              value: "The app, docs, Petri, and audit logs. Discord is for routing and discussion.",
              inline: false,
            },
            linkField("Docs", config.links.docs),
          ),
        ],
      });
      return;
    }

    if (commandName === "links" || commandName === "docs") {
      await reply(interaction, {
        embeds: [
          routingEmbed(
            config,
            "Canonical links",
            "Trust official links over DMs or random chat links.",
          ).addFields(
            linkField("App", config.links.app),
            linkField("Docs", config.links.docs),
            linkField("Markets", config.links.markets),
            linkField("Oracle/audit state", config.links.oracle),
            linkField("Bounties", config.links.bounties),
            linkField("Petri / CLI", config.links.petri),
            linkField("Risk docs", config.links.risk),
            linkField("Support", config.links.support),
          ),
        ],
      });
      return;
    }

    if (commandName === "market") {
      const marketKey = interaction.options.getString("market", true);
      const market = MARKET_COPY[marketKey] ?? MARKET_COPY.ramx;
      await reply(interaction, {
        embeds: [
          routingEmbed(config, `${market.label} market`, market.summary)
            .addFields(
              linkField("Market page", config.links.markets),
              linkField("Oracle/audit state", config.links.oracle),
              linkField("Risk docs", config.links.risk),
            ),
        ],
      });
      return;
    }

    if (commandName === "expiry") {
      const subcommand = interaction.options.getSubcommand();
      if (subcommand === "current") {
        await reply(interaction, {
          embeds: [
            routingEmbed(
              config,
              "Current monthly expiry",
              "Use the app for live expiry calendars, settlement windows, and current market status. Discord can explain the process, but it does not settle markets.",
            ).addFields(
              linkField("Markets", config.links.markets),
              linkField("Risk and settlement docs", config.links.risk),
            ),
          ],
        });
        return;
      }
    }

    if (commandName === "oracle") {
      const subcommand = interaction.options.getSubcommand();
      const isRecipe = subcommand === "recipe";
      await reply(interaction, {
        embeds: [
          routingEmbed(
            config,
            isRecipe ? "Oracle recipe" : "Oracle status",
            isRecipe
              ? "Read the methodology/recipe before treating any source discussion as protocol-relevant."
              : "Verify current oracle phase, source state, and finalized updates in the canonical audit/app surface.",
          ).addFields(
            linkField(isRecipe ? "Recipe/docs" : "Oracle/audit state", config.links.oracle),
            linkField("General docs", config.links.docs),
          ),
        ],
      });
      return;
    }

    if (commandName === "bounties") {
      const subcommand = interaction.options.getSubcommand();
      if (subcommand === "open") {
        await reply(interaction, {
          embeds: [
            routingEmbed(
              config,
              "Open bounties",
              "Use bounties for bounded source, challenge, documentation, or bug work. Chat can coordinate discussion, but official claims should use the app/Petri flow.",
            ).addFields(linkField("Bounty board", config.links.bounties)),
          ],
        });
        return;
      }
    }

    if (commandName === "bounty") {
      await reply(interaction, {
        embeds: [
          routingEmbed(
            config,
            "Open bounties",
            "Use bounties for bounded source, challenge, documentation, bug, or research work. Official task state lives outside Discord.",
          ).addFields(linkField("Bounty board", config.links.bounties)),
        ],
      });
      return;
    }

    if (commandName === "source") {
      const subcommand = interaction.options.getSubcommand();
      if (subcommand === "template") {
        await reply(interaction, { content: sourceTemplate() });
        return;
      }
    }

    if (commandName === "submit-source") {
      await reply(interaction, { content: sourceTemplate() });
      return;
    }

    if (commandName === "submit-update") {
      await reply(interaction, { content: updateTemplate() });
      return;
    }

    if (commandName === "challenge") {
      const subcommand = interaction.options.getSubcommand();
      if (subcommand === "template") {
        await reply(interaction, { content: challengeTemplate() });
        return;
      }
    }

    if (commandName === "petri") {
      const subcommand = interaction.options.getSubcommand();
      if (subcommand === "install") {
        await reply(interaction, {
          embeds: [
            routingEmbed(
              config,
              "Petri / CLI",
              "Petri is the operator/CLI lane. Start in the Petri docs or #petri-start-here before asking implementation questions in chat.",
            ).addFields(linkField("Petri docs", config.links.petri)),
          ],
        });
        return;
      }
    }

    if (commandName === "risk") {
      await reply(interaction, {
        embeds: [
          routingEmbed(
            config,
            "Risk reminder",
            "Amoeba Farm can explain mechanics and public data, but staff do not give personal trade advice. Verify max loss, max payout, settlement date, and oracle status before any decision.",
          ).addFields(linkField("Risk docs", config.links.risk)),
        ],
      });
      return;
    }

    if (commandName === "support") {
      await reply(interaction, {
        embeds: [
          routingEmbed(
            config,
            "Support",
            "Use official support surfaces only. Staff will never ask for a seed phrase, private key, or secret credential.",
          ).addFields(linkField("Support", config.links.support)),
        ],
      });
      return;
    }

    if (commandName === "serverinfo") {
      const guild = interaction.guild;
      const owner = await guild.fetchOwner();
      await reply(interaction, {
        embeds: [
          new EmbedBuilder()
            .setTitle(guild.name)
            .setColor(0x4fd8ff)
            .addFields(
              { name: "Members", value: String(guild.memberCount), inline: true },
              { name: "Owner", value: `${owner.user.tag}`, inline: true },
              { name: "Created", value: time(guild.createdAt, "D"), inline: true },
            ),
        ],
      });
      return;
    }

    if (commandName === "userinfo") {
      const user = interaction.options.getUser("user") ?? interaction.user;
      const member = await fetchTargetMember(interaction, user);
      await reply(interaction, {
        embeds: [
          new EmbedBuilder()
            .setTitle(user.tag)
            .setColor(0x4fd8ff)
            .setThumbnail(user.displayAvatarURL())
            .addFields(
              { name: "User ID", value: user.id, inline: false },
              { name: "Account created", value: time(user.createdAt, "D"), inline: true },
              {
                name: "Joined server",
                value: member?.joinedAt ? time(member.joinedAt, "D") : "Not in server",
                inline: true,
              },
            ),
        ],
      });
      return;
    }

    if (commandName === "ban") {
      requirePermission(interaction, PermissionFlagsBits.BanMembers, "Ban Members");
      const user = interaction.options.getUser("user", true);
      const reason = interaction.options.getString("reason") || "";
      const deleteMessageDays = interaction.options.getInteger("delete_message_days") ?? 0;
      await assertCanActOnMember(interaction, user, "ban");
      await interaction.guild.members.ban(user, {
        deleteMessageSeconds: deleteMessageDays * 24 * 60 * 60,
        reason: formatReason(interaction, reason),
      });

      const embed = actionEmbed({ interaction, title: "Member banned", target: user, reason });
      await logModerationAction(interaction, config, embed);
      await reply(interaction, { content: `Banned ${user.tag}.` });
      return;
    }

    if (commandName === "unban") {
      requirePermission(interaction, PermissionFlagsBits.BanMembers, "Ban Members");
      const userId = interaction.options.getString("user_id", true).trim();
      const reason = interaction.options.getString("reason") || "";
      await interaction.guild.bans.remove(userId, formatReason(interaction, reason));

      const embed = actionEmbed({
        interaction,
        title: "Member unbanned",
        target: { id: userId, tag: userId },
        reason,
        color: 0x57f287,
      });
      await logModerationAction(interaction, config, embed);
      await reply(interaction, { content: `Unbanned user ID ${userId}.` });
      return;
    }

    if (commandName === "kick") {
      requirePermission(interaction, PermissionFlagsBits.KickMembers, "Kick Members");
      const user = interaction.options.getUser("user", true);
      const reason = interaction.options.getString("reason") || "";
      const targetMember = await assertCanActOnMember(interaction, user, "kick");
      if (!targetMember?.kickable) {
        throw new Error(`I cannot kick ${user.tag}. Check role hierarchy and permissions.`);
      }
      await targetMember.kick(formatReason(interaction, reason));

      const embed = actionEmbed({ interaction, title: "Member kicked", target: user, reason });
      await logModerationAction(interaction, config, embed);
      await reply(interaction, { content: `Kicked ${user.tag}.` });
      return;
    }

    if (commandName === "timeout") {
      requirePermission(interaction, PermissionFlagsBits.ModerateMembers, "Moderate Members");
      const user = interaction.options.getUser("user", true);
      const duration = interaction.options.getString("duration", true);
      const reason = interaction.options.getString("reason") || "";
      const targetMember = await assertCanActOnMember(interaction, user, "timeout");
      if (!targetMember?.moderatable) {
        throw new Error(`I cannot timeout ${user.tag}. Check role hierarchy and permissions.`);
      }
      const ms = parseDuration(duration);
      await targetMember.timeout(ms, formatReason(interaction, reason));

      const embed = actionEmbed({
        interaction,
        title: `Member timed out for ${duration}`,
        target: user,
        reason,
      });
      await logModerationAction(interaction, config, embed);
      await reply(interaction, { content: `Timed out ${user.tag} for ${duration}.` });
      return;
    }

    if (commandName === "untimeout") {
      requirePermission(interaction, PermissionFlagsBits.ModerateMembers, "Moderate Members");
      const user = interaction.options.getUser("user", true);
      const reason = interaction.options.getString("reason") || "";
      const targetMember = await assertCanActOnMember(interaction, user, "untimeout");
      if (!targetMember?.moderatable) {
        throw new Error(`I cannot remove timeout for ${user.tag}. Check role hierarchy and permissions.`);
      }
      await targetMember.timeout(null, formatReason(interaction, reason));

      const embed = actionEmbed({
        interaction,
        title: "Member timeout removed",
        target: user,
        reason,
        color: 0x57f287,
      });
      await logModerationAction(interaction, config, embed);
      await reply(interaction, { content: `Removed timeout for ${user.tag}.` });
      return;
    }

    if (commandName === "purge") {
      requirePermission(interaction, PermissionFlagsBits.ManageMessages, "Manage Messages");
      const amount = interaction.options.getInteger("amount", true);
      const reason = interaction.options.getString("reason") || "";
      const channel = interaction.channel;
      if (!channel || channel.type === ChannelType.DM || !channel.isTextBased() || !channel.bulkDelete) {
        throw new Error("This channel does not support bulk message deletion.");
      }

      await interaction.deferReply({ ephemeral: true });
      const messages = await channel.messages.fetch({ limit: amount });
      const deleted = await channel.bulkDelete(messages, true);

      const embed = new EmbedBuilder()
        .setTitle("Messages purged")
        .setColor(0xe6b450)
        .addFields(
          { name: "Channel", value: `${channel}`, inline: true },
          { name: "Deleted", value: String(deleted.size), inline: true },
          { name: "Moderator", value: `${interaction.user.tag} (${interaction.user.id})`, inline: false },
          { name: "Reason", value: reason || "No reason provided", inline: false },
        )
        .setTimestamp(new Date());
      await logModerationAction(interaction, config, embed);
      await reply(interaction, { content: `Deleted ${deleted.size} recent message(s).` });
      return;
    }

    if (commandName === "warn") {
      requirePermission(interaction, PermissionFlagsBits.ModerateMembers, "Moderate Members");
      const user = interaction.options.getUser("user", true);
      const reason = interaction.options.getString("reason", true);
      await assertCanActOnMember(interaction, user, "warn");
      const warning = await store.addWarning({
        guildId: interaction.guild.id,
        userId: user.id,
        moderatorId: interaction.user.id,
        reason,
      });

      const embed = actionEmbed({
        interaction,
        title: "Member warned",
        target: user,
        reason: `${reason}\nWarning ID: ${warning.id}`,
      });
      await logModerationAction(interaction, config, embed);
      await reply(interaction, { content: `Warned ${user.tag}. Warning ID: ${warning.id}.` });
      return;
    }

    if (commandName === "warnings") {
      requirePermission(interaction, PermissionFlagsBits.ModerateMembers, "Moderate Members");
      const user = interaction.options.getUser("user", true);
      const warnings = await store.listWarnings({ guildId: interaction.guild.id, userId: user.id });
      const content = warnings.length
        ? warnings
            .slice(-10)
            .map((warning, index) => {
              return `${index + 1}. ${warning.reason} - <@${warning.moderatorId}> on ${warning.createdAt}`;
            })
            .join("\n")
        : "No warnings recorded.";
      await reply(interaction, { content: `${user.tag}: ${content}` });
      return;
    }

    if (commandName === "clear-warnings") {
      requirePermission(interaction, PermissionFlagsBits.ModerateMembers, "Moderate Members");
      const user = interaction.options.getUser("user", true);
      const count = await store.clearWarnings({ guildId: interaction.guild.id, userId: user.id });
      await reply(interaction, { content: `Cleared ${count} warning(s) for ${user.tag}.` });
      return;
    }

    await reply(interaction, { content: "Unknown command." });
  } catch (error) {
    console.error(error);
    await reply(interaction, { content: `Command failed: ${error.message}` });
  }
}
