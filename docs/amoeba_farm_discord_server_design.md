# Amoeba Farm Discord Server Design

**Version:** 0.1  
**Purpose:** Implementation handoff for building a public Discord server around Amoeba Farm.  
**Primary launch context:** synthetic market + oracle/community phase.  
**Longer arc:** synthetic attention layer -> oracle labor layer -> standardized physical output / inventory-claim layer.  

---

## 0. Executive Summary

Amoeba Farm's Discord should not be designed as a generic crypto community, meme room, or founder-centered fan club. It should be designed as a **routing layer** for four kinds of work:

1. **Market attention** — people watching RAMX, NANDX, SHELFX, expiries, capped options, vaults, auctions, and settlement.
2. **Oracle labor** — people proposing sources, challenging bad sources, updating source states, and learning evidence standards.
3. **Technical contribution** — people using Petri, reporting bugs, reading docs, testing CLI/TUI flows, and helping the system become understandable.
4. **Industrial thesis development** — people who care about the later bridge into standardized output, warehouse-backed inventory claims, procurement, and agent/operator buildouts.

The Discord is not the source of truth. It is the **social nervous tissue** around the source of truth. Canonical state must live in the app, docs, protocol logs, GitBook, source registry, audit log, and official announcements. Discord routes humans to those canonical objects, keeps questions from clogging the product, and converts curiosity into contribution.

The server should feel like a clean industrial lab: technical, credible, fast-moving, but not chaotic. It should use the bio-lab metaphor lightly: Amoeba Farm is the company, Petri is the CLI/operator surface, and "dishes" can be user workspaces or contribution lanes. The metaphor should help navigation, not turn the brand into a cartoon.

The core design principle:

> Route by intent, not by status. A trader, source scout, dev, researcher, and industrial operator should each land in a different useful surface within two clicks.

This is close to a mixture-of-experts architecture: onboarding should act as the router, roles should act as sparse activation, and channels should be specialized experts. Most users should not see every channel.

---

## 1. Server Thesis

### 1.1 What the server is

The Discord is a public coordination system for a market that is trying to make fragmented industrial price information legible and eventually tradable. In the first phase, most users will be financially minded participants, speculators, source scouts, and technical users. They need a place to understand the market, ask questions, watch launches, see oracle status, and learn how to participate without confusing live protocol state with chat.

The server should support three loops:

```text
User curiosity -> clear onboarding -> correct channel -> canonical docs/app -> useful action
```

```text
Market event -> official announcement -> discussion -> support/education -> product usage
```

```text
Source/evidence work -> structured proposal/challenge thread -> canonical submission -> audit trail
```

### 1.2 What the server is not

The Discord must not become:

- The official oracle registry.
- The official settlement record.
- A financial advice room.
- A pump group.
- A place where users coordinate manipulation.
- A private founder-thought stream.
- A giant undifferentiated chat room where everything falls into `#general`.
- A replacement for GitBook, the app, Petri, or the audit log.
- A place where internal implementation details like database choices or backend plumbing are overexposed to normal users.

### 1.3 The correct mental model

The server is a **front door and routing layer**.

It should move people toward:

- The app for market actions.
- GitBook/docs for rules.
- Petri for CLI/operator workflows.
- Structured forum posts for source/evidence conversations.
- Official announcement channels for launch/settlement updates.
- Support pathways for account, wallet, and product issues.
- Research channels for long-term thesis discussion.

Discord should compress attention into useful lanes. It should not try to hold the whole truth of the system in chat.

---

## 2. Product Context the Discord Must Reflect

### 2.1 Amoeba Farm's near-term user promise

Near-term Amoeba Farm is not "a fun Discord about RAM." It is a market and oracle project around hardware/input prices that are economically important but opaque, slow-moving, and fragmented.

The simple user-facing promise:

> Amoeba Farm turns hard-to-read hardware markets into standardized, tradable, auditable market objects.

The server should reinforce that promise in every major channel.

### 2.2 V1 synthetic phase

The Discord should be built for the initial synthetic phase first. The first serious users are likely to include:

- Speculators who want exposure to cyclical repricing.
- Traders who want clear settlement and bounded risk.
- Oracle contributors who want to earn bounties.
- Technical users who want to test the CLI/TUI and understand the system.
- Hardware/semiconductor observers who want a public signal for memory markets.

The early market surface should emphasize:

- RAMX / NANDX / SHELFX.
- Monthly expiries.
- Bounded-risk/capped products.
- Oracle status.
- Source quality and settlement credibility.
- Challenge and bounty processes.
- Clear risk framing.

### 2.3 Why bounded products matter for community design

The market design is built around bounded-loss products and monthly settlement. That changes the Discord's tone. The community should not talk like a leverage casino. It should talk like a market for bounded exposures on slow, lumpy, real-world indices.

The server should therefore avoid:

- Perp-style "liquidation watch" culture.
- Hyperactive price-tick spam.
- Pump calls.
- "Guaranteed yield" language.
- Leaderboards that reward reckless behavior.
- Meme-coin raid dynamics.

The market rooms should instead emphasize:

- Expiry calendars.
- Settlement windows.
- Strike zones.
- Risk tickets.
- Oracle confidence / status.
- Source auditability.
- Bounded payoff education.

### 2.4 Oracle phase

The oracle is not a universal raw price feed. It is a structured set of observation channels that are selected, challenged, weighted, frozen, and then updated. This has direct Discord implications:

- Source proposals should use structured forum posts, not casual chat.
- Challenges should use templates and evidence fields.
- Evidence discussion should happen in narrow threads.
- The server should separate "what I think the market is doing" from "this is a protocol-relevant source/update claim."
- Users should be constantly routed back to the canonical app/registry for final submissions.

### 2.5 Physical inventory future

The server should leave space for the future move from synthetic markets toward funded buildouts, standardized output, inspection, warehouse custody, and inventory/title claims. This should not dominate the v1 server, but the architecture should make it easy to add later categories for:

- Buildout proposals.
- Operator/funder matching.
- Standardization discussions.
- Inspection and custody partners.
- Warehouse-backed claims.
- Procurement programs.

Do not overbuild this at launch. Add the "physical layer" as a roadmap/research category first, then expand when the product is actually ready.

---

## 3. Core Design Principles

### Principle 1 — Discord routes; it does not settle

Discord should never be the canonical state for:

- Source inclusion.
- Source weights.
- Final oracle values.
- Settlement prints.
- User balances.
- Bounty payouts.
- Governance votes.
- Token balances.
- Product rules.

Every relevant channel should make the canonical destination obvious: app, docs, Petri, source registry, GitBook, or audit log.

### Principle 2 — Onboarding should be intent-based

New users should not be asked to understand the whole project before choosing a channel. They should answer simple questions:

- "I want to trade/watch markets."
- "I want to submit or challenge oracle sources."
- "I want Petri/CLI/dev support."
- "I want research and industrial thesis discussion."
- "I only want announcements."

Then Discord should expose the relevant channels and hide the rest.

### Principle 3 — Minimize default noise

Most new users should see a small default surface:

- `#welcome`
- `#rules-and-risk`
- `#official-links`
- `#announcements`
- `#start-here`
- one or two discussion channels based on role

Everything else should be opt-in.

