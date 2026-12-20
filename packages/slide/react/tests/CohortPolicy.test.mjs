import { expect, it } from 'vitest';
import { assertGalleryCohortVersion } from './package/cohort-policy.mjs';
it('qualifies only the reviewed content release after its registry dependency is adopted', () => {
    expect(() => assertGalleryCohortVersion('^0.1.19 || ^0.2.0', '0.1.19')).not.toThrow();
    expect(() => assertGalleryCohortVersion('^0.2.0', '0.1.19')).toThrow('Reconcile the declared content dependency');
    expect(() => assertGalleryCohortVersion('^0.1.19 || ^0.2.0', '0.2.0')).toThrow('requires content-editor-react 0.1.19');
});
