# Lesson editor showcase

This standalone page mounts the same `LessonEditor` → `LessonDocumentEditor` → `LessonSlides` components used by DeliveryPlus. It consumes the shared content editor panels, tabs, collection rows, canvas toolbar and styles. It has no backend or authentication requirements. Save draft stores an in-memory snapshot; a reload starts again. The examples demonstrate populated and empty slides, slide settings, inline editing, Preview, Source, and history.

From the package root, run `yarn showcase:build` and `yarn showcase:preview`. Theme, JSONEditor and icon assets are bundled locally for Pages paths. `yarn showcase:check` verifies the build. The GitHub Pages workflow builds an artifact for review; main pushes or explicitly requested manual main runs deploy it. Visual regression scenarios live in DeliveryPlus `frontend/editor-visual/` and exercise this actual showcase and the content showcase.

The shared theme catalog offers Sandstone, Bootstrap, Flatly, Darkly, Litera, Lux, Minty, Slate, Superhero and Cyborg. Site Theme and Variant are separate from the canvas Theme, Variant and Width fields in Settings. Saved canvas preferences survive reload; this does not make the in-memory lesson Save draft snapshot persistent. Both editors share readable selected tabs, keyboard focus, independent canvas scrolling and visible internal scrollbars. Layout contains the Panels submenu; the page-level status bar stays outside the canvas scroll area.

## GitHub Pages

The repository Pages setting uses GitHub Actions. Main pushes and manual main
workflow runs build and deploy the demo; pull requests only build an artifact.
All asset URLs are project-relative. The demo needs no backend or login and uses
only the synthetic/reference fixtures described above. See [release guidance](../RELEASING.md)
and [current state](../docs/current-state-summary.md) for checks and deployment status.

The deployed artifact includes `EDITOR-LICENSE.txt` (the editor’s MIT notice),
plus the bundled theme, icon and JSONEditor notices. Keep the editor notice equal
to the root LICENSE when changing licensing.
