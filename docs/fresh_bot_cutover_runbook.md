# Amoeba Bot Fresh Cutover Runbook

Use this runbook after creating the fresh Discord Developer Portal application.

## Safety Order

1. Create the new Discord application.
2. Add/reset the bot token and place it only in `.env`.
3. Copy the application/client ID into `.env` as `DISCORD_CLIENT_ID`.
4. Run local validation.
5. Invite the new bot to Amoeba Farm.
6. Start the bot and verify slash commands are registered.
7. Apply the server design migration.
8. Verify the new bot is present and responding.
9. Remove the old Amoeba bot only after the new bot is live.

Do not post bot tokens in Discord, commit them to the project, or quote them in
handoff notes.

## Local Commands

```bash
npm run check:config
npm run print:invite-url
npm start
npm run apply:server-design
npm run apply:server-design -- --apply
npm run apply:server-design -- --apply --skip-permissions --skip-inaccessible
npm test
```

## Expected `.env` Values

```bash
DISCORD_TOKEN=<new bot token>
DISCORD_CLIENT_ID=<new application id>
DISCORD_GUILD_ID=1480116397404192768
DISCORD_GUILD_NAME=Amoeba Farm
WARNINGS_FILE=data/warnings.json
```

Optional public routing links:

```bash
AMOEBA_APP_URL=https://oauth.amoeba.farm
AMOEBA_MARKETS_URL=https://oauth.amoeba.farm/markets
AMOEBA_DOCS_URL=https://oauth.amoeba.farm/terms
AMOEBA_ORACLE_URL=https://oauth.amoeba.farm/terms
AMOEBA_BOUNTIES_URL=https://oauth.amoeba.farm/terms
PETRI_DOCS_URL=https://oauth.amoeba.farm/terms
AMOEBA_RISK_URL=https://oauth.amoeba.farm/terms
AMOEBA_SUPPORT_URL=https://oauth.amoeba.farm/account
```

## Verification Checklist

- `npm run check:config` reports token present without printing it.
- `npm run print:invite-url` prints a Discord OAuth2 invite URL with `bot` and `applications.commands` scopes.
- `npm start` logs into the target guild and registers slash commands.
- The new bot appears in the Amoeba Farm member list.
- `/ping`, `/docs`, `/market ramx`, and `/source template` are visible in the command picker.
- `npm run apply:server-design` dry-runs expected category/channel migration.
- `npm run apply:server-design -- --apply` completes without deleting existing channels.
- If Discord blocks permission-overwrite edits or private legacy categories, `npm run apply:server-design -- --apply --skip-permissions --skip-inaccessible` still applies reachable structure and leaves owner-only permission tuning for Discord's UI.
- The old bot is removed only after the new bot has verified commands.
