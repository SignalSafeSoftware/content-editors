# Slide Editor React — exhaustive evaluation and implementation handoff

## Implementation reconciliation — December 13, 2026

This section supersedes the historical “unverified until reconciliation” task status below. The original audit, pinned links, complete 105-file ledger and historical acceptance plans remain intact as evidence. Implementation used an isolated writable checkout and preserved the original user's staged, unstaged and untracked work. Current remote main `902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84` was reconciled with the preserved starting tree before changes. Existing release, MIT license, security/action pins, dependency lock and deployment policy were retained. This implementation does not publish an npm version, retag a release, edit host applications or regenerate transport contracts.

### Current ownership and the complete finding dispositions

| Finding | Disposition | Current implementation and acceptance evidence |
| --- | --- | --- |
| M01 | Implemented | `useSlideWorkspace.ts` declares `SlideWorkspaceState`; `SlideWorkspace`, `SlideCollectionPanel` and `slideCommands` accept explicit `Pick` contracts containing their actual dependencies. The existing hook still returns all of its state/actions. `tests/package/consumer.tsx` compiles real minimal custom controller composition against installed declarations without fake playback or portal fields. |
| M02 | Implemented; coordinated gallery qualification recorded below | `SlideWorkspace.authoring` is a neutral optional `{ playbackVisible: boolean }` host contract. Its center owns `data-authoring` and `data-playback-visible`. CSS no longer selects `.slide-authoring`, upstream `data-active-tab` or `:has()` descendants. The gallery observes the content owner's typed optional `onActiveTabChange` and passes a neutral visibility value. The portable library declarations do not depend on the new upstream tab type. The gallery alone uses the exact normal upstream candidate archive as a reproducible cohort fixture. |
| M03 | Implemented | `showcase/src/SlideGallery.tsx` forwards the third history `group` through `changeContent`, `changeDeck` and `history.change`, preserving labels, accepted values and existing history ownership. Browser regressions freeze only `Date` so rapid changes deterministically exercise coalescing: same-field typing merges, separate component text and separate container fields undo independently. Save/Cancel, narration history and reordering cases remain. |
| M04 | Implemented | Every gallery slide import, including CSS and deck types, uses the public package export map. The gallery resolves normal built `dist` through package self-reference. The source alias remains intentionally limited to unit-test instrumentation and its strict test compiler project. `npm run check:package` builds no source alias: it packs the normal archive, installs it into a fresh isolated consumer, imports all 23 JavaScript subpaths, resolves CSS, checks every export declaration and compiles a real strict consumer with `skipLibCheck:false`. CI runs this published-lock consumer gate before candidate gallery preparation. |
| M05 | Implemented | `tsconfig.tests.json` strictly checks source and unit fixtures; `tsconfig.browser.json` strictly checks Playwright support. `npm run typecheck` checks all three projects. Existing fixture errors were fixed with actual DOM types, definite assignment for synchronous render capture and the current `IntersectionObserver.scrollMargin` member. No `any`, compiler suppression or lowered source strictness was added. Installed consumer fixtures have a separate real consumer compiler gate. |
| L01 | Implemented proportionately; broad public-file moves intentionally declined | Cohesive private narration owners now live under `src/narration`. Existing public files remain defining modules at their stable 23 export subpaths; a 25-file library does not benefit from moving each public file into a one-file directory or adding forwarding barrels. Source/build/boundary discovery remains recursive, with actual nested build fixtures. There is no new package, compatibility layer or generic controller framework. |
| L02 | Implemented | `SpeechControls` is composition/status output only. `src/narration/useSpeechNarration.ts` owns voice subscriptions, utterance lifetime, stale callbacks, reset/seek/pause/resume/error handling and busy notifications. `src/narration/NarrationSettings.tsx` owns the checkbox/voice form. Existing SpeechControls exports and behavioral cases are retained, including disabled/read-only settings and unavailable saved voices. |
| L03 | Implemented | Command, timeline and copy-dialog cases moved from the workspace suite to `slideCommands.test.tsx`, `SlideTimeline.test.tsx` and `CopyComponentDialog.test.tsx`. Deliberate cross-component workspace cases remain integration tests. Lesson-named narration suites now use `SpeechControls`, `SpeechFailures` and `narration` names. Test case semantics and unique coverage were preserved. |
| L04 | Implemented with upstream preservation | Two direct ReorderTarget/ReorderHandle primitive tests and the direct visual tree-order oracle were transferred to and confirmed by the content-editor owner before removal here. The content owner retained scoped rejection, insertion edge, drag-leave/end feedback, exact saved-id/scope payload and Alt-arrow equivalence in `tests/unit/editor/outline/ReorderPrimitives.test.tsx`, plus the tree-order oracle in `tests/unit/document/tree/VisualOrder.test.ts`. SlideOverview's keyboard/drop/selection/read-only and observer lifecycle integrations remain here. Do not restore duplicate primitive ownership when moving tests again. |
| L05 | Implemented | Removed the global AG Grid `offsetParent` shim and stale host setup description. The complete unit suite passes with real concern-local geometry/observer fixtures. No production AG Grid code or dependency was added. |
| L06 | Implemented | `showcase/src` owns app composition, sample model, theme loading, entry point and demo CSS. `showcase/tooling` owns Vite and build-asset verification. `tests/browser` owns browser specs, Playwright configuration and automatic diagnostics. npm scripts, TypeScript include paths, HTML entry URL and workflow invocations changed together. Public licensed assets stay under `showcase/public`. |
| L07 | Implemented | `tests/browser/fixtures.ts` automatically records console warnings/errors and uncaught page errors for every test. Assertions fail the current case on unexpected diagnostics. The gallery screenshot uses `testInfo.outputPath('shared-gallery.png')`; traces and test artifacts use Playwright-owned result paths. The old hard-coded `/tmp` screenshot and single-case-only diagnostic listener are gone. |
| L08 | Implemented | `showcase/vendor-manifest.json` tracks SHA-256 for all 21 copied vendor assets and notices. The build checker verifies both source/output bytes, every HTML asset reference, transitive local CSS font/sprite URLs and required notices. Bootstrap's notice now matches the retained CSS header version 5.3.9 and 2011–2026 copyright; Bootswatch remains correctly identified as 5.3.8 and lists the retained themes. Vendor runtime bytes were not silently refreshed. |
| L09 | Implemented | README/current-state/release instructions distinguish manifest 0.1.11 and unreleased maintenance from immutable historical releases. Current tools are Node 24, npm 11.21.2, TypeScript 6.0.3 and npm lock installation. Demo descriptions match structured Heading/Paragraph content. Historical publication links and hashes remain historical evidence rather than current source qualification. |
| L10 | Implemented | The npm-shipped docs index links to the omitted host migration guide through its repository URL, rather than a broken relative package path. The guide restored by current remote main was preserved; it is not represented as installed package documentation. Supported subpaths in the shipped guide match all actual exports. |
| L11 | Implemented | The build rejects `SLIDE_EDITOR_TSCONFIG` and CLI `--tsconfig=` before cleaning output. The only compiler authority is the fingerprinted package `tsconfig.json`; test fixture packages use their own normal same-named config. Regression cases exercise both override rejection paths. Normal source manifests still cover all recursively discovered source files plus package.json, tsconfig.json and the owning build script. |
| L12 | Implemented | The `slideCommands` documentation now says it binds immutable deck operations to mutation, selection and focus callbacks. Tests retain command guards, rejected factory results, immutable content maps and focus/selection effects. It is not falsely described as a pure helper. |

### Public and private ownership map after implementation

- The 23 JavaScript public subpaths and `styles.css` remain unchanged. Existing public module files continue to define their symbols directly. No root barrel, forwarding exports, wildcard alias, deprecated compatibility API or host dependency was introduced.
- New private `src/narration/` modules are emitted recursively and referenced by the public SpeechControls declaration/runtime. They are not new public export-map entries. The normal archive import/type gate verifies that their emitted relative paths resolve.
- `SlideWorkspaceState` describes the full hook result; each consuming primitive accepts only its required keys. Read/write setters keep React's `SetStateAction` semantics. Deck command factories still preserve accepted-content identity, add limits, selected-slide behavior and error/early-return semantics.
- The new authoring layout prop belongs to the slide composition. The upstream callback is observational, not a controlled tab state mechanism. Slide CSS has no knowledge of content-editor tab names. The gallery owns the conversion from its observed content tab to playback visibility.
- Synthetic document schemas, sample factories, narration/checkpoint history and Save/Cancel remain gallery-owned. Content editing, tab resolution, properties, reorder primitives and history coalescing remain content-editor-owned. No shared component implementation was copied into slide code.
- Tests retain intentional integration cases across workspace, collection, timeline and issue/focus paths. They no longer use lesson-specific naming for portable narration or impose a global unrelated host geometry model.

### Normal published-peer gates versus the coordinated gallery cohort

The committed `package-lock.json` uses published content-editor-react 0.1.18 within the existing declared `^0.1.17` dependency range. Source/library/declaration/unit checks and `check:package` use that published dependency baseline. `check:package` does not accept an environment override for a candidate. It installs its own normal packed slide archive with explicit locked React/DOM/Bootstrap/react-bootstrap/types/compiler versions in a fresh temporary consumer, verifies public runtime/type exports, styles, source fingerprints and narrow composition, then removes the temporary consumer on success or failure.

The new content-tab notification is qualified separately for the demo. The fixture owner is `tests/fixtures/content-editor-candidate/`: an unchanged normal `npm pack --ignore-scripts` upstream tarball plus `provenance.json` identifying package/version, source repository, reviewer-established exact source commit, archive basename and SHA-256. It is excluded from the existing npm `files` allowlist. The archive is not repacked, patched, source-linked or installed through a host checkout.

`showcase:prepare-cohort` verifies archive identity, exact digest, safe unique member inventory, absence of links/special files, MIT license, source-manifest presence and the explicitly reviewed compatible cohort version 0.1.19 within the existing ^0.1.17 declaration. A focused policy regression rejects another declared range or candidate version; the published-lock baseline remains 0.1.18. It installs only for the gallery using `--no-save --ignore-scripts` with existing lock reading enabled, verifies installed archive members byte-for-byte, and checks package.json/package-lock.json bytes plus required React, DOM, Bootstrap, react-bootstrap, TypeScript, Vite and Playwright versions and hashes of every unrelated installed package manifest remain unchanged. Do not add `--package-lock=false`: npm interprets that as ignoring the lock for resolution and can re-resolve unrelated metadata. On an installation/verification failure it restores the published dependency graph with `npm ci` and checks the same authorities. A declared source commit is reviewer provenance; offline CI does not independently fetch that source checkout. Future adoption should replace this bounded fixture with an explicitly verified registry dependency and lock update, then remove the cohort preparation.

CI retains required job identities `verify` and Pages `build`, plus Dependency review. The normal library gates run first; candidate preparation precedes the production gallery build. Existing tag publication, Sonar, deployment skipping and archive upload behavior remain. This task does not authorize package publication or a host adoption/migration.

### Downstream migration receipt before registry adoption

Root traced a real downstream composition in `learning-react/typescript/src/lessons/editor/LessonSlides.tsx:485`: it supplies `SlideWorkspace` without the new `authoring` contract. Its `PuckSlideEditor.tsx:423` wraps `ContentAuthoringWorkspace` without forwarding the new active-tab notification. These callers have not been edited or browser-qualified by this change. The 20-case synthetic gallery result is not evidence of learning-react or DeliveryPlus adoption.

Before adopting a future registry release, that owning host must thread the optional typed `onActiveTabChange` from ContentAuthoringWorkspace through the PuckSlideEditor adapter; the surrounding LessonSlides composition must store the observed tab (initially Canvas) or derive an equivalent playback-visible boolean, and pass `authoring={{ playbackVisible: activeTab === 'Canvas' }}` to SlideWorkspace. The shared content workspace remains the tab-state authority, including preview/mode/source-availability resets. Hosts should observe its resolved notification instead of reading upstream attributes or reproducing its tab rules. Keep the upstream tab type confined to the adapter and use the neutral visibility contract at the slide boundary.

Callers omitting `authoring` continue to compile and receive the generic bordered center with a visible playback footer. Their former incidental descendant-based authoring border/tab visibility behavior is not preserved. This is an explicit migration prerequisite before downstream registry adoption, not a claim of unchanged CSS behavior. The owning host must verify Settings/Source footer hiding, Canvas/preview restoration, inspector focus, existing host commands, narration, saved draft/history grouping and narrow/200% child bounds after installing the exact approved normal archives. This source-only change does not publish a package, update host locks or perform that adoption.

### Verification evidence

Verification commands are package-owned, using Node 24.16.0, npm 11.21.2, TypeScript 6.0.3 and fresh package installation from the exact committed lock. The complete suite passed after removing the obsolete global geometry shim. Required four-way coverage thresholds remain 100%; they were not narrowed. Unit aliases are coverage instrumentation, never installed-archive proof.

Final qualification uses Node 24.16.0 and npm 11.21.2. The earlier local npm 11.13.0 checkpoint was superseded by fresh installation and complete normal gates under the declared npm version:

| Check | Evidence |
| --- | --- |
| Source + unit + browser strict TypeScript | `npm run typecheck` passed. |
| Lint | `npm run lint` passed with zero warnings. |
| Portable ownership | `npm run check:boundaries` passed. |
| Complete unit coverage | 25 files, 69 tests; statements 813/813, branches 552/552, functions 206/206, lines 625/625: all 100%. Three upstream-only assertions were preserved with their owner before removal, and the explicit layout contract regression was added. |
| Normal build | `npm run build` passed with normal tsconfig and recursive private narration outputs. |
| Installed normal archive | `npm run check:package` passed: all 23 runtime/type exports, CSS, exact source fingerprints and strict minimal custom-controller composition for workspace, collection and commands under React 18.3.1 and React 19.3.1. A final normal dry-run archive contains 60 files and excludes all test/gallery fixtures, including the upstream tarball. |
| Production gallery baseline | All 16 retained cases passed with automatic per-case diagnostic capture. |
| Rapid component Undo semantics | Added browser regression passed with a fixed Date: same-field updates coalesce and a following component update undoes independently. |
| Final normal candidate installation | Unchanged archive `signalsafe-content-editor-react-0.1.19.tgz`, 306 members, SHA-256 `256cc0e0ee4a1af1e3778299baece77b9962d32d4ffc148da2c109b20f240ed9`, source commit `26cf518927be870d42919c68e3e2ac08ccf761f9`. Root compared all 154 source-manifest fingerprints to that exact clean commit before providing the artifact. The offline cohort check independently verified archive digest/identity/safe inventory and every installed member byte. Both authority files, required host peers and all 1,509 unrelated installed package-manifest hashes remained unchanged. |
| Negative preparation and cleanup | Incorrect SHA/version were rejected before installation with the published baseline intact. An external temporary npm wrapper ran the real normal archive installation successfully, then returned 42; the real cleanup path ran npm ci, restored content-editor 0.1.18 and preserved both authorities, provenance and all 1,509 unrelated manifests. This test did not change or repack archive bytes or add a product test switch. |
| Final candidate production gallery | All 20 production Chromium cases passed against the final immutable 0.1.19 archive: both actual Undo regressions, ten themes in both variants, preview/narration/save/cancel/reordering/Source, canvas scrolling, explicit tab/footer state and individual playback child bounds at 320/430px with 200% text. Per-case console warning/error and uncaught page-error assertions remained enabled. Build verified all 21 vendor assets and transitive CSS references. |

The final archive SHA, upstream commit and production browser result above are retained with the fixture. Do not present historical audit commands or a source-alias test as current artifact qualification. No real host browser acceptance is claimed: this change deliberately does not edit, clone or run DeliveryPlus/PhoneMe hosts.

---

## Original exhaustive audit and implementation plan (historical)