### Principle 4 — Forums for slow objects; chat for fast flow

Use normal text channels for live discussion. Use forum channels for durable objects that need structure:

- Source proposals.
- Source challenges.
- Game-mode update claims.
- Bug reports.
- Feature requests.
- Research posts.
- Buildout proposals later.

A forum post is a discrete object. This maps well onto oracle claims and source records.

### Principle 5 — Make evidence legible

Oracle work should feel like a lab notebook, not a debate pit. Templates should require:

- Source identity.
- URL/locator.
- Bucket/spec.
- Observed value.
- Timestamp.
- Evidence link/archive/screenshot.
- Reason for inclusion or challenge.
- Claim type.

### Principle 6 — Separate education from official action

A user should be allowed to learn, ask, and discuss. But actual trading, staking, submitting, challenging, voting, or claiming should route to the official app/CLI. Discord can preview, explain, notify, and support. It should not create ambiguity over whether a chat message has protocol force.

### Principle 7 — Prevent financial-advice drift

The server will attract market participants. It must be explicit:

- Users can discuss theses and data.
- Users cannot represent personal opinions as official guidance.
- Staff should not give trade recommendations.
- "Guaranteed return", "risk-free", "easy money", and similar language should be blocked or challenged.
- Staff should redirect trade-specific questions to product docs and risk disclosures.

### Principle 8 — Show the roadmap without confusing the launch

The long-term physical inventory thesis matters. But the v1 user is probably here for synthetic markets, price data, or bounties. Keep the deeper thesis in a research category and pinned docs. Do not make every newcomer digest warehouse-backed claims before they can understand RAMX.

---

## 4. User Theory of Mind

### 4.1 New visitor

**What they think:**  
"I saw Amoeba Farm somewhere. Is this real? What does it do? Is it another crypto thing? Where do I click?"

**What they need:**

- 30-second explanation.
- Official links.
- Risk/rules.
- Which channel to ask questions in.
- Clear difference between markets, oracle, Petri, and research.

**Best route:**

- `#welcome`
- `#start-here`
- `#faq`
- role selection

**Failure mode:**  
They see 80 channels, don't know what to do, and leave.

---

### 4.2 Synthetic market speculator

**What they think:**  
"I want exposure to hardware/memory repricing. What products exist? What is settlement? Where are expiries? What is the oracle?"

**What they need:**

- Product list.
- RAMX/NANDX/SHELFX explanations.
- Expiry calendar.
- Risk model.
- Settlement methodology.
- Market launch announcements.
- Discussion room that does not feel like a scam.

**Best route:**

- `#market-launches`
- `#monthly-expiries`
- `#ramx`
- `#nandx`
- `#shelfx`
- `#risk-and-payoffs`
- `#market-chat`

**Failure mode:**  
They are pulled into noisy speculation without understanding settlement or bounded risk.

---

### 4.3 Oracle contributor / source scout

**What they think:**  
"I can find a source. How do I submit it? What counts? How do I earn? What happens if someone challenges it?"

**What they need:**

- Source proposal template.
- Evidence standards.
- Bucket/spec definitions.
- Scramble calendar.
- Bounty board.
- Challenge rules.
- Clear difference between discussion and official submission.

**Best route:**

- `#oracle-start-here`
- `#scramble-calendar`
- `#bounty-board`
- `#source-proposals` forum
- `#source-challenges` forum
- `#evidence-standards`
- official app/Petri submission link

**Failure mode:**  
They post random links in chat and expect those to count as source submissions.

---

### 4.4 Challenger / auditor

**What they think:**  
"This source is wrong, duplicated, miscategorized, stale in a meaningful way, or misleading. How do I contest it?"

**What they need:**

- Challenge template.
- Challenge bond explanation.
- Valid challenge categories.
- Evidence submission rules.
- How emergency escalation works.
- What Discord discussion can and cannot do.

**Best route:**

- `#challenge-help`
- `#source-challenges` forum
- `#evidence-standards`
- `#audit-log-feed`

**Failure mode:**  
They fight socially in public chat instead of making a bounded, evidence-backed challenge.

---

### 4.5 Technical user / Petri user

**What they think:**  
"I want to use the CLI/TUI, wire this into an agent, inspect data, test flows, or report bugs."

**What they need:**

- Install instructions.
- Petri docs.
- Release notes.
- Known issues.
- Bug report template.
- Dev discussion.
- API/MCP information.
- Clear division between public commands and internal implementation.

**Best route:**

- `#petri-start-here`
- `#petri-releases`
- `#petri-help`
- `#api-and-mcp`
- `#bug-reports` forum
- `#feature-requests` forum

**Failure mode:**  
The CLI is described from the founder/operator view rather than the public user view.

---

### 4.6 Research / industrial thesis user

**What they think:**  
"This is not just RAM options. This is about turning standardized future output into a market object. How far does that go?"

**What they need:**

- Research library.
- Long-form discussion rooms.
- Thesis docs.
- Agentic procurement discussion.
- Physical inventory roadmap.
- Serious moderation to prevent low-quality ideology spam.

**Best route:**

- `#research-library`
- `#industrial-thesis`
- `#agentic-procurement`
- `#warehouse-claims`
- `#standards-and-grading`

**Failure mode:**  
They overwhelm new users with abstract future thesis before the v1 product is understood.

---

### 4.7 Potential industrial partner / operator

**What they think:**  
"I may have supply, demand, data, custody, inspection, or buildout capacity. Who do I talk to without dumping proprietary details in public?"

**What they need:**

- Private intake path.
- Partner criteria.
- Clear public/private boundaries.
- No pressure to post sensitive data in open channels.
- Later: verified private channels.

**Best route:**

- `#partner-intake`
- private ticket
- later private role/category

**Failure mode:**  
They either leave because the server feels like retail speculation, or they share sensitive information in a public channel.

---

## 5. Server Positioning

### 5.1 Server name

Use:

```text
Amoeba Farm
```

Optional subtitle in description:

```text
Markets, oracles, and infrastructure for standardized hardware inputs.
```

Avoid naming the server "Petri" because Petri is the CLI/operator surface, not the company.

### 5.2 Server description

Recommended server description:

```text
Amoeba Farm is building market and oracle infrastructure for standardized hardware inputs. This Discord is for product updates, RAMX/NANDX market discussion, oracle source work, Petri CLI support, and the longer industrial thesis around standardized future output.
```

### 5.3 Brand tone

Use these adjectives:

- Clean
- Industrial
- Technical
- Credible
- Public
- Bounded
- Auditable
- Weird but serious

Avoid:

- Casino
- Hype-only
- Meme-coin energy
- Over-glowing sci-fi
- "Secret alpha" posture
- Founder worship
- Too much inside jargon

### 5.4 Visual metaphor

Light bio-lab theme:

- Amoeba Farm = organism / market organism.
- Petri = CLI/TUI lab surface.
- Dishes = user workspaces / isolated contexts.
- Source proposals = observations.
- Oracle = measurement layer.
- Bounties = lab tasks.

Do not overload the metaphor. The user should always understand the real action behind the term.

---

## 6. Launch Architecture

### 6.1 Recommended launch style

Start lean. Discords fail when they launch with too many empty rooms. Use a small public set, then unlock more channels as roles and activity justify them.

