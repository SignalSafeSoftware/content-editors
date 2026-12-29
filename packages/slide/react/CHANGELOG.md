## 0.2.0

Support Page Editor 0.3.0 alongside the existing `^0.1.19` and `^0.2.0` ranges.
The gallery uses the sibling Page Editor workspace. See the [release guide](RELEASING.md)
for the Content Editors verification and approval process.

## 0.1.13

Ship the shared Content Editor compatibility update with corrected Sonar verification for release tags. Include the slide narration and speech controls from main.

## 0.1.12 (reserved, unpublished)

Allow hosts to share Content Editor React 0.2.x without installing Puck. Keep support for the 0.1.19 and later 0.1.x releases.

## 0.1.11 — 2026-12-03

Adopt content editor 0.1.17, with consistent panel scrolling and contrast. Enforce unexpected-console failures, bound CI jobs, and resolve Sonar findings while preserving editor behavior.

## 0.1.10 — 2026-12-03

Adopt content editor 0.1.13 so slide authoring uses the current shared Markdown controls and editor workspace.

# slide-editor-react 0.1.9 — 2026-12-02

Adopt the updated shared editor layout and toolbar slots; refresh the standalone gallery, status-bar links and JSON source experience.

## Unreleased

## 0.1.8

- Remove the gallery navbar and move Repository, Documentation and npm links into the page footer.
- Adopt Content Editor ^0.1.11 for the unified Bootswatch-style editor tab row.

## 0.1.7

- Replace the outdated textarea demonstration with the actual shared slide workspace, collection tree, canvas, inspector, source editor, narration and playback controls.
- Use the shared outlined command buttons, Canvas preferences dropdown and opt-in gallery theme/variant controls.
- Keep playback volume compact under scoped site themes, and include narration and voice in the gallery's Save/Cancel and Undo/Redo history.
- Require Content Editor ^0.1.10 and verify gallery functionality and command geometry in browser CI.

## 0.1.6

- Remove the redundant interval time-range label and its extra timeline spacing while retaining accessible timing values and adjustable handles.
- Keep learner playback separate from the shared host-bounded authoring layout with an explicit read-only workspace marker.
- Move slide reordering controls into the shared grip menu, preserving drag and keyboard reordering without duplicate row actions.
- Require Content Editor ^0.1.9 for the shared canvas controls, layout, accessible grip menu and editor lifecycle fixes.

## 0.1.5

- Require `@signalsafe/content-editor-react` ^0.1.8 so consumers receive the corrected controlled-editor synchronization, stylesheet ownership and accessible controls.
- Keep slide implementation, public declarations and CSS unchanged from 0.1.4. Refresh the package metadata fingerprint and normal dependency lock.
- Remove legacy test console suppression so owner gates report actual runtime warnings; preserve the existing browser-layout and act fixtures.

## 0.1.4 — authorized release (2026-11-30)

- Require Content Editor 0.1.7 so normal installations receive its validated editor input boundary.
- Preserve existing runtime, declarations, styling and source implementation fingerprints; refresh the package metadata fingerprint.

## 0.1.3 — authorized release (2026-11-29)

Qualify React 18.3.1 and 19.3.1 without changing existing extraction behavior or coverage thresholds. Preserve the published 0.1.2 baseline and require the new content owner exports explicitly in the slide package.


- Extract shared slide workspace state, collection controls, issue navigation and deck commands.
- Add reusable destination selection, timeline intervals/markers and cursor overlay geometry.
- Reuse the content owner's overflow measurement while preserving the slide API.
- Support an explicit local-candidate TypeScript build configuration without changing release defaults.

# Changelog

## @signalsafe/slide-editor-react 0.1.2

- Fix the npm publication archive path. The 0.1.1 tag is retained as an unpublished release attempt.
- Preserve playback completion, narration sessions, seeking, visibility handling and overflow behavior under the React Hooks 7 rules.
- Adopt Content Editor 0.1.5 and the merged dependency updates.
- Support TypeScript 6 CSS declarations while retaining all four 100% coverage gates.

## @signalsafe/slide-editor-react 0.1.0

- Extract reusable typed deck operations, controlled editing and read-only playback.
- Share outline/overview, narration, interaction and viewport primitives without lesson or simulator dependencies.
- Move lesson contracts, workflow and provider integration into DeliveryPlus while preserving existing saved documents and pending inspector/draft fixes.
- Provide explicit exports, source fingerprints, MIT licensing, an independent synthetic demo and retained repository history.
- Preserve the legacy lesson release tags; slide releases use the `slide-editor-v` prefix.

Historical lesson-editor source and unpublished working differences were preserved
before extraction. The legacy distribution remains separate; this release does not
provide compatibility forwarding exports or rewrite saved lesson JSON.
