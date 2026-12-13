# Slide editor gallery

This gallery composes the package's `SlideWorkspace`, `SlideCollectionPanel`, slide commands, playback and speech controls with the content editor's actual authoring workspace and canvas renderer. It does not depend on learning-react or include lesson metadata.

The synthetic presentation supports Heading and Paragraph blocks. Canvas settings, inline editing, the inspector, Source validation, history and slide reordering use the shared components. Slide content and narration/voice settings share Undo/Redo and the Save/Cancel checkpoint. Save and Cancel operate on an in-memory sample; reloading resets it.

The site offers ten themes and light/dark variants independently of the canvas appearance. The exact vendor theme CSS files were copied from the content-editor gallery's licensed vendor assets. Their Bootstrap/Bootswatch attribution and MIT terms remain in `public/THEME-LICENSE.txt`; Bootstrap Icons retain their separate license. No host theme imitation is used.

Run `npm run showcase:build` and `npm run showcase:test` for the production gallery build and Chromium behavior/geometry checks.

Application composition lives in `src/`, Vite and asset verification in `tooling/`,
and production browser fixtures in `../tests/browser/`. The gallery imports the
normal built slide package through its public export map. It has no own-source alias.

The committed vendor manifest records SHA-256 values for every copied vendor asset
and notice. The build checker verifies source and output bytes, licenses, HTML links
and transitive CSS fonts/sprites. Update hashes only after reviewing the vendor change.

The current authoring-tab integration additionally uses a gallery-only normal Content
Editor candidate archive. Run the published-lock library gates first, then
`npm run showcase:prepare-cohort`, `npm run showcase:build` and `npm run showcase:test`.
Preparation reads the existing lock and leaves package manifests, the lock, required peer versions and unrelated installed package manifest hashes unchanged;
`npm ci --ignore-scripts` restores the published dependency graph. The fixture metadata
records a reviewer-established source commit and exact archive SHA-256. Offline CI
verifies bytes and installed fingerprints; it does not independently fetch that source
commit. This fixture is excluded from the published slide archive.
