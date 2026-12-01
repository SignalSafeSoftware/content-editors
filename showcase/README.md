# Slide editor gallery

This gallery composes the package's `SlideWorkspace`, `SlideCollectionPanel`, slide commands, playback and speech controls with the content editor's actual authoring workspace and canvas renderer. It does not depend on learning-react or include lesson metadata.

The synthetic presentation supports Heading and Paragraph blocks. Canvas settings, inline editing, the inspector, Source validation, history and slide reordering use the shared components. Slide content and narration/voice settings share Undo/Redo and the Save/Cancel checkpoint. Save and Cancel operate on an in-memory sample; reloading resets it.

The site offers ten themes and light/dark variants independently of the canvas appearance. The exact vendor theme CSS files were copied from the content-editor gallery's licensed vendor assets. Their Bootstrap/Bootswatch attribution and MIT terms remain in `public/THEME-LICENSE.txt`; Bootstrap Icons retain their separate license. No host theme imitation is used.

Run `npm run showcase:build` and `npm run showcase:test` for the production gallery build and Chromium behavior/geometry checks.
