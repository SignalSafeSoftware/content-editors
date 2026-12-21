# Dependency review

## Workspace update — December 21, 2026

Oxlint now owns the shared lint rules. The remaining ESLint checks use
ESLint 10.17.0, which still brings in Ajv 6.15.0 and uri-js 4.4.1 as
development dependencies. The gallery now uses the minimalist JSONEditor
distribution with Ace. The lockfile details, bundled assets and advisory
decisions below describe the earlier standalone release only.

## Standalone review — December 13, 2026

The required verification job now runs a complete `npm audit --package-lock-only`
at `info` severity, explicitly including development, optional and peer paths.
The lock contains 783 dependency records, including platform-specific optional
packages. This audit complements the private Sonar dependency inventory. Its
current zero scanner findings do not close advisories absent from that service.
The existing dependency-review job retains its high-severity PR comparison and
disabled license check. No prohibited-license policy or dedicated malicious
package scanner was found; neither a successful audit nor license metadata is
legal or malicious-package clearance.

## Patched development DOM

The maintained jsdom 31.2.0 parent selects Undici 8.14.1, the complete fix version
identified for the thirteen Sonar advisories against the old 8.13.1. The update
uses jsdom's supported range without an incompatible transitive override. Its
locked closure also changes bcp-47, bcp-47-match, lru-cache and whatwg-url. The
library's existing four-way 100% source/build coverage requirements remain intact.

## Published Content release and gallery qualification

