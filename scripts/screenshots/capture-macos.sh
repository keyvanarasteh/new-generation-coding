#!/usr/bin/env bash
# Hosted-runner only. Usage: capture-macos.sh APP_BUNDLE OUTPUT_DIR
set -euo pipefail
: "${GITHUB_ACTIONS:?Run this in GitHub Actions}"
app=$1 output=$2
mkdir -p "$output"
executable="$app/Contents/MacOS/new-generation-coding"
defaults write com.apple.dock autohide -bool true && killall Dock || true
for screen in $(jq -r '.[].id' scripts/screenshots/screens.json); do
  NGC_CAPTURE_SCREEN="$screen" "$executable" &
  pid=$!
  sleep 15
  file="$output/mac-$screen.png"
  screencapture -x -R0,40,1024,640 "$file"
  kill "$pid"
  wait "$pid" 2>/dev/null || true
  node scripts/screenshots/scale-mac.mjs "$file"
  node scripts/screenshots/manifest.mjs "$file" mac "$(sw_vers -productName) $(sw_vers -productVersion)" "$screen" "$output/manifest-macos.jsonl"
done
