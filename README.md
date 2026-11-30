# @signalsafe/slide-editor-react

Version 0.1.3: React 18.3.1 and 19.3.1 are qualified with actual owner tests, strict declarations and packed consumers. Defining module imports and host-owned state/events remain unchanged. The published 0.1.2 baseline stays immutable. Publication was authorized on 2026-11-29; matching release workflows and verified registry archives establish availability. No deployment is included.

[Documentation](docs/README.md) · [Current state](docs/current-state-summary.md) ·
[Live demo](https://signalsafesoftware.github.io/slide-editor-react/) ·
[npm](https://www.npmjs.com/package/@signalsafe/slide-editor-react) ·
[GitHub](https://github.com/SignalSafeSoftware/slide-editor-react) · [MIT license](LICENSE)

Reusable controlled slide editing and read-only presentation playback for React 18.3.1 and 19.3.1.
The package owns deck operations, outline/overview, playback clocks, speech controls,
interaction sessions and responsive viewport primitives. Hosts supply typed content
renderers, identifiers and persistence. Domain packages supply lesson contracts, metadata and publication workflows. Hosts supply
authorization, persistence and simulator/image services.

## Install

```sh
npm install @signalsafe/slide-editor-react react react-dom react-bootstrap bootstrap bootstrap-icons
```

Load the host styles once:

```ts
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '@signalsafe/content-editor-react/styles.css';
import '@signalsafe/slide-editor-react/styles.css';
```

## Controlled editor

```tsx
import { useState } from 'react';
import { SlideEditor } from '@signalsafe/slide-editor-react/SlideEditor';
import type { Slide, SlideDeck } from '@signalsafe/slide-editor-react/deck';

export function PresentationEditor() {
    const [deck, onChange] = useState<SlideDeck<Slide, string>>({
        slides: [{ id: 'intro', title: 'Introduction', durationMs: 10000, transition: 'fade' }],
        content: { intro: 'Your presentation.' },
    });
    return <SlideEditor deck={deck} onChange={onChange}
        createSlide={() => ({
            slide: { id: crypto.randomUUID(), title: 'New slide', durationMs: 10000, transition: 'fade' },
            content: '',
        })}
        duplicateSlide={(slide, content) => ({
            slide: { ...slide, id: crypto.randomUUID(), title: `${slide.title} (copy)` }, content,
        })}
        renderSlide={(slide, content, _time, update) => <label>{slide.title}
            <textarea value={content} onChange={event => update(event.target.value)} />
        </label>} />;
}
```

## Read-only player

```tsx
import { SlidePlayer } from '@signalsafe/slide-editor-react/SlidePlayer';

<SlidePlayer deck={deck}
    renderSlide={(slide, content, playback) => <article>
        <h2>{slide.title}</h2><p>{content}</p>
        <small>{playback.timeMs} ms</small>
    </article>} />
```

`SlidePlayer` supports controlled `slideId`/`onSlideChange`, completion callbacks,
and a narration-busy gate. Renderers receive the playback controller and volume
for typed content, timeline and speech composition. Hosts choose completion policy.
The editor also supplies this presentation state as its fifth renderer argument.

Validate incoming decks with `createSlideDeckSchema` from `/deck`, providing
validators for slide extensions and content. The neutral model has no required
lesson, phone payload, HTTP schema, authentication or browser draft store.
Use explicit export subpaths; there is no wildcard forwarding API.

## Development and migration

Use Node 24 and Yarn 1.22.22. Run `yarn check:boundaries`, `yarn typecheck`,
`yarn lint`, `yarn test:coverage`, `yarn build` and `yarn showcase:build`.
The independent demo contains synthetic string content and licensed icon assets.

The repository retains its predecessor history and tags. New slide releases use
`slide-editor-vVERSION` tags so historical lesson-editor tags remain unchanged.
DeliveryPlus retains the `deliveryplus-slides-v3` envelope and existing storage keys;
this package does not rename persisted lesson JSON or provide old lesson API aliases.
See [release procedure](RELEASING.md) and [migration boundaries](docs/README.md).

## Composing a specialized workspace

`SlideEditor` remains the ready-to-use controlled deck editor. Applications requiring
custom inspectors, issue navigation or timeline tools can compose the same package-owned
behavior through `useSlideWorkspace`, `SlideWorkspace` and `SlideCollectionPanel`.
The controller owns selected-slide fallback, focus restoration, preview state,
continuous playback and volume. The workspace owns sidebar layout and toolbar portals;
collection rows own accessible keyboard navigation, overview and action presentation.

`slideCommands` applies add, duplicate, remove, move and reorder operations to a typed
`SlideDeck`. Callers supply identity/content factories, limits and the accepted-deck
callback. A duplicate factory may return `undefined` to reject unavailable source content
without modifying the deck. Persistence, document envelopes and authorization stay with
callers. `CopyComponentDialog` accepts typed `{id,title}` destinations and `canCreate`;
it does not impose an application-specific slide limit.

`SlideIssuesPanel` renders issue descriptors with host-provided navigation callbacks.
`SlideTimeline` renders interval descriptors and clock markers; callbacks own interval
constraints and event interpretation. `CursorOverlay` measures visible anchor geometry,
tracks clipping/resize/scroll/mutation changes, and animates generic cursor states.
Applications supply the anchor resolver, readiness explanation and relevant mutation
attributes. The package never resolves simulator records or persisted lesson fields.
