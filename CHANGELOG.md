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
