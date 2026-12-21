#!/usr/bin/env bash
set -euo pipefail

# Both galleries use the same pinned Linux browser, libraries and fonts.
image='mcr.microsoft.com/playwright:v1.66.0-noble@sha256:34fd38488e4367bb217f88795119f8f07eb2822ee8684d7f24d3430945319bbe'
if [[ "$1" == --pull ]]; then
    exec docker pull "$image"
fi

version=$(node -p "require('@playwright/test/package.json').version")
if [[ "$image" != *":v$version-noble@"* ]]; then
    echo "Update the Playwright image tag and digest for @playwright/test $version." >&2
    exit 1
fi

# Retain the runner's Node 24, installed workspaces and paths for test reports.
# Only browser execution uses the image. Package and release checks stay on the host.
exec docker run --rm --init --shm-size=1g \
    --user "$(id -u):$(id -g)" --env HOME=/tmp --env CI=true \
    --volume "$(command -v node):/usr/local/bin/node:ro" \
    --volume "$GITHUB_WORKSPACE:$GITHUB_WORKSPACE" --workdir "$PWD" \
    "$image" node "$@"
