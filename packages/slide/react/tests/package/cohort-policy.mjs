import assert from 'node:assert/strict';

/** This gallery cohort deliberately qualifies one reviewed pair, not arbitrary version ranges. */
export function assertGalleryCohortVersion(declaredRange, candidateVersion) {
    assert.equal(declaredRange, '^0.1.19 || ^0.2.0 || 0.3.0-beta.0', 'Reconcile the declared content dependency before updating the gallery cohort');
    assert.equal(candidateVersion, '0.1.19', 'The reviewed gallery cohort requires content-editor-react 0.1.19');
}
