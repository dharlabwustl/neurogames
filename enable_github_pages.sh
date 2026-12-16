#!/usr/bin/env bash

set -Eeuo pipefail

usage() {
  cat <<'USAGE'
Usage: ./enable_github_pages.sh

Pushes the current branch to the existing GitHub repository and enables or
updates GitHub Pages. If docs/ exists, GitHub Pages publishes that directory;
otherwise it publishes the repository root.
USAGE
}

if (($# > 0)); then
  case "$1" in
    -h|--help)
      usage
      exit 0
      ;;
    *)
      printf 'Unknown option: %s\n' "$1" >&2
      usage >&2
      exit 2
      ;;
  esac
fi

command -v gh >/dev/null 2>&1 || {
  printf 'Error: GitHub CLI (gh) is required. Install it and run: gh auth login\n' >&2
  exit 1
}

gh auth status >/dev/null 2>&1 || {
  printf 'Error: GitHub CLI is not authenticated. Run: gh auth login\n' >&2
  exit 1
}

git rev-parse --is-inside-work-tree >/dev/null 2>&1 || {
  printf 'Error: run this script from inside the existing Git repository.\n' >&2
  exit 1
}

git remote get-url origin >/dev/null 2>&1 || {
  printf 'Error: this repository does not have an origin remote.\n' >&2
  exit 1
}

branch="$(git branch --show-current)"
[[ -n "$branch" ]] || {
  printf 'Error: the repository is in detached HEAD state.\n' >&2
  exit 1
}

repo="$(gh repo view --json nameWithOwner --jq '.nameWithOwner')"
pages_path="/"
if [[ -d docs ]]; then
  pages_path="/docs"
fi

printf 'Pushing branch %s to %s\n' "$branch" "$repo"
git push --set-upstream origin "$branch"

printf 'Configuring GitHub Pages from %s\n' "$pages_path"
if gh api "repos/$repo/pages" >/dev/null 2>&1; then
  gh api --method PUT "repos/$repo/pages" \
    -f "source[branch]=$branch" \
    -f "source[path]=$pages_path" >/dev/null
else
  gh api --method POST "repos/$repo/pages" \
    -f "source[branch]=$branch" \
    -f "source[path]=$pages_path" >/dev/null
fi

pages_url="$(gh api "repos/$repo/pages" --jq '.html_url')"
printf 'GitHub Pages: %s\n' "$pages_url"
