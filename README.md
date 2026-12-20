# Content Editors

Private staging workspace for two independent React packages. Page Editor is the workspace name for the existing content editor. Its npm name and public imports stay the same.

| Workspace | npm package | Imported version | Active publisher |
| --- | --- | --- | --- |
| [Page Editor](packages/page/react) | `@signalsafe/content-editor-react` | 0.2.0 | [content-editor-react](https://github.com/SignalSafeSoftware/content-editor-react/actions/workflows/release.yml) |
| [Slide Editor](packages/slide/react) | `@signalsafe/slide-editor-react` | 0.1.13 | [slide-editor-react](https://github.com/SignalSafeSoftware/slide-editor-react/actions/workflows/release.yml) |

The two commits in [upstreams.json](upstreams.json) are parents of the import. Each package owns its source, tests, documentation and gallery. Slide Editor uses Page Editor through its public package API. Yarn links the compatible sibling during development. Installed consumer tests check that the published dependency range works without workspace links.

## Local verification

Use Node 24 with Corepack, Yarn 4.19.0 and npm 11.21.2 for consumer checks and audits. From the repository root run

```sh
corepack enable
yarn install --immutable --mode=skip-build
npm run audit:dependencies
yarn build:workspaces
yarn workspace @signalsafe/content-editor-react test:coverage
yarn workspace @signalsafe/slide-editor-react test:coverage
yarn workspace @signalsafe/slide-editor-react check:package
```

The [verification workflow](.github/workflows/ci.yml) includes both React peers, types, lint, packed packages, Chromium galleries, all four contrast shards and complete native coverage. Run the Page Editor React 19 cohort in a disposable checkout because it replaces the installed runtime for that job. The merged coverage check requires both peer reports. Slide Editor tests both the sealed historical Page Editor fixture and the current workspace archive on React 18 and 19.

Keep one root lockfile. The version-specific entries in [.yarnrc.yml](.yarnrc.yml) supply missing providers for MDXEditor, Puck and Tiptap. Recheck and remove each entry when its upstream declares the providers. npm exercises independent installations outside the workspace. The lock audit includes development, optional and platform-specific packages.

## Release boundary

This repository verifies changes only. Standalone release guides and publication records belong to the original publishers. The policy checks validate the archived configurations at the imported revisions. Live npm grants, provenance, package qualification and publisher handoff require separate verification before any cutover. Keep Slide Editor 0.1.12 reserved.

Main runs the private SonarCloud analysis and verifies the inventory for the exact commit. Pull requests run package and coverage checks without Sonar credentials. For pre-merge analysis, review the exact branch and temporarily allow it in the `sonar-verification` environment before manually dispatching the workflow. Remove that branch rule after verification. Keep only main permanently allowed.

The scan uses `PACKAGES_SONAR_TOKEN`. The inventory step also needs `SONAR_READ_TOKEN` with private project Browse access in that protected environment. Rotate it before expiry and prefer a dedicated reader. Keep detailed analysis artifacts private.
