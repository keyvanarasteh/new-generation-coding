#!/usr/bin/env bash
# Maintainer-only: stores the Mac App Store signing material in the native-release
# GitHub environment. Values are piped to gh and never printed or copied.
set -euo pipefail

usage="Usage: $0 PROFILE.provisionprofile [APP_CERTIFICATE.p12 INSTALLER_CERTIFICATE.p12]"
[[ $# -eq 1 || $# -eq 3 ]] || { echo "$usage" >&2; exit 64; }
profile=$1
for file in "$@"; do
  [[ -f "$file" ]] || { echo "Missing file: $file" >&2; exit 66; }
done
repo=keyvanarasteh/new-generation-coding

identifier=$(security cms -D -i "$profile" | plutil -extract 'Entitlements.com\.apple\.application-identifier' raw -)
[[ "$identifier" == 85LMQ23WJC.com.qrofessor.coding ]] || { echo "Wrong provisioning profile: $identifier" >&2; exit 65; }

put() { gh secret set "$1" --repo "$repo" --env native-release; }

if [[ $# -eq 1 ]]; then
  # Export from Keychain in memory. The module cache stays off the system disk.
  here=$(cd "$(dirname "$0")" && pwd)
  [[ "$here" == /Volumes/* ]] || { echo 'Run from a working copy outside the system disk.' >&2; exit 1; }
  cache=$(mktemp -d "$here/../../.swift-cache.XXXXXX")
  trap 'rm -rf "$cache"' EXIT
  TMPDIR="$cache" swift -module-cache-path "$cache" "$here/export-signing-identities.swift"
  base64 -i "$profile" | tr -d '\n' | put MACOS_APP_STORE_PROVISION_PROFILE
  echo 'Stored all five secrets.'
  exit 0
fi
app_p12=$2 installer_p12=$3

read -rsp 'Export password for the app certificate: ' app_password; echo
read -rsp 'Export password for the installer certificate: ' installer_password; echo
[[ -n "$app_password" && -n "$installer_password" ]] || { echo 'Both passwords are required.' >&2; exit 65; }

base64 -i "$profile" | tr -d '\n' | put MACOS_APP_STORE_PROVISION_PROFILE
base64 -i "$app_p12" | tr -d '\n' | put MACOS_APP_STORE_APP_CERTIFICATE
printf '%s' "$app_password" | put MACOS_APP_STORE_APP_CERTIFICATE_PASSWORD
base64 -i "$installer_p12" | tr -d '\n' | put MACOS_APP_STORE_INSTALLER_CERTIFICATE
printf '%s' "$installer_password" | put MACOS_APP_STORE_INSTALLER_CERTIFICATE_PASSWORD
echo 'Stored. Delete the two .p12 files, or move them to your encrypted backup.'
