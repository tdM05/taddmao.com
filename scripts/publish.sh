#!/usr/bin/env bash
# Publish the site in one step: refresh the CV, commit everything, push.
# Cloudflare Pages then rebuilds and redeploys automatically (~1 min).
#
# Usage:
#   npm run publish                 # commits all changes as "Update site"
#   npm run publish -- "message"    # commits all changes with your message
set -euo pipefail
cd "$(dirname "$0")/.."            # repo root

# 1. Refresh the CV from its own source build so public/cv.pdf is current.
#    (cv/ is a separate repo that Cloudflare never sees, so this must run
#    locally. Reuses cv/Makefile's tested `publish` target: pdflatex + copy.)
if [ -f cv/Makefile ] && command -v make >/dev/null 2>&1; then
  make -C cv publish
fi

# 2. Stage everything that would be deployed.
git add -A

# 3. Nothing changed? Stop cleanly.
if git diff --cached --quiet; then
  echo "✓ Nothing to publish — working tree is clean."
  exit 0
fi

# 4. Show what's being shipped, then commit + push.
echo "Publishing these changes:"
git status --short
echo
git commit -m "${1:-Update site}"
git push
echo "✓ Published — Cloudflare will rebuild and redeploy shortly."
