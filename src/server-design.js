import { ChannelType, PermissionFlagsBits } from "discord.js";

export const channelTopics = {
  verify: "First stop for new users. Verify before posting in public discussion channels.",
  welcome: "Start here. Read the project overview and choose your lane.",
  "rules-and-risk": "Required rules, risk framing, and scam warnings.",
  roles: "Self-select roles for markets, oracle work, Petri/dev, research, procurement, and announcements.",
  "official-links": "Canonical links only. Trust this channel over random DMs.",
  "scam-warning": "Security reminders. Staff will never ask for seed phrases, private keys, or secret credentials.",
  "start-here": "Choose a lane: markets, oracle lab, Petri/dev, research, or announcements only.",
  faq: "Short answers for the questions new Amoeba Farm users ask most often.",
  "bot-commands": "Amoeba Bot commands for help, links, roles, oracle templates, Petri, and support routing.",
  announcements: "Official Amoeba Farm updates. Team-only posting.",
  "market-launches": "New markets, expiries, auctions, settlement windows, and launch notices.",
  "oracle-status": "Oracle phase/status updates and links to canonical audit state.",
  "release-notes": "App, Petri, docs, and bot release notes.",
  "known-issues": "Current product, market, oracle, and support issues with official status.",
  general: "General Amoeba Farm discussion. Keep protocol claims in the right channels.",
  questions: "Ask where to go, what something means, or how to use the public surfaces.",
  "market-chat": "General market discussion. No financial advice or manipulation.",
  "hardware-price-chat": "Hardware/input price observations that are not necessarily oracle submissions.",
  ramx: "RAMX-specific discussion, docs, and market context.",
  nandx: "NANDX-specific discussion, docs, and market context.",
  shelfx: "SHELFX/composite basket discussion.",
  "monthly-expiries": "Expiry calendar, settlement windows, and month-end process.",
  "risk-and-payoffs": "Educational discussion of capped options, spreads, tickets, and settlement risk.",
  "oracle-start-here": "Start here for source proposals, updates, challenges, and bounties.",
  "scramble-calendar": "Placement, challenge, evidence, and freeze schedule.",
  "bounty-board": "Open and completed oracle tasks. Bot-fed when available.",
  "source-proposals": "Structured source proposal forum. Not official unless linked to app/Petri ID.",
  "source-challenges": "Structured source challenge forum. Evidence required.",
  "game-updates": "Source-local update claim discussion.",
  "evidence-standards": "What counts as useful oracle evidence.",
  "audit-log-feed": "Canonical audit event links. Read-only.",
  "petri-start-here": "What Petri is and how to begin.",
  "petri-help": "CLI/TUI help for public users.",
  "petri-releases": "Petri release notes.",
  "api-and-mcp": "Public API/MCP and agent workflow discussion.",
  "bug-reports": "Structured bug reports.",
  "feature-requests": "Feature requests and UX improvements.",
  "research-library": "Curated reading and project thesis material.",
  "industrial-thesis": "Long-form thesis discussion.",
  "agentic-procurement": "Planning, procurement, capacity contracts, and future output discussion.",
  "warehouse-claims-roadmap": "Research and roadmap discussion for future warehouse-backed claims.",
  "support-readme": "How to get help safely.",
  "support-tickets": "User support threads/tickets.",
  "mod-log": "Private moderation action log.",
  "mod-chat": "Private moderator coordination.",
  "support-triage": "Private support triage.",
  "incident-room": "Private incident response room.",
  "launch-war-room": "Private launch coordination.",
  "oracle-ops-private": "Private oracle operations coordination.",
  "docs-queue": "Private docs and pinning queue.",
};

export const categoryAliases = {
  "🧭 START HERE": ["START HERE"],
  "📢 OFFICIAL": ["OFFICIAL"],
  "💬 PUBLIC": ["COMMUNITY"],
  "📈 MARKETS": ["PRODUCTS"],
  "🧫 ORACLE LAB": ["MARKET / ORACLE"],
  "💻 PETRI / DEV": ["BUILD"],
  "🔒 TEAM": ["STAFF ONLY"],
};

export const channelAliases = {
  verify: ["verification"],
  "rules-and-risk": ["rules"],
  roles: ["role-picker"],
  "official-links": ["press-and-links", "links"],
  "scam-warning": ["scam-warnings", "security-warning", "security-warnings"],
  "start-here": ["what-is-amoeba-farm", "how-it-works"],
  faq: ["how-it-works"],
  "bot-commands": ["commands"],
  "release-notes": ["changelog"],
  "market-launches": ["roadmap"],
  questions: ["ask-questions"],
  "market-chat": ["price-talk"],
  "hardware-price-chat": ["grades-and-baskets"],
  "monthly-expiries": ["monthlies"],
  "risk-and-payoffs": ["settlement-and-disputes"],
  "oracle-start-here": ["oracle-methodology", "market-overview"],
  "petri-releases": ["dev-log"],
  "mod-chat": ["staff"],
  "launch-war-room": ["launch-plan"],
  "oracle-ops-private": ["internal-research"],
};

