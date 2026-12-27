# Released Content Editor archive seal

This unchanged normal Content Editor 0.1.19 archive from source commit
`8ee7e63c528222782c78a15f174768690f600afb` requires MDXEditor 4.6.3. The same
306-member archive is now published in the official npm registry. Its SHA-256,
154 source fingerprints and existing provenance remain unchanged. The archive stays outside Git.

The package check retrieves this exact release from the official npm registry.
It rejects redirects, verifies its SHA-256 before reading members, and checks
the registry lock integrity, dependencies, peers, MDX version and installed
bytes in each temporary React 18 and 19 consumer. It does not independently
fetch the historical source commit. The gallery uses the local Page workspace.

Only the temporary consumers of this historical archive override its exact
MDXEditor pin with 5.0.7. [GHSA-73fj-v2mp-v7cv](https://github.com/mdx-editor/editor/security/advisories/GHSA-73fj-v2mp-v7cv)
affects every 4.x release. The verifier checks the original declaration,
then requires a single patched installation with the reviewed registry URL
and integrity. The workspace consumers must remain free of MDXEditor.
The override does not change packages already on npm.
