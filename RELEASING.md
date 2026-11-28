# Releases and demo publication

## Verify locally

Use Node 24 and Yarn 1.22.22. From this repository:

```sh
yarn install --frozen-lockfile --ignore-scripts
yarn typecheck
yarn lint
yarn test:coverage
yarn build
yarn showcase:build
yarn showcase:check
npm pack --ignore-scripts --dry-run
```

Inspect the pack for ESM, declarations, CSS, README, MIT LICENSE, changelog and
maintained docs. Keep strict coverage and source-fingerprint checks. Test packed
consumers as well as source when changing runtime exports. Do not modify generated
contracts by hand or publish an existing version again.

## Publish the demo

Repository Settings → Pages must use GitHub Actions. The Pages workflow builds and
checks the complete static demo on pull requests and pushes to main. Deployment
runs only on a main push or a manually dispatched main workflow, using the
`github-pages` environment, Pages write and OIDC permissions. The private
repository build job grants Pages read permission to configure-pages; write
permission remains confined to deployment. No npm token, API
credentials, backend or customer data is required. Project-relative asset URLs and
bundled theme/JSONEditor licenses must pass the build checker before deployment.
Confirm the Actions deployment and visit the returned Pages URL; a README link
alone does not establish publication. Keep repository visibility unchanged.

## npm release

A demo deployment is separate from registry publication. Bump the package version
only for an authorized release, update the lockfile and dependent editor pin when
needed, run the checks above and the host adoption gates, then use the repository's
reviewed release procedure. Never put local file dependencies or private credentials
in a published manifest. Release tags and npm publication require their own scope.

## Earlier repository record

# Releases

## Current npm publishing: GitHub Actions OIDC

The npm package `@signalsafe/lesson-editor-react` uses trusted publishing from
`SignalSafeSoftware/lesson-editor-react`, workflow `ci.yml`. The connection permits
`npm publish` and staged publishing; separate dist-tag management is not granted.
Publishing jobs use GitHub-hosted runners, Node 24, npm 11.21.2 and scoped
`id-token: write` permission. Reusable workflow callers also grant this permission.
No `NPM_TOKEN` publishing secret or `npm whoami` precheck is required.

For this migration, release `0.2.3` with immutable tag `v0.2.3`
after the migration PR and all required checks pass. Publish only through the
workflow after merging the reviewed commit; do not move an existing release tag.
Existing quality gates, package smoke checks and approved-archive checks remain
required wherever configured. Python releases and dependency-install credentials
are independent of this npm authentication change.

Verify the GitHub publish job succeeds, npm serves the expected version/archive,
and the package's trusted publisher status becomes validated. A newly saved
connection must publish within npm's two-day validation window. Retain existing
token access until OIDC publishing is verified; disabling token publishing and
removing unused secrets is a separate follow-up. Never log credentials or OIDC tokens.


## Initial migration attempt

The immutable `v0.2.2` workflow passed verification but failed before npm publication
because its archive path omitted the explicit `./` prefix. Version 0.2.3 corrects
that workflow path; the failed tag is retained and is not moved or reused.
