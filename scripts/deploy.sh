#!/usr/bin/env bash
set -euo pipefail

: "${GIT_PAGES_PASSWORD:?GIT_PAGES_PASSWORD is required}"

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DIST="${1:-$ROOT/dist}"

docker run --rm \
  -e GIT_PAGES_PASSWORD \
  -v "$DIST:/site:ro" \
  codeberg.org/git-pages/git-pages-cli:latest \
  https://preisle.timo.wtf \
  --upload-dir /site \
  --server pages.app.timo.wtf \
  --incremental
