#!/usr/bin/env bash

# Install Node.js for the current user through nvm.
# Usage: bash scripts/install-node.sh

set -euo pipefail

nvm_dir="${NVM_DIR:-${HOME}/.nvm}"
nvm_version="${NVM_VERSION:-v0.40.3}"

if ! command -v bash >/dev/null 2>&1; then
  printf '%s\n' 'Bash is required to install Node.js.' >&2
  exit 1
fi

if ! command -v curl >/dev/null 2>&1 && ! command -v wget >/dev/null 2>&1; then
  printf '%s\n' 'curl or wget is required to download nvm.' >&2
  exit 1
fi

if [[ ! -s "${nvm_dir}/nvm.sh" ]]; then
  printf 'Installing nvm %s in %s...\n' "${nvm_version}" "${nvm_dir}"
  if command -v curl >/dev/null 2>&1; then
    curl -fsSL "https://raw.githubusercontent.com/nvm-sh/nvm/${nvm_version}/install.sh" | bash
  else
    wget -qO- "https://raw.githubusercontent.com/nvm-sh/nvm/${nvm_version}/install.sh" | bash
  fi
fi

# Load nvm in this process so the rest of the script works immediately.
export NVM_DIR="${nvm_dir}"
# nvm uses a few intentionally unset internal variables, so nounset must be
# disabled while loading and calling it.
set +u
# shellcheck disable=SC1090
source "${NVM_DIR}/nvm.sh"

printf '%s\n' 'Installing the latest Node.js LTS release...'
nvm install --lts
nvm alias default 'lts/*'
nvm use --lts >/dev/null

printf '\nNode.js installation complete:\n'
node --version
npm --version
printf '\nOpen a new shell before using node, or run:\n  source "%s/nvm.sh"\n' "${NVM_DIR}"
