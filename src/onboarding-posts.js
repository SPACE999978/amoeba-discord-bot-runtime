import path from "node:path";

import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
} from "discord.js";

export const onboardingMarkerPrefix = "Amoeba onboarding";

export const verifiedRole = {
  key: "verified",
  name: "Verified",
  color: 0x57f287,
};

export const selfSelectRoles = [
  {
    key: "trader",
    name: "Trader",
    label: "Trader",
    description: "Market direction, options, and risk.",
    color: 0x4fd8ff,
  },
  {
    key: "oracle",
    name: "Oracle Contributor",
    label: "Oracle",
    description: "Sources, updates, challenges, and bounties.",
    color: 0x57f287,
  },
  {
    key: "builder",
    name: "Builder / Dev",
    label: "Builder",
    description: "Code, agents, CLI, dashboards, and infrastructure.",
    color: 0xf5b84b,
  },
  {
    key: "researcher",
    name: "Researcher",
    label: "Researcher",
    description: "Memory, hardware, supply chains, and pricing research.",
    color: 0x8bd3ff,
  },
  {
    key: "industrial",
    name: "Industrial / Procurement",
    label: "Industrial",
    description: "Sourcing, capacity, procurement, and future output.",
    color: 0xe6b450,
  },
  {
    key: "announcements",
    name: "Announcements",
    label: "Announcements",
    description: "Official updates without extra noise.",
    color: 0xffffff,
  },
];