Recommended phases:

| Phase | Server State | Main Goal |
|---|---|---|
| Phase 0 | Private team setup | Build channels, rules, templates, bots, pinned docs |
| Phase 1 | Closed beta / founding members | Test onboarding, support, Petri install, market docs |
| Phase 2 | Public pre-launch | Grow market watchers, explain product, seed research |
| Phase 3 | Synthetic market live | Announcements, support, market rooms, oracle status |
| Phase 4 | Oracle bounty live | Source proposals, challenges, update claims, bounty board |
| Phase 5 | Physical roadmap | Partner intake, buildout proposal discussion, inventory claims |

### 6.2 Lean v1 channel set

The minimal useful server can launch with this:

```text
START HERE
#welcome
#rules-and-risk
#official-links
#start-here
#faq

OFFICIAL
#announcements
#market-launches
#oracle-status
#release-notes

PUBLIC
#general
#market-chat
#hardware-price-chat
#questions

MARKETS
#ramx
#nandx
#shelfx
#monthly-expiries
#risk-and-payoffs

ORACLE LAB
#oracle-start-here
#scramble-calendar
#bounty-board
#source-proposals      [forum]
#source-challenges     [forum]
#game-updates          [forum]
#evidence-standards
#audit-log-feed

PETRI / DEV
#petri-start-here
#petri-help
#petri-releases
#bug-reports           [forum]
#feature-requests      [forum]
#api-and-mcp

RESEARCH
#research-library
#industrial-thesis
#agentic-procurement

SUPPORT
#support-readme
#support-tickets       [forum or ticket bot]

TEAM PRIVATE
#mod-log
#support-triage
#incident-room
#launch-war-room
```

This is already large. In practice, hide most categories by role and keep default members in the `START HERE`, `OFFICIAL`, and `PUBLIC` categories only.

### 6.3 Expanded architecture

As the server grows, expand into:

```text
VAULTS / AUCTIONS
#writer-vault
#auction-calendar
#vault-questions
#auction-results

GOVERNANCE / TOKEN
#token-info
#governance-notices
#emergency-vote-explainers
#proposal-discussion

PHYSICAL LAYER
#buildout-roadmap
#operator-intake
#funder-intake
#warehouse-claims
#inspection-and-grading
#standardized-output

PARTNERS PRIVATE
#partner-intake-private
#operator-review
#custody-review
#standards-review
```

Only add these when there is enough activity or product readiness.

---

## 7. Role Architecture

### 7.1 Role categories

Use five types of roles:

1. **Administrative roles** — founder, team, moderators.
2. **Functional contributor roles** — source scout, challenger, developer, docs contributor.
3. **Interest roles** — markets, oracle, Petri, research, physical layer.
4. **Notification roles** — market alerts, bounty alerts, release alerts, event alerts.
5. **Verification roles** — token holder, verified contributor, partner, operator. Add only when reliable.

### 7.2 Core roles

| Role | Purpose | Notes |
|---|---|---|
| Founder | Server owner / public founder presence | Should not be the support bottleneck |
| Core Team | Trusted project operators | Can post official updates |
| Moderator | Safety, triage, channel hygiene | Not oracle judges by default |
| Oracle Steward | Helps route oracle questions and templates | Does not decide protocol truth in chat |
| Docs Steward | Maintains pinned docs and FAQ | Useful early role |
| Support Steward | Handles support routing | Should not answer with guesses |
| Developer | Technical contributor | Can access dev channels |
| Petri User | CLI/TUI user | Self-select role |
| Market Participant | Trading/market interest | Self-select role |
| Source Scout | Interested in proposing sources | Self-select, not proof of credibility |
| Challenger / Auditor | Interested in challenges/audits | Self-select or earned |
| Researcher | Long-form thesis discussion | Self-select |
| Industrial Operator | Manufacturing/procurement interest | Initially self-select; later verified |
| Partner | Private partner intake | Manual verification |
| Token Holder | Verified token-holder role | Only after secure verification |
| Verified Contributor | Earned contribution status | Manual or bot-assisted later |
| Announcements Only | Minimal read-only updates | Self-select |
| Muted / Quarantined | Moderation | Cannot post broadly |

### 7.3 Notification roles

Create opt-in roles:

- `Market Alerts`
- `Oracle Alerts`
- `Bounty Alerts`
- `Petri Releases`
- `Research Events`
- `Governance Notices`
- `Physical Layer Updates`

Never use `@everyone` casually. Use notification roles.

### 7.4 Permission philosophy

| Channel Type | Who Can Post | Who Can Read | Purpose |
|---|---|---|---|
| Announcements | Core Team only | Everyone | Official updates |
| Status feeds | Bot/Core Team only | Everyone | Canonical status links |
| Forums | Role-specific members | Role-specific/everyone depending sensitivity | Structured objects |
| Market chat | Market role | Market role | Discussion |
| Oracle proposal forum | Source Scout / Oracle roles | Oracle role + team | Structured source work |
| Audit log | Bot only | Everyone or Oracle role | Immutable-ish public trail links |
| Support | User + support team | Limited | Privacy and issue handling |
| Team private | Team only | Team only | Operations |

### 7.5 Role mapping from onboarding

New member question:

```text
What are you here to do?
```

Answers:

| Answer | Roles Granted | Channels Shown |
|---|---|---|
| Watch market launches | Market Participant, Market Alerts optional | Markets, market chat |
| Submit or challenge oracle sources | Source Scout, Oracle Alerts optional | Oracle Lab, bounties |
| Use Petri / CLI / developer tools | Petri User, Petri Releases optional | Petri / Dev |
| Read research and thesis | Researcher, Research Events optional | Research |
| Partner / industrial interest | Industrial Operator | Research, partner intake |
| Just announcements | Announcements Only | Official only |

---

## 8. Channel-by-Channel Design

### 8.1 START HERE

#### `#welcome`

Purpose: First landing page.

Pinned content:

```text
Welcome to Amoeba Farm.

Amoeba Farm is building market and oracle infrastructure for standardized hardware inputs. The first surface is focused on synthetic markets and oracle-backed price discovery for memory/hardware baskets. The longer arc is a bridge toward standardized output, funded buildouts, and warehouse-backed inventory claims.

Start here:
1. Read #rules-and-risk.
2. Pick your role in #start-here.
3. Use #questions if you are unsure where to go.
4. Use official links only from #official-links.
```

#### `#rules-and-risk`

Purpose: Required public rules and risk framing.

Include:

- No financial advice.
- No guarantees.
- No pump groups.
- No market manipulation.
- No scam links.
- No impersonation.
- No harassment.
- No source fraud.
- No fabricated evidence.
- No private key / seed phrase sharing.
- Discord is not canonical protocol state.
- Official actions happen in the app/CLI/protocol, not chat.

#### `#official-links`

Purpose: Read-only canonical links.

Include:

- Website
- App
- GitBook/docs
- Petri install docs
- Status page
- X/Twitter
- GitHub if public
- Contract addresses if applicable
- Support page
- Bug report path

Every link should be posted by team only. Lock channel.

#### `#start-here`

Purpose: Onboarding explanation and role selection.

Recommended structure:

