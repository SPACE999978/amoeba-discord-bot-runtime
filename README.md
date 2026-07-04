# Amoeba Discord Bot

Moderation and utility bot for the `Amoeba Farm` Discord server.

The Discord server design handoff lives at
[`docs/amoeba_farm_discord_server_design.md`](docs/amoeba_farm_discord_server_design.md).
Treat it as the source of truth for channel formatting, onboarding, server
guide copy, and the official bot's public role.

The fresh-bot replacement checklist lives at
[`docs/fresh_bot_cutover_runbook.md`](docs/fresh_bot_cutover_runbook.md).

## Commands

- `/ping`
- `/help`
- `/roles`
- `/faq`
- `/links`
- `/market`
- `/expiry current`
- `/oracle status`
- `/oracle recipe`
- `/bounty`
- `/bounties open`
- `/source template`
- `/submit-source`
- `/submit-update`
- `/challenge template`
- `/petri install`
- `/docs`
- `/risk`
- `/support`
- `/serverinfo`
- `/userinfo`
- `/ban`
- `/unban`
- `/kick`
- `/timeout`
- `/untimeout`
- `/purge`
- `/warn`
- `/warnings`
- `/clear-warnings`

Moderation commands require the matching Discord permission and check bot/user role hierarchy before acting.

## Post Announcements

Use the announcement poster when an official update should appear in Discord and
Telegram with the same bot-authored copy. It posts to Discord `#announcements`
first; Telegram posts only after the Discord message succeeds.

Preview without sending:

```bash
npm run post:announcement -- --title "RAMX Source Freeze" --body "The July RAMX source map is frozen for review."
```

Post live:

```bash
npm run post:announcement -- --apply --title "RAMX Source Freeze" --body "The July RAMX source map is frozen for review."
```

For longer body copy, use a local text file:

```bash
npm run post:announcement -- --apply --title "Release Notes" --body-file ./announcement.txt
```

Telegram announcement posts always include this routing header/footer shape:
official Amoeba Farm announcement, the update body, then a note that discussion,
support, roles, oracle work, and market chat happen in Discord.

## Fresh Bot Setup

1. Create a new application in the Discord Developer Portal.
2. Add a bot user, set its display name/avatar, and reset/copy the bot token.
3. Copy `.env.example` to `.env`.
4. Fill in `DISCORD_TOKEN` with the new bot token and `DISCORD_CLIENT_ID` with the application ID.
5. Keep `DISCORD_GUILD_ID=1480116397404192768` for the Amoeba Farm server target.
6. Update the `AMOEBA_*` and `PETRI_DOCS_URL` values before public launch if the canonical URLs move.
7. Set `AMOEBA_DISCORD_INVITE_URL` to the permanent Discord invite used by Telegram announcements.
8. Run `npm run check:config` to verify required local values without printing bot tokens.
9. Invite the bot with `bot` and `applications.commands` scopes. After setting `DISCORD_CLIENT_ID`, run `npm run print:invite-url` to generate the invite URL.
10. Grant only the permissions needed for the enabled features: View Channels, Send Messages, Embed Links, Attach Files, Read Message History, Manage Channels, Manage Roles, Manage Messages, Kick Members, Ban Members, and Moderate Members.
11. Run:

```bash
npm install
npm start
```

The bot registers guild-scoped slash commands on startup.

## Raspberry Pi Deployment

The Pi deployment target is `/opt/amoeba-discord-bot`. Keep the live `.env`
only on the Pi; it is ignored by Git and should never be committed.

First-time setup on the Pi:

```bash
sudo apt-get update
sudo apt-get install -y git nodejs npm
sudo git clone https://github.com/SPACE999978/amoeba-discord-bot-runtime.git /opt/amoeba-discord-bot
sudo chown -R pi:pi /opt/amoeba-discord-bot
cd /opt/amoeba-discord-bot
cp .env.example .env
nano .env
bash scripts/pi-install-service.sh
```

Update after pushing changes:

```bash
cd /opt/amoeba-discord-bot
git pull --ff-only
npm ci --omit=dev
sudo systemctl restart amoeba-discord-bot
sudo systemctl --no-pager --full status amoeba-discord-bot
```

Useful service checks:

```bash
sudo journalctl -u amoeba-discord-bot -n 80 --no-pager
sudo systemctl status amoeba-discord-bot
```

The runtime mirror contains source only. Keep tokens in `/opt/amoeba-discord-bot/.env`
on the Pi, not in Git.

When publishing local changes that the Pi should receive, push both remotes:

```bash
git push origin main
git push runtime main
```

## Telegram Announcement Channel

The Telegram channel is `Amoeba Farm Announcements`. It is announcement-only and
routes discussion back to Discord.

Current local channel values:

- `TELEGRAM_BOT_USERNAME=AmoebaFarmAnnouncementsBot`
- `TELEGRAM_ANNOUNCEMENTS_CHAT_ID=-1004430236403`
- `TELEGRAM_ANNOUNCEMENTS_CHANNEL_URL=https://t.me/+I3oPuPews71hZTkx`
- `AMOEBA_DISCORD_INVITE_URL=https://discord.gg/HnvdFzqPTg`

Telegram posting is enabled when:

1. The announcement bot exists in BotFather.
2. The bot is a channel admin with posting permission.
3. The token is stored as `TELEGRAM_BOT_TOKEN`.
4. `TELEGRAM_ANNOUNCEMENTS_ENABLED=true`.
5. `npm run check:config` passes.

Do not paste Telegram or Discord bot tokens into Discord, documentation, or
commit history. Store live tokens only in `.env` or the deployment secret
manager.

## Apply Server Formatting

The server design applicator creates missing categories/channels, migrates known
existing Amoeba Farm category/channel names, and updates channel topics/parents.
It does not delete existing channels.

Preview changes:

```bash
npm run apply:server-design
```

Apply changes:

```bash
npm run apply:server-design -- --apply
```

## Apply Onboarding Posts

The onboarding applicator creates/updates the `Verified` role and self-select
roles, applies the basic verification gate, posts stable bot-authored onboarding
embeds, and pins them in the configured channels. It does not delete or unpin
human messages.

New users start in `#verify`. Clicking the bot's verify button grants
`Verified`, which allows posting in public discussion channels. Read-only
onboarding channels remain visible for routing, rules, links, and safety copy.

Preview changes:

```bash
npm run apply:onboarding-posts
```

Apply changes:

```bash
npm run apply:onboarding-posts -- --apply
```

If Discord blocks a channel because of permissions, continue with:

```bash
npm run apply:onboarding-posts -- --apply --skip-inaccessible
```

Use `--refresh-images` when intentionally replacing the generated onboarding
banner attachment on existing managed posts.

If Discord blocks permission-overwrite edits or legacy private categories, keep
the structural migration moving with:

```bash
npm run apply:server-design -- --apply --skip-permissions --skip-inaccessible
```

The bot needs `Manage Channels` for the channel tree and `Manage Roles` for
read-only/private overwrites. Official/read-only and private team channels may
still need final staff-role permission tuning in Discord after the first apply.

Do not paste bot tokens into Discord, documentation, or commit history. Store
the live token only in `.env` or the deployment secret manager.