Evaluation date: December 13, 2026. Repository: [SignalSafeSoftware/slide-editor-react](https://github.com/SignalSafeSoftware/slide-editor-react). This is a self-contained implementation handoff based on an exhaustive read-only audit, with all original file and folder assessments embedded below. Creating this document performs no source fix, configuration or dependency change, contract regeneration, host migration, release, publication or deployment. A later implementer should act within its assigned implementation scope and current instructions; this plan introduces no routine per-phase approval requirement.

## Pinned evidence and current checkout: reconcile first

The audit is pinned to [902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84](https://github.com/SignalSafeSoftware/slide-editor-react/tree/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84), with **105 original files and 11 tracked directories plus root**, package **@signalsafe/slide-editor-react 0.1.11**. The original inventory consists of 25 source files, 24 test/support files, 34 showcase files/assets, six automation files, three docs, two scripts and 11 root files. Every original path appears exactly once in Appendix C with immutable GitHub evidence, responsibility, proposed destination, disposition and review notes.

The recorded current checkout is **bd5497715a9355c49c790ea23c8a14af00208ea6**, branch **codex/published-slide-review-20261204**, also package **0.1.11**. It differs from the audited commit and contains existing workflow edits. Reconciliation found **98 byte-identical audit paths, six changed and one missing**, with no current-only tracked or untracked paths. Byte comparison and Git dirty status measure different things: a file can equal the audit while differing from current HEAD. Appendix A includes both records. A missing historical guide is not an instruction to restore it automatically.

All finding IDs/severities below describe the pinned source. Their status on the current working tree is **unverified until reconciliation**. For each ID record open, partially addressed, resolved, superseded by intentional current design or no longer applicable, citing current code and regression evidence. Do not layer an older fix over an existing solution, reintroduce an obsolete guide, downgrade dependencies or overwrite current workflow edits to reproduce the old snapshot.

The recorded reconciliation found no repository-root or docs-local AGENTS.md. The next implementer must still discover and read any current ancestor/nested instructions and relevant existing skills before touching source, tests, tooling, contracts or dependencies. Historical task restrictions, release approvals and migration prose are records, not new authorization. Preserve stronger current validation and public behavior.

### Task S-00 — establish the current baseline and preservation map

Run read-only inspection from the existing repository root:

```sh
git rev-parse HEAD
git branch --show-current
git status --short --untracked-files=all
git diff --name-status
git diff --cached --name-status
git ls-files --others --exclude-standard
git diff --name-status 902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84 --
```

If the pinned object is unavailable locally, use its immutable GitHub links or the repository's normal read-only fetch workflow. Never reset the worktree to the audit. Read current manifests, locks, effective exports, all six changed files and the missing-guide history; trace their callers before selecting a task. Capture staged, unstaged and untracked ownership without stashing or discarding someone else's work. Extend the ledger if new files appear after this handoff.

**Acceptance:** every finding has a current disposition before dependent edits; every additional file has an owner; current public/export/asset and workflow behavior is recorded; existing dirty work remains intact. No historical check is presented as current qualification.

**Rollback boundary:** S-00 records evidence only. Later rollback reverses the selected task's patch against its actual starting state, not the whole repository, old commit or unrelated generated evidence. Do not use blanket reset/clean, delete untracked files or replace the lock to make an old result recur.

## Architectural assessment and ownership worth preserving

This package warrants a modest structural cleanup. The audited runtime comprised only **1,954 physical lines including 298 CSS lines**, with a largest TypeScript file of 287 lines. There were no runtime or type-inclusive static import cycles. Existing deck/editor/collection/playback/narration/timeline boundaries are mostly cohesive. Build and portable-boundary discovery already recurse; adding an additional package, controller framework or deep layer hierarchy would add overhead without solving the identified problems.

The package owns portable slide models/deck transforms, controlled editing/navigation, collection views, playback, narration/timing and interaction adapters. It composes content-editor primitives rather than duplicating their editing engine. Keep turnkey SlideEditor and composable SlideWorkspace as intentional API alternatives. Keep shared viewport, overflow, interaction and narration adapters where they connect this slide model to reusable upstream capabilities.

The host owns document schemas, data, saved presentation/checkpoints, persistence, permissions, regional preferences, action wiring and surrounding page layout. The showcase is a legitimate synthetic host: its Heading/Paragraph policy, sample factories and in-memory Save/Cancel/history workflows belong there. Do not move a demo-specific document model or storage workflow into the portable library merely to reduce showcase code. Conversely, do not recreate shared content-editor controls, validation mechanisms, reorder primitives or core history inside slide code.

| Boundary | Current responsibility | Contract to preserve |
| --- | --- | --- |
| deck/model | Pure immutable transforms and deck validation | Stable slide identity/order, copy semantics, accepted model shapes and error behavior |
| workspace/editor | Selection, commands, focus, announcements and shell composition | Controlled host mutations; one state authority; current public callback signatures |
| collection | Outline/overview/thumbnail interaction | Stable identity, selected/read-only behavior, keyboard and reorder integration |
| playback | Clock/player/controls, responsive viewport and overflow | Selectable/read-only/continuous policies, callback timing, cleanup and final-slide behavior |
| narration | Speech synthesis session, prose/timing and DOM adapters | Cancellation, retry, context reset, unavailable APIs/voices and completion/busy semantics |
| timeline/diagnostics | Time intervals, cursor geometry and issue rows | Stable keys/order, invalid bounds behavior and accessible issue presentation |
| upstream content-editor | Shared authoring/history/reorder/render primitives | Forward declared adapter metadata; keep algorithmic fixes in the owning dependency |
| showcase | Synthetic host, controls, sample checkpoint and presentation history | Real shared-component integration, Save/Cancel meaning and independently chosen site/canvas themes |
| build/package | Recursive ESM/declarations/assets and explicit exports | Stable public subpaths, class/type identities, source fingerprints and normal release integrity |

## Public surface and shallow target structure

The pinned manifest exposes **23 module subpaths plus styles.css**. Preserve each public specifier and declaring symbol, along with any current additional exports discovered during reconciliation. A private source file may move while the explicit manifest target changes to its new emitted owner; do not add forwarding modules, root barrels or compatibility aliases to simulate preservation. Consumers must continue to import supported package subpaths rather than source paths.

| Public package specifier | Pinned declaration/runtime or asset target |
| --- | --- |
| @signalsafe/slide-editor-react/usePlayback | ./dist/usePlayback.d.ts / ./dist/usePlayback.js |
| @signalsafe/slide-editor-react/SlidePlaybackControls | ./dist/SlidePlaybackControls.d.ts / ./dist/SlidePlaybackControls.js |
| @signalsafe/slide-editor-react/SpeechControls | ./dist/SpeechControls.d.ts / ./dist/SpeechControls.js |
| @signalsafe/slide-editor-react/narrationDom | ./dist/narrationDom.d.ts / ./dist/narrationDom.js |
| @signalsafe/slide-editor-react/thumbnailObservers | ./dist/thumbnailObservers.d.ts / ./dist/thumbnailObservers.js |
| @signalsafe/slide-editor-react/useCanvasOverflow | ./dist/useCanvasOverflow.d.ts / ./dist/useCanvasOverflow.js |
| @signalsafe/slide-editor-react/SlideInteractions | ./dist/SlideInteractions.d.ts / ./dist/SlideInteractions.js |
| @signalsafe/slide-editor-react/ResponsiveViewport | ./dist/ResponsiveViewport.d.ts / ./dist/ResponsiveViewport.js |
| @signalsafe/slide-editor-react/validationIssueRows | ./dist/validationIssueRows.d.ts / ./dist/validationIssueRows.js |
| @signalsafe/slide-editor-react/narration | ./dist/narration.d.ts / ./dist/narration.js |
| @signalsafe/slide-editor-react/deck | ./dist/deck.d.ts / ./dist/deck.js |
| @signalsafe/slide-editor-react/SlideEditor | ./dist/SlideEditor.d.ts / ./dist/SlideEditor.js |
| @signalsafe/slide-editor-react/SlideOutline | ./dist/SlideOutline.d.ts / ./dist/SlideOutline.js |
| @signalsafe/slide-editor-react/SlideOverview | ./dist/SlideOverview.d.ts / ./dist/SlideOverview.js |
| @signalsafe/slide-editor-react/styles.css | ./dist/slide-editor.css |
| @signalsafe/slide-editor-react/SlidePlayer | ./dist/SlidePlayer.d.ts / ./dist/SlidePlayer.js |
| @signalsafe/slide-editor-react/useSlideWorkspace | ./dist/useSlideWorkspace.d.ts / ./dist/useSlideWorkspace.js |
| @signalsafe/slide-editor-react/CopyComponentDialog | ./dist/CopyComponentDialog.d.ts / ./dist/CopyComponentDialog.js |
| @signalsafe/slide-editor-react/SlideCollectionPanel | ./dist/SlideCollectionPanel.d.ts / ./dist/SlideCollectionPanel.js |
| @signalsafe/slide-editor-react/SlideTimeline | ./dist/SlideTimeline.d.ts / ./dist/SlideTimeline.js |
| @signalsafe/slide-editor-react/SlideIssuesPanel | ./dist/SlideIssuesPanel.d.ts / ./dist/SlideIssuesPanel.js |
| @signalsafe/slide-editor-react/SlideWorkspace | ./dist/SlideWorkspace.d.ts / ./dist/SlideWorkspace.js |
| @signalsafe/slide-editor-react/slideCommands | ./dist/slideCommands.d.ts / ./dist/slideCommands.js |
| @signalsafe/slide-editor-react/CursorOverlay | ./dist/CursorOverlay.d.ts / ./dist/CursorOverlay.js |

A useful shallow ownership map is:

```text
src/
  deck/ editor/ collection/ playback/ narration/ timeline/ diagnostics/
  styles/                       # only if aggregate CSS ownership becomes clearer
showcase/
  src/editor/ src/document/ src/samples/ src/appearance/
  public/                       # demo-only licensed assets remain here
tests/
  deck/ editor/ playback/ narration/ timeline/ interactions/
  browser/ package/ tooling/ support/
scripts/
  build.mjs check-boundaries.mjs showcase/
docs/
  architecture/ integrations/ history/
```

Create only folders that collect real owners. Preserve module basenames where useful and do not mechanically split small modules or put each component in its own folder. Keep a single aggregated public stylesheet and stable CSS behavior. All file-level destinations in Appendix C are proposed ownership seams, not mandates to create every listed path before evaluating current callers.

## Historical verification and exact limitations

All 105 original files matched their pinned GitHub blob hashes; original checkouts and tracked snapshot inputs remained unchanged. All 25 source files and 24 test/support files were read fully. All handwritten showcase/root/tooling/docs were reviewed. Vendor/minified assets were assessed by headers, provenance, parsing, use and relative references; two binary fonts were assessed by signatures and references rather than as handwritten source or fresh visual evidence.

| Pinned check | Recorded result | What remains unproven |
| --- | --- | --- |
| Syntax/data inspection | 61 code files, 14 CSS files and four JSON files parsed without diagnostics; two fonts classified | Syntax/provenance is not proof of all semantics or current advisory status |
| npm run typecheck | Source strict typecheck passed | Test TypeScript was outside source/showcase compiler projects; no current failure is inferred |
| npm run lint | Passed | No formatter command is invented by this handoff |
| npm run check:boundaries | Recursive portability check passed | String-pattern guard is not exhaustive runtime policy verification |
| npm run test:coverage | 69 tests across 21 files passed; statements 805/805, branches 551/551, functions 204/204, lines 617/617, all 100% | Coverage scope was source plus build/check scripts, not all authored showcase code or browser layout |
| npm run build | Portable ESM, strict declarations and source fingerprint build passed | No new release/publication, and alternate config provenance remains a finding |
| Showcase source/type/build and asset checker | Passed | Existing large-chunk/static-asset warnings retained; no performance conclusion follows |
| Fresh npm pack without lifecycle scripts | Created normal archive; all 23 module exports imported from unpacked package; declaration targets and CSS existed | Dependencies supplied from the exact-version installed graph, not a fresh-network install; declaration existence/import success is not consumer declaration compilation |
| Existing gallery browser suite | All 16 cases passed against isolated production preview | No distinct-target rapid Undo reproduction, external host acceptance or fresh full peer matrix was established |
| Static import graph | No runtime/type-inclusive cycle | Acyclicity does not eliminate cross-package DOM/callback coupling |

Local validation reused the matching installed dependency versions without reinstalling. Native Vite config loading avoided temporary writes through the shared dependency directory. Browser loopback restrictions required the local run outside the initial sandbox with isolated output/preview paths. That test-environment correction is not a source change or wider deployment. The normal packed-export audit and existing browser cases are positive evidence; they do not make the missing committed regression gates disappear.

Not requalified: external learning/DeliveryPlus host integrations, private GitHub required-check/protection settings, live Sonar, fresh advisories, registry readback, a new source/peer cohort, publication or deployment. No host application or database was exercised by this package audit. The history-group issue is independently confirmed by static callback/core-history tracing only: the specific rapid distinct-target Undo scenario was **not runtime-reproduced**. Existing 100% coverage and 16 browser passes do not contradict that evidence gap.

## Cross-repository sequencing and host constraints

When a required change belongs to content-editor, implement it in that owner within its assigned scope, run its normal build/pack and public contract checks, then qualify slide-editor against those exact reviewed bytes through the normal dependency mechanism. Do not hand-patch a tarball or copy an upstream control/history/reorder implementation into this package. The gallery callback adapter itself belongs here; content-editor remains the authority for history grouping and coalescing semantics.

Local qualification does not require registry publication. Preserve the existing dependency range and lock unless an artifact/dependency update is explicitly part of the assigned implementation. Record exact upstream package identity/digest when qualifying an upstream correction. Do not substitute a source alias as proof of packed-consumer compatibility.

Use existing authorized host checkouts for later host integration. **Do not clone host applications**, borrow or symlink their node_modules, silently repin production artifacts or manufacture an alternate host adapter merely to obtain a passing test. If actual host contracts/pages are unavailable, report that acceptance surface as unverified. The portable slide package requires no database; any later host DB-backed validation must use that host's explicitly disposable established workflow, never demo/customer data or an assumed live connection.

## Finding implementation records

These are the original 17 findings, with historical severity and pinned evidence retained. Every task is conditional on the current reconciliation classification. M03 is a static-traced demo adapter condition, not a reproduced production incident. M04/M05 describe missing committed assurance, not proved broken exports or an existing test compiler failure. Optional low-severity navigation/extraction work may be skipped where the current owner is already clear.

### M01 — Medium: Consumers require the complete workspace hook result

**Category:** Interface ownership. **Historical confidence:** high in cited structural evidence; current status remains unverified.

**Pinned evidence and impact:** [src/slideCommands.ts:6](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/slideCommands.ts#L6). slideCommands, SlideWorkspace and SlideCollectionPanel accept ReturnType<typeof useSlideWorkspace>. Commands use only five members; the shell and collection also consume subsets.

**Original recommendation:** Declare an explicit workspace contract and narrow consumer-owned interfaces or Pick slices. Keep state in the existing hook; avoid a new controller framework.

**Implementation owner:** Current hook/workspace/editor owner; coordinate slideCommands, SlideWorkspace and SlideCollectionPanel in one interface slice.

**Target responsibility:** Workspace state/action contract and consumer-owned interface boundaries.

**Concrete steps:**

1. List the exact hook result members read by each consumer and the current exported prop/signature types. Distinguish commands, collection state/actions and shell slots from unrelated playback or picker internals.
2. Introduce an explicit stable workspace result contract and narrow consumer-owned interfaces or typed Pick slices for the actual subsets. Keep useSlideWorkspace as the existing state/lifecycle authority; use structural compatibility to retain existing callers.
3. Migrate one consumer at a time with direct type imports. Avoid a controller framework, wrapper layer, casts or a second state store. Preserve every public member and callback unless an API change is separately assigned.

**Regression and edge cases:**

- Compile representative command, shell and collection consumers with only the members they actually need, plus the full hook result as a compatible argument.
- Retain add/remove/reorder/copy commands, focus and selection transitions, preview/overview/picker behavior, continuous playback and host mutation callbacks through real workspace integration.
- Verify a future unrelated hook field addition no longer changes a narrow consumer signature; do not replace runtime integration with compile-only mocks.

**Acceptance:** Consumers depend on explicit minimal capabilities, public behavior and existing hook ownership remain intact, and emitted consumer declarations compile without new casts or API removal.

**Rollback and change isolation:** keep this task separately reviewable; reverse only its owned patch and dependent generated outputs against the captured current baseline if acceptance regresses. Preserve unrelated dirty work, existing public contracts, unique test assertions and historical release evidence. Do not roll back by restoring the pinned repository, lowering coverage or replacing a dependency implementation.

**Additional immutable references:** [src/useSlideWorkspace.ts:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/useSlideWorkspace.ts#L1), [src/SlideWorkspace.tsx:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/SlideWorkspace.tsx#L1), [src/SlideCollectionPanel.tsx:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/SlideCollectionPanel.tsx#L1), [tests/SlideWorkspace.test.tsx:36](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/SlideWorkspace.test.tsx#L36).

### M02 — Medium: Slide layout depends on incidental content-editor DOM state

**Category:** Style integration. **Historical confidence:** high in cited structural evidence; current status remains unverified.

**Pinned evidence and impact:** [src/slide-editor.css:257](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/slide-editor.css#L257). Selectors infer borders/footer visibility through upstream .slide-authoring and data-active-tab=Canvas descendant markup. These cross-package contracts are not expressed by TypeScript.

**Original recommendation:** Document and test the shared DOM protocol or expose explicit shell state; keep slide-specific layout rules in this owner and shared primitives in content-editor.

**Implementation owner:** Slide stylesheet/workspace owner, coordinating the content-editor owner only when the shared primitive contract itself must change.

**Target responsibility:** Slide-specific shell state and the upstream authoring DOM protocol.

**Concrete steps:**

1. Enumerate selectors whose border/footer/scroll behavior depends on upstream class or active-tab descendant markup. Capture the current semantic state each selector is trying to express.
2. Choose a small documented/tested DOM protocol or explicit slide-shell state attribute/class supplied by the current composition. Keep shared controls and their core layout in content-editor and slide-specific shell edges in this package.
3. Update the implementation and real composition tests together; do not fork upstream markup or introduce an unrelated CSS theme. Any upstream API/state addition must be implemented and packed in that owner before downstream qualification.

**Regression and edge cases:**

- Actual Canvas/Source/Preview transitions, tabs mounted/unmounted, normal and alternate responsive widths, inspector/menu opening and unchanged authoring state.
- Measure borders, footer visibility, inner scroll region and child clipping with real content-editor surfaces; include 200% text, narrow screens and explicit appearance overrides.
- Assert semantic state rather than relying only on one incidental DOM ancestor; preserve keyboard/focus and shared toolbar ownership.

**Acceptance:** The cross-package layout dependency is explicit and guarded; shared primitive changes cannot silently break slide borders/footer behavior, and no local replacement for upstream layout is created.

**Rollback and change isolation:** keep this task separately reviewable; reverse only its owned patch and dependent generated outputs against the captured current baseline if acceptance regresses. Preserve unrelated dirty work, existing public contracts, unique test assertions and historical release evidence. Do not roll back by restoring the pinned repository, lowering coverage or replacing a dependency implementation.

**Additional immutable references:** [src/SlideWorkspace.tsx:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/SlideWorkspace.tsx#L1), [showcase/SlideGallery.tsx:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/SlideGallery.tsx#L1), [showcase/gallery.spec.ts:159](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/gallery.spec.ts#L159).

### M03 — Medium: Gallery drops component/field history groups

**Category:** Demo correctness. **Historical confidence:** high in cited structural evidence; current status remains unverified.

**Qualification:** Independently confirmed static callback/core-history trace only. The rapid distinct-target Undo scenario was not runtime-reproduced.

**Pinned evidence and impact:** [showcase/SlideGallery.tsx:100](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/SlideGallery.tsx#L100). The content workspace emits a third group argument, but onChange, changeContent and changeDeck drop it. Locked content-editor 0.1.18 defaults group to label and merges same-label/group edited changes within 600ms; distinct target edits can coalesce into one Undo.

**Original recommendation:** Forward group through every adapter and namespace by slide identity. Add a gallery test with two rapid edits to different blocks or fields and separate Undo steps. Static trace independently confirmed; this particular scenario was not runtime-reproduced.

**Implementation owner:** Showcase adapter owner; content-editor owns grouping/coalescing/history algorithms.

**Target responsibility:** Gallery history metadata forwarding, with core history retained upstream.

**Concrete steps:**

1. Trace the current content workspace callback through onChange, changeContent and changeDeck into the actual history owner. Establish whether the optional third group argument is already preserved in current code before changing it.
2. Forward the supplied optional group through every adapter and namespace a supplied group by stable slide identity where required. Preserve undefined fallback semantics and use stable slide IDs rather than position/index so reordering does not change identity.
3. Keep one history engine. Do not repair the adapter by implementing a second grouping timer, forcing a new undo item for every keystroke or modifying content-editor history semantics locally.
4. Add the missing gallery regression through real authoring callbacks: two rapid edits to distinct blocks/fields and separate Undo steps; include the same semantic group on different slides.

**Regression and edge cases:**

- Two distinct target edits inside the upstream 600 ms merge window must remain separate; repeated edits to the same target/group should retain intended coalescing.
- Different slides with the same field label/group, slide reorder, switching slides during editing, absent group, Save/Cancel checkpoint and narration/voice edits.
- Undo and Redo restore the expected document/slide/selection state. Use deterministic timing where a unit integration permits it; retain an actual gallery browser path rather than testing only a helper.

**Acceptance:** The current status is first confirmed. If still open, adapter metadata reaches the single upstream history engine with stable slide scope, and distinct-target Undo behavior is protected without changing intended same-target coalescing.

**Rollback and change isolation:** keep this task separately reviewable; reverse only its owned patch and dependent generated outputs against the captured current baseline if acceptance regresses. Preserve unrelated dirty work, existing public contracts, unique test assertions and historical release evidence. Do not roll back by restoring the pinned repository, lowering coverage or replacing a dependency implementation.

**Additional immutable references:** [showcase/SlideGallery.tsx:66](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/SlideGallery.tsx#L66), [showcase/SlideGallery.tsx:69](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/SlideGallery.tsx#L69), [showcase/SlideGallery.tsx:100](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/SlideGallery.tsx#L100), [showcase/gallery.spec.ts:86](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/gallery.spec.ts#L86).

### M04 — Medium: Gallery and unit aliases bypass the package export map

**Category:** Consumer verification. **Historical confidence:** high in cited structural evidence; current status remains unverified.

**Pinned evidence and impact:** [showcase/SlideGallery.tsx:19](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/SlideGallery.tsx#L19). The gallery imports this package through ../src, including its CSS. Vitest similarly aliases own package imports to src in ten suites. Build tests validate files and CI checks export target existence, but no committed installed-archive import suite is present.

**Original recommendation:** Keep fast source tests; make gallery production consumption use supported built exports or add a separate installed-package qualification job. The audit smoke imported all 23 current module exports successfully and found CSS/declarations, so this is a missing regression guard, not a current export failure.

**Implementation owner:** Build/package verification owner, plus showcase composition owner if the gallery changes its import mode.

**Target responsibility:** Committed installed-archive consumer verification and gallery consumption policy.

**Concrete steps:**

1. Retain fast source aliases for unit tests, but create a committed qualification path that packs the normal build without lifecycle scripts and uses supported package exports from an isolated external consumer.
2. Import every current public module, locate every declaration target and process/verify the public CSS entry. Compile representative typed calls/props for turnkey SlideEditor and composable workspace/playback APIs; declaration existence alone is insufficient.
3. Supply normal declared dependencies and matching host peers through an owning package test environment. Assert resolution points into the installed archive, never ../src or a source alias.
4. Either make production showcase consumption use the built public exports or keep a clearly separate source-gallery path plus installed-package qualification. Wire the actual qualification into CI; do not call an alias-backed unit run proof of packaging.

**Regression and edge cases:**

- All 23 pinned ESM module subpaths plus CSS, current additional exports, nested emitted targets and their relative declaration/runtime imports.
- Missing/extra target, invalid export mapping, absent declaration/CSS asset, peer resolution mismatch and consumer type incompatibility must fail visibly.
- Normal pack source fingerprint/artifact inventory, cleanup and representative runtime mount/navigation behavior; no full host clone or fake dependency implementation.

**Acceptance:** A repeatable committed CI gate exercises installed artifact imports, representative consumer declarations and CSS without own-source aliases. The historical audit import pass remains evidence of no current export failure in the pinned state, not a substitute for the new regression guard.

**Rollback and change isolation:** keep this task separately reviewable; reverse only its owned patch and dependent generated outputs against the captured current baseline if acceptance regresses. Preserve unrelated dirty work, existing public contracts, unique test assertions and historical release evidence. Do not roll back by restoring the pinned repository, lowering coverage or replacing a dependency implementation.

**Additional immutable references:** [package.json:19](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/package.json#L19), [vitest.config.ts:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/vitest.config.ts#L1), [scripts/build.mjs:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/scripts/build.mjs#L1), [tests/BuildTooling.test.mjs:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/BuildTooling.test.mjs#L1).

### M05 — Medium: Test TypeScript is outside the compiler projects

**Category:** Type verification. **Historical confidence:** high in cited structural evidence; current status remains unverified.

**Pinned evidence and impact:** [tsconfig.json:20](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tsconfig.json#L20). The source project includes src only; showcase config includes direct showcase TS/TSX. Test TS/TSX is transformed by Vitest without a dedicated strict no-emit project.

**Original recommendation:** Add a strict test typecheck and update CI. Keep deliberate runtime-invalid JavaScript cases where appropriate. No existing test compiler failure is inferred.

**Implementation owner:** TypeScript compiler/test verification owner.

**Target responsibility:** Strict test compiler project and CI inclusion.

**Concrete steps:**

1. Create a dedicated strict no-emit test project that includes the actual TS/TSX tests and required support/source types, with rootDir/emission settings appropriate to tests rather than blindly inheriting a src-only declaration project.
2. Keep deliberate runtime-invalid JavaScript fixtures explicit where they serve boundary tests. Fix ordinary fixture typing through named contracts/narrowing rather than suppressions, broad casts or weaker source flags.
3. Add an explicit test-typecheck command and call it in the owning CI verification. Keep existing source/showcase checks and runtime execution as separate complementary gates.

**Regression and edge cases:**

- Compile every current TS/TSX test and helper, including public subpath imports, React fixtures, narration/browser API stubs and exported handler props.
- A deliberate type-incompatible synthetic fixture fails the check, while intentional runtime-invalid MJS cases remain executed under their existing purpose.
- No test output enters dist; source declarations/build and the normal package consumer remain unchanged.

**Acceptance:** Test TypeScript has a real strict semantic compiler gate with complete intended inclusion; Vitest transpilation is no longer treated as equivalent evidence. No existing test compiler failure was inferred by the audit.

**Rollback and change isolation:** keep this task separately reviewable; reverse only its owned patch and dependent generated outputs against the captured current baseline if acceptance regresses. Preserve unrelated dirty work, existing public contracts, unique test assertions and historical release evidence. Do not roll back by restoring the pinned repository, lowering coverage or replacing a dependency implementation.

**Additional immutable references:** [tsconfig.json:20](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tsconfig.json#L20), [showcase/tsconfig.json:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/tsconfig.json#L1), [vitest.config.ts:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/vitest.config.ts#L1), [.github/workflows/ci.yml:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/.github/workflows/ci.yml#L1).

### L01 — Low: All 25 source files are flat despite clear feature owners

**Category:** Source navigation. **Historical confidence:** high in cited structural evidence; current status remains unverified.

**Pinned evidence and impact:** [src/useSlideWorkspace.ts:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/useSlideWorkspace.ts#L1). The entire source is 1,954 physical lines including 298 CSS; its largest TypeScript file is 287 lines. Existing deck/editor/collection/playback/narration/timeline boundaries are useful but invisible as folders.

**Original recommendation:** Use shallow feature folders, preserve module names and map explicit public subpaths to new owners. Do not impose content-editor-sized decomposition or create extra packages.

**Implementation owner:** Source navigation owner after public/package/test guard work.

**Target responsibility:** Optional shallow source navigation by existing feature owner.

**Concrete steps:**

1. Group recognizable deck/editor/collection/playback/narration/timeline/diagnostic owners only where folders improve discovery. Keep one portable package and current module basenames where practical.
2. Update direct source/test imports, explicit package export targets, emitted declaration references, stylesheet paths, boundary checks and documentation in the same move slice.
3. Retain both turnkey and composable APIs and all currently public adapters, including existing viewport/overflow/interaction entry points. The no-new-alias rule is not permission to delete supported existing exports.

**Regression and edge cases:**

- Run existing recursive nested build/boundary tests and new installed-archive/type consumer gate after each feature move.
- No runtime/type-inclusive cycle, new product dependency, source import requirement or broken CSS entry; current 69-test and gallery behavior census remains intact.
- Compare public specifier/symbol/signature and artifact inventories before/after, not only filenames.

**Acceptance:** Private navigation improves with a small ownership map; public paths resolve directly to valid emitted owners and behavior is unchanged. No deep hierarchy or new package is introduced merely for organization.

**Rollback and change isolation:** keep this task separately reviewable; reverse only its owned patch and dependent generated outputs against the captured current baseline if acceptance regresses. Preserve unrelated dirty work, existing public contracts, unique test assertions and historical release evidence. Do not roll back by restoring the pinned repository, lowering coverage or replacing a dependency implementation.

**Additional immutable references:** [scripts/build.mjs:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/scripts/build.mjs#L1), [scripts/check-boundaries.mjs:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/scripts/check-boundaries.mjs#L1), [package.json:19](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/package.json#L19).

### L02 — Low: SpeechControls combines synthesis lifecycle and settings UI

**Category:** Lifecycle cohesion. **Historical confidence:** high in cited structural evidence; current status remains unverified.

**Pinned evidence and impact:** [src/SpeechControls.tsx:114](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/SpeechControls.tsx#L114). Session algorithms precede the component, which then manages browser speech lifecycle and renders settings/status/error controls. Those responsibilities change for different reasons.

**Original recommendation:** Consider an internal useNarrationSession hook plus settings/status view. Retain cancellation, retries, context resets, unavailable APIs/voices and completion/busy semantics. This is a targeted extraction, not a size-limit rule.

**Implementation owner:** Narration owner; coordinate SpeechControls consumers and portal slots.

**Target responsibility:** Narration synthesis lifecycle separated from settings/status presentation.

**Concrete steps:**

1. Characterize the current speech session transitions, callbacks, retry boundaries, voice availability and external enabled/voice settings.
2. If extraction clarifies ownership, move browser synthesis orchestration into an internal useNarrationSession-style hook with explicit inputs/results, leaving settings/status/error view composition in SpeechControls.
3. Preserve session cancellation and stale callback protection, context resets, busy/completion delivery, selected voice/rate/volume, unavailable APIs and user retry semantics. Do not move browser speech policy into a host-specific layer.

**Regression and edge cases:**

- Pause/resume, rapid play/seek/context changes, late speech events after cancel/unmount, unavailable or asynchronously loaded voices, selected unavailable saved voice and synthesis errors.
- External enabled/voice control versus local settings, retry after error, continuous narration timing and final completion exactly once.
- Keep actual preview playback integration using the owning SpeechControls in addition to mocked browser API failure tests.

**Acceptance:** Lifecycle and view have cohesive explicit interfaces with unchanged public behavior, cleanup and callback timing; extraction is justified by ownership rather than an arbitrary line limit.

**Rollback and change isolation:** keep this task separately reviewable; reverse only its owned patch and dependent generated outputs against the captured current baseline if acceptance regresses. Preserve unrelated dirty work, existing public contracts, unique test assertions and historical release evidence. Do not roll back by restoring the pinned repository, lowering coverage or replacing a dependency implementation.

**Additional immutable references:** [src/SpeechControls.tsx:114](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/SpeechControls.tsx#L114), [tests/NarrationLifecycle.test.tsx:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/NarrationLifecycle.test.tsx#L1), [tests/LessonSpeechFailures.test.tsx:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/LessonSpeechFailures.test.tsx#L1), [showcase/gallery.spec.ts:138](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/gallery.spec.ts#L138).

### L03 — Low: Workspace suite mixes unrelated primitive owners

**Category:** Test organization. **Historical confidence:** high in cited structural evidence; current status remains unverified.

**Pinned evidence and impact:** [tests/SlideWorkspace.test.tsx:36](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/SlideWorkspace.test.tsx#L36). Standalone copy dialog, timeline and command cases share a suite with real workspace/collection integration. Narration test names retain Lesson prefixes despite portable ownership.

**Original recommendation:** Move independent cases beside deck/editor/playback/narration/timeline owners; retain meaningful cross-component integration and rename by actual behavior owner.

**Implementation owner:** Test organization owner after strict test inclusion is established.

**Target responsibility:** Owner-focused unit/component suites with retained workspace integration.

**Concrete steps:**

1. Move standalone copy-dialog, timeline and command cases out of the mixed workspace suite into their actual owners, initially without assertion changes.
2. Retain the real workspace/collection/deck integration that proves cross-component focus, selection and host callback wiring. Rename Lesson-prefixed narration suites by portable behavior if the name no longer expresses actual ownership.
3. Update all support imports/discovery/type/lint references atomically. Keep observer/timer/query and controlled state fixtures at the narrowest shared owner.

**Regression and edge cases:**

- Complete case/file census before/after; moved files run alone and together; focus, keyboard commands, copy failures/limits and timeline event cases stay executed.
- No global mock leakage, lost accessibility assertion or replacement of real workspace behavior with a mocked alternate implementation.
- Narration settings/timing/lifecycle error cases preserve their unique semantics after naming changes.

**Acceptance:** Behavior can be located by owner while meaningful integration and every unique assertion remain intact; no suite is removed solely to reduce file count.

**Rollback and change isolation:** keep this task separately reviewable; reverse only its owned patch and dependent generated outputs against the captured current baseline if acceptance regresses. Preserve unrelated dirty work, existing public contracts, unique test assertions and historical release evidence. Do not roll back by restoring the pinned repository, lowering coverage or replacing a dependency implementation.

**Additional immutable references:** [tests/SlideWorkspace.test.tsx:36](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/SlideWorkspace.test.tsx#L36), [tests/LessonNarration.test.tsx:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/LessonNarration.test.tsx#L1), [tests/LessonNarrationTiming.test.ts:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/LessonNarrationTiming.test.ts#L1).

### L04 — Low: Some tests retest content-editor primitives directly

**Category:** Test ownership. **Historical confidence:** high in cited structural evidence; current status remains unverified.

**Pinned evidence and impact:** [tests/OverviewReorderLifecycle.test.tsx:35](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/OverviewReorderLifecycle.test.tsx#L35). Direct ReorderTarget/Handle cases overlap content-editor-owned foreign-scope, feedback/cleanup and keyboard behavior. LessonNarrationTiming also directly tests the upstream tree-order helper.

**Original recommendation:** Trace and preserve unique cases in the owning dependency; retain actual SlideOverview/narration integration here. Do not delete suites based solely on similar names.

**Implementation owner:** Slide integration test owner, coordinating the content-editor owner for any unique primitive regression.

**Target responsibility:** Test responsibility split between slide adapters and upstream primitives.

**Concrete steps:**

1. Trace direct ReorderTarget/Handle and tree-order helper tests to their actual upstream owners and determine which assertions are unique versus already protected there.
2. Preserve unique primitive regressions in the owning dependency through its normal scoped test change, then qualify the reviewed packed upstream artifact here.
3. Retain actual SlideOverview/outline/narration integration in this package, including slide IDs, adapter props, scope and host actions. Do not delete a suite or assume equivalence from similar names.

**Regression and edge cases:**

- SlideOverview thumbnail/selection/reorder integration, read-only policies, foreign scope and keyboard wiring through real adapters.
- Narration order produced from actual slide content/timing, plus the appropriate upstream helper unit regression in its owner.
- Exact upstream artifact identity and absence of nested duplicate SignalSafe installs when qualifying a dependency correction.

**Acceptance:** Each regression has one correct semantic owner and slide-specific integration remains tested. No upstream algorithm/UI copy or unverified deletion replaces the existing cases.

**Rollback and change isolation:** keep this task separately reviewable; reverse only its owned patch and dependent generated outputs against the captured current baseline if acceptance regresses. Preserve unrelated dirty work, existing public contracts, unique test assertions and historical release evidence. Do not roll back by restoring the pinned repository, lowering coverage or replacing a dependency implementation.

**Additional immutable references:** [tests/OverviewReorderLifecycle.test.tsx:35](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/OverviewReorderLifecycle.test.tsx#L35), [tests/LessonNarrationTiming.test.ts:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/LessonNarrationTiming.test.ts#L1), [src/SlideOverview.tsx:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/SlideOverview.tsx#L1).

### L05 — Low: An extracted host-only AG Grid shim remains globally installed

**Category:** Test infrastructure. **Historical confidence:** high in cited structural evidence; current status remains unverified.

**Pinned evidence and impact:** [tests/offsetParentFixture.ts:12](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/offsetParentFixture.ts#L12). The setup description names DeliveryPlus frontend/shared and globally installs a fixture whose special behavior targets AG Grid; no production usage or dependency exists here.

**Original recommendation:** Review removing unused host shim and stale setup prose; verify actual geometry/lifecycle tests with their local fixtures.

**Implementation owner:** Test setup owner; no production AG Grid implementation belongs in this package.

**Target responsibility:** Global test environment versus feature-local geometry fixtures.

**Concrete steps:**

1. Trace every import and read of offsetParentFixture and characterize which tests rely on its global behavior. Confirm the current source/dependency cohort rather than deleting support from its old host-oriented description alone.
2. If the AG Grid-specific shim is unused here, remove only that setup installation and stale DeliveryPlus/shared prose; keep explicit local measurement fixtures for slide cursor, overflow, thumbnail and viewport tests.
3. If a dependency truly needs the behavior, document that actual dependency boundary and scope it to the suites that require it rather than retaining a host-wide global patch by default.

**Regression and edge cases:**

- Run all tests with and without the proposed setup removal, paying special attention to actual measurement/overlay/observer cases and deliberate absent-ref/error paths.
- Cursor clipping/scaling, canvas overflow, viewport bounds, thumbnail visibility and focus behavior remain meaningful rather than accidentally passing with zero layout.
- No setup side effect leaks into unrelated narration/deck tests; clean teardown restores any locally overridden DOM property.

**Acceptance:** Global environment setup contains only demonstrated portable requirements; real geometry/lifecycle coverage retains explicit fixtures and no production dependency is added to justify an obsolete shim.

**Rollback and change isolation:** keep this task separately reviewable; reverse only its owned patch and dependent generated outputs against the captured current baseline if acceptance regresses. Preserve unrelated dirty work, existing public contracts, unique test assertions and historical release evidence. Do not restore an old repository snapshot, lower coverage or add a competing dependency implementation as rollback.

**Additional immutable references:** [tests/offsetParentFixture.ts:12](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/offsetParentFixture.ts#L12), [tests/setup.ts:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/setup.ts#L1), [tests/CursorOverlay.test.tsx:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/CursorOverlay.test.tsx#L1), [tests/CanvasOverflowLifecycle.test.tsx:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/CanvasOverflowLifecycle.test.tsx#L1).

### L06 — Low: Demo implementation, browser support and tooling share one directory

**Category:** Showcase organization. **Historical confidence:** high in cited structural evidence; current status remains unverified.

**Pinned evidence and impact:** [showcase/gallery.spec.ts:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/gallery.spec.ts#L1). The showcase contains 13 direct files plus 21 vendor assets/notices. One browser file generates 16 cases covering editing, Source, history, narration, themes and scroll geometry.

**Original recommendation:** Use showcase/src for demo app/model/adapter code, tests/browser for specs/support and scripts/showcase for asset checks. Keep in-memory Save/Cancel and synthetic models host-owned.

**Implementation owner:** Showcase composition owner plus browser/tooling owners.

**Target responsibility:** Showcase app/model, browser scenarios and build tools as distinct owners.

**Concrete steps:**

1. Move demo app/entry/composition under showcase/src, separate document model/adapter from synthetic sample factories and keep site appearance loading in a demo-owned feature.
2. Move browser cases/config/support under tests/browser and asset checks under scripts/showcase only after updating package commands, TypeScript/lint/Sonar paths, preview/build roots and direct CLI cwd assumptions.
3. Keep production package sources and demo-only public assets separate. Retain in-memory sample Save/Cancel, narration/voice/presentation history and real shared authoring workspace integration.
4. Split the existing 16-case browser program by actual behavior owner, not by a need to create many files; keep one production-preview preparation path with explicit cleanup.

**Regression and edge cases:**

- Demo source/type/build, relative deployment base, entry HTML and local JSONEditor/icon/theme references.
- All 16 original browser cases remain selected: editing/Source, slide commands/history, narration/voice/playback, ten site-theme variants and scrollbar geometry.
- Commands run from the documented repository root; moved browser/helper imports and asset-glob roots resolve; no app-specific schema leaks into the portable package.

**Acceptance:** App, browser and build support are discoverable owners with unchanged synthetic host semantics, complete case discovery and a built gallery that works from its supported relative base.

**Rollback and change isolation:** keep this task separately reviewable; reverse only its owned patch and dependent generated outputs against the captured current baseline if acceptance regresses. Preserve unrelated dirty work, existing public contracts, unique test assertions and historical release evidence. Do not restore an old repository snapshot, lower coverage or add a competing dependency implementation as rollback.

**Additional immutable references:** [showcase/SlideGallery.tsx:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/SlideGallery.tsx#L1), [showcase/model.ts:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/model.ts#L1), [showcase/index.html:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/index.html#L1), [showcase/playwright.config.ts:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/playwright.config.ts#L1), [showcase/tsconfig.json:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/tsconfig.json#L1).

### L07 — Low: Browser diagnostics and screenshots have inconsistent ownership

**Category:** Browser diagnostics. **Historical confidence:** high in cited structural evidence; current status remains unverified.

**Pinned evidence and impact:** [showcase/gallery.spec.ts:72](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/gallery.spec.ts#L72). One screenshot is written to a fixed temporary-directory path; console warnings/errors and page errors are asserted only in the final scrollbar case.

**Original recommendation:** Use a shared BrowserContext diagnostic fixture across ordinary cases and testInfo.outputPath/attach for retained artifacts. Update discovery beyond a single filename when splitting suites.

**Implementation owner:** Browser fixture/config owner; coordinate L06 if specs move.

**Target responsibility:** Per-context browser diagnostics and per-test retained evidence.

**Concrete steps:**

1. Introduce shared BrowserContext-level collection of console warnings/errors and page errors for ordinary gallery tests; fail with actionable messages and explicit narrowly documented handling only for intentional error scenarios.
2. Replace the fixed temporary screenshot destination with Playwright testInfo.outputPath and attachment/retention policy. Keep evidence unique per run/case and preserve traces/diagnostics on failure.
3. When splitting suites, change the single-filename testMatch to intentional recursive suite discovery and verify the selected case inventory. Do not merge every test into a global context that leaks state.

**Regression and edge cases:**

- Inject a controlled page error/console diagnostic into a disposable test page and prove an ordinary case fails; prove expected-error cases are explicit rather than globally ignored.
- Parallel/run-repeat evidence paths never collide; failed test artifacts remain attributable; normal successful cases produce only the intentional retained evidence.
- All 16 existing cases retain real assertions and diagnostics, including the earlier cases that previously lacked the final-scroll-case checks.

**Acceptance:** Diagnostics guard every ordinary gallery case and retained screenshots/traces use owned per-test paths; no hardcoded machine path, hidden console error or silent discovery loss remains.

**Rollback and change isolation:** keep this task separately reviewable; reverse only its owned patch and dependent generated outputs against the captured current baseline if acceptance regresses. Preserve unrelated dirty work, existing public contracts, unique test assertions and historical release evidence. Do not restore an old repository snapshot, lower coverage or add a competing dependency implementation as rollback.

**Additional immutable references:** [showcase/gallery.spec.ts:72](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/gallery.spec.ts#L72), [showcase/gallery.spec.ts:179](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/gallery.spec.ts#L179), [showcase/playwright.config.ts:4](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/playwright.config.ts#L4).

### L08 — Low: Vendor notices and full asset inventory are not verified together

**Category:** Asset provenance. **Historical confidence:** high in cited structural evidence; current status remains unverified.

**Pinned evidence and impact:** [showcase/check-build.mjs:9](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/check-build.mjs#L9). The checker validates direct HTML URLs and two fonts, not all theme/runtime/icon/license dependencies. THEME-LICENSE says Bootstrap 5.3.8 while bundled CSS identifies 5.3.9.

**Original recommendation:** Keep demo-only assets in showcase/public with intact relative font/sprite URLs. Add a small vendor manifest/check and correct provenance. The production build does not consume these assets.

**Implementation owner:** Showcase asset/provenance owner; portable build remains independent of these assets.

**Target responsibility:** Demo vendor manifest, notices and transitive asset references.

**Concrete steps:**

1. Create a small explicit vendor manifest for the retained demo themes, Bootstrap Icons CSS/fonts, JSONEditor runtime/CSS/sprite and notices. Record version/source/integrity where established, without inventing missing provenance.
2. Validate direct HTML assets and their relevant CSS/font/sprite/runtime/license dependencies together; preserve existing relative font formats and sprite paths when moving app/checker code.
3. Reconcile THEME-LICENSE Bootstrap version with the actual bundled 5.3.9 header from approved upstream evidence. Keep package/editor MIT, Bootstrap/Bootswatch/Icon and JSONEditor Apache notices distinct.
4. Keep all demo-only vendor assets in showcase/public. The production build does not consume them; do not copy them into shared production assets to imitate content-editor organization.

**Regression and edge cases:**

- Missing theme/runtime/font/sprite/license, changed declared vendor bytes and stale version manifest fields fail with exact relative paths.
- Production showcase build resolves BASE_URL and CSS-relative URLs for both font formats and JSONEditor sprite; local JSONEditor remains available without remote script fetching.
- Production portable archive excludes unintended demo assets; build remains functional independently of the showcase public tree.

**Acceptance:** Demo dependencies and notices have one truthful, mechanically checked inventory, with intact relative URLs and no accidental production asset ownership change.

**Rollback and change isolation:** keep this task separately reviewable; reverse only its owned patch and dependent generated outputs against the captured current baseline if acceptance regresses. Preserve unrelated dirty work, existing public contracts, unique test assertions and historical release evidence. Do not restore an old repository snapshot, lower coverage or add a competing dependency implementation as rollback.

**Additional immutable references:** [showcase/check-build.mjs:9](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/check-build.mjs#L9), [showcase/public/THEME-LICENSE.txt:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/THEME-LICENSE.txt#L1), [showcase/public/bootstrap.min.css:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/bootstrap.min.css#L1).

### L09 — Low: Current guides contain stale versions and toolchain instructions

**Category:** Documentation authority. **Historical confidence:** high in cited structural evidence; current status remains unverified.

**Pinned evidence and impact:** [README.md:3](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/README.md#L3). Manifest is 0.1.11; README/current-state lead with 0.1.3. README recommends Yarn 1.22.22 while packageManager and release procedure use npm 11.21.2. Release history and old authorization remain in current procedure.

**Original recommendation:** Keep installation/composition current, version history in changelog or dated history, and one npm toolchain guide. Preserve predecessor identities and historical Sonar/tag namespaces.

**Implementation owner:** Documentation/instruction owner, coordinating current manifest and release workflow owners.

**Target responsibility:** Current installation/composition guide, toolchain and historical release receipts.

**Concrete steps:**

1. Make current installation/composition examples match package 0.1.11 and distinguish turnkey SlideEditor from composable SlideWorkspace and related newer subpaths.
2. Choose the current declared npm 11.21.2 toolchain as the maintained setup/release guide, reconciling Yarn 1.22.22 prose rather than introducing a second lock/installation cohort.
3. Move dated migration/publication/one-off authorization material into explicit history and use changelog for versioned release facts. Preserve predecessor identities, historical Sonar project key and slide-editor-v tag namespace unless a separate migration is assigned.
4. Do not infer registry availability or broader adoption permission from current source labels or this document. Fix links and shipped documentation together with L10.

**Regression and edge cases:**

- README examples compile/use supported current package imports; documented scripts exist; current subpath list is complete.
- No current guide claims an old version/toolchain as present; dated hashes/approvals remain legible as history; relative links resolve in repository and packed contexts.
- No package version, lock, release digest or registry state is changed just to add evaluation.md.

**Acceptance:** A new user can identify one current setup/API/toolchain authority while historical receipts retain their original meaning and independent host/release acceptance remains explicit.

**Rollback and change isolation:** keep this task separately reviewable; reverse only its owned patch and dependent generated outputs against the captured current baseline if acceptance regresses. Preserve unrelated dirty work, existing public contracts, unique test assertions and historical release evidence. Do not restore an old repository snapshot, lower coverage or add a competing dependency implementation as rollback.

**Additional immutable references:** [README.md:3](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/README.md#L3), [RELEASING.md:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/RELEASING.md#L1), [docs/current-state-summary.md:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/docs/current-state-summary.md#L1), [package.json:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/package.json#L1).

### L10 — Low: A shipped documentation link targets an omitted file

**Category:** Shipped documentation. **Historical confidence:** high in cited structural evidence; current status remains unverified.

**Pinned evidence and impact:** [docs/README.md:4](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/docs/README.md#L4). docs/README links deliveryplus-regression-migration.md, but package files allowlist includes only docs/README and current-state-summary. The freshly packed archive confirms the linked guide is absent.

**Original recommendation:** Include linked maintained guides in the archive or replace local links with explicit repository URLs. Verify local links in packed documentation.

**Implementation owner:** Package documentation/inventory owner; reconciliation of the missing original path comes first.

**Target responsibility:** Shipped documentation link policy and the currently missing migration guide.

**Concrete steps:**

1. Investigate whether docs/deliveryplus-regression-migration.md was intentionally deleted, moved or superseded in the current checkout; inspect its current links and replacements before restoring anything.
2. For maintained guides intended to ship, deliberately include them and adjust exact packed inventory assertions. For repository-only history, use an explicit immutable/current repository URL appropriate to its evidence instead of a broken installed relative link.
3. Keep evaluation.md repository-local under the current explicit docs allowlist and preserve all public package/runtime/declaration/CSS targets. Repairing one link must not accidentally ship historical logs or the whole showcase.

**Regression and edge cases:**

- Extract the normal npm archive and resolve every shipped local documentation link against actual members.
- Missing or moved historical guide has a documented current disposition and no automatic restoration of obsolete host instructions.
- Packed required files/exports/source manifest remain correct; repository links use the intended revision and do not depend on a local checkout path.

**Acceptance:** Every shipped local link resolves or is explicitly a repository link, and the missing guide is reconciled rather than blindly recreated. The document-only task requires no manifest/release change.

**Rollback and change isolation:** keep this task separately reviewable; reverse only its owned patch and dependent generated outputs against the captured current baseline if acceptance regresses. Preserve unrelated dirty work, existing public contracts, unique test assertions and historical release evidence. Do not restore an old repository snapshot, lower coverage or add a competing dependency implementation as rollback.

**Additional immutable references:** [docs/README.md:4](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/docs/README.md#L4), [docs/deliveryplus-regression-migration.md:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/docs/deliveryplus-regression-migration.md#L1), [package.json:7](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/package.json#L7).

### L11 — Low: Candidate compiler overrides are not named in the fingerprint inputs

**Category:** Build provenance. **Historical confidence:** high in cited structural evidence; current status remains unverified.

**Pinned evidence and impact:** [scripts/build.mjs:11](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/scripts/build.mjs#L11). buildPackage accepts --tsconfig or SLIDE_EDITOR_TSCONFIG, while fingerprintFiles always records root tsconfig.json. Default release builds use the expected config; candidate declarations can depend on another unrecorded authority.

**Original recommendation:** Record the effective compiler config and relevant inputs when overrides are used, or explicitly restrict source-manifest claims to default releases. Keep candidate and release paths distinct.

**Implementation owner:** Build/fingerprint owner, coordinating normal release and candidate qualification paths.

**Target responsibility:** Effective build configuration and source fingerprint provenance.

**Concrete steps:**

1. Trace default, --tsconfig and SLIDE_EDITOR_TSCONFIG selection. Record which effective compiler settings/extends inputs can change declaration output.
2. Either fingerprint the effective configuration and relevant inherited inputs for candidate builds or explicitly label source-manifest claims as default-release-only; do not record root config as if it were the effective candidate authority.
3. Keep normal release output and candidate output distinguishable, preserve recursive assets/ESM extension rewriting and avoid changing compiler versions or weakening strict declarations as a side effect.

**Regression and edge cases:**

- Default build manifest, explicit override, environment override, inherited config change and missing/unreadable override.
- A configuration change that affects emitted declarations changes the provenance record or fails a policy that excludes candidate claims.
- Normal nested-source build/asset/fingerprint tests and installed-consumer checks still pass; candidate paths never masquerade as sealed release evidence.

**Acceptance:** The provenance record truthfully names the inputs that produced declarations, or its scope is explicitly limited to the default path. No present default-release fingerprint failure was inferred.

**Rollback and change isolation:** keep this task separately reviewable; reverse only its owned patch and dependent generated outputs against the captured current baseline if acceptance regresses. Preserve unrelated dirty work, existing public contracts, unique test assertions and historical release evidence. Do not restore an old repository snapshot, lower coverage or add a competing dependency implementation as rollback.

**Additional immutable references:** [scripts/build.mjs:11](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/scripts/build.mjs#L11), [scripts/build.mjs:85](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/scripts/build.mjs#L85), [tests/BuildTooling.test.mjs:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/BuildTooling.test.mjs#L1).

### L12 — Low: Command binding is described as pure deck operations

**Category:** Naming and readability. **Historical confidence:** high in cited structural evidence; current status remains unverified.

**Pinned evidence and impact:** [src/slideCommands.ts:3](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/slideCommands.ts#L3). The module binds deck transforms to host mutation callbacks, selection, focus and live announcements. deck.ts is the actual pure transform owner. Compressed one-line command bodies obscure these effects.

**Original recommendation:** Keep command binding under editor, clarify its contract and expand functions for reviewability; do not duplicate the pure deck operations.

**Implementation owner:** Editor command interface/readability owner; coordinate M01 narrow consumer contracts.

**Target responsibility:** Editor command binding distinguished from pure deck transformations.

**Concrete steps:**

1. Keep deck.ts as the immutable pure transform owner and slideCommands as guarded UI binding to host mutation, selection, focus and announcements.
2. Clarify module/function contracts and expand compressed command bodies so callback order, guards and effects can be reviewed directly.
3. Reuse pure deck operations instead of reimplementing transforms or adding another command framework. Preserve existing public command entrypoint/signature unless an explicit API task requires otherwise.

**Regression and edge cases:**

- Add/remove/reorder/copy guard paths, read-only/unavailable capabilities, stable selected slide after mutation and focus/live announcements.
- Host callback invocation count/order, copy failure reporting and no mutation when the command is disallowed.
- Pure deck tests and real workspace/collection command integration remain separate complementary layers.

**Acceptance:** Naming and layout reveal side effects accurately, while the same pure transforms and guarded command behavior remain in their owning layers.

**Rollback and change isolation:** keep this task separately reviewable; reverse only its owned patch and dependent generated outputs against the captured current baseline if acceptance regresses. Preserve unrelated dirty work, existing public contracts, unique test assertions and historical release evidence. Do not restore an old repository snapshot, lower coverage or add a competing dependency implementation as rollback.

**Additional immutable references:** [src/slideCommands.ts:3](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/slideCommands.ts#L3), [src/deck.ts:1](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/deck.ts#L1), [tests/SlideWorkspace.test.tsx:36](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/SlideWorkspace.test.tsx#L36).

## Staged implementation tasks and coordination

These are small execution units for a later assigned implementation, not additional permission gates. Avoid concurrent edits to workspace interfaces, public exports, build metadata, gallery callbacks and shared test setup. Each owner should publish a current-case/file map to the implementation notes so that another agent can work without undoing its changes.

| Task | Owner and responsibility | Depends on | Completion evidence and rollback boundary |
| --- | --- | --- | --- |
| S-00 Reconcile | Current repository/file owners | First |98/6/1 original-path comparison rechecked, missing-guide disposition, current instructions and dirty preservation recorded; all finding statuses classified |
| S-01 Protect public qualification | Build/package and test-type owners; M04/M05 | S-00 | Committed installed-archive imports, representative declaration compilation and CSS; strict test no-emit project in CI; source aliases remain explicit fast-test support |
| S-02 Repair open history adapter | Showcase callback owner; M03 | S-00; normal upstream contract confirmed | Optional group forwarded end-to-end, stable slide namespace, two rapid target edits and same-target controls; core history remains upstream |
| S-03 Narrow workspace contracts | Workspace/editor/collection owners; M01/L12 | S-01 | Minimal explicit consumer capabilities, unchanged public signatures/effects, command guard/focus/announcement tests |
| S-04 Make layout protocol explicit | Slide shell/CSS owner and upstream owner if needed; M02 | S-00/S-01; upstream artifact first when changed | Real tab/layout/child-bound tests and documented semantic DOM/state protocol; no forked primitives |
| S-05 Regroup tests and setup | Test ownership/support owner; L03/L04/L05 | S-01 | Complete case census, correct upstream primitive ownership, actual slide integration retained, obsolete global shim removed only with evidence |
| S-06 Improve showcase ownership | Demo app/browser/tooling owners; L06/L07/L08 | S-01/S-02; preserve production gallery | Same 16 cases selected, context diagnostics, per-test evidence, vendor/font/sprite/license inventory and relative deployment paths |
| S-07 Move optional source features | Feature navigation owners; L01 | S-01, relevant contract/layout tasks | Recursive build/boundary safeguards retained, explicit export target map, no cycles or behavior redesign |
| S-08 Narration cohesion | Narration lifecycle/view owner; L02 | S-01; keep current playback contracts | Speech failure/cancellation/retry/context and actual preview integration pass; revert only this extraction if callback timing regresses |
| S-09 Clarify provenance/docs | Build fingerprint, docs and release evidence owners; L09/L10/L11 | S-00; S-01 for packed links | Effective config authority recorded or scoped, missing guide reconciled, one npm/API guide, valid packed links and unchanged historical release identities |
| S-10 Integrated acceptance | Owning package and authorized existing-host verifier | Selected preceding tasks complete | Full checks, normal packed consumer, gallery/browser and affected host results with exact artifact cohort and explicit remaining exclusions |

Start S-07 with pure deck and cohesive playback/narration/collection groups only if current navigation pressure justifies the move. Keep editor/timeline/diagnostics changes separate from the group-forwarding repair. Do not combine public API redesign, CSS presentation changes and large test relocation in the same patch. Existing build and boundary recursion are strengths to preserve rather than replace with a flat scanner copied from another package.

Every slice should record changed files, original and resulting case IDs, current public/declaration/asset comparisons and actual checks. Roll back only its selected patch and its generated output together, preserving all current unrelated work. Do not clear user state, alter sample checkpoints or remove unique assertions to make a refactor appear compatible. No package version bump, release seal refresh, publishing action or Pages deployment is needed to add this evaluation document.

## Fresh verification plan for the selected current baseline

Read the current manifest/workflows and instructions before running commands. The source/package, showcase and browser environments are separate evidence surfaces. Preserve a package-owned normal dependency installation from the current unchanged lock where possible; do not use a borrowed host graph or source alias as installed-artifact proof. If dependencies must be installed, use the owning workflow rather than replacing a shared user installation or silently resolving a different cohort.

Existing pinned commands, from the repository root, are:

```sh
npm run typecheck
npm run lint
npm run check:boundaries
npm test
npm run test:coverage
npm run build
npm run showcase:build
npm run showcase:check
npm run showcase:test
git diff --check
```

Reconcile those command names first because current workflows differ. Showcase browser execution needs the production showcase build and the configured local preview server; the Playwright configuration owns that server. Install the required Chromium runtime through the existing owning workflow only when the environment needs it. A successful production gallery test does not authorize running the Pages deploy job.

M04/M05 deliberately require **new verification entrypoints** for installed-archive consumer qualification and test TypeScript. No committed check:package or test-typecheck command is claimed to exist in the pinned manifest. Implement the named capability under a deliberate current script/CI owner, then run it; do not report an unavailable proposed command as passed. A normal npm pack without lifecycle scripts can create the test archive after the normal build. Inspect actual archive members, resolve all current exports from that installed package, compile real consumer usage and verify CSS/declarations/source fingerprints. Keep its output task-owned and separate from immutable release artifacts.

Preserve the configured 100% statements/branches/functions/lines threshold and source-plus-script inventory. Do not lower the gate or claim it covers all authored showcase code, vendor assets, CSS geometry or external hosts. Unit coverage should continue to execute real deck/workspace/playback/narration integration and narrowly mocked browser failure cases. Run moved suites individually and together to expose leaked setup, timers, module aliases and observer ownership. Existing Vitest source aliases remain useful; qualification must explicitly remove/bypass them for own-package imports.

For source regrouping, compare explicit export specifiers, generated declaration imports, package docs, CSS paths and nested build/boundary fixtures. For speech/history work, compare exact callbacks, session/context identity, busy/completion and error timing. For layout/CSS/showcase changes, measure actual nested child bounds at narrow widths and 200% text, site-theme and canvas-theme independence, border/footer visibility, focus restoration and scrollbar drag/reset behavior. Stubbed rectangles in jsdom do not establish those actual bounds.

Qualify supported React/React DOM/bootstrap/react-bootstrap cohorts deliberately when a change touches their contract; the previous matching local dependency run is not a claim of every declared peer combination. Preserve the content-editor dependency's owning tests/artifact identity for upstream changes. Use existing authorized learning/DeliveryPlus integrations when relevant; no host clones or local competing shared-component implementations. If a host cannot be checked, list exact unverified callbacks/contracts/pages rather than describing gallery success as host adoption.

The final implementation report must state the selected current baseline, disposition of every in-scope finding, changed owners and current-only paths if any, exact upstream/normal package artifacts tested, case counts, compiler/peer/runtime versions, commands and exclusions. Installed imports, declaration compilation, source fingerprint validity, gallery browser acceptance and live registry availability are distinct claims. Keep historical Sonar/tag/package identities intact unless their migration is a separately assigned task.

## Appendix A — Current reconciliation and unfinished-work preservation

Recorded current HEAD **bd5497715a9355c49c790ea23c8a14af00208ea6**, branch **codex/published-slide-review-20261204**, package **@signalsafe/slide-editor-react 0.1.11**. Compare against pinned **902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84**. This local current HEAD/status record is not a registry/publication claim or an assertion that the commit is remotely available.

The recorded comparison found **98 identical, six changed and one missing** original paths. No current-only tracked or untracked additions were found. Repeat discovery before editing: any subsequently added file needs an explicit responsibility/destination/preservation map rather than being absorbed into a blind bulk move.

### All six changed original paths

| Pinned original input | Required current review |
| --- | --- |
| [.github/dependabot.yml](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/.github/dependabot.yml) | Read complete current body/diff and callers. Preserve existing work and classify affected findings; do not copy pinned bytes over current changes. |
| [.github/workflows/ci.yml](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/.github/workflows/ci.yml) | Read complete current body/diff and callers. Preserve existing work and classify affected findings; do not copy pinned bytes over current changes. |
| [.github/workflows/pages.yml](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/.github/workflows/pages.yml) | Read complete current body/diff and callers. Preserve existing work and classify affected findings; do not copy pinned bytes over current changes. |
| [.github/workflows/release.yml](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/.github/workflows/release.yml) | Read complete current body/diff and callers. Preserve existing work and classify affected findings; do not copy pinned bytes over current changes. |
| [docs/README.md](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/docs/README.md) | Read complete current body/diff and callers. Preserve existing work and classify affected findings; do not copy pinned bytes over current changes. |
| [showcase/gallery.spec.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/gallery.spec.ts) | Read complete current body/diff and callers. Preserve existing work and classify affected findings; do not copy pinned bytes over current changes. |

### Missing original path

| Pinned original input | Required current disposition |
| --- | --- |
| [docs/deliveryplus-regression-migration.md](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/docs/deliveryplus-regression-migration.md) | Determine whether intentionally removed, moved or superseded. Trace current links, package docs and host ownership before restoring anything. L10 applies only to the current resulting link/artifact policy. |

### Current-only file map

No additions were present in the supplied reconciliation. This is an explicit zero-entry map, not permission to ignore newly discovered local files. Add owner, responsibility, tests/callers and proposed disposition for any later addition before changing it.

### Complete recorded working-tree status

Content equality to the audit and dirty status relative to current HEAD are different observations. Preserve this work; no clean/reset/stash/stage/commit action follows from the list.

```text
 M .github/dependabot.yml
 M .github/workflows/ci.yml
 M .github/workflows/pages.yml
 M .github/workflows/release.yml
```

### Instruction and artifact boundary

The current reconciliation found no root/docs-local AGENTS.md. Discover and read current applicable ancestor/nested instructions before any implementation. Current repository/host policies govern the actual assigned task; historical authorizations do not renew permission to push, publish, deploy or migrate hosts.

The current package has an explicit files allowlist: dist, README.md, LICENSE, CHANGELOG.md, RELEASING.md, docs/README.md and docs/current-state-summary.md. **docs/evaluation.md is excluded**. Keep it repository-local; adding this document requires no manifest, lock, release metadata or version change. The currently missing migration guide must not be restored or included automatically.

## Appendix B — Complete original folder assessment

These are direct file counts at the pinned revision, including grouping parents. Keep distinct build/package, demo public assets and browser test ownership; counts are not a demand to create more folders.

| Original folder | Direct files | Pinned assessment |
| --- | --- | --- |
| . | 11 | Keep standard manifests/policies/root entry guides; refresh current instructions. |
| .github | 2 | Dependency policy and automation metadata belong here; preserve effective required checks. |
| .github/workflows | 4 | Keep verification, dependency review, browser/Pages and release responsibilities distinct; avoid silent scope loss when relocating tests. |
| docs | 3 | Current APIs/ownership and dated migration receipts need separate authority; include linked guides in archive. |
| scripts | 2 | Already production-owned tooling; retain recursive implementation and tests. Move demo checks here by purpose. |
| showcase | 13 | Separate app/model/composition from browser specs/config/support and build checker. |
| showcase/public | 14 | Assets are demo-only in this package; retain licensed themes, icons and JSONEditor locally. |
| showcase/public/fonts | 2 | Preserve both Bootstrap Icons font formats and CSS-relative filenames. |
| showcase/public/jsoneditor | 4 | Preserve pinned runtime/CSS, Apache license, version and integrity metadata. |
| showcase/public/jsoneditor/img | 1 | Preserve JSONEditor sprite relative to its stylesheet. |
| src | 25 | Use shallow feature ownership; no need for many tiny architecture layers or additional packages. |
| tests | 24 | Split mixed owner cases, group lifecycle support locally, and add installed-package/typechecking checks. |

## Appendix C — Every original file and immutable evidence

All **105 original paths** appear exactly once below. Original notes are reproduced with machine-local temporary screenshot references described portably. Responsibilities/destinations/dispositions describe the pinned audit, not a certification of current source. Proposed multi-path destinations indicate owner splits to resolve deliberately. Notes saying an individual reviewer did not execute a file do not override the aggregate historical check record above. Every row links to immutable GitHub evidence and includes the original byte count/Git blob hash. A row does not authorize deletion, dependency replacement or restoration of a missing file.

| Original file / evidence | Responsibility | Proposed destination | Disposition | Original review notes | Current comparison |
| --- | --- | --- | --- | --- | --- |
| [.github/DEPENDENCY_SECURITY.md](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/.github/DEPENDENCY_SECURITY.md)<br>2348 bytes; Git blob 5b23ca0b0036a2f6c448c9bcece1f2528c10ef89 | Dependency review, protection and publication baseline | .github/DEPENDENCY_SECURITY.md | keep-current | Keep effective check names and publication policy; live GitHub settings/advisories were not independently audited. | Same bytes in recorded census |
| [.github/dependabot.yml](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/.github/dependabot.yml)<br>1249 bytes; Git blob 8498d9b59572218d5f60b9b105c9ee015d639fd6 | npm and Actions update grouping/compatibility policy | .github/dependabot.yml | keep/update-comment | Retain coordinated peer update groups; React-18-only comment is narrower than the supported React 18/19 range. | Changed; reconcile first |
| [.github/workflows/ci.yml](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/.github/workflows/ci.yml)<br>4978 bytes; Git blob 2d802d4eac41f480622881727bbd2e98602b82c8 | Source quality, coverage, pack integrity and Sonar gates | .github/workflows/ci.yml | extend-consumer-verification | Retain existing gates and historical Sonar identity; add test typecheck and repeatable installed-archive smoke checks. Extract substantial executable inline diagnostics if maintained further. | Changed; reconcile first |
| [.github/workflows/dependency-review.yml](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/.github/workflows/dependency-review.yml)<br>575 bytes; Git blob 666e1c39f0fe5673bf1d0fc9cd153d7a5d216613 | Pull-request dependency review | .github/workflows/dependency-review.yml | keep | Retain dependency risk gate and required check name; no blanket dependency upgrades during organization work. | Same bytes in recorded census |
| [.github/workflows/pages.yml](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/.github/workflows/pages.yml)<br>2229 bytes; Git blob 1e0bf7851bbba3dfae12fd4822002204277639fc | Build, browser acceptance and Pages deployment | .github/workflows/pages.yml | keep/update-paths | Retain canonical gallery browser run and deploy policy; update paths when browser specs/tooling move. Consider shared preparation with CI only when permissions/events remain equivalent. | Changed; reconcile first |
| [.github/workflows/release.yml](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/.github/workflows/release.yml)<br>3411 bytes; Git blob 1db6be2022a399993680da57a72243250788f8ac | Release-tag verification and exact archive publish/check | .github/workflows/release.yml | keep | Preserve slide-editor-v tag namespace, immutable archive equality and npm OIDC publication. Audit authorizes no release. | Changed; reconcile first |
| [.gitignore](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/.gitignore)<br>99 bytes; Git blob c77ee1445f497f1b42498a2c5e65b59b618d6377 | Generated output and local artifact exclusions | .gitignore | keep/update-with-moves | Keep dist, coverage and browser outputs ignored; update only for deliberate output moves. | Same bytes in recorded census |
| [CHANGELOG.md](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/CHANGELOG.md)<br>4488 bytes; Git blob dd1c25c6abab43eca60090442e28053dbd540fce | Versioned release history | CHANGELOG.md | normalize-headings | Keep release facts and historical identities; normalize heading structure and unreleased placement rather than spreading release status through current guides. | Same bytes in recorded census |
| [LICENSE](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/LICENSE)<br>1068 bytes; Git blob a3a852c0f08bf66c0bf86710258522aec3d8ef9b | First-party MIT license | LICENSE | keep | Preserve separate theme, icon and JSONEditor notices. Editor copy currently matches. | Same bytes in recorded census |
| [README.md](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/README.md)<br>5792 bytes; Git blob b416f4aff26e9b70f2fdeacdb2e7b38dfcb6b445 | Install/examples, ownership and composition guide | README.md | refresh | Remove stale 0.1.3 current-status introduction; use npm 11.21.2 consistently instead of Yarn 1.22.22; keep turnkey/composable APIs clearly distinct. | Same bytes in recorded census |
| [RELEASING.md](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/RELEASING.md)<br>2800 bytes; Git blob 5b075e1715bfbb658918629fc505f3365eb2fec1 | Release procedure mixed with historical authorization | RELEASING.md | split-history | Keep current gates, immutable release/tag policy and real-host acceptance. Move bootstrap publication and dated one-off authorization into explicit history. | Same bytes in recorded census |
| [docs/README.md](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/docs/README.md)<br>2464 bytes; Git blob c08fed460981be0af9b494c7a769729accdf2ef6 | Owners, model boundaries and supported subpaths | docs/README.md | refresh-and-complete | Supported-subpath list omits newer composition APIs; maintain one authoritative API guide. Linked browser migration doc is excluded from npm files allowlist. | Changed; reconcile first |
| [docs/current-state-summary.md](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/docs/current-state-summary.md)<br>4478 bytes; Git blob a5eb33390496e923ef1c248cb3c4484aefe84105 | Historical release/migration/publication receipts | docs/history/release-checkpoints.md | reclassify-history | Opens with 0.1.3 while manifest is 0.1.11. Preserve dated facts without representing them as current verification or deployment authorization. | Same bytes in recorded census |
| [docs/deliveryplus-regression-migration.md](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/docs/deliveryplus-regression-migration.md)<br>1866 bytes; Git blob 78d89baeda7cfa0e23407e4d8abee5a9dd858e99 | Browser ownership and migrated assertion inventory | docs/integrations/browser-ownership.md | move/include-in-pack | Preserve content-vs-slide-vs-learning ownership; keep this linked guide accessible in shipped docs. | Missing; reconcile first |
| [eslint.config.mjs](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/eslint.config.mjs)<br>1484 bytes; Git blob 58dcd3f362f90c5a41fa83df3edb2fde31d38e78 | Lint/accessibility/hooks/direct-owner import policy | eslint.config.mjs | update-tooling-globs | Preserve no-forwarding-exports rule. Include moved showcase Node tools explicitly and remove obsolete src/contracts exclusion after checking ownership. | Same bytes in recorded census |
| [package-lock.json](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/package-lock.json)<br>517363 bytes; Git blob 81d5bc8874877a70f43a42bb3b512422ca14de64 | Locked npm graph | package-lock.json | keep-generated | Parsed 805 package records; installed versions match all present records and all nonoptional dependencies are present. Do not hand-edit. | Same bytes in recorded census |
| [package.json](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/package.json)<br>6302 bytes; Git blob e8fc2b435394d676c70cc85f1f7cbc8690d13647 | Identity, explicit public exports, scripts and peer contract | package.json | keep-explicit/update-targets | Already explicit: 23 module exports plus CSS. Map stable consumer subpaths to reorganized emitted owners; include linked documentation in archive. | Same bytes in recorded census |
| [scripts/build.mjs](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/scripts/build.mjs)<br>4276 bytes; Git blob 21e624492bdcfd5762d74bd4596bb9aa792d6401 | Recursive ESM/declarations/assets build and source fingerprints | scripts/build.mjs | retain/clarify-entrypoint | Already supports nested folders and is tested. Preserve extension rewriting and fingerprints; separate callable build from automatic CLI execution if tests/import use grows. Fingerprint effective override config when using candidate tsconfig. | Same bytes in recorded census |
| [scripts/check-boundaries.mjs](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/scripts/check-boundaries.mjs)<br>1147 bytes; Git blob 6317724199ded3565f36beadfc78f7cd5b0eb61a | Recursive portable dependency/import/storage boundary checks | scripts/check-boundaries.mjs | retain/strengthen-resolution | Already traverses nested files. Preserve host isolation; resolve import syntax structurally if evolving beyond current string-pattern checks. | Same bytes in recorded census |
| [showcase/App.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/App.tsx)<br>1334 bytes; Git blob 2b5b2b70b7ce0a344df977f855480e51fa0ef7af | Demo bootstrap and site/canvas appearance composition | showcase/src/App.tsx | Move | Retain content-editor-owned themes and shared styling; use package CSS entry for own consumer validation | Same bytes in recorded census |
| [showcase/README.md](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/README.md)<br>1132 bytes; Git blob 1f25926ffabc251f4bc8b79a64fc6a13ec418b0e | Synthetic gallery usage and ownership guide | showcase/README.md | Keep/update | Keep in-memory checkpoint semantics explicit; Source is read-only rather than a validation workflow | Same bytes in recorded census |
| [showcase/SlideGallery.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/SlideGallery.tsx)<br>11121 bytes; Git blob 7e41336166095b02d16830087616d80ccbc0f89f | Slide/content composition, in-memory presentation history, settings and playback adapter | showcase/src/editor/SlideGallery.tsx + showcase/src/editor/GalleryCanvas.tsx + showcase/src/editor/SlideSettings.tsx | Split | Preserve shared content-editor surfaces; forward history group through all change callbacks; keep sample persistence host-owned | Same bytes in recorded census |
| [showcase/check-build.mjs](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/check-build.mjs)<br>857 bytes; Git blob 22aa75e228d24c122487e45a222909a2efd2ddca | Built static-site asset/font checker | scripts/showcase/check-build.mjs | Move/strengthen | Update root path; verify theme and JSONEditor inventories and retained notices as well as direct HTML URLs | Same bytes in recorded census |
| [showcase/gallery.spec.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/gallery.spec.ts)<br>16638 bytes; Git blob ebf78869aa4bc3e29fc3c1eec61ec06fdfc2793b | Browser integration of editing, source, commands, narration, themes and scrolling | tests/browser/gallery/ | Split | Extract feature suites and shared helpers/diagnostics; replace temporary-directory screenshot path; retain distinct real-browser assertions | Changed; reconcile first |
| [showcase/index.html](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/index.html)<br>447 bytes; Git blob 53b9888715ef16514a3e0bcf748b08a7920029ad | Vite shell and local JSONEditor/icon asset references | showcase/index.html | Keep | Keep BASE_URL resolution and change entry to src/main.tsx | Same bytes in recorded census |
| [showcase/main.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/main.tsx)<br>211 bytes; Git blob 37d0cbd690ff9e807c85c76be126ddd5acdc851a | React browser entrypoint | showcase/src/main.tsx | Move | Keep thin entrypoint | Same bytes in recorded census |
| [showcase/model.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/model.ts)<br>4159 bytes; Git blob 93f5405b788cb147f9a8d7e268b2624c89d8a42f | Demo schemas, block policy, sample creation and duplicate/parse adapters | showcase/src/document/model.ts + showcase/src/samples/createSample.ts | Split | Separate live host schemas from synthetic content factories; preserve Heading/Paragraph-only policy | Same bytes in recorded census |
| [showcase/playwright.config.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/playwright.config.ts)<br>482 bytes; Git blob d3fd05b178c83c76e7feb5b07feb9fe7e9f49a2e | Gallery browser runner and preview-server configuration | tests/browser/playwright.config.ts | Move | Update recursive discovery and package commands; retain explicit local preview server | Same bytes in recorded census |
| [showcase/public/BOOTSTRAP-ICONS-LICENSE](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/BOOTSTRAP-ICONS-LICENSE)<br>1093 bytes; Git blob f95243911022df8e34bb8c73c87ef491ee1696cf | Bootstrap Icons MIT notice | showcase/public/BOOTSTRAP-ICONS-LICENSE | Retain/notice | Keep with stylesheet and two font binaries | Same bytes in recorded census |
| [showcase/public/EDITOR-LICENSE.txt](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/EDITOR-LICENSE.txt)<br>1068 bytes; Git blob a3a852c0f08bf66c0bf86710258522aec3d8ef9b | Deployed editor MIT notice | showcase/public/EDITOR-LICENSE.txt | Keep/generated-copy | Verified byte-equal root LICENSE; include equality in asset check | Same bytes in recorded census |
| [showcase/public/THEME-LICENSE.txt](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/THEME-LICENSE.txt)<br>1298 bytes; Git blob 51f8103f1d42bcacbef6a786fef0229335196f01 | Bootstrap and Bootswatch theme notices/provenance | showcase/public/themes/THEME-LICENSE.txt | Retain/update | Notice names Bootstrap 5.3.8 but bootstrap.min.css header is 5.3.9; retain actual license text | Same bytes in recorded census |
| [showcase/public/bootstrap-icons.min.css](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/bootstrap-icons.min.css)<br>87008 bytes; Git blob 10ee423200459d34535b219430a230a4618ad28e | Vendored Bootstrap Icons v1.13.2 stylesheet | showcase/public/bootstrap-icons.min.css | Retain/vendor | Keep font URLs and accompanying MIT notice; avoid hand edits | Same bytes in recorded census |
| [showcase/public/bootstrap.min.css](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/bootstrap.min.css)<br>232360 bytes; Git blob 29eaf50d6b1b86255153d717eaa2261eec713d85 | Vendored Bootstrap/Bootswatch demo theme CSS | showcase/public/themes/bootstrap.min.css | Retain/vendor | Demo-only assets; retain attribution and update Vite glob; not a production build input | Same bytes in recorded census |
| [showcase/public/cyborg.min.css](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/cyborg.min.css)<br>232744 bytes; Git blob 9cbaaeb504515abf1cd765a183349a8e8f6e54b9 | Vendored Bootstrap/Bootswatch demo theme CSS | showcase/public/themes/cyborg.min.css | Retain/vendor | Demo-only assets; retain attribution and update Vite glob; not a production build input | Same bytes in recorded census |
| [showcase/public/darkly.min.css](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/darkly.min.css)<br>232244 bytes; Git blob 5166a001f639b5be95b5e8ee30f0d7a501281a1d | Vendored Bootstrap/Bootswatch demo theme CSS | showcase/public/themes/darkly.min.css | Retain/vendor | Demo-only assets; retain attribution and update Vite glob; not a production build input | Same bytes in recorded census |
| [showcase/public/flatly.min.css](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/flatly.min.css)<br>233370 bytes; Git blob 96bf64abc22f26f2a69bb8bbb17ebfb83b26caf9 | Vendored Bootstrap/Bootswatch demo theme CSS | showcase/public/themes/flatly.min.css | Retain/vendor | Demo-only assets; retain attribution and update Vite glob; not a production build input | Same bytes in recorded census |
| [showcase/public/fonts/bootstrap-icons.woff](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/fonts/bootstrap-icons.woff)<br>180288 bytes; Git blob 511b90564370629400dfe4e32a5d4844c87dbb40 | Vendored Bootstrap Icons font binary | showcase/public/fonts/bootstrap-icons.woff | Retain/vendor | Verified WOFF/WOFF2 signature and CSS-relative font URL; retain icon notice; no textual source audit | Same bytes in recorded census |
| [showcase/public/fonts/bootstrap-icons.woff2](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/fonts/bootstrap-icons.woff2)<br>134012 bytes; Git blob 654e300e5e4e240347449be1bfe3ddba67932501 | Vendored Bootstrap Icons font binary | showcase/public/fonts/bootstrap-icons.woff2 | Retain/vendor | Verified WOFF/WOFF2 signature and CSS-relative font URL; retain icon notice; no textual source audit | Same bytes in recorded census |
| [showcase/public/jsoneditor/LICENSE](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/jsoneditor/LICENSE)<br>10171 bytes; Git blob ea2712c09fefba52a44cd9139821af2bf54bb22b | Vendored JSONEditor asset or version/integrity/license metadata | showcase/public/jsoneditor/LICENSE | Retain/vendor | Pinned 9.10.0 provenance and Apache notice; preserve stylesheet-relative icon sprite dependency | Same bytes in recorded census |
| [showcase/public/jsoneditor/README.md](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/jsoneditor/README.md)<br>356 bytes; Git blob baccbe5ecc1170c6a12c2b979bee4ae88d3033c3 | Vendored JSONEditor asset or version/integrity/license metadata | showcase/public/jsoneditor/README.md | Retain/vendor | Pinned 9.10.0 provenance and Apache notice; preserve stylesheet-relative icon sprite dependency | Same bytes in recorded census |
| [showcase/public/jsoneditor/img/jsoneditor-icons.svg](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/jsoneditor/img/jsoneditor-icons.svg)<br>31482 bytes; Git blob c2c27658e45e76114ecae091d9c6c4b1d9a15fcb | Vendored JSONEditor asset or version/integrity/license metadata | showcase/public/jsoneditor/img/jsoneditor-icons.svg | Retain/vendor | Pinned 9.10.0 provenance and Apache notice; preserve stylesheet-relative icon sprite dependency | Same bytes in recorded census |
| [showcase/public/jsoneditor/jsoneditor.min.css](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/jsoneditor/jsoneditor.min.css)<br>35432 bytes; Git blob cd9d6357c859f24c151e4f4a8c5528b302b057c5 | Vendored JSONEditor asset or version/integrity/license metadata | showcase/public/jsoneditor/jsoneditor.min.css | Retain/vendor | Pinned 9.10.0 provenance and Apache notice; preserve stylesheet-relative icon sprite dependency | Same bytes in recorded census |
| [showcase/public/jsoneditor/jsoneditor.min.js](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/jsoneditor/jsoneditor.min.js)<br>973220 bytes; Git blob 3b5afeb25d4e4cb72ce64af9eed56bce92262b3d | Vendored JSONEditor asset or version/integrity/license metadata | showcase/public/jsoneditor/jsoneditor.min.js | Retain/vendor | Pinned 9.10.0 provenance and Apache notice; preserve stylesheet-relative icon sprite dependency | Same bytes in recorded census |
| [showcase/public/litera.min.css](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/litera.min.css)<br>234941 bytes; Git blob a25fbc7a4a10273df6e03ec75892ae3c27e4e842 | Vendored Bootstrap/Bootswatch demo theme CSS | showcase/public/themes/litera.min.css | Retain/vendor | Demo-only assets; retain attribution and update Vite glob; not a production build input | Same bytes in recorded census |
| [showcase/public/lux.min.css](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/lux.min.css)<br>227387 bytes; Git blob 76eab77e1dac4738c3bde6e4c1eb85bb74273248 | Vendored Bootstrap/Bootswatch demo theme CSS | showcase/public/themes/lux.min.css | Retain/vendor | Demo-only assets; retain attribution and update Vite glob; not a production build input | Same bytes in recorded census |
| [showcase/public/minty.min.css](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/minty.min.css)<br>234591 bytes; Git blob 9a2f68fef79b03039b5c36fe3825e02e54ae754d | Vendored Bootstrap/Bootswatch demo theme CSS | showcase/public/themes/minty.min.css | Retain/vendor | Demo-only assets; retain attribution and update Vite glob; not a production build input | Same bytes in recorded census |
| [showcase/public/sandstone.min.css](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/sandstone.min.css)<br>234875 bytes; Git blob 31a14b71e652bae63c45df26082013fbbe0853de | Vendored Bootstrap/Bootswatch demo theme CSS | showcase/public/themes/sandstone.min.css | Retain/vendor | Demo-only assets; retain attribution and update Vite glob; not a production build input | Same bytes in recorded census |
| [showcase/public/slate.min.css](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/slate.min.css)<br>242692 bytes; Git blob 85dc65fb5fc1d9bc2f98a0c87f536cee2a93fdad | Vendored Bootstrap/Bootswatch demo theme CSS | showcase/public/themes/slate.min.css | Retain/vendor | Demo-only assets; retain attribution and update Vite glob; not a production build input | Same bytes in recorded census |
| [showcase/public/superhero.min.css](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/public/superhero.min.css)<br>233686 bytes; Git blob 70ee9d1384b8d56e42663ac175bd6bb3da7d6d92 | Vendored Bootstrap/Bootswatch demo theme CSS | showcase/public/themes/superhero.min.css | Retain/vendor | Demo-only assets; retain attribution and update Vite glob; not a production build input | Same bytes in recorded census |
| [showcase/showcase.css](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/showcase.css)<br>531 bytes; Git blob bf857fc765ddadcc43d735d9fcf80a4a66f24033 | Demo page inset, status bar and scroll layout | showcase/src/showcase.css | Move/retain ownership | These are host layout rules; avoid moving them into portable component package without shared need | Same bytes in recorded census |
| [showcase/siteTheme.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/siteTheme.ts)<br>417 bytes; Git blob 5eb3c90c762d6b0df7af57b5c4e4d17792d446c6 | Vite loader for vendored demo site themes | showcase/src/appearance/siteTheme.ts | Move | Update glob to public/themes; production package build does not consume these theme assets | Same bytes in recorded census |
| [showcase/tsconfig.json](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/tsconfig.json)<br>355 bytes; Git blob b979d93e394f2df6515b6f64052601b36c8eaa6a | Strict demo and browser-test type project | showcase/tsconfig.json + tests/browser/tsconfig.json | Separate scope | Keep strict checks while scoping app sources and browser tests independently | Same bytes in recorded census |
| [showcase/vite.config.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/showcase/vite.config.ts)<br>329 bytes; Git blob 3639d400f9b1b4b747523f031567b7b293b9d35b | Project-relative standalone gallery build | showcase/vite.config.ts | Keep | Update entrypoint and asset layout; retain relative deployment base | Same bytes in recorded census |
| [sonar-project.properties](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/sonar-project.properties)<br>487 bytes; Git blob 7a96db53a4359f183b24211d5d2895c569fa8133 | Sonar source/test classification and retained project identity | sonar-project.properties | clarify-scope | Keep historical lesson-editor project key unless a deliberate server migration is authorized. src/contracts CPD exclusion is stale; authored showcase is outside current source coverage/analysis scope. | Same bytes in recorded census |
| [src/CopyComponentDialog.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/CopyComponentDialog.tsx)<br>2651 bytes; Git blob 95aef0b07fd4e52ff6bc3ebcfcdaf1d5a656dd01 | Copy-content destination dialog; host owns copy transform, limits and accepted error | src/editor/CopyComponentDialog.tsx | move | Retain host onCopy protocol and canCreate; actual content-family copying stays in content-editor owner | Same bytes in recorded census |
| [src/CursorOverlay.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/CursorOverlay.tsx)<br>8209 bytes; Git blob b95350bb3f459ed8a20baf222f7e6c4a6e1886c4 | Clipped anchor measurement, observation, reduced-motion cursor animation and issue reporting | src/timeline/CursorOverlay.tsx | move-and-split | Optional extract visible-anchor geometry and observation hook; keep host anchor resolver and generic animation together; 187 lines does not justify a separate package | Same bytes in recorded census |
| [src/ResponsiveViewport.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/ResponsiveViewport.tsx)<br>1734 bytes; Git blob 6f79de4038babbae57d29a91f9bbc8bde56236fe | Slide viewport IDs mapped to shared content-editor presets and select control | src/editor/ResponsiveViewport.tsx | move | Preserve persisted/public viewport IDs; continue using content-editor preset and control authority | Same bytes in recorded census |
| [src/SlideCollectionPanel.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/SlideCollectionPanel.tsx)<br>6455 bytes; Git blob a4fddf3dce87b3e4122f81b28f1d3b1126812739 | Collection panel composition, keyboard command dispatch, outline/overview switch and selected-row actions | src/collection/SlideCollectionPanel.tsx | move | Reuse content-editor collection controls; consider narrower workspace read/action interface rather than whole hook ReturnType | Same bytes in recorded census |
| [src/SlideEditor.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/SlideEditor.tsx)<br>3645 bytes; Git blob c91a1781c18cd57a1b14ac30be8b03aecd4ab7a5 | Turnkey controlled deck shell with identity selection and host factories/renderers | src/editor/SlideEditor.tsx | move-and-consolidate | Keep turnkey API; consolidate common shell/action implementation with composable workspace only where selection/completion semantics match; no forced API removal | Same bytes in recorded census |
| [src/SlideInteractions.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/SlideInteractions.tsx)<br>1587 bytes; Git blob 2a56a80a8fe7e02ab1d63a2b06d6c1a9925336b0 | Adapt slide navigation actions/capabilities to generic content interaction session | src/playback/SlideInteractions.tsx | move | Keep thin semantic adapter; content-editor owns interaction session state and rendering | Same bytes in recorded census |
| [src/SlideIssuesPanel.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/SlideIssuesPanel.tsx)<br>989 bytes; Git blob d3c6e2e98738156c506454faa7a279f61a56d1e5 | Slide-specific issue descriptors rendered through generic content issues panel | src/diagnostics/SlideIssuesPanel.tsx | move | Retain host-provided navigation callbacks and generic content-owner presentation | Same bytes in recorded census |
| [src/SlideOutline.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/SlideOutline.tsx)<br>2591 bytes; Git blob 23320c1d372c487901b8bca17a1654d4eb6aca0a | Slide collection rows and nested host content tree with generic scoped reordering | src/collection/SlideOutline.tsx | move | Continue consuming content-editor row/drag primitives; preserve same IDs/focus markers | Same bytes in recorded census |
| [src/SlideOverview.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/SlideOverview.tsx)<br>4254 bytes; Git blob e742e13d6c70407ea2061c3d231d47f7b89909ec | Slide thumbnail grid, collection keyboard navigation and reorder controls | src/collection/SlideOverview.tsx | move | Keep lazy thumbnail owner colocated with observers; retain shared collection navigation and reorder primitives | Same bytes in recorded census |
| [src/SlidePlaybackControls.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/SlidePlaybackControls.tsx)<br>4697 bytes; Git blob 8773ab274fa19a0be8cb3d69126c00ac7f37dfab | Playback scrubber, play/restart/rate/volume/mute presentation | src/playback/SlidePlaybackControls.tsx | move | Keep one playback state authority and injected custom timeline; preserve volume restore behavior | Same bytes in recorded census |
| [src/SlidePlayer.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/SlidePlayer.tsx)<br>2652 bytes; Git blob 83ad473a89eec6451dec61114c9b6789e63092a8 | Controlled/uncontrolled read-only deck presentation, navigation and slide interaction session | src/playback/SlidePlayer.tsx | move | Keep deck identity invariants and host completion/narration gate; do not move persistence into player | Same bytes in recorded census |
| [src/SlideTimeline.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/SlideTimeline.tsx)<br>10873 bytes; Git blob d6b1a70aaa3913b2278a5fd48f77ac7320b3e504 | Clock ruler, interval handles, event duration indicators and same-time marker groups | src/timeline/SlideTimeline.tsx | move | Optionally extract event-marker rendering after folder move; preserve separate seek/selection/constraint callbacks | Same bytes in recorded census |
| [src/SlideWorkspace.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/SlideWorkspace.tsx)<br>2227 bytes; Git blob cd430c019d731590ccdfc234de8987bf3831965e | Composable slide shell with sidebar/menu/inspector/toolbar portal slots | src/editor/SlideWorkspace.tsx | move | Reuse content-editor sidebar layout; consume minimal workspace interface and explicit shell state rather than copying generic layout | Same bytes in recorded census |
| [src/SpeechControls.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/SpeechControls.tsx)<br>11262 bytes; Git blob 6f4885244e30e7daed8ff711b47a70487e1457e2 | Speech synthesis session lifecycle plus settings portal and status/error presentation | src/narration/SpeechControls.tsx | move-and-split | Extract browser narration session hook from settings/status view; preserve utterance cancellation, retries, dynamic text and busy gate | Same bytes in recorded census |
| [src/deck.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/deck.ts)<br>2970 bytes; Git blob 4c467dba140a957dd818a8936d518bc0bdf69cf2 | Zod slide/deck invariants and pure insert/remove/reorder/replace transforms | src/deck/deck.ts | move | Keep data-only domain owner independent of React and workspace hook | Same bytes in recorded census |
| [src/narration.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/narration.ts)<br>2246 bytes; Git blob fed037753dec448fd8fb079d894d59d9e0d5e5c0 | Narration segment contract, seek-start selection and duration warnings | src/narration/narration.ts | move | Continue sharing content-editor visible-prose helpers; preserve timed segment semantics | Same bytes in recorded census |
| [src/narrationDom.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/narrationDom.ts)<br>1123 bytes; Git blob 26924e13425c67d8de11a885b6adf325f0753ff7 | Resolve visible rendered narration text from current slide DOM | src/narration/narrationDom.ts | move | Retain DOM adapter separate from pure narration timing model; preserve hidden/thumbnail/device exclusion | Same bytes in recorded census |
| [src/slide-editor.css](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/slide-editor.css)<br>6716 bytes; Git blob 94918f6a46af0f0cf3fc0a5f8d5b719312fa2301 | Aggregate slide playback/thumbnail/timeline/cursor/workspace/narration styles | src/styles/slide-editor.css | partition-and-aggregate | Split by owned feature while retaining public styles.css and exact cascade order; shared content-editor rules remain upstream | Same bytes in recorded census |
| [src/slideCommands.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/slideCommands.ts)<br>2439 bytes; Git blob b63029c398c47449373b87a84f81da8723348ef6 | Guarded UI command binding over pure deck transforms and workspace focus/selection callbacks | src/editor/slideCommands.ts | move-and-clarify | Current pure-deck-command comment is inaccurate: callbacks mutate UI state; narrow workspace contract to five consumed members and retain rejection/focus semantics | Same bytes in recorded census |
| [src/styles.d.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/styles.d.ts)<br>81 bytes; Git blob 5128c7f787d0ca247cc69ee0add0f36cfeeeb39b | CSS side-effect import module declaration | src/styles.d.ts | keep | Keep package-wide type declaration and emitted declaration behavior | Same bytes in recorded census |
| [src/thumbnailObservers.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/thumbnailObservers.ts)<br>1102 bytes; Git blob e1e88192736adc7e561294e8bb35f96beeb9812d | Inert thumbnail resize and lazy-visibility subscriptions | src/collection/thumbnailObservers.ts | move | Colocate with SlideOverview; preserve cleanup and inert behavior | Same bytes in recorded census |
| [src/useCanvasOverflow.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/useCanvasOverflow.ts)<br>477 bytes; Git blob cb1482027126d2e41905f8e07516f9a00393f113 | Public slide-named compatibility adapter to content-editor overflow observer | src/editor/useCanvasOverflow.ts | move | No independent algorithm; retain supported public path while directing new direct content consumers to owning package; no extra overflow implementation | Same bytes in recorded census |
| [src/usePlayback.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/usePlayback.ts)<br>3259 bytes; Git blob 4240db311f991de6c601cdf358893e47e09fc2b9 | Slide clock, RAF lifecycle, seek/play/pause/revision/completion and narration gating | src/playback/usePlayback.ts | move | Keep focused state machine; verify visibility pause, context reset, completion after speech and RAF cleanup | Same bytes in recorded census |
| [src/useSlideWorkspace.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/useSlideWorkspace.ts)<br>4121 bytes; Git blob d8bdfafc14eeb28878dff6e37d5df8f7ae48a4d7 | Editor selection/focus/preview/overview/picker state plus continuous playback orchestration | src/editor/useSlideWorkspace.ts | move-and-narrow-contracts | Introduce explicit public workspace state/action types and Pick-based consumer contracts; extract selection/focus only if complexity grows; preserve identity/index differences | Same bytes in recorded census |
| [src/validationIssueRows.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/src/validationIssueRows.ts)<br>554 bytes; Git blob 5e0bcfc930b2d9dcaa241fdd84c16ec8d8d2fcf2 | Stable Zod issue occurrence identity projection | src/diagnostics/validationIssueRows.ts | move | Keep pure diagnostics helper with issue presentation; no domain/persistence knowledge | Same bytes in recorded census |
| [tests/BuildTooling.test.mjs](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/BuildTooling.test.mjs)<br>6779 bytes; Git blob a73bbfafe4126f8af77bda85be9469396e7ada60 | Real compiler/build output, asset copying, source-manifest hashes and relative ESM imports | tests/tooling/BuildTooling.test.mjs | Retain and move | Recursive nested-source coverage already exists; preserve actual build qualification. Test writes real dist for its first case. Root path resolution and ../scripts imports must change if moved.; 141 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/CanvasOverflowLifecycle.test.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/CanvasOverflowLifecycle.test.tsx)<br>3425 bytes; Git blob 41f4a5f890d838b9585c3cbcf938622e6c3f61b9 | Canvas overflow measurement, resource cleanup and inactive/absent block behavior | tests/editor/canvas/CanvasOverflowLifecycle.test.tsx | Retain and move | Covers slide adapter measurement lifecycle; package self-import resolves to src.; 63 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/CursorOverlay.test.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/CursorOverlay.test.tsx)<br>6486 bytes; Git blob 89641ed59cadb8ecc4a2702f3b3da28098a476e2 | Cursor anchor clipping/scaling, motion and resource lifecycle | tests/playback/cursor/CursorOverlay.test.tsx | Retain and move | Keep geometry and cursor rendering together, or split pure visibleAnchorPoint cases after source extraction.; 50 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/LessonNarration.test.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/LessonNarration.test.tsx)<br>4359 bytes; Git blob 15250c008bf571e9f5a12a5f82b55dba308e2ab8 | SpeechControls segment continuity and externally controlled voice/enabled settings | tests/narration/SpeechControlsTiming.test.tsx | Retain and rename by owner | Rename SpeechControlsTiming or SpeechControlsSettings; share browser speech fixture with lifecycle/failure tests without masking missing-API cases.; 112 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/LessonNarrationTiming.test.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/LessonNarrationTiming.test.ts)<br>2931 bytes; Git blob 9f418fd07d4aa48bdcda5c1abd388fd4c0524978 | Narration warning estimates and seek start; includes one content-editor tree-order assertion | tests/narration/narrationTiming.test.ts | Split dependency-only case; retain narration cases | Lines 53-69 invoke only content-editor orderedSlideBlocks; move/qualify upstream coverage. Rename narrationTiming; keep actual slide narration policy here.; 74 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/LessonSpeechFailures.test.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/LessonSpeechFailures.test.tsx)<br>4328 bytes; Git blob 751fe37afa844634b97cc1e758be74735cf2c587 | Browser speech failures, saved unavailable voice and selected voice/rate/volume adapter | tests/narration/SpeechControlsFailures.test.tsx | Retain and rename by owner | Rename SpeechControlsFailures; preserve distinct sync failure, async failure, missing voice and parameter matrix.; 117 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/NarrationGeometry.test.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/NarrationGeometry.test.ts)<br>1876 bytes; Git blob dcc6c6a0b2e626126ce92cff6c669e36e765108b | Resolve actually visible narration text from rendered timed elements | tests/narration/NarrationGeometry.test.ts | Retain and move | Owner narrationDom; preserve DOM visibility and exact identity integration.; 28 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/NarrationLifecycle.test.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/NarrationLifecycle.test.tsx)<br>7388 bytes; Git blob e12ac95de5045eabe5bd6cf200bde281691f031a | SpeechControls pause/resume, stale callbacks, visibility windows, voice refresh and unavailable APIs | tests/narration/NarrationLifecycle.test.tsx | Retain and move | Consolidate duplicated browser speech fixture with settings/failure suites, preserving distinct scenarios.; 195 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/OverviewReorderLifecycle.test.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/OverviewReorderLifecycle.test.tsx)<br>11088 bytes; Git blob c00c63b53b02831583fc0877c91437741986c44f | SlideOverview thumbnails/selection/reorder integration plus direct dependency reorder primitive tests | tests/editor/overview/OverviewReorderLifecycle.test.tsx | Split by behavior owner | Lines 35-105 exercise content-editor ReorderTarget/Handle directly. Upstream ContentComposition:38-52 overlaps foreign scope, edge feedback, cleanup and keyboard callbacks. Keep slide overview integration; relocate unique primitive cases to owner after parity check.; 269 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/PlaybackLifecycle.test.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/PlaybackLifecycle.test.ts)<br>4080 bytes; Git blob a44a08f61855c17286eb9cdf78343dcb6228af55 | usePlayback clock/completion, narration gating, speed, seek/reset, visibility and cleanup | tests/playback/PlaybackLifecycle.test.ts | Retain and move | Cohesive lifecycle suite; reusable controllable frame fixture could serve SlideEditor/SlideWorkspace tests too.; 108 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/PortableBoundaries.test.mjs](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/PortableBoundaries.test.mjs)<br>1256 bytes; Git blob 64667ab8ff8d1577f6e29f28a6283fb39ac7fa51 | Portable ownership scanner rejects host dependencies, imports and stored host IDs | tests/tooling/PortableBoundaries.test.mjs | Retain and move | Already checks nested source fixture; scanner recurses; preserve this guard when organizing source.; 20 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/SlideEditor.test.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/SlideEditor.test.tsx)<br>5752 bytes; Git blob 3cdc2e2452431b5967c0e3e3952a4c8016fd65e5 | Controlled slide editor integration, read-only behavior, selection identity and current-slide completion | tests/editor/SlideEditor.test.tsx | Retain and move | Actual editor integration distinct from pure deck, workspace and playback hook tests; do not delete as duplicate.; 68 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/SlideInteractionSession.test.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/SlideInteractionSession.test.tsx)<br>4895 bytes; Git blob 10637cf0a2c064a0b146570de33e0d1b6a93ba15 | Slide interaction adapter navigation/readiness, reset and content runtime state integration | tests/interactions/SlideInteractionSession.test.tsx | Retain and move | First no-provider case tests only upstream ContentRuntime; owner package already checks no-op defaults; retain adapter/navigation/reset cases.; 97 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/SlideOutline.test.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/SlideOutline.test.tsx)<br>2242 bytes; Git blob 425d96b3349cd821c81783e20cce922e1bdf6ed8 | Slide outline selection, expansion, scoped reorder wiring and read-only restrictions | tests/editor/outline/SlideOutline.test.tsx | Retain and move | Genuine slide-to-shared-reorder integration; keep even when direct upstream primitive tests move.; 25 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/SlidePlaybackControls.test.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/SlidePlaybackControls.test.tsx)<br>2439 bytes; Git blob c917f8fcfd272d58e0fc6959b930139c2300fc5e | Playback control callbacks, disabled play, custom timeline slot and audible volume memory | tests/playback/SlidePlaybackControls.test.tsx | Retain and move | Cohesive control adapter suite, distinct from playback time engine and player deck navigation.; 61 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/SlidePlayer.test.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/SlidePlayer.test.tsx)<br>3593 bytes; Git blob 171022a1b0f8e0810c3069bfa6d2ff8d610f3a07 | Player navigation/clock/content integration, controlled selection and invalid deck guard | tests/playback/SlidePlayer.test.tsx | Retain and move | Mocks owned clock so isolates player responsibility; preserve separate real clock integration in editor/workspace.; 48 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/SlideWorkspace.test.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/SlideWorkspace.test.tsx)<br>15684 bytes; Git blob def394b553851871c8a3b61a64facbc7f616905f | Workspace state/slots/focus plus standalone timeline, copy dialog, collection policy and deck commands | tests/editor/workspace/SlideWorkspace.test.tsx | Split by behavior owner | Extract timeline cases lines 43,73 and timeline part of 133; command case 53; copy cases 36/108; keep workspace/collection integration and continuous-deck playback distinct.; 146 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/ThumbnailObserverOwnership.test.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/ThumbnailObserverOwnership.test.ts)<br>3450 bytes; Git blob 3e49df9c2c1f93adc0238aa67341f8eef6a2c06c | Thumbnail observer availability, visibility, width callbacks and disconnect ownership | tests/editor/overview/ThumbnailObserverOwnership.test.ts | Retain and move | Pure observer owner tests remain separate from rendered overview lazy-thumbnail integration.; 85 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/ValidationIssueIdentity.test.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/ValidationIssueIdentity.test.ts)<br>921 bytes; Git blob 95105aefe3c49a06c624e93a0b0d16b12416057b | Stable and distinct diagnostic row identities | tests/editor/issues/ValidationIssueIdentity.test.ts | Retain and move | Cohesive pure validationIssueRows tests; public self-import aliased to src.; 19 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/Viewport.test.tsx](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/Viewport.test.tsx)<br>1262 bytes; Git blob 9c2b963fb406e764522869507778d7aa3444c607 | Named/custom viewport parsing, geometry bounds and selection UI | tests/editor/canvas/Viewport.test.tsx | Retain and move | Keep parser and small control tests together unless source ownership splits.; 22 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/deck.test.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/deck.test.ts)<br>2153 bytes; Git blob bbc3e579d1a466d268fb5ff6e12575ea7e1bb370 | Deck schema invariants and immutable insertion/removal/reordering | tests/deck/deck.test.ts | Retain and move | Cohesive domain owner; meaningful invalid identities/content-map cases; no host workflow duplication.; 31 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/expectRenderError.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/expectRenderError.ts)<br>1030 bytes; Git blob a2ab99f165d9d59b78bffef47c28a60939803f90 | Narrow assertion helper for deliberate React render boundary diagnostics | tests/support/expectRenderError.ts | Retain and move | Preserves fail-on-console while verifying expected errors; shared by SlideEditor, SlidePlayer and SlideWorkspace.; 23 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/offsetParentFixture.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/offsetParentFixture.ts)<br>1113 bytes; Git blob 389c84e6b4e688b6f71cf79626a5d58005a5443d | Global JSDOM offsetParent shim solely for AG Grid popup anchors | tests/support/offsetParentFixture.ts | Review removal after confirming dependencies | Only AG Grid/ag-root reference in entire repository and lockfile search; no production AG Grid dependency found. Imported globally in setup. Avoid carrying unrelated host test infrastructure.; 25 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tests/setup.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tests/setup.ts)<br>979 bytes; Git blob 40e6fb9dfcc08ccb8451939e5e29269bc7bb7a6b | Global JSDOM browser stubs, React act state, console policy and offsetParent shim install | tests/support/setup.ts | Retain; remove stale host description | Comment incorrectly refers to frontend/shared and vitest.shared.config.ts. Preserve console policy; setupFiles path must change if moved; review unused AG Grid shim.; 30 lines; read fully; update moved relative imports. | Same bytes in recorded census |
| [tsconfig.json](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/tsconfig.json)<br>569 bytes; Git blob 66d77e8bb3a4d789d815021fa83d48ad54325edc | Strict source compilation and declarations | tsconfig.json | add-separate-test-check | Keep recursive source include and strict/noUnused rules; add no-emit tests config. exactOptionalPropertyTypes is not enabled here; strengthening it is separate scoped type work. | Same bytes in recorded census |
| [vitest.config.ts](https://github.com/SignalSafeSoftware/slide-editor-react/blob/902cf7a9a9953c2b85ba66d5a30fd1ae9599ee84/vitest.config.ts)<br>840 bytes; Git blob 0231285512f59d14823f3bca9d6a20516b3df882 | Source test aliases, JS DOM and100 percent coverage | vitest.config.ts | separate-consumer-check | Keep source tests and existing thresholds; add repeatable packed-package checks without source aliases. Update moved helper paths. | Same bytes in recorded census |
