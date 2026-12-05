#!/usr/bin/env bash
# Adds the privacy manifest to the generated iOS project. Run after `tauri ios init`.
set -euo pipefail
project=src-tauri/gen/apple
target=("$project"/*_iOS)
test "${#target[@]}" = 1 && test -d "${target[0]}" || { echo "Expected one generated iOS target directory." >&2; exit 1; }
cp src-tauri/PrivacyInfo.xcprivacy "${target[0]}/"
(cd "$project" && xcodegen generate)
grep -q 'PrivacyInfo.xcprivacy in Resources' "$project"/*.xcodeproj/project.pbxproj ||
  { echo "The privacy manifest is not a bundle resource." >&2; exit 1; }