```text
Choose your lane:

🟩 Markets — RAMX/NANDX/SHELFX, expiries, capped options, settlement.
🟦 Oracle Lab — source proposals, bounties, challenges, evidence.
🟪 Petri / Dev — CLI, TUI, API/MCP, bug reports.
🟧 Research — industrial thesis, agentic procurement, warehouse claims.
⬜ Announcements Only — minimal updates.
```

#### `#faq`

Purpose: Common questions.

Initial FAQ topics:

- What is Amoeba Farm?
- What is RAMX?
- What is NANDX?
- What is SHELFX?
- What is an oracle?
- What is a source proposal?
- What is scramble mode?
- What is game mode?
- Why monthlies?
- Why capped/limited-risk products?
- Is Discord the official oracle?
- How do bounties work?
- What is Petri?
- What is the long-term physical inventory thesis?

---

### 8.2 OFFICIAL

#### `#announcements`

Purpose: Major official updates.

Post only:

- Launch updates.
- Product releases.
- Contract changes.
- Major documentation updates.
- Major market/event announcements.
- Important security notices.

Use clean formatting. No casual discussion.

#### `#market-launches`

Purpose: New market, expiry, auction, vault, settlement-window announcements.

Template:

```text
## Market Launch: [RAMX / NANDX / SHELFX] [Month Year]

Status: [Open / Scheduled / Settling / Closed]
Product: [Capped call / capped put / spread / other]
Expiry: [date]
Settlement window: [dates]
Oracle recipe version: [version]
Risk docs: [link]
Trade page: [link]

Reminder: Discord posts are informational. The app and official docs are canonical.
```

#### `#oracle-status`

Purpose: Bot/team updates on oracle status.

Post:

- Current recipe version.
- Scramble phase status.
- Game mode status.
- Source freeze complete.
- Challenge windows.
- Settlement print posted.
- Audit log links.

This should be read-only or bot-only.

#### `#release-notes`

Purpose: Product/Petri/app release notes.

Good for:

- Petri CLI releases.
- App releases.
- Oracle UI changes.
- Docs changes.
- Known issue resolutions.

---

### 8.3 PUBLIC

#### `#general`

Purpose: Low-friction community chat.

Should not be the main market room or oracle room. Use it for normal questions and light conversation.

#### `#questions`

Purpose: "I don't know where this goes."

Moderators route people from here to the right channel. This prevents `#general` from becoming support.

#### `#market-chat`

Purpose: General market discussion.

Rules:

- Opinions must be marked as opinions.
- No coordinated manipulation.
- No promises.
- No personalized advice.
- Use data and links when making factual claims.
- Staff should not give trade recommendations.

#### `#hardware-price-chat`

Purpose: Semiconductor/hardware price discussion that is not necessarily protocol-relevant.

This channel is useful because many observations are interesting but not valid oracle submissions. It catches exploratory discussion before it pollutes source proposal forums.

---

### 8.4 MARKETS

#### `#ramx`

Purpose: RAMX-specific market discussion.

Pinned:

- RAMX definition.
- Current basket/spec link.
- Current oracle status link.
- Current expiry link.
- Risk docs.

#### `#nandx`

Same structure as `#ramx`.

#### `#shelfx`

Composite discussion. Explain how it relates to RAMX/NANDX or other baskets.

#### `#monthly-expiries`

Purpose: Calendar and settlement windows.

Pin:

- Current month.
- Next month.
- Settlement window.
- Last source update time.
- Dispute window.
- Official market page link.

#### `#risk-and-payoffs`

Purpose: Education around capped options, spreads, ticket sizing, vaults, and settlement.

This should be educational, not advice.

Good pinned topics:

- What does max loss mean?
- Why no liquidations?
- What is a capped option?
- What is a spread?
- Why monthly settlement?
- What can go wrong?
- How does oracle risk enter the product?

#### `#vault-writers` later

Add only when writer vaults are live or imminent.

Purpose: Discuss writer vault mechanics, not "yield farming" hype.

---

### 8.5 ORACLE LAB

#### `#oracle-start-here`

Purpose: Explain oracle participation.

Pinned structure:

```text
The oracle has two main modes:

1. Scramble Mode — source proposals, source support, categorization, challenges, and freeze.
2. Game Mode — update accepted sources when they change and challenge incorrect updates.

Discord helps coordinate and explain. Official source proposals, stakes, challenges, and updates must be made through the app or Petri when live.
```

#### `#scramble-calendar`

Purpose: Read-only schedule.

Post:

- Placement open.
- Placement closed.
- Snapshot time.
- Challenge window.
- Evidence resolution.
- Freeze time.
- Game mode start.

#### `#bounty-board`

Purpose: Human-readable bounty list.

This should ideally be bot-fed from the official system.

Show:

- Open source discovery bounties.
- Open update bounties.
- Challenge bounties.
- Recently completed bounties.
- Links to canonical bounty pages.

#### `#source-proposals` forum

Purpose: Structured discussion of proposed sources.

Forum tags:

- `RAMX`
- `NANDX`
- `SHELFX`
- `Distributor`
- `Manufacturer`
- `Assessment`
- `API`
- `Retail`
- `Potential OTC`
- `Needs Review`
- `Submitted Officially`
- `Accepted`
- `Rejected`
- `Duplicate`
- `Wrong Bucket`

Post template:

```text
## Source Proposal

**Proposed bucket/spec:**
[RAMX / NANDX / SHELFX / specific grade]

**Source identity:**
[site / API / distributor / manufacturer / assessment source]

**Locator:**
[URL, API path, page region, or description]

**Observed field/value:**
[value and unit]

**Source timestamp:**
[visible timestamp or access time]

**Evidence pointer:**
[archive link, screenshot, response log, signed record, etc.]

**Update behavior:**
[standing listing, periodic assessment, repeated quote channel, etc.]

**Why this belongs:**
[short explanation]

**Known weaknesses:**
[staleness, region, volume, retail/wholesale mismatch, source fragility]

**Official submission link/ID if already submitted:**
[link/ID]
```

Discord rule:

> A forum post is not an official source proposal unless it links to an official app/Petri submission ID.

#### `#source-challenges` forum

Purpose: Structured challenges.

Forum tags:

- `Existence`
- `Wrong Bucket`
- `Duplicate`
- `Baseline Misread`
- `Evidence Fraud`
- `Manipulation Risk`
- `Needs Evidence`
- `Official Challenge Filed`
- `Resolved`

Challenge template:

```text
## Source Challenge

**Source ID / proposal link:**
[official ID and Discord post if relevant]

**Challenge type:**
[existence / reproducibility / wrong bucket / duplicate / baseline misread / evidence fraud / other]

**Claim being challenged:**
[exact claim]

**Counter-evidence:**
[links, screenshots, archives, logs]

**Why this matters:**
[effect on bucket, source weight, baseline, or update]

**Official challenge ID if filed:**
[link/ID]

**Requested outcome:**
[reject / recategorize / collapse duplicate / correct baseline / retain prior state]
```

#### `#game-updates` forum

Purpose: Source-local update discussions.

Use only when game mode exists.

Post template:

```text
## Game Update Claim

**Source ID:**
[source]

**Prior accepted state:**
[value, timestamp, official link]

**New observed state:**
[value, timestamp]

**Evidence:**
[archive/screenshot/API log]

**Change:**
[(new / open) - 1 or source-local delta if known]

**Official claim ID:**
[link/ID]

**Challenge deadline:**
[time/date]

**Notes:**
[anything unusual]
```

