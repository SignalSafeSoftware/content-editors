# Content Editors

Publishing remains paused. This successor preserves the import history with sanitized commit IDs. Original signatures apply only to the private originals, which must remain private.

Verification workspace for two independent React packages. Page Editor is the workspace name for the existing content editor. Its npm name and public imports stay the same.

| Workspace | npm package | Imported version | Original repository |
| --- | --- | --- | --- |
| [Page Editor](packages/page/react) | `@signalsafe/content-editor-react` | 0.2.0 | [content-editor-react](https://github.com/SignalSafeSoftware/content-editor-react/actions/workflows/release.yml) |
| [Slide Editor](packages/slide/react) | `@signalsafe/slide-editor-react` | 0.1.13 | [slide-editor-react](https://github.com/SignalSafeSoftware/slide-editor-react/actions/workflows/release.yml) |

The two commits in [upstreams.json](upstreams.json) are parents of the import. Each package owns its source, tests, documentation and gallery. Slide Editor uses Page Editor through its public package API. Yarn links the compatible sibling during development. Installed consumer tests check that the published dependency range works without workspace links.

## Native extension migration

Keep extensions that still import `@puckeditor/core` on the existing Puck editor.
Move an extension to the native editor only after replacing its reads and testing
it inside the matching provider. Use the same Page Editor installation as the host.

| Previous read | Native equivalent |
| --- | --- |
| `createUsePuck()` selector of `state.appState.data` | Select from `state.data` with `useContentSelector` |
| `useGetPuck()()` while rendering | Use that same reactive selector so a document switch renders the new value immediately |
| `useGetPuck()` captured for an event | Capture `useGetContentEditor()` and call it inside the event to read the latest committed document |

```tsx
import {
    useContentSelector, useGetContentEditor, type CanvasData,
} from '@signalsafe/content-editor-react/ContentEditor';

type Page = CanvasData<{ Title: { text: string } }, { title: string }>;

function Title({ report }: Readonly<{ report: (title: string) => void }>) {
    const title = useContentSelector<string, Page>(state => state.data.root.props?.title ?? '');
    const read = useGetContentEditor<Page>();
    return <button type="button" onClick={() => report(read().data.root.props?.title ?? '')}>
        {title}
    </button>;
}
```

Cancel delayed work on unmount. The reader rejects reads after the editor closes.
Use the host's existing authorization, history and save callbacks for changes.
Extensions that use Puck dispatch, plugins or history require separate review.
The [extension regression](packages/page/react/tests/integration/editor/ExtensionReads.test.tsx)
covers an open document switch, an edit and a host rejection.

## Local verification

Use Node 24 with Corepack, Yarn 4.19.0 and npm 11.21.2 for consumer checks and audits. From the repository root run

```sh
corepack enable
yarn install --immutable --mode=skip-build
npm run audit:dependencies
yarn workspaces foreach -A run lint
yarn build:workspaces
yarn workspace @signalsafe/content-editor-react test:coverage
yarn workspace @signalsafe/slide-editor-react test:coverage
yarn workspace @signalsafe/slide-editor-react check:package
```

Both workspaces use [Oxlint](oxlint.base.json) with [shared editor rules](scripts/editor-lint.mjs). Each workspace owns its file exclusions and tests the lint policy. React Compiler validates its own configuration and gating directives. Warnings fail the check.

The [verification workflow](.github/workflows/ci.yml) includes both React peers, types, lint, packed packages, Chromium galleries and complete native coverage. Run the Page Editor React 19 cohort in a disposable checkout because it replaces the installed runtime for that job. The merged coverage check requires both peer reports. Slide Editor tests both the sealed historical Page Editor fixture and the current workspace archive on React 18 and 19.

This workspace runs the Page Editor browser suite in eight parallel shards against one verified gallery build. Every discovered case must pass exactly once. All ten themes, both variants and all six widths are required for the 120 contrast cases, with 15 per shard.

The [shard selector](packages/page/react/showcase/ci-shards.mjs) spreads each file evenly across the runners and assigns its longest cases to the least loaded shards first. Renamed or new cases use their file estimate, with a nine-second fallback. To refresh the estimates, use successful Playwright logs. Scale case times by the run's median contrast duration divided by the shard's median contrast duration to account for runner speed. Take median times by file and title across runs, retaining individual estimates that differ from the file median by at least four seconds. Timings affect placement only.

Both gallery jobs pull the [pinned Playwright image](tests/run-playwright.sh) during the immutable Yarn install. Only the browser commands run in the container, using the runner's Node 24 and the image's preinstalled Chromium, libraries and fonts. When upgrading Playwright, update the two workspace versions together and verify the matching Microsoft image tag and digest in the launcher.

To reproduce the first shard from `packages/page/react` after installing Chromium and its system dependencies, run

```sh
yarn build
yarn showcase:build
node showcase/run-ci-shard.mjs --shard=1/8
yarn showcase:contrast:results --ci-shard=1/8
```

Keep one root lockfile. Strict peer checks remain enabled. npm exercises independent installations outside the workspace. The lock audit includes development, optional and platform-specific packages.

## Release boundary

Verification is the default. The optional beta job requires a separate staging review. Standalone release guides and publication records belong to the original publishers. The policy checks validate the archived configurations at the imported revisions. Live npm grants, provenance, package qualification and publisher handoff require separate verification before any cutover. Keep Slide Editor 0.1.12 reserved.

The protected main job scans the exact revision. The separate inventory must also pass.

Pull requests run without a credentialed environment. Only protected main can transfer the reviewed coverage reports to a fresh analysis runner. Bind verification to the reviewed successor repository ID. Use `sonar-verification` during private preparation and `public-sonar-verification` after public transition. Restrict each environment to protected main. Use distinct project-scoped scanner and reader credentials and rotate both before expiry. Keep detailed inventory artifacts private.

The scan uses `PACKAGES_SONAR_TOKEN`. The inventory step also needs `SONAR_READ_TOKEN` with project-specific Browse access in that protected environment. Rotate it before expiry and prefer a dedicated reader. Keep detailed analysis artifacts private.

## Release rehearsal

Every verification checks both archives installed by the Slide Editor consumers on React 18 and 19. The default plan orders Page before Slide. The manual package selector limits the receipt and the matching retained archives. A Slide-only rehearsal checks its Page range against the published baseline. All jobs still run.

After building both packages in a clean checkout, reproduce the receipt from the root with the pinned tools. Start with a fresh `coverage` directory. The consumer check refuses to overwrite its evidence or the adjacent `consumers.json.archives` directory. Keep both local until all requested rehearsals finish. The verifier rechecks both installed tarballs against the consumer hashes and compares their packed manifests with the workspace. No second build is needed. Replay uses a fresh offline pack for byte comparison only.

```sh
mkdir -p coverage
EDITOR_EVIDENCE="$PWD/coverage/consumers.json" yarn workspace @signalsafe/slide-editor-react check:package
bash tests/rehearse-release.sh
bash tests/rehearse-release.sh content-editor-react
bash tests/rehearse-release.sh slide-editor-react
```

Hosted runs bind the consumer evidence to the current run ID, attempt and checkout revision. In private repositories, protected main pushes and manual main rehearsals retain the exact tested Yarn tarballs listed in the receipt as `rehearsal-archives-<run_id>-<run_attempt>` for seven days, reduced to one day for a label request. Match the separate receipt from the same run and attempt, verify the revision and both file hashes before use, and reject missing or additional files. Pull requests retain only the receipt as rehearsal evidence. The job summary records the GitHub artifact ID and digest separately from the package hashes. The seven-day receipt records the run identity, proposed package-scoped tags, dependencies, registry status and SHA-256 and SHA-512 seals of the tested archives. On a pull request the checkout is the GitHub test merge. Use the main receipt for the landed revision. Always check the complete workflow result separately. A receipt cannot authorize publication, including when a version is unpublished.

### Before any publisher change

1. Reconcile [registry integrity and versions](docs/release-baseline.json) with npm, [source commits](upstreams.json), publisher runs and public provenance. The original tags are `v0.2.0` for Page and `slide-editor-v0.1.13` for Slide. Both versions are occupied. Slide's [successful publisher run](https://github.com/SignalSafeSoftware/slide-editor-react/actions/runs/50656872384) and matching tag do not establish public npm provenance. Verify that evidence independently before handoff.
2. Require a clean inventory, reviewed source disclosure, fresh authenticated npm grants, exact OIDC workflow identity and final versions. Verify the immutable archives with installed hosts. Preserve one publisher per package and keep existing gallery deployments in service.
3. Transfer only after explicit approval. Verify registry integrity, provenance, host installs and gallery routes after each switch. Stop on a mismatch. Disable the new path before restoring the original publisher and gallery deployment. Restore host pins to the verified baseline. Correct a published defect with a new version and leave existing tags and versions intact.

## Label-controlled Yarn 4 releases (paused)

The public workflow can replay a single consumer-tested archive on protected
main. The candidate is public for one day. Keep ordinary verification at
`none` with a blank candidate. No rehearsal can stage, publish, or grant npm
access. [Release controls](.codex/skills/sonar-code-audit/references/publishing-enforcement.md#public-successor-boundary)
require a separate cutover before registry writes.

1. Apply exactly one release label to a same-repository version PR. Use an unused
   version. A label alone cannot start a release.
2. Merge the PR. While its merge is the tip of protected `main`, the release
   owner (`denverprogrammer`, GitHub ID `13615806`) starts the existing verification
   workflow on `main`. Choose **release_approval** from the table and enter the
   exact **release_candidate**, for example `@signalsafe/example@1.2.3-beta.0`.
   Leave any package filter at its default. This single dispatch approves that
   revision and version, including when the owner authored the PR.
3. After the complete checks and Sonar inventory pass, the release job verifies
   the current PR label, channel, version, revision and same-attempt receipt. A
   rerun cannot reuse approval. Start a new run if anything changes.

| PR label | Version | Approval | Registry tag |
| --- | --- | --- | --- |
| `release:alpha` | `X.Y.Z-alpha.N` | prerelease | `alpha` |
| `release:beta` | `X.Y.Z-beta.N` | prerelease | `beta` |
| `release:next` | `X.Y.Z-next.N` or `X.Y.Z-rc.N` | prerelease | `next` |
| `release:stable` | `X.Y.Z` | production | `latest` |

Ordinary verification uses **none** and a blank candidate. Run the read-only
source check after installing the policy requirements.

```sh
python .codex/skills/sonar-code-audit/scripts/verify_publishing.py --root . --yarn-stage-pilot --repository SignalSafeSoftware/content-editors
```

npm defines the allowed contents. Yarn 4.19.0 packs them offline, then isolated
npm consumers install the final Yarn archives. The standalone and Slide-integrated Page Editor
archives must have identical SHA-512 integrity. Slide
also checks its historical Page integration on both React majors.

The receipt binds each tested archive by SHA-256 and SHA-512 integrity.
Rehearsal compares exact compressed bytes. Label requests require both
packages in the plan. The replay job downloads the candidate and receipt by
separate producer IDs, checks the receipt hash and rejects occupied versions.
Any change to reviewed workflow and helper inputs requires a shared policy
review. Replay cannot establish live upload bytes, grants or provenance.

### Stage a candidate for independent review

Leave `stage_candidate` off for verification. Only the `stage_package` job can
request npm OIDC. Stable staging remains disabled unless separately authorized
for the exact protected main revision. The workflow cannot approve an npm stage.

1. Review the candidate manifest, update its source fingerprint after review
   and verify every release check. Stable candidates require numeric registry
   dependency ranges without prereleases or local references. Reassess the
   picomatch backport before January 2, 2027 UTC or earlier on upstream changes.
2. Confirm the main-only `npm` environment, maintainers and every
   [publisher registration](.github/stage-policy.json) through authenticated
   npm settings. Require only `createStagedPackage`, 2FA without bypass, an
   empty queue and independent readback outside CI. Never put tokens in variables.
3. Reserve one run with repository variable `NPM_STAGE_REVIEW`. Its JSON must
   contain the exact `revision`, `candidate` (scoped name and version), `channel`
   (`latest` or the workflow’s pinned `beta`), and the next workflow run
   `number` as a decimal string. Include the complete `inventory` observed by
   `denverprogrammer` less than one hour before both checks. Set
   `tokenBypassDisabled`, `queueEmpty` and `independentReadbackReady` to true
   only after verifying them. No other fields are allowed.
4. For authorized stable staging only, set repository variable
   `NPM_PRODUCTION_STAGING_SHA` to that exact commit. Use `release:stable` and
   `production`. For the pinned beta use `release:beta` and `prerelease`.
   Alpha and next are rehearsal only. The owner must explicitly select
   `stage_candidate` on a fresh dispatch with all packages checked. Both jobs
   replay the approval and exact archive. Yarn submits the verified signed
   request once. Clear the reservation and any staging SHA after the attempt.
   Reconcile uncertain outcomes with npm before another attempt.
5. Retain the one-day proof and digest. Independently run
   [reviewStage](scripts/stage.mjs) against the signed request and authenticated
   stage download. Verify the ID, publisher, package, version, time, tag, access
   and exact bytes. Compare any returned signature. Record unavailable signature
   retention explicitly. Recheck grants and the patch review before approval.

**Approving a stage publishes it.** Wait for separate authorization. After
approval use [verifyPublished](scripts/registry-evidence.mjs) with the original
request, independent review and selected stage ID. Check the registry tag,
archive, signatures, attestation and build provenance against the signed
request. Compare the submitted and public signature bytes independently.
Verify fresh consumer installs and update the reviewed stable baseline before
another release. Keep dependent releases and adoption blocked until checks pass.
