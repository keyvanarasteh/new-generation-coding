#!/usr/bin/env bash
# Maintainer-only: stores the Mac App Store signing material in the native-release
# GitHub environment. Values are piped to gh and never printed or copied.
set -euo pipefail

usage="Usage: $0 PROFILE.provisionprofile APP_CERTIFICATE.p12 INSTALLER_CERTIFICATE.p12"
[[ $# -eq 3 ]] || { echo "$usage" >&2; exit 64; }
profile=$1 app_p12=$2 installer_p12=$3
for file in "$profile" "$app_p12" "$installer_p12"; do
  [[ -f "$file" ]] || { echo "Missing file: $file" >&2; exit 66; }
done
repo=keyvanarasteh/new-generation-coding

identifier=$(security cms -D -i "$profile" | plutil -extract 'Entitlements.com\.apple\.application-identifier' raw -)
[[ "$identifier" == 85LMQ23WJC.com.qrofessor.coding ]] || { echo "Wrong provisioning profile: $identifier" >&2; exit 65; }

read -rsp 'Export password for the app certificate: ' app_password; echo
read -rsp 'Export password for the installer certificate: ' installer_password; echo
[[ -n "$app_password" && -n "$installer_password" ]] || { echo 'Both passwords are required.' >&2; exit 65; }

put() { gh secret set "$1" --repo "$repo" --env native-release; }
base64 -i "$profile" | tr -d '\n' | put MACOS_APP_STORE_PROVISION_PROFILE
base64 -i "$app_p12" | tr -d '\n' | put MACOS_APP_STORE_APP_CERTIFICATE
printf '%s' "$app_password" | put MACOS_APP_STORE_APP_CERTIFICATE_PASSWORD
base64 -i "$installer_p12" | tr -d '\n' | put MACOS_APP_STORE_INSTALLER_CERTIFICATE
printf '%s' "$installer_password" | put MACOS_APP_STORE_INSTALLER_CERTIFICATE_PASSWORD
echo 'Stored. Delete the two .p12 files, or move them to your encrypted backup.'