#### `#evidence-standards`

Purpose: Read-only or tightly moderated education.

Include:

- What counts as evidence.
- What does not count.
- Screenshots vs archives.
- Public page vs API.
- OTC/repeated channel warnings.
- Timestamps.
- Duplicates.
- Bucket/spec matching.
- Source-local deltas.

#### `#audit-log-feed`

Purpose: Bot feed to canonical audit events.

Events:

- Source proposal submitted.
- Source challenged.
- Challenge resolved.
- Source frozen.
- Update claim filed.
- Update finalized.
- Oracle output posted.
- Bounty paid.
- Trust credited/slashed if public.

Make it read-only.

---

### 8.6 PETRI / DEV

#### `#petri-start-here`

Purpose: Explain what Petri is.

Pinned:

```text
Petri is the CLI/TUI surface for Amoeba Farm workflows. It is for users who prefer command-line interaction, agent-assisted workflows, source/oracle inspection, and technical operations. Amoeba Farm is the company and product ecosystem; Petri is the command-line lab surface.
```

#### `#petri-help`

Purpose: User help.

Keep it user-facing. Do not expose irrelevant backend details.

Good help categories:

- Install
- Login/wallet
- View markets
- View oracle status
- Submit source
- Check bounties
- Export logs
- TUI mode
- Known issues

#### `#petri-releases`

Purpose: Read-only release announcements.

Template:

```text
## Petri vX.Y.Z

**What changed:**
- ...

**Install/update:**
`...`

**Breaking changes:**
- ...

**Known issues:**
- ...

**Docs:**
[link]
```

#### `#api-and-mcp`

Purpose: For agent/workflow integration.

Keep public. Avoid internal infrastructure.

Discuss:

- Public API endpoints if any.
- MCP integration.
- Agent workflows.
- Read-only data surfaces.
- Rate limits.
- Authentication.

#### `#bug-reports` forum

Bug report template:

```text
## Bug Report

**Surface:**
[Website / Petri CLI / TUI / API / Wallet / Oracle page]

**What happened:**
[description]

**Expected behavior:**
[description]

**Steps to reproduce:**
1.
2.
3.

**Environment:**
[OS/browser/Petri version/wallet if relevant]

**Screenshots/logs:**
[attach, redact sensitive info]

**Severity:**
[blocked / annoying / visual / question]
```

#### `#feature-requests` forum

Use tags:

- `Petri`
- `Website`
- `Oracle`
- `Markets`
- `Docs`
- `Mobile`
- `Agent/MCP`
- `Later`

---

### 8.7 RESEARCH

#### `#research-library`

Purpose: Curated docs, papers, internal essays, public references.

Read-only or low-noise.

Categories of material:

- Memory markets.
- Commodity exchange design.
- Oracle design.
- Agentic procurement.
- Warehouse receipts/inventory claims.
- Industrial buildout.
- Market microstructure.
- Standards/certification.

#### `#industrial-thesis`

Purpose: Big-picture discussion.

Moderation note: keep it grounded. Require people to connect claims back to mechanisms: standardization, verification, custody, settlement, procurement, finance, physical constraints.

#### `#agentic-procurement`

Purpose: Discuss the shift from shelf-based purchasing to capacity/future-output commitments.

Good prompts:

- What demand can be forecast?
- What inputs are standardized enough?
- What verification is needed?
- What does a fundable buildout look like?
- What remains hard because atoms are hard?

#### `#warehouse-claims` later

Purpose: Future physical title/inventory discussion.

Do not let this channel imply the product is live before it is.

---

### 8.8 SUPPORT

#### `#support-readme`

Purpose: Route issues.

Pinned:

```text
For account, wallet, trading, oracle submission, or Petri issues, use the support forum/ticket path. Staff will never ask for your seed phrase, private key, or full secret credentials. Discord messages are not official protocol actions.
```

#### `#support-tickets` forum or ticket bot

Tags:

- `Account`
- `Wallet`
- `Trade`
- `Oracle`
- `Petri`
- `Bug`
- `Docs`
- `Resolved`

Avoid asking users to post sensitive wallet/account info publicly.

---

### 8.9 TEAM PRIVATE

Private channels should exist, but normal members should not see them.

Recommended:

- `#mod-log`
- `#mod-chat`
- `#support-triage`
- `#incident-room`
- `#launch-war-room`
- `#security`
- `#oracle-ops-private`
- `#docs-queue`
- `#partner-intake-private`

Do not leak private operational chatter into public channels.

---

## 9. Onboarding Design

### 9.1 Rules Screening

Use Discord's rules screening before users can chat. Keep rules short and explicit.

Recommended rules:

```text
1. Discord is not the canonical protocol record. Official market, oracle, bounty, and settlement state lives in the app, docs, Petri, and audit logs.

2. No financial advice, guaranteed-return claims, pump groups, or coordinated manipulation.

3. Do not post scam links, fake airdrops, impersonation links, wallet drainers, or requests for seed phrases/private keys.

4. Do not fabricate, alter, or misrepresent oracle evidence. Bad evidence harms everyone.

5. Keep source proposals and challenges in the proper structured forums.

6. No harassment, doxxing, threats, hate, or spam.

7. Staff will never ask for your seed phrase or private key.

8. Follow moderator instructions during incidents, launches, and settlement windows.
```

### 9.2 Onboarding questions

Question 1:

```text
What are you here for?
```

Answers:

- Markets and launch updates.
- Oracle bounties / source submissions.
- Petri CLI / developer tools.
- Research and industrial thesis.
- Partner/operator interest.
- Announcements only.

Question 2:

```text
Which updates do you want?
```

Answers:

- Market alerts.
- Oracle alerts.
- Bounty alerts.
- Petri releases.
- Research events.
- Governance notices.
- Physical layer updates.

Question 3:

```text
Experience level?
```

Answers:

- New to this, explain simply.
- Comfortable with markets.
- Comfortable with crypto/wallets.
- Technical/dev.
- Industrial/procurement background.

This question should not gate access aggressively. It helps staff adjust explanations.

### 9.3 New member first task list

In the Server Guide / welcome flow, use 3-5 tasks:

1. Read `#rules-and-risk`.
2. Pick your lane in `#start-here`.
3. Read the FAQ for your lane.
4. Follow `#announcements` or select notification roles.
5. Ask first question in `#questions`.

### 9.4 Default notification settings

Recommend users suppress nonessential noise.

Server default:

- Only mentions.
- Announcement channels read-only.
- Role-ping channels opt-in.

---

## 10. Moderation and Safety

### 10.1 Moderation posture

The server should be strict around scams, impersonation, evidence fraud, and market manipulation, but relatively open around research, disagreement, and product criticism.

Moderators should enforce:

- Channel discipline.
- No scam links.
- No fake official accounts.
- No seed/private key sharing.
- No evidence forgery.
- No harassment.
- No trading signal groups.
- No "guaranteed returns" content.
- No support impersonation.

### 10.2 Financial-risk moderation

Staff/mod guidance:

