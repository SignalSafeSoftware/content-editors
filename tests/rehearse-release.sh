#!/usr/bin/env bash
# Consume the evidence from check:package in this checkout. No publishing credentials.
set -euo pipefail
revision=$(git rev-parse HEAD)
test "$revision" = "${GITHUB_SHA:-$revision}"
if [[ "${GITHUB_ACTIONS:-}" == true ]]; then
  test -n "$GITHUB_SHA"
  [[ "$GITHUB_RUN_ID" =~ ^[1-9][0-9]*$ && "$GITHUB_RUN_ATTEMPT" =~ ^[1-9][0-9]*$ ]] || exit 1
  # This guard authorizes local artifact checks only. It grants no release access.
  jq -se 'length == 1 and (.[0] |
    $ENV.GITHUB_REPOSITORY == "SignalSafeSoftware/content-editors" and .repository.full_name == $ENV.GITHUB_REPOSITORY and
    $ENV.GITHUB_REPOSITORY_ID == "1513343452" and .repository.id == 1513343452 and
    $ENV.GITHUB_REPOSITORY_OWNER_ID == "274973613" and .repository.owner.id == 274973613 and
    .repository.default_branch == "main" and .repository.archived == false and .repository.fork == false and
    ((.repository.private == true and .repository.visibility == "private") or
     (.repository.private == false and .repository.visibility == "public")) and
    ((($ENV.GITHUB_EVENT_NAME == "push" or $ENV.GITHUB_EVENT_NAME == "workflow_dispatch") and
      $ENV.GITHUB_REF == "refs/heads/main" and $ENV.GITHUB_REF_PROTECTED == "true") or
     ($ENV.GITHUB_EVENT_NAME == "pull_request" and $ENV.GITHUB_BASE_REF == "main" and
      .pull_request.base.ref == "main" and .pull_request.base.repo.id == .repository.id and
      (.number | type == "number" and . > 0 and floor == .) and
      $ENV.GITHUB_REF == "refs/pull/\(.number)/merge"))
  )' "$GITHUB_EVENT_PATH" > /dev/null
fi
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
    runId: process.env.GITHUB_RUN_ID,
    runAttempt: process.env.GITHUB_RUN_ATTEMPT,
    directory: 'coverage/consumers.json.archives',
    target: process.env.TARGET,
    evidence: read('coverage/consumers.json'),
    registry: Object.fromEntries(Object.keys(paths).map(slug => [slug, read('coverage/' + slug + '.registry.json')])),
    tags: readFileSync('coverage/tags.txt', 'utf8').split('\n'),
});
console.log(JSON.stringify(receipt, null, 2));
NODE
