#!/usr/bin/env bash

set -Eeuo pipefail

usage() {
  cat <<'USAGE'
Usage: ./create_github_repo.sh [--public|--private|--internal]

Creates a GitHub repository named after the current directory and pushes the
current directory to it. The default visibility is private.
USAGE
}

visibility="private"
while (($# > 0)); do
  case "$1" in
    --public|--private|--internal)
      visibility="${1#--}"
      ;;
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
  shift
done

command -v gh >/dev/null 2>&1 || {
  printf 'Error: GitHub CLI (gh) is required. Install it and run: gh auth login\n' >&2
  exit 1
}

gh auth status >/dev/null 2>&1 || {
  printf 'Error: GitHub CLI is not authenticated. Run: gh auth login\n' >&2
  exit 1
}

repo_name="$(basename "$PWD")"
[[ -n "$repo_name" && "$repo_name" != "." ]] || {
  printf 'Error: could not determine the repository name from the current directory.\n' >&2
  exit 1
}

if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  if git remote get-url origin >/dev/null 2>&1; then
    printf 'Error: this directory already has an origin remote (%s).\n' \
      "$(git remote get-url origin)" >&2
    exit 1
  fi
else
  git init
fi

if ! git rev-parse --verify HEAD >/dev/null 2>&1; then
  git add --all
  git diff --cached --quiet || git commit -m "Initial commit"
fi

printf 'Creating %s GitHub repository: %s\n' "$visibility" "$repo_name"
gh repo create "$repo_name" \
  "--$visibility" \
  --source=. \
  --remote=origin \
  --push

printf 'Done: %s\n' "$(git remote get-url origin)"
