# Slide Editor releases

Use the [Content Editors release policy](https://github.com/SignalSafeSoftware/content-editors#label-controlled-yarn-4-releases-paused)
and [verification workflow](https://github.com/SignalSafeSoftware/content-editors/blob/main/.github/workflows/ci.yml).
The workspace uses Yarn 4. Follow the [development checks](README.md#development-and-migration)
and verify installed consumers on React 18 and 19. Keep all four coverage thresholds at 100%.

For 0.2.0, verify Page Editor 0.3.0 on npm and refresh its reviewed registry
baseline before staging Slide Editor. Preserve the sealed 0.1.19 consumer
check alongside the workspace pair. Review the exact archive, source fingerprints,
declarations, CSS and dependency resolution.

A release label alone grants no permission to publish. The protected workflow can
stage one approved candidate for independent verification. Approving a stage
publishes it. Keep production paused until separately authorized. Verify the
published signatures, provenance and archive integrity before updating the
Slide Editor baseline and testing application adoption.

## Historical standalone releases

The November 29, 2026 authorization applied only to the standalone workflow.
Preserve its `slide-editor-vVERSION` tags, the earlier `vVERSION` tags and all
release evidence. Version 0.1.12 remains reserved. The standalone publisher
and historical Pages deployment instructions grant no authority here.