- Do not tell users what to buy/sell.
- Do not give personal portfolio advice.
- Do not imply profits.
- Do not describe vaults as risk-free.
- Do not let users market private paid groups in the server.
- Do not allow "DM me for signal" behavior.
- Do not allow coordinated raids or manipulation campaigns.

Allowed:

- Discuss product mechanics.
- Discuss public market data.
- Discuss settlement rules.
- Discuss risk scenarios.
- Discuss historical moves.
- Ask how products work.
- Ask where docs are.

### 10.3 Oracle evidence moderation

Moderators should push all oracle claims into structured forums.

Bad patterns:

- "This source is garbage" with no evidence.
- "I found RAM price here" with no bucket/spec.
- Screenshots with no timestamp/source.
- Unlabeled retail vs wholesale comparisons.
- Duplicate source spam.
- Fights about weights in public chat.

Good pattern:

- A forum post with template fields.
- Official source/proposal ID.
- Evidence pointer.
- Narrow claim.
- Narrow requested outcome.

### 10.4 Scam prevention

Block or review phrases such as:

- "claim airdrop"
- "free token"
- "connect wallet now"
- "send seed"
- "private key"
- "guaranteed profit"
- "risk-free yield"
- "double your"
- "DM for signal"
- "pump"
- "insider call"

Do not overfit the list. Use AutoMod and human judgment.

### 10.5 Incident response

Have an `#incident-room` private channel.

Incident types:

- Scam link raid.
- Fake token/contract address.
- Fake staff account.
- Market/settlement confusion.
- Bot malfunction.
- Incorrect official announcement.
- Exploit/security report.
- Major support outage.

Incident protocol:

```text
1. Lock affected channels if needed.
2. Post short official notice in #announcements or #oracle-status if public users are affected.
3. Remove scam/fake content.
4. Preserve mod logs/screenshots.
5. Update #known-issues if product-related.
6. Post resolution summary.
```

---

## 11. Official Bot and Integration Design

### 11.1 One official bot

Use one official `Amoeba Bot` identity for status and commands.

The bot should be visually distinct and locked down.

Possible commands:

```text
/market ramx
/market nandx
/market shelfx
/expiry current
/oracle status
/oracle recipe
/bounties open
/source template
/challenge template
/petri install
/docs
/risk
/support
```

The bot should not execute trades inside Discord. It should link users to the app.

### 11.2 Bot feed channels

Good bot-fed channels:

- `#oracle-status`
- `#audit-log-feed`
- `#bounty-board`
- `#market-launches`
- `#release-notes`

### 11.3 Webhooks

Use webhooks for:

- GitHub releases if public.
- GitBook/doc updates.
- App status.
- Oracle audit events.
- Market launch events.

### 11.4 Canonical state warning

Every bot output that references market/oracle state should include a link to canonical state.

Example:

```text
RAMX Oracle Status: Game Mode
Recipe: v0.3.2
Last finalized update: 2026-07-03 14:20 ET
Canonical page: [link]

Discord is informational; canonical state is the linked audit page.
```

---

## 12. Events and Cadence

### 12.1 Weekly events

| Event | Format | Purpose |
|---|---|---|
| Market Briefing | Stage / voice | Explain current markets, expiries, settlement windows |
| Oracle Office Hours | Voice / text | Help source scouts and challengers |
| Petri Help Hour | Voice / text | Help CLI users |
| Research Salon | Voice / stage | Discuss industrial thesis without clogging market channels |

### 12.2 Monthly events

| Event | Timing | Purpose |
|---|---|---|
| Scramble Kickoff | Before placement opens | Explain source proposal goals |
| Challenge Review Session | During challenge window | Teach evidence standards |
| Settlement Watch | Settlement window | Explain process and status |
| Post-Month Retrospective | After settlement | What worked, what failed, what changes next month |

### 12.3 Event rules

- No trading recommendations from staff.
- Record or summarize important events into docs if possible.
- Keep settlement events sober and status-focused.
- Use role pings sparingly.

---

## 13. Documentation and Pinning System

### 13.1 Pinning philosophy

Pins should be stable, short, and canonical. Do not pin random debate messages.

Each major channel should have:

- Channel purpose.
- What belongs here.
- What does not belong here.
- Links to canonical docs/app.
- Template if applicable.

### 13.2 Docs hierarchy

Use:

1. GitBook/docs for canonical explanations.
2. App for current market/oracle state.
3. Petri docs for CLI.
4. Discord pins for routing.
5. Discord chats for discussion.

### 13.3 Recommended initial docs to link

Before public launch, have these ready:

- What is Amoeba Farm?
- What are RAMX, NANDX, SHELFX?
- What is a capped option?
- What is monthly settlement?
- What is the oracle?
- What is scramble mode?
- What is game mode?
- What counts as evidence?
- How do challenges work?
- How do bounties and trust work?
- What is Petri?
- Risk disclosure.
- FAQ.

---

## 14. Market Channel Rules

### 14.1 What is allowed

- General market thesis.
- Public data.
- Product mechanics questions.
- Settlement methodology discussion.
- Historical price discussion.
- Oracle source discussion if moved to proper forum.
- Education about bounded payoffs.

### 14.2 What is not allowed

- "Buy this now."
- "Guaranteed profit."
- Coordinated price manipulation.
- Insider/private group promotion.
- Fake official statements.
- Wallet-drainer links.
- Pretending to be staff.
- Misrepresenting current oracle/settlement status.
- Advice to individual users based on their portfolio.

### 14.3 Suggested channel footer

Post this periodically or pin it:

```text
Reminder: Market discussion is user opinion unless posted by the team in an official channel. Amoeba Farm staff do not give personal financial advice. Always verify current market, oracle, and settlement state in the app/docs.
```

---

## 15. Oracle Workflow Mapping

### 15.1 Scramble mode in Discord

Discord role:

- Explain.
- Coordinate discussion.
- Let users pre-discuss sources.
- Help users fill templates.
- Announce clocks.
- Link to official submissions/challenges.
- Educate on evidence.

Discord must not:

- Choose weights by chat vote.
- Let social pressure override official process.
- Treat a forum post as protocol submission.
- Let late sources avoid challenge by getting social approval.

### 15.2 Game mode in Discord

Discord role:

- Notify users of open update opportunities.
- Help users understand accepted source states.
- Provide forum structure for update claims.
- Link to official claim IDs.
- Route challenge discussion.

Discord must not:

- Accept informal updates as final.
- Change frozen source weights.
- Manufacture daily updates when source is unchanged.
- Punish sparse sources socially without evidence.

### 15.3 Challenge escalation

When a user claims something is wrong:

```text
1. Moderator asks: Is this a market opinion or oracle challenge?
2. If oracle challenge, route to #source-challenges or official challenge page.
3. Require narrow claim and evidence.
4. Discourage public dogpiles.
5. Link official challenge ID when filed.
6. Let protocol/evidence process resolve it.
```

### 15.4 Emergency votes

If emergency votes become live, create a read-only `#governance-notices` channel.

Rules:

- Post only official vote notices.
- Bounded choices only.
- Include snapshot time.
- Include lock/reveal window.
- Link to official voting page.
- Do not debate inside notice channel.

Debate can happen in `#proposal-discussion`, but final vote state is official app/protocol only.

---

