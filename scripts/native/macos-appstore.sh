#!/usr/bin/env bash
# Hosted-runner only: builds, signs, verifies, and attaches the Mac App Store package.
set -euo pipefail

: "${RUNNER_TEMP:?Run this in GitHub Actions}" "${GITHUB_RUN_NUMBER:?}" "${GITHUB_REF_NAME:?}"
: "${PROFILE:?Missing MACOS_APP_STORE_PROVISION_PROFILE}"
: "${APP_CERTIFICATE:?Missing MACOS_APP_STORE_APP_CERTIFICATE}"
: "${APP_CERTIFICATE_PASSWORD:?Missing MACOS_APP_STORE_APP_CERTIFICATE_PASSWORD}"
: "${INSTALLER_CERTIFICATE:?Missing MACOS_APP_STORE_INSTALLER_CERTIFICATE}"
: "${INSTALLER_CERTIFICATE_PASSWORD:?Missing MACOS_APP_STORE_INSTALLER_CERTIFICATE_PASSWORD}"
: "${APP_IDENTITY:?Missing MACOS_APP_STORE_APP_SIGNING_IDENTITY}"
: "${INSTALLER_IDENTITY:?Missing MACOS_APP_STORE_INSTALLER_SIGNING_IDENTITY}"
: "${APPLE_TEAM_ID:?Missing APPLE_TEAM_ID}"

umask 077
work=$(mktemp -d "$RUNNER_TEMP/ngc-appstore.XXXXXX")
keychain="$work/signing.keychain-db"
keychain_password=$(openssl rand -hex 24)
original_keychains=()
while IFS= read -r line; do original_keychains+=("$line"); done < <(security list-keychains -d user | tr -d ' "')
cleanup() {
  security list-keychains -d user -s "${original_keychains[@]}" || true
  security delete-keychain "$keychain" 2>/dev/null || true
  rm -rf "$work" src-tauri/target/appstore.provisionprofile
}
trap cleanup EXIT

security create-keychain -p "$keychain_password" "$keychain"
security set-keychain-settings -lut 7200 "$keychain"
security unlock-keychain -p "$keychain_password" "$keychain"
for kind in APP INSTALLER; do
  certificate="${kind}_CERTIFICATE"
  password="${kind}_CERTIFICATE_PASSWORD"
  printf '%s' "${!certificate}" | base64 --decode > "$work/$kind.p12"
  security import "$work/$kind.p12" -k "$keychain" -P "${!password}" -T /usr/bin/codesign -T /usr/bin/productbuild
done
security set-key-partition-list -S apple-tool:,apple:,codesign: -s -k "$keychain_password" "$keychain" > /dev/null
security list-keychains -d user -s "$keychain" "${original_keychains[@]}"

# Secrets are on disk under mode 600; everything bundled into the app must stay world-readable.
umask 022
mkdir -p src-tauri/target
printf '%s' "$PROFILE" | base64 --decode > src-tauri/target/appstore.provisionprofile
# The profile is public to every installed copy; it only needs to be readable inside the bundle.
chmod 644 src-tauri/target/appstore.provisionprofile
security cms -D -i src-tauri/target/appstore.provisionprofile > "$work/profile.plist"
profile_app=$(/usr/libexec/PlistBuddy -c 'Print :Entitlements:com.apple.application-identifier' "$work/profile.plist")
test "$profile_app" = "$APPLE_TEAM_ID.com.qrofessor.coding" || { echo "Provisioning profile is for another app." >&2; exit 1; }

export NGC_STORE_BUILD=1
rustup toolchain install stable --profile minimal
rustup target add aarch64-apple-darwin x86_64-apple-darwin --toolchain stable
npm ci
npm run tauri -- icon public/favicon.svg
build_config=$(jq -cn --arg build "$GITHUB_RUN_NUMBER" '{bundle:{macOS:{bundleVersion:$build}}}')
APPLE_SIGNING_IDENTITY="$APP_IDENTITY" npm run tauri -- build --ci --target universal-apple-darwin --bundles app \
  --config src-tauri/tauri.appstore.conf.json --config "$build_config" -- --locked

app="src-tauri/target/universal-apple-darwin/release/bundle/macos/New Generation Coding.app"
node scripts/native/macos-package.mjs "$app" "$GITHUB_RUN_NUMBER"
output="$work/out"
mkdir "$output"
package="$output/New-Generation-Coding-macOS-AppStore.pkg"
xcrun productbuild --sign "$INSTALLER_IDENTITY" --component "$app" /Applications "$package"
node scripts/native/macos-package.mjs "$package" "$GITHUB_RUN_NUMBER"
(cd "$output" && shasum -a 256 New-Generation-Coding-macOS-AppStore.pkg > SHA256SUMS-macOS-AppStore.txt)
# Checksum first: a rerun treats the package asset as the marker of a complete upload.
gh release upload "$GITHUB_REF_NAME" "$output/SHA256SUMS-macOS-AppStore.txt" --clobber
gh release upload "$GITHUB_REF_NAME" "$package"
