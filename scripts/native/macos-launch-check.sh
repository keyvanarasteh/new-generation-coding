#!/usr/bin/env bash
# Hosted-runner only. Usage: macos-launch-check.sh APP_BUNDLE
# Launches a sandboxed copy of the store app and fails if it exits during startup.
set -euo pipefail
: "${GITHUB_ACTIONS:?Run this in GitHub Actions}"
work=$(mktemp -d "$RUNNER_TEMP/ngc-launch.XXXXXX")
trap 'rm -rf "$work"' EXIT
copy="$work/$(basename "$1")"
ditto "$1" "$copy"
# macOS kills an ad-hoc app that claims an application identifier without a real profile.
rm -f "$copy/Contents/embedded.provisionprofile"
cp src-tauri/Entitlements.appstore.plist "$work/entitlements.plist"
/usr/libexec/PlistBuddy -c 'Delete :com.apple.application-identifier' "$work/entitlements.plist" 2>/dev/null || true
/usr/libexec/PlistBuddy -c 'Delete :com.apple.developer.team-identifier' "$work/entitlements.plist" 2>/dev/null || true
codesign --force --sign - --entitlements "$work/entitlements.plist" "$copy"
"$copy/Contents/MacOS/new-generation-coding" > "$work/app.log" 2>&1 &
pid=$!
sleep 20
if ! kill -0 "$pid" 2>/dev/null; then
  cat "$work/app.log" >&2
  echo "The app exited during startup." >&2
  exit 1
fi
kill "$pid"
wait "$pid" 2>/dev/null || true
echo "The sandboxed app stayed running."
