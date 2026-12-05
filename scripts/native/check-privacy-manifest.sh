#!/usr/bin/env bash
# Usage: check-privacy-manifest.sh APP_BUNDLE [MANIFEST_DIRECTORY_INSIDE_BUNDLE]
# Fails when the binary imports a required-reason API that the bundled manifest does not declare.
set -euo pipefail
app=$1
manifest="$app/${2:-.}/PrivacyInfo.xcprivacy"
test -f "$manifest" || { echo "Missing privacy manifest: $manifest" >&2; exit 1; }
plutil -lint "$manifest"

symbols=$(find "$app" -type f \( -perm -u+x -o -name '*.dylib' \) -print0 |
  while IFS= read -r -d '' file; do
    if file -b "$file" | grep -q Mach-O; then nm -u "$file"; fi
  done | sed -E 's/^[[:space:]]*(U[[:space:]]+)?//; s/\$INODE64$//' | sort -u)
test -n "$symbols" || { echo "No imported symbols found." >&2; exit 1; }

status=0
require() {
  local category=$1 pattern=$2 found
  found=$(grep -E "^($pattern)$" <<< "$symbols" | tr '\n' ' ' || true)
  [[ -n "$found" ]] || return 0
  echo "$category: $found"
  if ! grep -q "NSPrivacyAccessedAPICategory$category<" "$manifest"; then
    echo "Declare NSPrivacyAccessedAPICategory$category in $manifest" >&2
    status=1
  fi
}
require FileTimestamp '_(stat|fstat|fstatat|lstat|getattrlist|getattrlistbulk|fgetattrlist|getattrlistat)'
require SystemBootTime '_mach_absolute_time'
require DiskSpace '_(statfs|statvfs|fstatfs|fstatvfs)'
require UserDefaults '_OBJC_CLASS_\$_NSUserDefaults'
exit $status
