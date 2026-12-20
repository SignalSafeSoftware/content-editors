# Gallery-only Content Editor cohort

This fixture is an unchanged normal npm archive from the separately reviewed
Content Editor source. It supplies the optional tab-state notification exercised
by the synthetic gallery. The portable library and installed consumer gates first
use the published dependency pinned in the package lock.

`provenance.json` records the exact archive name, package/version, SHA-256 and
reviewer-established source repository/commit. Offline CI verifies archive identity,
safe members, exact installed bytes, unchanged authority files, host peer versions
and unrelated installed package manifests. It does not independently fetch or verify
the declared source commit. Do not patch or repack the archive or replace provenance
with a provisional local checkout hash.

Run `npm ci --ignore-scripts` and normal library gates before
`npm run showcase:prepare-cohort`, `npm run showcase:build` and
`npm run showcase:test`. Preparation uses `npm install --no-save` with lock reading
enabled. `npm ci --ignore-scripts` restores the published dependency graph. A failed
installation/verification attempts that restoration automatically and reports errors.

The npm files allowlist excludes this fixture. It is not an npm release or real-host
adoption. Remove it only after the optional upstream API is available in an explicitly
approved registry dependency and the corresponding host integration is qualified.