## 16. Physical Layer Expansion Plan

### 16.1 Do not launch as a physical marketplace Discord

The first Discord should not pretend the physical inventory system is live. That creates confusion and possible trust issues.

Instead, launch with research and roadmap language:

- "Physical layer roadmap"
- "Warehouse-backed claims research"
- "Operator/funder intake later"
- "Standards and grading discussion"

### 16.2 Future roles

Add later:

| Role | Purpose |
|---|---|
| Buildout Operator | Proposes or executes production plans |
| Funder | Interested in funding standardized output |
| Inspection Partner | Helps with verification/grading |
| Warehouse/Custody Partner | Handles custody/title logistics |
| Procurement Partner | Has recurring demand |
| Standards Contributor | Helps define specs and acceptance criteria |

### 16.3 Future channels

```text
PHYSICAL LAYER
#physical-roadmap
#buildout-proposals      [forum]
#standards-and-grading
#inspection-custody
#warehouse-claims
#operator-intake
#funder-intake
#procurement-programs
```

### 16.4 Buildout proposal template later

```text
## Buildout Proposal

**Output category:**
[good/input/component]

**Standard/spec:**
[what is being produced]

**Quantity:**
[units]

**Timeline:**
[milestones]

**Funding need:**
[amount/range]

**Operator capability:**
[existing equipment, suppliers, team]

**Verification plan:**
[inspection, testing, third-party review]

**Custody / warehousing plan:**
[where finished goods will be stored]

**Claim structure:**
[redeemable claim / title-backed claim / other]

**Main risks:**
[production, quality, logistics, demand, counterparty]
```

---

## 17. Server Guide Copy

Use this as the Server Guide welcome text:

```text
Welcome to Amoeba Farm.

Amoeba Farm is building market and oracle infrastructure for standardized hardware inputs. The first public surface is focused on synthetic markets and oracle-backed price discovery for memory/hardware baskets. The longer arc is to connect standardized future output, verification, warehousing, and tradable claims.

Choose the lane that fits you:

- Markets: watch RAMX/NANDX/SHELFX, expiries, and settlement.
- Oracle Lab: propose sources, challenge bad data, and follow bounties.
- Petri / Dev: use the CLI/TUI, test workflows, report bugs.
- Research: discuss the industrial thesis and future physical layer.
- Announcements Only: keep the server quiet and receive major updates.

Discord helps route discussion. Official market, oracle, bounty, and settlement state lives in the app, docs, Petri, and audit logs.
```

---

## 18. Channel Topic Copy

Use these as Discord channel descriptions.

| Channel | Topic |
|---|---|
| `#welcome` | Start here. Read the project overview and choose your lane. |
| `#rules-and-risk` | Required rules, risk framing, and scam warnings. |
| `#official-links` | Canonical links only. Trust this channel over random DMs. |
| `#announcements` | Official Amoeba Farm updates. Team-only posting. |
| `#market-launches` | New markets, expiries, auctions, settlement windows, and launch notices. |
| `#oracle-status` | Oracle phase/status updates and links to canonical audit state. |
| `#market-chat` | General market discussion. No financial advice or manipulation. |
| `#hardware-price-chat` | Hardware/input price observations that are not necessarily oracle submissions. |
| `#ramx` | RAMX-specific discussion, docs, and market context. |
| `#nandx` | NANDX-specific discussion, docs, and market context. |
| `#shelfx` | SHELFX/composite basket discussion. |
| `#monthly-expiries` | Expiry calendar, settlement windows, and month-end process. |
| `#risk-and-payoffs` | Educational discussion of capped options, spreads, tickets, and settlement risk. |
| `#oracle-start-here` | Start here for source proposals, updates, challenges, and bounties. |
| `#scramble-calendar` | Placement, challenge, evidence, and freeze schedule. |
| `#bounty-board` | Open and completed oracle tasks. Bot-fed when available. |
| `#source-proposals` | Structured source proposal forum. Not official unless linked to app/Petri ID. |
| `#source-challenges` | Structured source challenge forum. Evidence required. |
| `#game-updates` | Source-local update claim discussion. |
| `#evidence-standards` | What counts as useful oracle evidence. |
| `#audit-log-feed` | Canonical audit event links. Read-only. |
| `#petri-start-here` | What Petri is and how to begin. |
| `#petri-help` | CLI/TUI help for public users. |
| `#petri-releases` | Petri release notes. |
| `#api-and-mcp` | Public API/MCP and agent workflow discussion. |
| `#bug-reports` | Structured bug reports. |
| `#feature-requests` | Feature requests and UX improvements. |
| `#research-library` | Curated reading and project thesis material. |
| `#industrial-thesis` | Long-form thesis discussion. |
| `#agentic-procurement` | Planning, procurement, capacity contracts, and future output discussion. |
| `#support-readme` | How to get help safely. |
| `#support-tickets` | User support threads/tickets. |

---

## 19. Templates

### 19.1 Market launch announcement

```text
## Market Launch: [MARKET] [MONTH]

**Status:** [scheduled / open / settling / closed]  
**Product:** [product type]  
**Expiry:** [date/time]  
**Settlement window:** [date range]  
**Oracle recipe:** [version/link]  
**Trade page:** [link]  
**Risk docs:** [link]

Notes:
- This product uses bounded/collateralized payoff mechanics.
- Settlement depends on the official oracle methodology.
- Discord posts are informational. The app, docs, and audit logs are canonical.
```

### 19.2 Settlement status announcement

```text
## Settlement Status: [MARKET] [MONTH]

**Current phase:** [pre-settlement / settlement window / dispute window / finalized]  
**Settlement window:** [date range]  
**Oracle output:** [pending / posted / finalized]  
**Audit link:** [link]  
**Dispute/challenge deadline:** [date/time if relevant]

Reminder: Use official links only. Staff will never DM you asking for wallet secrets.
```

### 19.3 Bounty announcement

```text
## New Bounty: [TASK NAME]

**Task type:** [source discovery / source update / challenge / documentation / bug]  
**Bucket/market:** [RAMX / NANDX / SHELFX / other]  
**Reward:** [amount or link]  
**Deadline:** [date/time]  
**Required evidence/output:** [summary]  
**Official bounty page:** [link]

Discussion can happen here, but official claims must be submitted through the app/Petri.
```

### 19.4 Moderator routing response

```text
This looks like an oracle/source issue rather than normal market discussion. Please move it into the relevant structured forum:

- Source proposal -> #source-proposals
- Source challenge -> #source-challenges
- Game update -> #game-updates

Use the template and include an official submission/challenge ID when available.
```

### 19.5 Financial-risk response

```text
We can explain product mechanics and public data, but staff cannot give personal trade advice. Please check the risk docs and verify the current market/oracle state in the app before making any decision.
```

### 19.6 Scam warning response

```text
Do not connect your wallet through links sent by DMs or random users. Use only #official-links. Staff will never ask for your seed phrase, private key, or secret credentials.
```

---

## 20. Launch Checklist

### 20.1 Before opening public invites

