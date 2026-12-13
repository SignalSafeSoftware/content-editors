# Sonar source ownership

All authored implementation, build scripts, showcase adapters and generated contract source remain in scope. Unit and browser specifications are classified as tests. No generated-code or rule-level suppression is introduced.

Two retained third-party inputs are excluded from first-party source analysis:

- `showcase/reference/sandstone.html` is the MIT Bootswatch sample with the upstream scripts removed. The converter records SHA-256 `8e375ebd75cc0a7bb50e1ac105a8bc3a670f30482f45f6c1d803126ec43aaaf7`. Run `yarn reference:check` to verify all 927 components. The authored converter and its output remain in scope.
- `assets/public/jsoneditor/` contains the unmodified `jsoneditor@9.10.0` distribution. Its license and npm integrity are recorded in that directory. The two U+202B characters reported by S6389 are quoted Ace RTL data: a comparison and the `RLE` marker assignment. Preserve the pinned artifact and integrity; dependency provenance and consumer behavior remain release checks.

The S6819 suggestions for `role="presentation"` on the two inline-editor propagation wrappers are inapplicable: these containers are not images or controls. Keyboard editing remains on the accessible MDX editor and its Done button. An independent read-only review confirmed the distinction. Retain these valid structural roles rather than replacing them with images or changing keyboard propagation to satisfy a diagnostic. Any server-side disposition must record this reviewed rationale.


The S6819 finding on `EditorTabs.tsx` is also inapplicable. The nonfocusable `div` is a layout wrapper for a `button[role=tab]` and its separate close button, not image content. `role="presentation"` leaves these focusable child controls exposed with their own roles and names. Replacing the wrapper with `img` would remove its valid child structure. [WAI-ARIA's presentation role](https://www.w3.org/TR/wai-aria-1.2/#presentation) explicitly removes the container semantics while preserving independently semantic descendants. Keep roving tab focus, panel relationships and the close action intact. This is an individual rationale for independent review, not an automatic server disposition.
