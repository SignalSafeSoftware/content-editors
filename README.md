# @signalsafe/lesson-editor-react

[Documentation](docs/README.md) · [Current state](docs/current-state-summary.md) ·
[Live demo](https://signalsafesoftware.github.io/lesson-editor-react/) ·
[GitHub](https://github.com/SignalSafeSoftware/lesson-editor-react) · [MIT license](LICENSE)

Install with `yarn add @signalsafe/lesson-editor-react` and provide the declared React, React DOM,
React Bootstrap and Bootstrap peers. Node 24 is used for development and builds.
The static demo uses synthetic example data and runs without a backend.
Publication status and validation scope are recorded in the current-state summary.


Canonical ecosystem source: https://github.com/SignalSafeSoftware/lesson-editor-react. DeliveryPlus retains a reviewed source snapshot for contract generation and CI; the pinned archive contains the same build.

Controlled React lesson authoring and playback using the Puck canvas and React Bootstrap content. Both DeliveryPlus sites consume the same compiled package. No application URLs, API clients, authentication, database access, or permissions live here.

Import concrete modules, for example `@signalsafe/lesson-editor-react/LessonEditor`, `LessonDocumentEditor`, `LessonMetadataFields`, `useLessonDraftSave`, and `slideDocument`. Styles load with the editor; Bootstrap 5 and its host theme must be provided by the consumer. React 18, React DOM and React Bootstrap are peers.

`LessonEditor` owns Preview, Templates, Undo, Redo, Review, Save draft and Cancel. Hosts provide document text, metadata fields, history and typed workflow callbacks. `useLessonDraftSave` takes a generic store with save, validation and rejection classification. Hosts retain authentication, optimistic revisions, persistence, recovery and publication operations. The image and simulator libraries are typed ports; hosts retain their scoped HTTP adapters.

The existing lesson format includes optional simulator snapshots. The `simulator/` exports own reusable preview composition and metadata adapters, using the published simulator packages and their default theme. They contain no host API integrations. Consumers must not recreate simulator screens or styling.

The `contracts/` modules are generated from the canonical Pydantic-generated lesson schema closure. They contain lesson values only, not application operations. Run `yarn lesson-editor:contracts` in `frontend` after canonical contract generation, and `yarn lesson-editor:check` to detect drift. Never edit generated schemas manually.

From this directory, run `yarn install --frozen-lockfile` to install the package’s own development dependencies, run `npm run build`, `npm run typecheck`, and `npm test`. The build produces ESM with explicit relative extensions and strict declarations. `npm pack --ignore-scripts` creates a standalone artifact; only `dist` and this documentation ship. DeliveryPlus retains the exact approved archive in `frontend/vendor/npm` for source/build parity checks and installs published versions through its pinned registry dependency. Local candidate packs are validation artifacts; publication uses a separately authorized release after package and consumer checks pass.

The frontend CI setup installs both lockfiles. Editor-owned tests live in this package; host API, authorization, recovery and publication integration tests remain in their applications. The frontend feature runner includes the `lesson-editor` surface by default and retains those related host tests.

Text, paragraphs and callouts edit with MDXEditor on the canvas. Text blocks retain sanitized HTML storage. The shared checkmark finishes editing. Authoring slots size to their content; the title and toolbar wrap when space is limited.

Slide authoring includes responsive Row/Column/Stack/Container layouts, semantic groups,
media ratios, accordions, tabs, buttons with validated local actions, reveals, annotations,
carousels, progress, dialogs/drawers, dropdowns, toasts, breadcrumbs, native media,
restricted embeds and unscored practice controls. Responsive rules follow slide width.
Hidden content remains editable on the canvas; learner interactions reset on navigation
and seeking without remounting the simulator. Paragraph/callout boundaries stay visible
while authoring. React callbacks and portal/focus management remain runtime-owned.

## 0.1.6 release preparation

This compatible patch regenerates the lesson model closure with API Philosophy 0.3.1, preserving accepted values and semantic schemas while emitting safe concise Unicode regex literals. It also includes linear text processing and malformed-markup validation fixes, explicit reducer arguments, label/control spacing, and Unicode-aware URL control checks. Equivalent regex diagnostics may display `\d` instead of `[0-9]`. Publication and host adoption are separate from source preparation.

## 0.1.7 release preparation

This compatible patch simplifies authoring value branches, spacing parsing and internal ownership checks while preserving numeric drafts, labels and responsive layout behavior. It batches build file operations deterministically, disables dependency lifecycle scripts in CI, and adopts the reviewed simulator editor 0.1.3 reliability fixes.

## 0.1.8 release preparation

This compatible patch simplifies block properties, layout keyboard controls, draft status and slide navigation. Image and simulator library feedback uses native status elements while preserving existing messages, asynchronous workflows and layout. Public contracts and styles remain unchanged.

## 0.2.0 contract migration

This release removes the redundant `WireIntIdOutput` TypeScript export from
`@signalsafe/lesson-editor-react/contracts/types.gen`. Use the owning model member
`LessonSimulatorWorkspaceTemplateSource['template_id']` when a caller needs that
field's type, or `string` for an ordinary serialized identifier. The member remains
a string. Its runtime validator `zWireIntIdOutput` and the HTTP wire representation
remain unchanged. Do not add a compatibility alias; regenerate the lesson closure
through DeliveryPlus's `yarn lesson-editor:contracts` after canonical API generation.
The extractor now inlines selected primitive aliases and retains meaningful model
and union declarations.

`formatSpacing` in `@signalsafe/lesson-editor-react/spacingShorthand` now accepts
`readonly SpacingValue[]`, where `SpacingValue` is `string | number | null`.
Callers with broader form values must narrow them with `isSpacingValue` before
formatting. Booleans and choice arrays are no longer converted to display text;
untyped callers receive a `TypeError`. Existing string/number formatting, null
as the default side, sparse arrays and `parseSpacing` rules remain unchanged.
The editor reports unsupported saved spacing through the field's accessible error
without rewriting the saved value. Entering valid spacing explicitly replaces it
through the normal change callback.

This release also fixes column insertion into a selected nested row, slide commands
after a host removes the selected slide, rejected Advanced JSON losing its error,
and focus restoration when an editor or canvas target disappears. Existing document
validation, component limits, callback ordering and read-only protections remain
covered by the native editor tests.

The interactive canvas uses Puck slot fields instead of the deprecated DropZone
API. `toCanvasData` returns `PuckSlideSlotData`, with root blocks in `slideBlocks`
and nested structural blocks in `childBlocks`; `fromCanvasData` consumes that
editing projection. `InteractiveSlideCanvas` configurations use
`SlideCanvasSlotComponents` and `SlideCanvasSlotRootProps`. Call these adapters
instead of assembling legacy `zones` manually. `PuckSlideData`, persisted lesson JSON and its flat `parentId` relations
remain unchanged. Engine callbacks still reject invalid moves and restore the
last accepted document. The editor reserves `slideBlocks` on root metadata and
rejects a collision before overwriting it; other additive host metadata is retained.
Hosts using `LessonEditor` need no saved-data migration. Selecting a component
retains the original flat array without emitting an incidental normalization edit;
actual moves still use the validated document-change callback.

CI requires 100% statements, branches, functions and lines across authored runtime
source and the build script. It imports the resulting LCOV report into the existing
Sonar project and waits for its quality gate; coverage exclusions and thresholds are
not relaxed.

## Content composition

The lesson editor uses `@signalsafe/content-editor-react` for generic
Bootstrap composition: component definitions/rendering, the palette and outline,
selection, insertion and subtree operations, responsive/property controls, and rich text.
`slideContentPolicy` selects the components available in slides and explicitly enables
slide navigation actions. Import moved generic APIs from their owning content package;
there are no compatibility re-exports.

The lesson editor retains its current authoring layout, slide components and document
projection, schema/semantic validation, narration, timing, transitions, playback,
simulator integration, draft saving, recovery and publication controls. Saved lesson
JSON remains compatible. DeliveryPlus continues to mount `LessonEditor` for slides.

The content dependency is pinned to registry version `0.1.1`. DeliveryPlus retains
reviewed release archives for source/build parity checks; runtime dependencies select
the published versions, without source aliases or local archive resolutions.

## Lesson authoring tools

The component palette uses shared category tabs and labeled icon tiles, matching the
content editor. The additional Lesson tab holds slide blocks and the simulator.
Ownership restrictions and component limits remain enforced, and compound components
still insert their editable starter parts.

Slide duration and transition have a dedicated inspector panel that stays available
while a component is selected. Component appearance, callout timing, simulator
settings/events, and lesson-wide narration each retain their own controls.

Templates add independent slides with fresh component identities. In addition to
title, image/text and summary layouts, authors can start from Question (practice
answer plus revealable explanation), Scenario introduction (situation, objective
and constraints), and Simulator activity (task, success criteria and visible device).
Question starters are ungraded practice; authors edit their choices/explanation.
Activity starters require the author to choose/configure their simulator content.

Shared navigation commands, grouped history and keyboard help now come directly
from the content package. Import `useContentHistory` from its owning module; the
former lesson-owned history and keyboard-help modules have been removed. Common
content-tree validation and structural insertion are shared as well; lesson and
simulator validation remain lesson-owned. Native text/form/dialog controls retain
their own undo keys. Shared editing CSS is imported by the lesson stylesheet.

Page/slide row actions now use the content package's CollectionRowActions. Bounded
tree/grid navigation and identifier-safe outline/canvas focus lookup also share
one implementation. Slide commands, layout, persistence and narration remain
lesson-owned. Keyboard help and Copy to slide use labelled, tooltip-equipped icons.

The Source view imports JsonTextEditor directly from @signalsafe/content-editor-react. Raw JSON editor lifecycle and styling are shared with the standalone content editor.

## Showcase and shared authoring UI

`yarn showcase:build` builds the standalone lesson showcase; `yarn showcase:preview` serves it locally. See `showcase/README.md`. It uses the same `LessonEditor` and `LessonDocumentEditor` as DeliveryPlus, with locally bundled Sandstone/Bootstrap themes and JSONEditor. Panels, tabs, collection rows and canvas breadcrumbs are rendered by the owning content editor components. The Pages workflow prepares an artifact; it does not publish on pull requests.

The shared compact command bar uses Layout with a Panels submenu; customer
settings is supplied there by the host. Canvas theme, light/dark variant and width
are Settings fields, independent of site appearance. The shared status bar sits at
the bottom of the editor page, outside the canvas scroll area. Source styling,
inline code and rich-text editing, icons/short labels, Bootstrap grid migration,
overlay focus and authoring guides follow the content editor contract. Slide
navigation, timing, narration, simulator tools and persistence remain lesson-owned.
Canvas preferences persist independently; hosts own document persistence rather
than the showcase's in-memory Save draft adapter.

## Registry release

Version 0.3.0 depends on content editor 0.1.1 and owns `LegacyLessonMarkdown`, preserving legacy checkpoints, reference labels, sanitization, and validation focus. Hosts supply checkpoint persistence callbacks.

Version 0.3.1 removes redundant indexed-line fallbacks in the legacy renderer. Its malformed-block, pending-submission and unfinished-fence behavior is covered without changing accepted content.

## 0.3.2

Property edits use one validation path, slot child permissions come from the lesson component policy, and empty-container insertion retains its explicit owner while the picker is open. Shared selection paths replace the local ancestry traversal. Row keyboard commands preserve child/inspector focus, and redundant bounded-index fallbacks have been removed. Stored lesson and legacy Markdown formats remain supported by their existing single package-owned implementations.
