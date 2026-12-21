# Verification

Use Node 24 and Yarn 4. Run `yarn install --immutable --mode=skip-build` at the workspace root, then run the package commands from `packages/page/react`.

Run source types (`yarn typecheck`), strict test and browser fixture types (`yarn typecheck:tests`), lint (`yarn lint`), unit coverage (`yarn test:coverage`), showcase (`yarn showcase:build`), reference drift (`yarn reference:check`), local theme integrity/drift (`yarn themes:check`) and installed archive consumption (`yarn package:check`). The installed consumer uses the owner's immutable dependency graph, installs the normal npm archive into an isolated directory, compiles every public module/declaration import with strict/exact optional contracts, and builds all JavaScript and both CSS exports without source aliases. Dependency declaration internals use the consumer's standard skipLibCheck setting; project imports and representative typed calls are checked.

The test tsconfig preserves source strictness, exact optional properties and unused checks. It disables declaration emission because tests are not published declaration authorities. Positive fixtures declare canonical required values; malformed JavaScript boundary fixtures remain explicit boundary tests.

The TypeScript 7 CLI emits both JavaScript and declarations in one checked build;
build tooling resolves its executable through the public package metadata rather
than an unexported compiler subpath. Oxc's TypeScript parser owns the source import
graph and rejects syntax errors before reporting boundaries. Runtime dependency
traversal still distinguishes type-only, mixed, namespace, deferred and dynamic
imports, and rejects forwarding exports and source escapes.

`yarn lint` runs Oxlint first. The shared `oxlint.base.json` owns common
JavaScript, TypeScript, JSX accessibility and React rules. Each editor’s
`.oxlintrc.json` sets its own file exclusions. TypeScript still checks types.

ESLint checks the remaining gaps, including environment-specific globals,
React Compiler configuration and gating, and forwarding exports. Import from
the owning module directly. Local named exports are allowed. Both lint
steps fail on warnings. When migrating another rule, test an allowed case
and a prohibited case against both configurations before removing the old check.

The Vite 8 browser-boundary regression checks the actual rendered dependency
code and exports. A control build that preserves the dependency's public exports
must retain `applyPatches`; the showcase build must omit it while retaining its
actual comparison API. This avoids relying on removed Rollup metadata without
making an empty or unavailable export inventory count as proof.

The showcase uses Vite 8's supported `build.cssMinify: 'esbuild'` setting with
the directly locked CSS minifier. This preserves native Bootswatch custom-property
values and alpha precision: Lightning CSS rewrites values such as
`rgba(0, 0, 0, .175)` to `#0000002d`. The existing browser tests compare the complete
palette and navbar geometry against the original local theme stylesheet across
all ten themes, both site themes and six canvas widths. Keep those exact
comparisons when changing the build toolchain.

Theme inputs live under `assets/public`; `assets/theme-integrity.json` locks CSS content and its license. Ordinary build checks the generated scoped stylesheet and never writes tracked source. Intentional changes use `yarn themes:generate`, followed by `yarn themes:check`, build, unit and relevant theme browser tests. Review source integrity metadata and notices together. Bootstrap/Bootswatch assets and THEME-LICENSE both identify 5.3.8.

`tests/browser/playwright.config.ts` discovers recursively. `yarn showcase:test` runs the browser suite. Existing Editor browser regressions (1–4), build, prepare and verify job names remain protected producers. The balanced shard selector and contrast checker require the actual scheduled cases to execute successfully; inventory discovery is not execution evidence. Keep both React 18/19 coverage producers and the combined per-file 100% coverage gate.

Generated contracts retain `src/contracts/types.gen.ts`, `zod.gen.ts` and `semantics.gen.ts`. The authorized canonical host generator is DeliveryPlus `frontend/scripts/lesson-editor-contracts.mjs`; root coordination runs `--check --ecosystem <cohort-root>` with `EDITOR_LOCAL_ARTIFACTS` for explicit local-source qualification. Immutable published-contract checks are separate. A package source fingerprint does not replace generator drift checks. Do not clone a host or edit generated files merely to move folders.

The December 13 reconciliation resolved pre-existing generator drift through the authoritative extractor. Both the preserved original and refactored source produced identical expected outputs; canonical regeneration changed private helper ordering/numbering. Structural comparison expanding private helpers found the same 163 exported type statements, 163 validator statements and 2 semantic statements. The canonical check then passed 421 declarations. Final package and coverage receipts must use regenerated bytes; earlier archives do not qualify them.

Root also ran the canonical host current-backend drift check (`frontend/scripts/api-contracts.mjs --check`) after regeneration. It exported 111 customer and 48 staff routes, generated customer/staff/probe contracts into temporary output and compared them exactly; the command reported that API contracts and frontend generation match current routes. No host source was edited.


## Normal registry consumers and peer resolution

Fresh npm consumers qualify the exact package archive with React/React DOM 18.3.1
and 19.3.1, TypeScript 6.0.3 and the corresponding React declarations. Use normal
`npm install --ignore-scripts --strict-peer-deps --engine-strict` and an npm-generated
lock. The supported Puck peer roots are explicit ordinary dependencies: `@dnd-kit/react`
0.4.0, `@tanstack/react-virtual` 3.14.29, `@radix-ui/react-popover` 1.3.1,
`@tiptap/react` 3.35.1, `react-hotkeys-hook` 4.6.2, `use-debounce` 9.0.4 and
`zustand` 5.1.0. They satisfy the published ranges and keep npm from choosing a second
React version while resolving transitive peers. Do not use force, legacy peer
resolution, dependency overlays or handcrafted locks as normal-resolution evidence.
The Vite consumer explicitly installs esbuild when selecting `cssMinify: 'esbuild'`.

The existing installed-consumer contract enables `strict` and
`exactOptionalPropertyTypes`, with `skipLibCheck: true`. Keep the complete public
module/declaration import surface and both CSS exports. A stronger additional
`skipLibCheck: false` probe currently exposes React Bootstrap 2.10.10 inheritance
conflicts in `NavbarCollapse.d.ts` (`className`) and `Tabs.d.ts` (`id`). Retain its
failure separately; an upstream-only import with the same compiler and React types
isolates those diagnostics without importing this package. Do not claim that probe
passes, patch installed declarations, add ambient casts or adopt a beta dependency
to conceal it. Required owner checks, audits and runtime tests remain enforced.

All four Pages browser producers, their actual scheduled cases, contrast results
and the aggregate gate must pass for the exact proposed commit before merge or
publication. Report local producer coverage explicitly; a local subset is not a
claim that the complete matrix ran locally or that inventory discovery executed it.
