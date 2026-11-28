# lesson-editor-react current state

## November 28, 2026 preparation

The local manifest is `@signalsafe/lesson-editor-react@0.3.2`. This preparation aligns
GitHub metadata, MIT licensing, published-file contents, documentation and a static
Pages demo. It does not republish an existing npm version. Future runtime releases
must use a new version and pass the package and consumer gates.

Lesson owns slide documents, narration, timing, playback and typed host workflow callbacks. Shared Bootstrap composition, rich text, picker, outline, properties, themes and editor chrome come from content-editor-react.

Both editors share compact commands, Layout appearance/panel menus, independent
canvas Theme/Variant/Width settings, a page-level breadcrumb status bar, editable
inline code, grid recognition/migration, keyboard focus and edit/Preview guides.
The picker groups families under Layout, Content, Forms and Components; lessons
add their Lesson tools. Host-specific data and workflows stay in adapters.

The demo includes synthetic Introduction and Summary slides, editable text and card parts, slide settings, Templates, history, Preview and Source. Save draft is in memory; reloading starts the example again. Canvas preferences persist separately.

The preceding DeliveryPlus browser checkpoint passed 630 tests in one clean local
run, including all 240 editor/theme/mode/size contrast cases. That result predates
this metadata/Pages preparation and is not a hosted-CI claim. Fresh standalone
checks and actual Pages deployment status are recorded below after verification.

## Publication boundaries

GitHub repository: https://github.com/SignalSafeSoftware/lesson-editor-react

Expected demo URL: https://signalsafesoftware.github.io/lesson-editor-react/

A configured URL is not deployment evidence. GitHub Pages must use Actions and
its deployment job must succeed. The repository's visibility is preserved.
Third-party theme, icon, JSONEditor and reference licenses remain separate from
this package's MIT license. No customer records or credentials belong in the demo.

## Fresh standalone checks

Strict types, lint, 1,251 tests across 117 files, 100% statement/branch/function/line
coverage, portable build, showcase types/build and relative-asset/license checks,
and npm pack inspection passed on November 28. Its exact content dependency has
the same runtime source fingerprints as the current content demo (only package
metadata differs). Pages is enabled for Actions; deployment follows the verified
source push. No npm release is part of this preparation.

The first hosted Pages check exposed two five-second integration-test timeouts.
Valid slide-metadata fixtures retain the real two-megabyte boundary;
structural document tests use the existing lightweight rich-text adapter pattern.
All eight focused tests, strict types, lint and both builds passed. CI verification
runs on main pushes and pull requests, avoiding duplicate branch-push checks while
retaining coverage and Sonar gates. Development uses Node 24 without adding a new
consumer engine restriction.

The aggregate-size regression now uses actual oversized slide metadata and asserts
that storage remains byte-for-byte unchanged; its local duration fell from about
four seconds to 0.3 seconds. Picker helpers retain semantic lookup and explicitly
assert selected tabs and visible actions without redundant full-dialog scans.
Pages runs the same tests serially on hosted runners; five-second test timeouts,
all assertions and full coverage gates remain unchanged. All eleven affected
tests, strict types and lint passed before the updated CI run.

The exact Pages command (`yarn vitest run --maxWorkers=1`) then passed all
1,251 tests across 117 files in one complete local run (207.94 seconds), followed
by strict types and lint. Table tests now start from valid minimal fixtures, retain
actual table-family insertion/nested edits and caption-order/duplicate checks, and
wait for the picker to unmount before querying the editing surface. The private
Pages build has read-only metadata permission; writes remain deployment-only.

Coverage-instrumented hosted CI identified two remaining long UI flows. Table
family insertion and nested HTML editing now have separate cases retaining their
original assertions, with an additional parent-identity assertion. Navigation/core
insertion starts from a valid Row/Column fixture; separate grid insertion coverage
remains. The suite now has 1,252 tests. All 45 cases in the three affected files,
strict types and lint passed locally; the three targeted flows each take about
one second locally. No runtime source, assertion, timeout or coverage gate was
relaxed. The updated required CI run remains the publication authority.

All 1,252 tests passed in the hosted Pages build. Its separate coverage job passed
the unchanged 100% gates before Sonar reported default string sorting, misleading
conditional formatting and new-code duplication. Property group keys now use one
explicit English collator, and the Source-tab callback makes its unconditional
updates explicit. The scanner config also applies the repository’s pre-existing
generated-contract-only duplication policy from `.sonarcloud.properties`; generated
files remain subject to issue analysis. Gate thresholds and authored-code analysis
remain unchanged. Remaining maintainability annotations are not claimed resolved.

After those reliability/configuration fixes, all 1,252 local tests passed with
100% statements, branches, functions and lines, plus strict types, lint, package
build and showcase build. The Pages artifact also carries `EDITOR-LICENSE.txt`,
verified byte-for-byte against the root MIT LICENSE, alongside third-party notices.
