#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

case "${1:-}" in
  --dry-run)
    SITE_BASE="${SITE_BASE:-/new-generation-coding/}" \
      SITE_ORIGIN="${SITE_ORIGIN:-https://keyvanarasteh.github.io}" npm run build
    ;;
  "")
    gh workflow run deploy-pages.yml --ref main
    ;;
  -h|--help)
    printf '%s\n' 'Usage: scripts/deploy-page.sh [--dry-run]' \
      'Use --dry-run to build the Pages version locally in dist/.' \
      'Without arguments, request deployment of the remote main branch through GitHub Actions.'
    ;;
  *)
    printf 'Unknown option: %s\n' "$1" >&2
    exit 2
    ;;
esac
