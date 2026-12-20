# Released Content Editor archive seal

This unchanged normal Content Editor 0.1.19 archive from source commit
`8ee7e63c528222782c78a15f174768690f600afb` requires MDXEditor 4.6.3. The same
306-member archive is now published in the official npm registry. Its SHA-256,
154 source fingerprints and existing provenance remain unchanged. The older
`../content-editor-candidate/` archive and provenance remain historical evidence.

`showcase:prepare-cohort` verifies the normal registry installation against this
seal, the official locked URL/integrity, host peers and MDX security version. It
performs no local archive install, temporary dependency override or authority
mutation. Normal React 18/19 consumer checks likewise compare all installed
Content and Slide archive bytes. Registry qualification does not independently
fetch the declared historical source commit.

This retained seal is outside the npm files allowlist. The package manifest now
declares `^0.1.19 || ^0.2.0`, and the normal registry lock selects that published release.
