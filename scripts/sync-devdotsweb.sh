#!/bin/bash
# Sync the dotfiles into the website branch.
#
# The DEVdots website lives on the devdotsweb branch (see website/). To keep
# the site always current with the dotfiles, this script merges the latest
# dev tip into devdotsweb and pushes it. Vercel then rebuilds the site, and
# the website build runs tests/run-tests.sh, so a deploy only happens when
# the dotfiles suite passes.
#
# Usage: scripts/sync-devdotsweb.sh
#
# Run it after pushing dev. Resolve any merge conflict, then re-run.
set -euo pipefail

git fetch origin
git checkout devdotsweb
git merge dev --no-edit
git push origin devdotsweb

echo "devdotsweb synced with dev. Vercel rebuilds the site and reruns the dotfiles suite."