export const onboardingPosts = [
  {
    id: "verify",
    channel: "verify",
    showBanner: true,
    title: "Verify to Enter",
    description:
      "Welcome to Amoeba Farm. This quick check keeps spam down and confirms that new users know where official information lives.",
    fields: [
      {
        name: "Before You Click",
        value:
          "By verifying, you confirm that you will follow `#rules-and-risk`, use `#official-links` for canonical links, and never share seed phrases, private keys, wallet recovery information, or secret credentials.",
      },
      {
        name: "After Verification",
        value:
          "You will receive the `Verified` role and can participate in public discussion channels. Then head to `#roles` to choose your lane.",
      },
    ],
    showVerifyButton: true,
  },
  {
    id: "welcome",
    channel: "welcome",
    showBanner: true,
    title: "Welcome to Amoeba Farm",
    description:
      "Amoeba Farm is building a public price, oracle, and risk layer for standardized hardware and industrial inputs. The first focus is memory markets like RAMX and NANDX, where prices are fragmented, slow, and hard to hedge.",
    fields: [
      {
        name: "Start Here",
        value:
          "1. Read `#rules-and-risk`.\n2. Pick roles in `#roles`.\n3. Read `#faq` if you are new.\n4. Use `#general` for broad discussion.\n5. Use `#market-chat`, `#oracle-start-here`, or `#petri-start-here` when your question has a lane.",
      },
      {
        name: "Canonical State",
        value:
          "Discord routes people and discussion. Official market, oracle, bounty, and settlement state lives in the app, docs, Petri, and audit logs.",
      },
    ],
  },
  {
    id: "rules-and-risk",
    channel: "rules-and-risk",
    showBanner: true,
    title: "Rules and Risk",
    description:
      "Keep the server readable, evidence-first, and safe. These rules apply everywhere in Amoeba Farm.",
    fields: [
      {
        name: "Server Rules",
        value:
          "1. No spam, scams, impersonation, fake links, or pump groups.\n2. No harassment, threats, or dogpiles over trades, challenges, or source disputes.\n3. No fake source data, edited screenshots, fabricated evidence, or misleading claims.\n4. Use the correct channel so new users can find the right lane.",
      },
      {
        name: "Risk Framing",
        value:
          "No one here gives personal financial advice. Do not present market direction, payouts, vaults, or oracle outcomes as certain. Verify max loss, max payout, settlement date, and oracle status in the canonical app/docs before making decisions.",
      },
      {
        name: "Security",
        value:
          "Admins and mods will never ask for seed phrases, private keys, wallet recovery information, full credentials, or secret API keys.",
      },
    ],
  },
  {
    id: "roles",
    channel: "roles",
    title: "Choose Your Roles",
    description:
      "Pick the lanes you actually want to follow. Roles are for routing, not status. Use the buttons below to add or remove a role.",
    fields: [
      {
        name: "Available Roles",
        value: selfSelectRoles
          .map((role) => `- **${role.name}** - ${role.description}`)
          .join("\n"),
      },
    ],
    showRoleButtons: true,
  },
  {
    id: "start-here",
    channel: "start-here",
    showBanner: true,
    title: "Amoeba Farm Discord Guide",
    description:
      "This Discord is a routing layer. New people should immediately know whether they are here to trade, research, submit data, challenge bad data, use the CLI, or follow announcements.",
    fields: [
      {
        name: "Choose Your Lane",
        value:
          "- **Markets** - RAMX, NANDX, SHELFX, expiries, capped options, settlement.\n- **Oracle Lab** - source proposals, bounties, challenges, evidence.\n- **Petri / Dev** - CLI, TUI, API/MCP, bug reports.\n- **Research** - industrial thesis, supply chains, public data, market structure.\n- **Support** - account, wallet, trading, oracle submission, or Petri issues.",
      },
      {
        name: "Quick Path",
        value:
          "`#rules-and-risk` -> `#roles` -> `#faq` -> `#official-links` -> the channel that matches your lane.",
      },
    ],
  },
  {
    id: "announcements",
    channel: "announcements",
    title: "Official Updates Only",
    description:
      "This channel is for launch updates, product releases, contract changes, documentation changes, market events, and security notices.",
    fields: [
      {
        name: "Posting Policy",
        value:
          "No discussion, casual market commentary, or personal trade advice here. Use public channels for conversation.",
      },
      {
        name: "Canonical Reminder",
        value:
          "Announcements help you notice changes. The app, docs, Petri, and audit logs remain the source of truth for protocol and market state.",
      },
    ],
  },
  {
    id: "faq",
    channel: "faq",
    title: "FAQ",
    description:
      "Short answers for the questions new Amoeba Farm users ask most often.",
    fields: [
      {
        name: "What is Amoeba Farm?",
        value:
          "A public price, oracle, and risk layer for standardized hardware and industrial inputs, starting with memory markets.",
      },
      {
        name: "What are RAMX and NANDX?",
        value:
          "RAMX and NANDX are memory-market surfaces for discussing and tracking standardized RAM and NAND exposure. Use the app and docs for live specs, expiries, and settlement state.",
      },
      {
        name: "What is the oracle?",
        value:
          "The oracle turns reproducible public source evidence into structured market state. Discord discussion is not official unless it links to the app/Petri submission, challenge, or audit object.",
      },
      {
        name: "What is Petri?",
        value:
          "Petri is the CLI/operator lane for builders, agents, source workflows, and technical support.",
      },
    ],
  },
  {
    id: "official-links",
    channel: "official-links",
    title: "Official Links",
    description:
      "Use links from this channel instead of DMs, random chat links, or screenshots. If a link is not here, treat it as unverified.",
    fields: [
      { name: "App", value: "{app}" },
      { name: "Markets", value: "{markets}" },
      { name: "Docs / GitBook", value: "{docs}" },
      { name: "Oracle / Audit State", value: "{oracle}" },
      { name: "Bounties", value: "{bounties}" },
      { name: "Petri / CLI", value: "{petri}" },
      { name: "Risk Docs", value: "{risk}" },
      { name: "Support", value: "{support}" },
    ],
  },
  {
    id: "support-readme",
    channel: "support-readme",
    title: "Support",
    description:
      "Use official support surfaces for account, wallet, trading, oracle submission, Petri, bug, or docs issues.",
    fields: [
      {
        name: "Where To Ask",
        value:
          "Use `#support-tickets` for structured help. Use `#questions` if you are unsure where your issue belongs.",
      },
      {
        name: "Do Not Share",
        value:
          "Never post seed phrases, private keys, wallet recovery information, full credentials, secret API keys, or private account data in public.",
      },
      {
        name: "Official Support Link",
        value: "{support}",
      },
    ],
  },
  {
    id: "scam-warning",
    channel: "scam-warning",
    showBanner: true,
    title: "Scam Warning",
    description:
      "Admins and mods will never DM first to ask for money, seed phrases, private keys, wallet recovery information, or secret credentials.",
    fields: [
      {
        name: "Safe Link Rule",
        value:
          "Do not connect your wallet through links sent by DMs or random users. Use only `#official-links` and the canonical app/docs.",
      },
      {
        name: "If Something Feels Off",
        value:
          "Stop, do not sign anything, do not share credentials, and ask in `#support-readme` or `#questions`.",
      },
    ],
  },
  {
    id: "bot-commands",
    channel: "bot-commands",
    title: "Bot Commands",
    description:
      "Amoeba Bot routes users to the right surface and provides templates. Bot replies are helpful routing, not protocol state.",
    fields: [
      {
        name: "Public Routing",
        value:
          "`/help` - show commands\n`/roles` - open the role picker\n`/faq` - show basic project answers\n`/links` or `/docs` - show canonical links\n`/market` - route to RAMX, NANDX, or SHELFX\n`/expiry current` - route to the current expiry surface\n`/risk` - show risk reminders\n`/support` - show safe support routing",
      },
      {
        name: "Oracle / Petri",
        value:
          "`/oracle status` - route to oracle status\n`/oracle recipe` - route to methodology\n`/bounties open` - route to open tasks\n`/source template` - source proposal template\n`/submit-source` - source submission help\n`/submit-update` - update submission help\n`/challenge template` - challenge template\n`/petri install` - Petri / CLI starting points",
      },
    ],
  },
  {
    id: "market-chat",
    channel: "market-chat",
    title: "Market Talk",
    description:
      "Discuss RAMX, NANDX, SHELFX, memory pricing, hardware supply chains, and macro hardware markets here.",
    fields: [
      {
        name: "Allowed",
        value:
          "Public data, market structure, product mechanics, risk scenarios, and clearly framed opinions.",
      },
      {
        name: "Not Allowed",
        value:
          "Personalized financial advice, manipulation, guaranteed-return framing, coordinated pump groups, or fake data.",
      },
    ],
  },
  {
    id: "ramx",
    channel: "ramx",
    title: "RAMX",
    description:
      "RAMX is the memory-market lane for RAM benchmark exposure, current/lead expiries, public data, and oracle-backed settlement discussion.",
    fields: [
      { name: "Live Market State", value: "{markets}" },
      { name: "Oracle / Audit State", value: "{oracle}" },
      { name: "Risk Docs", value: "{risk}" },
    ],
  },
  {
    id: "nandx",
    channel: "nandx",
    title: "NANDX",
    description:
      "NANDX is the memory-market lane for NAND benchmark exposure, current/lead expiries, public data, and oracle-backed settlement discussion.",
    fields: [
      { name: "Live Market State", value: "{markets}" },
      { name: "Oracle / Audit State", value: "{oracle}" },
      { name: "Risk Docs", value: "{risk}" },
    ],
  },
  {
    id: "shelfx",
    channel: "shelfx",
    title: "SHELFX",
    description:
      "SHELFX is the broader hardware/input basket discussion lane. Keep physical-inventory and warehouse-claim discussion future-facing unless official docs say otherwise.",
    fields: [
      { name: "Live Market State", value: "{markets}" },
      { name: "Docs", value: "{docs}" },
      { name: "Risk Docs", value: "{risk}" },
    ],
  },
  {
    id: "monthly-expiries",
    channel: "monthly-expiries",
    title: "Monthly Expiries",
    description:
      "Use this channel to understand expiry calendars, settlement windows, challenge/dispute windows, and month-end process.",
    fields: [
      {
        name: "Rule",
        value:
          "Do not treat informal Discord countdowns as final. Current expiry state and settlement status live in the canonical app/docs/audit surfaces.",
      },
      { name: "Markets", value: "{markets}" },
    ],
  },
  {
    id: "risk-and-payoffs",
    channel: "risk-and-payoffs",
    title: "Risk and Payoffs",
    description:
      "Educational discussion for capped options, spreads, ticket mechanics, settlement risk, and what can go wrong.",
    fields: [
      {
        name: "Fixed-Risk Language",
        value:
          "Fixed max loss does not mean risk-free. Always verify max loss, max payout, collateralization, settlement date, and oracle state before making decisions.",
      },
      { name: "Risk Docs", value: "{risk}" },
    ],
  },
  {
    id: "oracle-start-here",
    channel: "oracle-start-here",
    title: "Oracle Lab Start Here",
    description:
      "This is the lane for source proposals, updates, challenges, evidence standards, and bounties.",
    fields: [
      {
        name: "How To Work",
        value:
          "Use reproducible links, timestamps, archive links where useful, clear source definitions, and bounded claims. A Discord post is not official unless it links to an app/Petri submission, challenge, or audit ID.",
      },
      {
        name: "Common Paths",
        value:
          "`#source-proposals` for new sources, `#source-challenges` for disputes, `#game-updates` for source-local updates, `#bounty-board` for tasks, and `#evidence-standards` for what counts.",
      },
    ],
  },
  {
    id: "bounty-board",
    channel: "bounty-board",
    title: "Bounty Board",
    description:
      "Bounties are bounded tasks for source work, challenges, docs, bugs, or research. Chat can coordinate, but official bounty state lives outside Discord.",
    fields: [
      { name: "Open Tasks", value: "{bounties}" },
      {
        name: "Template",
        value:
          "Use clear scope, evidence, expected output, deadline, reward/status, and official task ID when available.",
      },
    ],
  },
  {
    id: "evidence-standards",
    channel: "evidence-standards",
    title: "Evidence Standards",
    description:
      "Good oracle evidence is reproducible, timestamped, source-specific, and mapped to the right market bucket/spec.",
    fields: [
      {
        name: "Strong Evidence",
        value:
          "Live links, archive links, API references, timestamps, source definitions, bucket/spec matching, and clear units.",
      },
      {
        name: "Weak Evidence",
        value:
          "Uncontextualized screenshots, edited images, vague anecdotes, duplicates without provenance, and claims that cannot be reproduced.",
      },
    ],
  },
  {
    id: "petri-start-here",
    channel: "petri-start-here",
    title: "Petri / Dev Start Here",
    description:
      "Petri is the CLI/operator lane for public workflows, source work, technical support, and builder-facing automation.",
    fields: [
      { name: "Petri Docs", value: "{petri}" },
      {
        name: "Safety",
        value:
          "Redact logs before posting. Do not share tokens, private keys, seed phrases, secret env vars, keypair JSON, or account credentials.",
      },
    ],
  },
];

