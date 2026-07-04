import { readFile } from "node:fs/promises";

import {
  buildAnnouncementPreview,
  createDiscordRest,
  sendDiscordAnnouncement,
  sendTelegramAnnouncement,
  validateTelegramAnnouncementConfig,
} from "../src/announcements.js";
import { config, validateConfig } from "../src/config.js";

function readOption(args, index, name) {
  const current = args[index];
  const prefix = `${name}=`;

  if (current.startsWith(prefix)) {
    return { value: current.slice(prefix.length), nextIndex: index };
  }

  const value = args[index + 1];

  if (!value || value.startsWith("--")) {
    throw new Error(`${name} requires a value.`);
  }

  return { value, nextIndex: index + 1 };
}

function parseArgs(argv) {
  const options = {
    apply: false,
    body: null,
    bodyFile: null,
    title: null,
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === "--apply") {
      options.apply = true;
      continue;
    }

    if (arg === "--dry-run") {
      options.apply = false;
      continue;
    }

    if (arg === "--title" || arg.startsWith("--title=")) {
      const parsed = readOption(argv, index, "--title");
      options.title = parsed.value;
      index = parsed.nextIndex;
      continue;
    }

    if (arg === "--body" || arg.startsWith("--body=")) {
      const parsed = readOption(argv, index, "--body");
      options.body = parsed.value;
      index = parsed.nextIndex;
      continue;
    }

    if (arg === "--body-file" || arg.startsWith("--body-file=")) {
      const parsed = readOption(argv, index, "--body-file");
      options.bodyFile = parsed.value;
      index = parsed.nextIndex;
      continue;
    }

    throw new Error(`Unknown argument: ${arg}`);
  }

  return options;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));

  validateConfig();

  const body = options.bodyFile
    ? await readFile(options.bodyFile, "utf8")
    : options.body;

  if (!options.title || !body) {
    throw new Error("Usage: npm run post:announcement -- --title \"...\" --body \"...\" [--apply]");
  }

  if (config.telegramAnnouncements.enabled) {
    validateTelegramAnnouncementConfig(config);
  }

  if (!options.apply) {
    console.log(
      JSON.stringify(
        {
          dryRun: true,
          applyWith: "npm run post:announcement -- --apply --title \"...\" --body \"...\"",
          preview: buildAnnouncementPreview({ title: options.title, body }, config),
        },
        null,
        2,
      ),
    );
    return;
  }

  const rest = createDiscordRest(config.token);
  const discord = await sendDiscordAnnouncement({
    rest,
    config,
    title: options.title,
    body,
  });
  const telegram = await sendTelegramAnnouncement({
    config,
    title: options.title,
    body,
  });

  console.log(
    JSON.stringify(
      {
        ok: true,
        discord,
        telegram: telegram || "skipped",
      },
      null,
      2,
    ),
  );
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
