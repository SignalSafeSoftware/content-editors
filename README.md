# @signalsafe/lesson-editor-react

[![Build](https://github.com/SignalSafeSoftware/lesson-editor-react/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/SignalSafeSoftware/lesson-editor-react/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/@signalsafe/lesson-editor-react?logo=npm)](https://www.npmjs.com/package/@signalsafe/lesson-editor-react)
[![npm downloads per month](https://img.shields.io/npm/dm/@signalsafe/lesson-editor-react?label=downloads%2Fmonth)](https://www.npmjs.com/package/@signalsafe/lesson-editor-react)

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