export function onboardingBannerPath(rootDir) {
  return path.resolve(rootDir, "assets/amoeba-onboarding-banner.png");
}

export function onboardingMarker(id) {
  return `${onboardingMarkerPrefix}:${id}`;
}

export function roleCustomId(roleKey) {
  return `amoeba-role:${roleKey}`;
}

export function verificationCustomId() {
  return "amoeba-verify";
}

export function replaceLinkPlaceholders(value, config) {
  return String(value).replace(/\{([a-z]+)\}/g, (_match, key) => {
    return config.links?.[key] || config.links?.app || "Use #official-links for the current canonical destination.";
  });
}

export function buildRoleComponents() {
  const buttons = selfSelectRoles.map((role) =>
    new ButtonBuilder()
      .setCustomId(roleCustomId(role.key))
      .setLabel(role.label)
      .setStyle(ButtonStyle.Secondary),
  );

  const rows = [];
  for (let index = 0; index < buttons.length; index += 5) {
    rows.push(new ActionRowBuilder().addComponents(buttons.slice(index, index + 5)));
  }
  return rows;
}

export function buildVerificationComponents() {
  return [
    new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(verificationCustomId())
        .setLabel("Verify")
        .setStyle(ButtonStyle.Success),
    ),
  ];
}

export function buildRolePickerEmbed() {
  return new EmbedBuilder()
    .setTitle("Choose Your Amoeba Farm Roles")
    .setDescription("Use the buttons to add or remove self-select roles. Roles route discussion; they are not status.")
    .setColor(0x4fd8ff)
    .addFields({
      name: "Roles",
      value: selfSelectRoles.map((role) => `**${role.name}** - ${role.description}`).join("\n"),
    });
}

