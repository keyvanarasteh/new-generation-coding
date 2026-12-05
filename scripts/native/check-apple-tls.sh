#!/usr/bin/env bash
# Fails if an Apple target would bundle its own encryption library. The
# ITSAppUsesNonExemptEncryption=false declaration depends on this.
set -euo pipefail
cd "$(dirname "$0")/../../src-tauri"
[[ $# -gt 0 ]] || { echo "Usage: $0 TARGET_TRIPLE..." >&2; exit 64; }
for target in "$@"; do
  crates=$(cargo tree --locked --target "$target" -e normal --prefix none --format '{p}')
  if grep -E '^(rustls|ring|aws-lc-rs|aws-lc-sys|openssl|openssl-sys|boring|aes|aes-gcm|chacha20|chacha20poly1305) v' <<< "$crates"; then
    echo "$target bundles the encryption crates above." >&2
    exit 1
  fi
  echo "$target uses Apple's TLS only."
done