The runtime now declares Content Editor `^0.1.19`; the normal registry lock selects
0.1.19 and MDXEditor 4.6.3. The published Content archive is byte-identical to the
approved SHA-256 below. MDXEditor's [4.6.3 release](https://github.com/mdx-editor/editor/releases/tag/v4.6.3)
contains its [live HTML security fix](https://github.com/mdx-editor/editor/commit/6bc4b43caa2a8afd5fb39f5281999323e634ab8b).
This is actual registry adoption; final Sonar risk status is verified separately.

`tests/fixtures/content-editor-security-candidate/` retains the unchanged normal
Content 0.1.19 archive from upstream source
`8ee7e63c528222782c78a15f174768690f600afb`. Its SHA-256 is
`b340f2d4aa06515a68f6c2a9d73aa1ab4835e1cae32c8599f12a49ffaf989a17`.
Both archive/provenance seals remain unchanged. The older `content-editor-candidate`
archive still uses MDX 4.5.0 and remains inactive historical evidence.

`showcase:prepare-cohort` now verifies the normal registry installation against
all 306 approved archive members, 154 source fingerprints, the locked registry
integrity, MDX security version and required host peers. It performs no install,
file-archive override or authority mutation. Fresh React 18/19 consumer checks
also compare every installed Slide and Content archive member, alongside exports,
strict types, CSS and source fingerprints.

## Reconciled tooling compatibility

Current main's Vite 8.4.2 and Pages action upgrades are preserved. Its independent
`@eslint/js` 10.0.1 bump is incompatible with direct ESLint 9 and the maintained
`eslint-plugin-jsx-a11y` 6.10.2 peer range, which stops at ESLint 9. The peer-compatible
ESLint 9.39.5 / `@eslint/js` 9.39.5 pair is retained without force/legacy peer
resolution, removing accessibility checks, or weakening rules. A future ESLint
major migration must include a supported accessibility plugin cohort.

This compatibility repair does not establish upstream maintenance: the official
[ESLint support policy](https://eslint.org/version-support/) marks ESLint 9 EOL
since August 6, 2026. The existing ESLint 9 dependency therefore remains explicit
maintenance debt pending an ESLint 10 compatible accessibility cohort. Do not
label the retained pair maintained or dismiss that debt because lint passes.

## Context-specific dependency review

These are evidence for independent, version-specific review. No Sonar status is
changed by this document, and no unreleased upstream fix is claimed.

- **Picomatch 4.0.7:** active
  [CVE-2026-138148](https://github.com/advisories/GHSA-xf29-59h2-f9gj)
  concerns glob-based exclusions. Puck's CLI and Vite/Vitest consume it. Vite
  also uses Picomatch for its security-relevant `fs.deny` filter; static glob
  patterns alone do not establish non-exposure. The configured gallery checks run
  `vite preview` on `127.0.0.1:4190`, serving the trusted authored build. The gallery
  has no upload/import, FileReader, archive-write or untrusted-filename path into
  that served filesystem. The gallery fixture verifier reads only the sealed
  archive and installed registry files after digest/member/path checks. The actual browser graph excludes Picomatch
  and the CLI; the theme loader indexes the fixed `../public/*.min.css` loader
  table. These facts support only this configured preview context. No released
  fix is identified. Re-review if server configuration, externally supplied file
  names, uploads/imports or filesystem writes change; do not extrapolate to other
  Vite hosts or treat development scope as sufficient mitigation.
  The distinct [CVE-2026-112366](https://github.com/advisories/GHSA-fc5q-39xc-vjpf)
  was withdrawn; that does not dispose of the active advisory.
- **diff 5.2.2:** the [upstream patch-application advisory](https://github.com/kpdecker/jsdiff/pull/740)
  affects `applyPatches`, with no identified released fix. The real gallery build
  retains comparison code but removes `applyPatches`; unidiff is absent. This is
  a reachable-API distinction, not a claim that installed diff is patched.
- **flat 5.0.2:** Puck retains the [sparse-array expansion issue](https://github.com/hughsk/flat/issues/195).
  The installed Content boundary rejects ambiguous dotted/numeric nested paths
  and sparse arrays before mounting Puck and before controlled updates. The
  gallery's authored document model supplies component data through that boundary.
  Review both entry paths and upstream regression coverage; development scope
  alone does not make this runtime dependency safe.
- **URI.js 4.4.1:** the [mailto](https://github.com/advisories/GHSA-cw9r-3wqp-32hm),
  [dot-segment](https://github.com/advisories/GHSA-ffpj-9hx9-929p) and
  [UTF-8](https://github.com/advisories/GHSA-7g43-p94j-qr58) advisories have no
  identified released fix. ESLint/Ajv use trusted tool schemas. The npm module is
  absent from gallery chunks, but the separate JSONEditor 9.10.0 vendor asset
  embeds the same version. `JsonTextEditor` supplies neither `schema` nor
  `schemaRefs`, exposes neither as an option, and passes authored document text
  to `setText`. The gallery's Source view is read-only. Re-review if schemas or
  runtime URI-processing APIs become user-controlled.
- **Minimatch:** installed 3.1.5 is outside the affected `>=7 <11.0.1` range for
  [CVE-2026-118764](https://github.com/advisories/GHSA-g3hv-75wg-m249). Installed
  11.0.10 is the fixed release for
  [CVE-2026-141514](https://github.com/advisories/GHSA-3924-r96c-gp9w).

## Retained assets and licenses

All 21 vendor asset seals remain unchanged. The inventory includes Bootstrap CSS
5.3.9, Bootswatch themes 5.3.8, Bootstrap Icons 1.13.2, and JSONEditor 9.10.0 with
its embedded browser dependencies. CSS/font assets are not executable npm modules;
their source attribution and license files remain part of the build check.
The historical npm fixture is preserved as evidence, not loaded by the gallery.

The runtime closure includes `@signalsafe/api-philosophy@0.3.7` with `UNLICENSED`
metadata; the owning package's license decision remains a separate prerequisite
for any clearance claim. `format@0.2.2` lacks a lockfile license field but its
installed manifest supplies an MIT licenses entry. No policy has been invented or
disabled to make either record pass.

## Analysis ownership

Sonar now includes owned showcase TypeScript, Node tools, root configuration and
CI files. Vitest and test-only TypeScript configurations are classified as test
inputs. Licensed minified vendor files and binary historical fixtures are
separately inventoried rather than presented as first-party source. The existing
library/build source coverage remains 100%; showcase behavior is exercised by the
actual Chromium suites, without inventing unit coverage for that host. Final
private Sonar code, hotspot, dependency/license/malicious inventories and quality
gate results must be checked for the revision being completed. Missing private
API access is an unknown, not a verified zero.

## Independent default-branch review

A separate read-only reviewer checked all eight remaining default-branch records
on merged source c9b076dbb7a44f6bce846630890a75ddff009828 on 2026-12-13.
The decisions apply only to the exact current consumer paths described above.
They are recorded individually in the provider; no Accepted waiver, suppression,
exclusion or gate change is used.

| Dependency / advisory | Independent conclusion |
| --- | --- |
| diff 5.2.2 / CVE-2026-147505 | Scoped Safe: affected patch application is not invoked; actual gallery retains comparison exports and removes applyPatches. |
| flat 5.0.2 / CVE-2026-119051 | Scoped Safe: actual runtime/gallery closures do not import flat/Puck, with the exact Content boundary additionally guarding both Puck mount and updates. |
| minimatch 3.1.5 / CVE-2026-118764 | Not applicable: the reviewed affected range starts at 7.0.0; actual 3.1.5 lacks firstPhasePreProcess and optimizationLevel. |
| picomatch 4.0.7 / CVE-2026-138148 | Scoped Safe: the real Vite filesystem-deny sink is acknowledged; configured trusted loopback preview does not use that development loading guard. |
| picomatch 4.0.7 / CVE-2026-112366 | Separately withdrawn as not a security issue; independent of the active record. |
| uri-js 4.4.1 / CVE-2026-103387 | Scoped Safe: no schema/reference input reaches URI.parse mailto handling. |
| uri-js 4.4.1 / CVE-2026-93690 | Scoped Safe: no document-controlled base/schema/reference reaches URI normalization. |
| uri-js 4.4.1 / CVE-2026-93751 | Scoped Safe: no document URI is decoded into paths, headers or security authority. |

The review traversed all 23 public runtime entries and 69 owned/SignalSafe modules
without unresolved internal imports. It compared all 306 installed Content 0.1.19
files against the approved published archive. The actual SlideGallery source
passes only readOnly, ariaLabel, value and onChange to the exact editor adapter.
Identical vendor/adapter hashes connect the independent no-schema JSONEditor
probe to this consumer; the decision does not depend on readonly mode. URI.js
remains embedded in the actual vendor asset and production-locked dependencies
are not relabeled as development dependencies.

Re-review new schema/options/global defaults, URI-to-path/header processing,
patch application, unguarded Puck callers, untrusted filenames/archives/globs,
serving or vendor changes, and compatible fixed releases. The complete vendor
build SBOM limitation and ESLint 9 maintenance debt remain separate. This file is
outside the package artifact allowlist; normal archive identity is unchanged.
