#!/usr/bin/env bash
# Regenerate LAB_GUIDE.pdf from LAB_GUIDE.md (macOS; needs Node and Google Chrome).
set -euo pipefail
cd "$(dirname "$0")/.."
tmp="$(mktemp -d)"
npx -y marked@15 --gfm -i LAB_GUIDE.md -o "$tmp/body.html"
{ echo '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Lab: Build an AI-Assisted Pull Request Pipeline</title><style>'
  cat scripts/guide.css
  echo '</style></head><body>'; sed 's/\[ \] /☐ /' "$tmp/body.html"; echo '</body></html>'; } > "$tmp/guide.html"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$PWD/LAB_GUIDE.pdf" "$tmp/guide.html"
rm -rf "$tmp"
