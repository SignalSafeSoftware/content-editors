#!/usr/bin/env bash
# Consume the evidence from check:package in this checkout. No publishing credentials.
set -euo pipefail
revision=$(git rev-parse HEAD)
test "$revision" = "${GITHUB_SHA:-$revision}"
git tag --list > coverage/tags.txt
node scripts/workspaces.mjs | jq -r 'keys[]' > coverage/owners.txt
while read -r slug; do
  curl --proto '=https' --fail --silent --show-error --retry 3 "https://registry.npmjs.org/@signalsafe%2f$slug" |
    jq -e --arg name "@signalsafe/$slug" 'select(.name == $name) | ."dist-tags".latest as $latest |
      {latest: $latest, versions: (.versions | keys), integrity: .versions[$latest].dist.integrity}' > "coverage/$slug.registry.json"
done < coverage/owners.txt
REVISION="$revision" TARGET="${1:-all}" node --input-type=module <<'NODE'
import { readFileSync } from 'node:fs';
import { paths, read } from './scripts/workspaces.mjs';
import { rehearse } from './scripts/rehearse.mjs';

const receipt = rehearse({
    revision: process.env.REVISION,
    target: process.env.TARGET,
    evidence: read('coverage/consumers.json'),
    registry: Object.fromEntries(Object.keys(paths).map(slug => [slug, read('coverage/' + slug + '.registry.json')])),
    tags: readFileSync('coverage/tags.txt', 'utf8').split('\n'),
});
console.log(JSON.stringify(receipt, null, 2));
NODE
