# Page Editor release checks

Follow the [Content Editors release policy](https://github.com/SignalSafeSoftware/content-editors#label-controlled-yarn-4-releases-paused)
and [verification workflow](https://github.com/SignalSafeSoftware/content-editors/blob/main/.github/workflows/ci.yml).
The package name remains `@signalsafe/content-editor-react`. The [package manifest](package.json)
identifies the candidate. The [registry baseline](https://github.com/SignalSafeSoftware/content-editors/blob/main/docs/release-baseline.json)
records the last independently verified release.

## Local verification

From the Content Editors workspace root, use Node 24 and the pinned Yarn 4 and
npm 11 toolchains. Run the [family checks](https://github.com/SignalSafeSoftware/content-editors#local-verification)
and the [release rehearsal](https://github.com/SignalSafeSoftware/content-editors#release-rehearsal).
Keep both React peer suites, the per-file coverage gate, gallery and contrast
tests, the retained Slide consumer and the installed workspace pair. Check
the archive's ESM, declarations, styles, documentation, licenses and source
fingerprint. Read the [migration notes](CHANGELOG.md) before testing hosts.

## Staging and approval

Ordinary verification leaves release approval at `none`, the candidate empty
and staging off. A stable candidate needs its own reviewed `release:stable`
PR and separate owner authorization for that exact protected main revision.
Only the monorepo workflow may stage the consumer-tested Yarn archive via
OIDC. A Git tag cannot trigger publication.

Approving a stage publishes the package. First independently verify the
staged bytes, signatures and provenance. After approval, repeat those checks
against npm, test clean installations and update the reviewed baseline before
advancing Slide Editor. Never reuse an occupied version. Demo deployment is
separate from release verification.

Preserve the [historical receipts](docs/history/release-scope-receipts.md) from
the standalone publisher.
