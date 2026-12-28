#!/usr/bin/env bash
set -euo pipefail

echo Installing foundryup...

export FOUNDRY_DIR="${FOUNDRY_DIR:-$HOME/.foundry}"
FOUNDRY_BIN_DIR="$FOUNDRY_DIR/bin"
BIN_URL="https://raw.githubusercontent.com/foundry-rs/foundry/master/foundryup/foundryup"
BIN_PATH="$FOUNDRY_BIN_DIR/foundryup"

mkdir -p "$FOUNDRY_BIN_DIR" "$FOUNDRY_DIR/share/man/man1"
curl -fL "$BIN_URL" -o "$BIN_PATH"
chmod +x "$BIN_PATH"
"$BIN_PATH"
