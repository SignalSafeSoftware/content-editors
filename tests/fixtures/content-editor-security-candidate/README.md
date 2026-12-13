# Gallery security candidate

This separately named fixture is the unchanged normal Content Editor 0.1.19 npm
archive from source commit `8ee7e63c528222782c78a15f174768690f600afb`. It requires
MDXEditor 4.6.3. The 306 archive members and 154 source-manifest fingerprints are
reviewed alongside its SHA-256 provenance. The historical
`../content-editor-candidate/` archive and provenance remain byte-identical.

`showcase:prepare-cohort` derives a disposable locked cohort and performs a fresh
`npm ci`, then installs that verified tree in the owning checkout. It verifies
this archive, its installed bytes, unchanged package/lock authorities, host peers
and unrelated installed package manifests. The only permitted change
besides Content is MDXEditor 4.5.0 → 4.6.3; its dependency declarations must remain
identical, and the other installed package manifests must remain unchanged.
It does not verify the remote source commit independently. Run the normal
published-lock checks before preparing this gallery-only cohort. Restore that
graph with `npm ci --ignore-scripts`.

This fixture is outside the npm files allowlist. Registry publication and adoption
are separate prerequisites: the package manifest still declares its available
compatible Content version and the lock selects the published release.