const text = ChannelType.GuildText;
const forum = ChannelType.GuildForum;

export const serverDesign = [
  {
    name: "🧭 START HERE",
    channels: [
      { name: "verify", type: text, readOnly: true },
      { name: "welcome", type: text },
      { name: "rules-and-risk", type: text, readOnly: true },
      { name: "roles", type: text, readOnly: true },
      { name: "official-links", type: text, readOnly: true },
      { name: "scam-warning", type: text, readOnly: true },
      { name: "start-here", type: text },
      { name: "faq", type: text },
      { name: "bot-commands", type: text, readOnly: true },
    ],
  },
  {
    name: "📢 OFFICIAL",
    channels: [
      { name: "announcements", type: text, readOnly: true },
      { name: "market-launches", type: text, readOnly: true },
      { name: "oracle-status", type: text, readOnly: true },
      { name: "release-notes", type: text, readOnly: true },
      { name: "known-issues", type: text, readOnly: true },
    ],
  },
  {
    name: "💬 PUBLIC",
    channels: [
      { name: "general", type: text },
      { name: "questions", type: text },
      { name: "market-chat", type: text },
      { name: "hardware-price-chat", type: text },
    ],
  },
  {
    name: "📈 MARKETS",
    channels: [
      { name: "ramx", type: text },
      { name: "nandx", type: text },
      { name: "shelfx", type: text },
      { name: "monthly-expiries", type: text },
      { name: "risk-and-payoffs", type: text },
    ],
  },
  {
    name: "🧫 ORACLE LAB",
    channels: [
      { name: "oracle-start-here", type: text },
      { name: "scramble-calendar", type: text },
      { name: "bounty-board", type: text, readOnly: true },
      { name: "source-proposals", type: forum },
      { name: "source-challenges", type: forum },
      { name: "game-updates", type: forum },
      { name: "evidence-standards", type: text },
      { name: "audit-log-feed", type: text, readOnly: true },
    ],
  },
  {
    name: "💻 PETRI / DEV",
    channels: [
      { name: "petri-start-here", type: text },
      { name: "petri-help", type: text },
      { name: "petri-releases", type: text, readOnly: true },
      { name: "api-and-mcp", type: text },
      { name: "bug-reports", type: forum },
      { name: "feature-requests", type: forum },
    ],
  },
  {
    name: "🏭 RESEARCH / PHYSICAL ROADMAP",
    channels: [
      { name: "research-library", type: text },
      { name: "industrial-thesis", type: text },
      { name: "agentic-procurement", type: text },
      { name: "warehouse-claims-roadmap", type: text },
    ],
  },
  {
    name: "🛟 SUPPORT",
    channels: [
      { name: "support-readme", type: text },
      { name: "support-tickets", type: forum },
    ],
  },
  {
    name: "🔒 TEAM",
    private: true,
    channels: [
      { name: "mod-log", type: text, readOnly: true },
      { name: "mod-chat", type: text },
      { name: "support-triage", type: text },
      { name: "incident-room", type: text },
      { name: "launch-war-room", type: text },
      { name: "oracle-ops-private", type: text },
      { name: "docs-queue", type: text },
    ],
  },
];

export function channelPermissionOverwrites(guild, channel, botId) {
  const overwrites = [];

  if (channel.readOnly) {
    overwrites.push({
      id: guild.roles.everyone.id,
      deny: [PermissionFlagsBits.SendMessages],
    });
  }

  if (channel.readOnly && botId) {
    overwrites.push({
      id: botId,
      allow: [
        PermissionFlagsBits.ViewChannel,
        PermissionFlagsBits.SendMessages,
        PermissionFlagsBits.ReadMessageHistory,
      ],
    });
  }

  return overwrites;
}

export function categoryPermissionOverwrites(guild, category, botId) {
  if (!category.private) {
    return [];
  }

  const overwrites = [
    {
      id: guild.roles.everyone.id,
      deny: [PermissionFlagsBits.ViewChannel],
    },
  ];

  if (botId) {
    overwrites.push({
      id: botId,
      allow: [
        PermissionFlagsBits.ViewChannel,
        PermissionFlagsBits.SendMessages,
        PermissionFlagsBits.ReadMessageHistory,
      ],
    });
  }

  return overwrites;
}
