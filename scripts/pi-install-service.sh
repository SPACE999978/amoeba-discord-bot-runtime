#!/usr/bin/env bash
set -euo pipefail

APP_DIR="${APP_DIR:-/opt/amoeba-discord-bot}"
SERVICE_NAME="${SERVICE_NAME:-amoeba-discord-bot}"
SERVICE_FILE="${APP_DIR}/deploy/${SERVICE_NAME}.service"

if [[ ! -d "${APP_DIR}/.git" ]]; then
  echo "Expected a git checkout at ${APP_DIR}."
  echo "Clone the repository there first, then rerun this script."
  exit 1
fi

if [[ ! -f "${APP_DIR}/.env" ]]; then
  echo "Missing ${APP_DIR}/.env."
  echo "Copy .env.example to .env and fill in the live tokens on the Pi."
  exit 1
fi

cd "${APP_DIR}"
npm ci --omit=dev
npm run check:config

sudo cp "${SERVICE_FILE}" "/etc/systemd/system/${SERVICE_NAME}.service"
sudo systemctl daemon-reload
sudo systemctl enable "${SERVICE_NAME}.service"
sudo systemctl restart "${SERVICE_NAME}.service"
sudo systemctl --no-pager --full status "${SERVICE_NAME}.service"
