# Releases and Pages

Use Node 24 and Yarn 1.22.22. Run the established gates:

```sh
yarn install --frozen-lockfile --ignore-scripts
yarn check:boundaries
yarn typecheck
yarn lint
yarn test:coverage
yarn build
yarn showcase:build
node node_modules/@playwright/test/cli.js install chromium
yarn showcase:test
npm pack --ignore-scripts --dry-run
```

Keep all four slide coverage thresholds at 100%. Check ESM, declarations, CSS,
source fingerprints and shipped README, LICENSE, changelog and documentation.
Keep lesson/learning/simulator dependencies and host HTTP contracts out of portable
source. Validate packed consumers and actual host integration before adoption.

## Review and publication

Changes go through a pull request, Dependency review and the existing verify/Sonar
gate. Preserve history, existing tag identities, repository visibility and required
checks. The Pages workflow deploys checked synthetic demo assets from main using
the GitHub Pages environment and OIDC permissions.

New slide releases use `slide-editor-vVERSION`; legacy `vVERSION` tags identify the
predecessor package and must never be overwritten. A release tag must match the
manifest version. The release workflow re-verifies, packs and checks the exact
archive, stores its SHA-256 checksum, then publishes that archive to npm.

The first package publication requires authenticated npm maintainer access. After
bootstrap, configure npm trusted publishing for organization `SignalSafeSoftware`,
repository `slide-editor-react`, workflow `release.yml`, allowing publication.
Trusted publishing is tied to the repository identity and exact workflow filename.
The private repository visibility is preserved; do not assert public npm provenance
for a private source repository. Never expose a token in logs or committed files.

Verify the npm version, tarball integrity, source fingerprints and public demo after
publication. Only then replace DeliveryPlus's local migration candidate with the
exact registry version and integrity-pinned lockfile and remove its temporary local
candidate exception. Run host package/source checks, lint/types, focused integration
coverage and affected builds. Preserve unrelated uncommitted host work.

## Authorized 2026-11-29 release without deployment

The current package release is authorized; publication remains conditional on its existing verify/release workflow and registry prerequisites. Main merge commit subjects include `[skip deploy]`. The Pages deploy job alone honors this marker; gallery builds, tests and artifact upload still run. Tag workflows publish the verified npm archive and do not trigger Pages. Normal future main pushes and explicit manual Pages runs retain their existing deployment policy. This release does not authorize a Pages or application deployment.
