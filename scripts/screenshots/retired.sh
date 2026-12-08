#!/usr/bin/env bash
# Screenshots of pages retired since a date into screenshots/retired/.
#
# Each commit since then that deleted or renamed page files in src/pages or
# src/content is built from its parent (the last state with the old pages).
# Pages missing from the next newer build and from today's build get captured.
#
# Usage: scripts/screenshots/retired.sh [since]   (default: Jan 1 of this year)
# Example: pnpm screenshots:retired 2026-10-01
set -euo pipefail

cd "$(dirname "$0")/../.."
root="$PWD"
since="${1:-$(date +%Y)-01-01}"
work="$(mktemp -d)"
trap 'rm -rf "$work"; git worktree prune' EXIT

PUBLIC_STAGE=production pnpm build
newer="$root/dist"

# Page files only: images or _partials alone don't retire pages
pages=(
  ':(glob)src/pages/**/*.astro' ':(glob)src/pages/**/*.md' ':(glob)src/pages/**/*.mdx'
  ':(glob)src/content/**/*.md' ':(glob)src/content/**/*.mdx'
  ':(glob,exclude)**/_*/**' ':(glob,exclude)**/_*'
)

for sha in $(git log --since="$since" --diff-filter=DR --format=%h -- "${pages[@]}"); do
  dir="$work/$sha"
  git worktree add --detach "$dir" "$sha^"
  if ! compgen -G "$dir/astro.config.*" >/dev/null; then
    echo "Skipping $sha: not an Astro build" >&2
    continue
  fi
  if ! (cd "$dir" && pnpm install --frozen-lockfile --ignore-scripts && PUBLIC_STAGE=production pnpm build); then
    echo "Skipping $sha: build failed" >&2
    continue
  fi

  SCREENSHOTS_DIST="$dir/dist" \
    SCREENSHOTS_EXCLUDE="$newer:$root/dist" \
    SCREENSHOTS_OUT="$root/screenshots/retired" \
    pnpm playwright test --config=scripts/screenshots/playwright.config.ts --pass-with-no-tests ||
    echo "Some screenshots failed for $sha, see above" >&2
  newer="$dir/dist"
done
