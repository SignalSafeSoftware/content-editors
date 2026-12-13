# Slide editor documentation

[Package guide](../README.md) · [Current state](current-state-summary.md) ·
[Release procedure](../RELEASING.md) · [Browser regression ownership](https://github.com/SignalSafeSoftware/slide-editor-react/blob/main/docs/deliveryplus-regression-migration.md) · [Live demo](https://signalsafesoftware.github.io/slide-editor-react/)

## Owners

| Responsibility | Owner |
| --- | --- |
| Generic Bootstrap composition, rich text, properties and editor chrome | `@signalsafe/content-editor-react` |
| Deck identities/content maps, immutable operations, outline/overview, playback, speech, interactions and viewport primitives | `@signalsafe/slide-editor-react` |
| Lesson format, validation, metadata, templates, draft/review/publication and authenticated providers | DeliveryPlus `frontend/shared/domains/content/lesson-editor` |
| DeliveryPlus simulator preview/session adapters | DeliveryPlus `frontend/shared/domains/simulator/preview` |
| Phone screens, device composition and theme | Simulator ecosystem packages |

## Model and extension boundaries

`Slide` contains id, title, duration and transition. `SlideDeck<S, C>` pairs each
slide identity with exactly one typed content value. The schema factory accepts
the caller's slide/content validators. Insertion, removal and reordering retain
metadata and reject inconsistent identity/content maps.

Renderers and factories are typed extension points. They may compose content
editor controls, custom inspectors, narration and timeline providers. Hosts own
network access, permissions, identity creation, data limits, history persistence
and what completion means. No learning or simulator dependency is required.

DeliveryPlus projects its existing version 3 lesson envelope into the deck view
without dropping lesson-wide fields or changing saved JSON names. Its specialized
lesson compositor uses shared slide primitives while keeping domain behavior in
the host. The historical lesson npm API is not forwarded by this package.

## Supported subpaths

`usePlayback`, `SlidePlaybackControls`, `SpeechControls`, `narrationDom`, `thumbnailObservers`, `useCanvasOverflow`, `SlideInteractions`, `ResponsiveViewport`, `validationIssueRows`, `narration`, `deck`, `SlideEditor`, `SlideOutline`, `SlideOverview`, `styles.css`, `SlidePlayer`, `useSlideWorkspace`, `CopyComponentDialog`, `SlideCollectionPanel`, `SlideTimeline`, `SlideIssuesPanel`, `SlideWorkspace`, `slideCommands`, `CursorOverlay`.

The standalone demo is independent of DeliveryPlus and uses synthetic data. It
exercises controlled editing and read-only player navigation. Real host persistence
and authenticated acceptance remain host checks.