export function buildOnboardingEmbed(post, config, imageUrl = null) {
  const embed = new EmbedBuilder()
    .setTitle(post.title)
    .setDescription(replaceLinkPlaceholders(post.description, config))
    .setColor(0x4fd8ff)
    .setFooter({
      text: `${onboardingMarker(post.id)} | Discord routes discussion; app/docs/audit logs are canonical.`,
    });

  if (post.fields?.length) {
    embed.addFields(
      post.fields.map((field) => ({
        name: field.name,
        value: replaceLinkPlaceholders(field.value, config),
        inline: Boolean(field.inline),
      })),
    );
  }

  if (imageUrl) {
    embed.setImage(imageUrl);
  }

  return embed;
}

export function buildOnboardingPayload(post, config, options = {}) {
  const embeds = [buildOnboardingEmbed(post, config, options.imageUrl)];
  const payload = {
    embeds,
    components: post.showRoleButtons
      ? buildRoleComponents()
      : post.showVerifyButton
        ? buildVerificationComponents()
        : [],
    allowedMentions: { parse: [] },
  };

  return payload;
}

export function serializedOnboardingPayload(post, config) {
  const payload = buildOnboardingPayload(post, config);
  return JSON.stringify({
    embeds: payload.embeds.map((embed) => {
      const data = embed.toJSON();
      delete data.image;
      return data;
    }),
    components: payload.components.map((row) => row.toJSON()),
  });
}

