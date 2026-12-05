#!/usr/bin/env bash
# Hosted-runner only. Usage: capture-ios.sh APP_BUNDLE OUTPUT_DIR
set -euo pipefail
: "${GITHUB_ACTIONS:?Run this in GitHub Actions}"
app=$1 output=$2
bundle=com.qrofessor.coding
mkdir -p "$output"
runtime=$(xcrun simctl list runtimes -j | jq -r '[.runtimes[] | select(.isAvailable and .platform == "iOS")] | last | .identifier')

capture_family() {
  local family=$1 pattern=$2 type device udid screen file
  type=$(xcrun simctl list devicetypes -j | jq -r --arg p "$pattern" '[.devicetypes[] | select(.name | test($p))] | last')
  device=$(jq -r .name <<< "$type")
  udid=$(xcrun simctl create "capture-$family" "$(jq -r .identifier <<< "$type")" "$runtime")
  xcrun simctl boot "$udid"
  xcrun simctl bootstatus "$udid" -b
  xcrun simctl ui "$udid" appearance light
  xcrun simctl status_bar "$udid" override --time 9:41 --batteryState charged --batteryLevel 100 --wifiBars 3 --cellularBars 4
  for screen in $(jq -r '.[].id' scripts/screenshots/screens.json); do
    xcrun simctl uninstall "$udid" "$bundle" 2>/dev/null || true
    xcrun simctl install "$udid" "$app"
    SIMCTL_CHILD_NGC_CAPTURE_SCREEN="$screen" xcrun simctl launch "$udid" "$bundle"
    sleep 15
    file="$output/$family-$screen.png"
    xcrun simctl io "$udid" screenshot "$file"
    node scripts/screenshots/manifest.mjs "$file" "$family" "$device" "$screen" "$output/manifest-ios.jsonl"
  done
  xcrun simctl shutdown "$udid"
}

capture_family iphone '^iPhone 1[67] Pro Max$'
capture_family ipad '^iPad Pro 13-inch'
