# @signalsafe/lesson-editor-react

Canonical ecosystem source: https://github.com/SignalSafeSoftware/lesson-editor-react. DeliveryPlus retains a reviewed source snapshot for contract generation and CI; the pinned archive contains the same build.

Controlled React lesson authoring and playback using the Puck canvas and React Bootstrap content. Both DeliveryPlus sites consume the same compiled package. No application URLs, API clients, authentication, database access, or permissions live here.

Import concrete modules, for example `@signalsafe/lesson-editor-react/LessonEditor`, `LessonDocumentEditor`, `LessonMetadataFields`, `useLessonDraftSave`, and `slideDocument`. Styles load with the editor; Bootstrap 5 and its host theme must be provided by the consumer. React 18, React DOM and React Bootstrap are peers.

`LessonEditor` owns Preview, Templates, Undo, Redo, Review, Save draft and Cancel. Hosts provide document text, metadata fields, history and typed workflow callbacks. `useLessonDraftSave` takes a generic store with save, validation and rejection classification. Hosts retain authentication, optimistic revisions, persistence, recovery and publication operations. The image and simulator libraries are typed ports; hosts retain their scoped HTTP adapters.

The existing lesson format includes optional simulator snapshots. The `simulator/` exports own reusable preview composition and metadata adapters, using the published simulator packages and their default theme. They contain no host API integrations. Consumers must not recreate simulator screens or styling.

The `contracts/` modules are generated from the canonical Pydantic-generated lesson schema closure. They contain lesson values only, not application operations. Run `yarn lesson-editor:contracts` in `frontend` after canonical contract generation, and `yarn lesson-editor:check` to detect drift. Never edit generated schemas manually.

From this directory, run `yarn install --frozen-lockfile` to install the package’s own development dependencies, run `npm run build`, `npm run typecheck`, and `npm test`. The build produces ESM with explicit relative extensions and strict declarations. `npm pack --ignore-scripts` creates a standalone artifact; only `dist` and this documentation ship. DeliveryPlus runs `yarn lesson-editor:pack` then installs the local, unpublished tarball from `frontend/vendor/npm`. Publishing requires a separate explicit release request.

The frontend CI setup installs both lockfiles. Editor-owned tests live in this package; host API, authorization, recovery and publication integration tests remain in their applications. The frontend feature runner includes the `lesson-editor` surface by default and retains those related host tests.

Text, paragraphs and callouts edit with MDXEditor on the canvas. Text blocks retain sanitized HTML storage. The shared checkmark finishes editing. Authoring slots size to their content; the title and toolbar wrap when space is limited.

Slide authoring includes responsive Row/Column/Stack/Container layouts, semantic groups,
media ratios, accordions, tabs, buttons with validated local actions, reveals, annotations,
carousels, progress, dialogs/drawers, dropdowns, toasts, breadcrumbs, native media,
restricted embeds and unscored practice controls. Responsive rules follow slide width.
Hidden content remains editable on the canvas; learner interactions reset on navigation
and seeking without remounting the simulator. Paragraph/callout boundaries stay visible
while authoring. React callbacks and portal/focus management remain runtime-owned.
