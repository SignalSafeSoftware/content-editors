import { expect, it } from 'vitest';
import { assertGalleryCohortVersion } from './package/cohort-policy.mjs';
it('qualifies only the reviewed content candidate within the existing compatible dependency declaration', () => {
    expect(() => assertGalleryCohortVersion('^0.1.17', '0.1.19')).not.toThrow();
    expect(() => assertGalleryCohortVersion('^0.2.0', '0.1.19')).toThrow('Reconcile the declared content dependency');
    expect(() => assertGalleryCohortVersion('^0.1.17', '0.2.0')).toThrow('requires content-editor-react 0.1.19');
});
