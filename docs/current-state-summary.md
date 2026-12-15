# slide-editor-react current state

## Current checkout maintenance

The manifest version is 0.1.11. The implementation recorded in `evaluation.md` is unreleased source maintenance; local normal archives and coordinated gallery fixtures are candidates, not registry publication. Use Node 24, npm 11.21.2, TypeScript 6.0.3 and the committed npm lock. Follow `RELEASING.md` for current commands. The runtime now adopts published Content Editor `^0.1.19` with MDXEditor 4.6.3. Gallery preparation verifies this normal registry installation against the retained approved archive seal; it no longer installs a local candidate. The dated sections below retain historical release evidence and do not describe the current checkout.


## Version 0.1.3 — release authorized 2026-11-29

The current source preserves the DeliveryPlus installed published runtime baseline and qualifies React 18.3.1 and 19.3.1. New lower dependencies use the already-consumed core 0.7.4, simulator theme 0.13.6 and editor theme 0.3.9 where applicable. The sealed archives identify the original review cohort. Publication was authorized on 2026-11-29; matching release workflows and verified registry archives establish availability. No deployment is included. Older dated release receipts below retain their original versions and publication context.

## Initial release 0.1.0

This is the first distribution under `@signalsafe/slide-editor-react`. Its predecessor
repository history is retained; new releases use `slide-editor-v0.1.0` rather than
reusing legacy lesson-editor version tags.

- [npm package](https://www.npmjs.com/package/@signalsafe/slide-editor-react/v/0.1.0)
- [Source](https://github.com/SignalSafeSoftware/slide-editor-react)
- [Release tag](https://github.com/SignalSafeSoftware/slide-editor-react/tree/slide-editor-v0.1.0)
- [Live demo](https://signalsafesoftware.github.io/slide-editor-react/)

The package has explicit ESM/declaration/CSS exports and no lesson, learning,
simulator, DeliveryPlus HTTP schema or browser draft-storage dependency. Content
renderers and extension validation are typed. DeliveryPlus owns lesson workflow,
contracts and provider integration; its persisted version 3 format is unchanged.

## Verification scope

The local migration passed all 51 portable tests with 100% statements, branches,
functions and lines, plus 1,221 host lesson tests at 100%. The later full 631-case
editor browser suite passed in one clean 40.3-minute run with zero failures, skips,
flaky cases or retries; all 240 contrast cases passed. These browser results cover
the existing content and DeliveryPlus lesson showcases. The independent generic
slide demo separately passed editing, read-only navigation, responsive widths and
200% text checks. Publishing metadata/docs changes require fresh package checks.

Release verification builds ESM, declarations and the static demo, checks archive
contents and records a SHA-256 digest. Registry publication and Pages availability
are separate results and must be verified after their workflows complete. The
repository retains its private visibility; npm provenance is not generated from
private GitHub repositories. Archive integrity and source commit receipts remain
required. Do not claim hosted checks from local results.

## Verified publication

The repository rename and release migration merged through [PR #34](https://github.com/SignalSafeSoftware/slide-editor-react/pull/34), with all required checks and Sonar passing. The initial npm publication of `@signalsafe/slide-editor-react@0.1.0` succeeded. Its public registry tarball is byte-identical to the CI-verified archive (SHA-512 `kq8cbkcof65Bwzn3oVMvBpVaxWtMSVOrjbm0ML8H3ipV77f+wQvo3FLvfX80ppENCyo0xQgzpnROkfC8ZsQp5Q==`).

The release tag is `slide-editor-v0.1.0`. The package-specific GitHub trusted publisher is bound to this repository and `release.yml`. The first version used authenticated bootstrap publication; later versions use the workflow. Repository visibility is preserved, so no npm provenance attestation is claimed for this private source repository.

[Pages deployment 46209150587](https://github.com/SignalSafeSoftware/slide-editor-react/actions/runs/46209150587) succeeded. The public demo returned HTTP 200 and rendered the slide editor, playback controls and the updated GitHub, documentation and npm links. DeliveryPlus adopts the published registry archive only after this verification.

## Release 0.1.2

The current patch release adopts Content Editor 0.1.5 and the merged dependency updates, including React Hooks 7 and TypeScript 6. Playback completion, narration sessions, seeking and visibility behavior remain covered by all 51 tests with 100% statements, branches, functions and lines. Strict types, lint, package boundaries and both portable and showcase builds pass. The release uses `slide-editor-v0.1.2`; DeliveryPlus validates the exact registry archive and source fingerprints before adoption.

The 0.1.1 verification passed, but npm interpreted its workflow archive path as a GitHub shorthand and publication failed before upload. The tag is preserved; 0.1.2 fixes the path and carries the same tested runtime changes.

## Complete source and Sonar verification

`npm run test:coverage` requires 100% statements, branches, functions and lines
for each eligible authored runtime, build, lint and showcase module. Showcase
composition, site-theme asset loaders, HTML mounting and standalone build-integrity
checks participate in the same LCOV import as the reusable package. A 100%
runtime-only result does not establish complete overall Sonar coverage.

The required Slide editor CI job tests the shared Sonar verifier and then checks
the exact scanner analysis and checkout revision. Completion requires zero
Open/Confirmed/Accepted code issues, explicit zero overall/new dependency-risk
counts, fully reviewed hotspots, and zero uncovered overall/new lines and
conditions. Missing evidence fails verification; a passing quality gate alone
does not pass this check. The job retains its machine-readable result as an
artifact. Existing package consumers, browser gallery checks and full dependency
audits remain required.

## TypeScript tooling

TypeScript 7 performs strict checking and emits both JavaScript and declarations through its public package executable. Build and installed-consumer tooling read the compiler's declared `bin.tsc` entry rather than relying on an unexported subpath. The emitted-module portability test uses Oxc's maintained TypeScript parser instead of the removed compiler JavaScript API.

ESLint 9 keeps its existing JavaScript, React Hooks and JSX accessibility rules. Babel parses TypeScript/JSX syntax for those checks; the explicit Oxlint TypeScript rules preserve the previous recommended syntax checks and unused-variable options. Type checking remains owned by the actual compiler. No dependency peer override or warning suppression enables the migration. Compiler and parser/lint updates are grouped for future qualification.

The same full runtime suite is qualified under React 18 and 19. Deliberate invalid-deck render tests retain exact thrown-error assertions and verify each React version's diagnostic contract: React 18 logs its component error, while React 19's `act` path rethrows the error without the duplicate console log. Unexpected warnings and errors still fail the suite.