export async function handleRoleButtonInteraction(interaction) {
  if (!interaction.isButton()) {
    return false;
  }

  if (interaction.customId === verificationCustomId()) {
    if (!interaction.inGuild() || !interaction.guild) {
      await interaction.reply({ content: "Verification only works inside the Amoeba Farm server.", ephemeral: true });
      return true;
    }

    await interaction.guild.roles.fetch();
    const role = interaction.guild.roles.cache.find((candidate) => candidate.name === verifiedRole.name);

    if (!role) {
      await interaction.reply({
        content: "The Verified role is not available yet. Staff can rerun the onboarding apply script.",
        ephemeral: true,
      });
      return true;
    }

    const member = await interaction.guild.members.fetch(interaction.user.id);

    if (member.roles.cache.has(role.id)) {
      await interaction.reply({ content: "You are already verified. Head to #roles to choose your lane.", ephemeral: true });
      return true;
    }

    await member.roles.add(role, "Amoeba Farm verification button");
    await interaction.reply({ content: "Verified. Welcome in. Head to #roles to choose your lane.", ephemeral: true });
    return true;
  }

  if (!interaction.customId.startsWith("amoeba-role:")) {
    return false;
  }

  if (!interaction.inGuild() || !interaction.guild) {
    await interaction.reply({ content: "Role selection only works inside the Amoeba Farm server.", ephemeral: true });
    return true;
  }

  const roleKey = interaction.customId.slice("amoeba-role:".length);
  const roleDefinition = selfSelectRoles.find((role) => role.key === roleKey);

  if (!roleDefinition) {
    await interaction.reply({ content: "That role button is no longer configured.", ephemeral: true });
    return true;
  }

  await interaction.guild.roles.fetch();
  const role = interaction.guild.roles.cache.find((candidate) => candidate.name === roleDefinition.name);

  if (!role) {
    await interaction.reply({
      content: `The ${roleDefinition.name} role is not available yet. Staff can rerun the onboarding apply script.`,
      ephemeral: true,
    });
    return true;
  }

  const member = await interaction.guild.members.fetch(interaction.user.id);

  if (member.roles.cache.has(role.id)) {
    await member.roles.remove(role, "Amoeba Farm self-select role button");
    await interaction.reply({ content: `Removed ${role.name}.`, ephemeral: true });
  } else {
    await member.roles.add(role, "Amoeba Farm self-select role button");
    await interaction.reply({ content: `Added ${role.name}.`, ephemeral: true });
  }

  return true;
}