- [ ] Enable Community server settings.
- [ ] Set up rules screening.
- [ ] Set up onboarding questions and role assignment.
- [ ] Set default notifications to mentions only.
- [ ] Lock official channels to team/bot only.
- [ ] Create public channel descriptions.
- [ ] Add pinned message to every public channel.
- [ ] Create forum templates.
- [ ] Configure AutoMod and raid protection.
- [ ] Require 2FA for moderators/admins.
- [ ] Disable casual `@everyone` posting.
- [ ] Create `#official-links`.
- [ ] Create `#support-readme`.
- [ ] Create private `#incident-room`.
- [ ] Test invite flow from a fresh account.
- [ ] Test role assignment.
- [ ] Test forum posting templates.
- [ ] Test official bot/webhook messages.
- [ ] Add initial FAQ.
- [ ] Add first market/oracle docs.
- [ ] Add Petri install docs if Petri is public.
- [ ] Add risk disclosure.
- [ ] Add "Discord is not canonical" language in every protocol-adjacent channel.

### 20.2 First 48 hours

- [ ] Keep invite limited.
- [ ] Watch onboarding drop-off.
- [ ] Watch repeated questions.
- [ ] Improve FAQ based on confusion.
- [ ] Merge or hide empty channels.
- [ ] Pin good explanations.
- [ ] Remove low-quality hype early.
- [ ] Enforce channel routing gently but consistently.
- [ ] Fix broken links immediately.
- [ ] Publish a short "how to use this server" announcement.

### 20.3 First two weeks

- [ ] Review which roles are actually used.
- [ ] Review which channels are dead.
- [ ] Review most common support issues.
- [ ] Create docs for repeated questions.
- [ ] Add bot commands only where users need them.
- [ ] Start weekly market/oracle office hours.
- [ ] Recruit 2-4 trusted moderators/guides.
- [ ] Create a contributor pathway for source scouts.
- [ ] Create a public glossary.

---

## 21. Metrics

Do not optimize for raw member count. Optimize for routing and useful work.

Track:

| Metric | Why it matters |
|---|---|
| New member role-selection completion | Onboarding clarity |
| % of new users asking in correct channel | Routing quality |
| Repeated FAQ questions | Docs gaps |
| Market watchers by notification role | Product interest |
| Source proposal forum posts | Oracle labor supply |
| Official source submissions from Discord | Conversion to protocol action |
| Challenge quality | Evidence culture |
| Bounty completion time | Contributor activation |
| Petri install/support issues | CLI usability |
| Bug reports resolved | Technical feedback loop |
| Support response time | Trust |
| Scam incidents | Safety |
| Event attendance | Community gravity |
| Members muted/banned | Moderation health |
| Ratio of high-signal posts to chat noise | Server quality |

---

## 22. Mistakes to Avoid

### 22.1 Too many channels on day one

Empty channels make the server feel dead. Start lean and unlock channels by role.

### 22.2 Making Discord the source of truth

This is the biggest structural mistake. If people believe a Discord post settles anything, the system becomes socially fragile.

### 22.3 Exposing internal implementation details to average users

Public users need product actions, not backend plumbing. Keep internal implementation in private team channels or developer docs only when relevant.

### 22.4 Letting market chat become a pump room

Amoeba Farm needs credibility around settlement and oracle truth. Hype without discipline attacks the brand.

### 22.5 Treating oracle disputes as social fights

Every dispute should become a bounded evidence object. If the server encourages dogpiles, the oracle culture fails.

### 22.6 Over-centering the founder

The server should encode the system, not a personality. Announcements, docs, templates, and bots should carry most load.

### 22.7 Over-teaching the physical thesis before the synthetic product is clear

The deep thesis matters. But v1 users need to understand what they can do today.

### 22.8 Making roles too status-heavy

Do not create a hierarchy that makes new users feel useless. Create clear contribution paths.

---

## 23. Recommended Final Channel Tree

This is the best balanced starting point:

```text
🧭 START HERE
  #welcome
  #rules-and-risk
  #official-links
  #start-here
  #faq

📢 OFFICIAL
  #announcements
  #market-launches
  #oracle-status
  #release-notes
  #known-issues

💬 PUBLIC
  #general
  #questions
  #market-chat
  #hardware-price-chat

📈 MARKETS
  #ramx
  #nandx
  #shelfx
  #monthly-expiries
  #risk-and-payoffs

🧫 ORACLE LAB
  #oracle-start-here
  #scramble-calendar
  #bounty-board
  #source-proposals       [forum]
  #source-challenges      [forum]
  #game-updates           [forum]
  #evidence-standards
  #audit-log-feed

💻 PETRI / DEV
  #petri-start-here
  #petri-help
  #petri-releases
  #api-and-mcp
  #bug-reports            [forum]
  #feature-requests       [forum]

🏭 RESEARCH / PHYSICAL ROADMAP
  #research-library
  #industrial-thesis
  #agentic-procurement
  #warehouse-claims-roadmap

🛟 SUPPORT
  #support-readme
  #support-tickets        [forum or ticket tool]

🔒 TEAM
  #mod-log
  #mod-chat
  #support-triage
  #incident-room
  #launch-war-room
  #oracle-ops-private
  #docs-queue
```

Default users should not see all of this. Use onboarding roles to reveal the relevant categories.

---

## 24. Implementation Priority

Build in this order:

1. Server settings, safety, onboarding, role routing.
2. Start Here and Official categories.
3. Public discussion and support.
4. Market category.
5. Petri/Dev category if CLI support is active.
6. Oracle Lab category before bounty/source workflows go live.
7. Research category.
8. Bot/webhook feeds.
9. Events.
10. Physical roadmap category later.

This order follows user confusion risk. First make it safe and understandable, then make it useful, then make it deep.

---

## 25. One-Screen Version for the Team

```text
Amoeba Farm Discord = routing layer, not source of truth.

Default user sees:
- Welcome
- Rules/risk
- Official links
- Announcements
- Start here
- Questions

Onboarding routes into:
- Markets
- Oracle Lab
- Petri / Dev
- Research
- Announcements only

Use forums for:
- Source proposals
- Source challenges
- Game updates
- Bug reports
- Feature requests

Golden rules:
- Official state lives in app/docs/Petri/audit logs.
- No financial advice.
- No scam links.
- No source fraud.
- No pump-room culture.
- Evidence goes into templates.
- Add channels only when activity demands them.
```

---

## 26. Reference Alignment

This design is aligned with these project ideas:

- Amoeba Farm should become a credible price/risk layer for standardized hardware and industrial inputs.
- The first user base is likely to include speculators and financially minded users, with later migration toward hedging/procurement users.
- The initial product logic should emphasize bounded/collateralized products, monthlies, settlement clarity, and liquidity concentration.
- The oracle should use fixed product/bucket definitions, market-selected source weights, source-local deltas, and immutable live-month recipes.
- Trust should represent earned correctness, not purchased influence.
- Discord should support source proposals, challenges, update claims, and bounties without becoming the canonical protocol layer.
- The longer-term direction points toward standardized future output, funded buildouts, warehouse-backed claims, and a tighter merge of procurement, finance, verification, custody, and title transfer.

---

## 27. Final Design Sentence

Amoeba Farm's Discord should be a clean public lab for market attention and oracle labor: newcomers are routed by intent, traders see official market/settlement updates, source scouts work through structured evidence forums, Petri users get technical support, researchers develop the industrial thesis, and every serious action points back to canonical app/docs/protocol state.
