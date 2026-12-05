#!/usr/bin/env bash
# Downloads a capture run into the ignored .astro/app-store-screenshots/ directory.
set -euo pipefail
[[ $# -eq 1 && "$1" =~ ^[0-9]+$ ]] || { echo "Usage: $0 RUN_ID" >&2; exit 64; }
root=$(git rev-parse --show-toplevel)
cd "$root"
[[ "$root" == /Volumes/Projects/* ]] || { echo "Use a working copy on /Volumes/Projects." >&2; exit 1; }
git check-ignore -q .astro/app-store-screenshots/x.png || { echo "The screenshot directory is not ignored." >&2; exit 1; }
target=.astro/app-store-screenshots
[[ ! -e "$target" ]] || { echo "$target already exists. Move or remove it first." >&2; exit 1; }
[[ $(gh run view "$1" --json conclusion --jq .conclusion) == success ]] || { echo "Run $1 did not succeed." >&2; exit 1; }
mkdir -p "$target"
trap 'rm -rf "$target"' ERR
gh run download "$1" --pattern 'app-store-screenshots-*' --dir "$target"
find "$target" -mindepth 2 -type f -exec mv {} "$target"/ \;
find "$target" -mindepth 1 -type d -empty -delete
cat "$target"/manifest-*.jsonl | jq -s . > "$target/manifest.json"
rm "$target"/manifest-*.jsonl
echo "Saved $(jq length "$target/manifest.json") screenshots to $root/$target"
