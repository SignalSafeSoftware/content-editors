# DeliveryPlus browser regression ownership

The slide gallery owns portable slide workspace browser acceptance. The gallery
uses the package's `SlideWorkspace` and installed content-editor controls; no
DeliveryPlus showcase application or source dependency is retained here.

## Migrated assertions

| Former DeliveryPlus spec | Owning coverage |
| --- | --- |
| `canvas-horizontal-scroll.spec.ts` | `tests/browser/gallery.spec.ts`: the existing long/wide canvas case now checks the visible 14px horizontal scrollbar, End/Home keyboard behavior, actual pointer dragging, scroll-origin reset and canvas/viewport edge alignment at xs–xxl plus Available, and document overflow containment. It also fails on browser console warnings/errors or uncaught page errors. Its existing vertical-overflow, visible vertical scrollbar and keyboard scrolling checks remain. |
| `slide-deck.spec.ts` | Existing gallery cases cover slide creation, keyboard grip reordering, duplication, saved checkpoints, cancel and narration undo/redo. The complete legacy lesson JSON envelope/history sequence belongs to learning-react and is migrated there rather than copied into this generic package. |
| `canvas-horizontal-scroll.spec.ts` Row insertion | Generic Row insertion and selection-origin behavior remains with the content-editor gallery. This standalone slide sample deliberately permits only Heading and Paragraph components. |
| Shared component appearance matrices | Content-editor owns Bootstrap rendering, theme/contrast/guide/overlay behavior; these are not copied into the standalone slide gallery. |

The existing `.github/workflows/pages.yml` builds this canonical gallery, installs
Chromium and runs `npm run showcase:test` on pull requests and main. The migrated
assertions extend that existing run without adding a second browser job or
publishing a new runtime dependency.
