import { expect, it } from 'vitest';
import manifest from '../package.json' with { type: 'json' };
import { assertGalleryCohortVersion } from './package/cohort-policy.mjs';

it('qualifies only the sealed release against the declared Page Editor range', () => {
    const range = manifest.dependencies['@signalsafe/content-editor-react'];
    expect(() => assertGalleryCohortVersion(range, '0.1.19')).not.toThrow();
    expect(() => assertGalleryCohortVersion('^0.2.0', '0.1.19')).toThrow('Reconcile the declared content dependency');
    expect(() => assertGalleryCohortVersion(range, '0.2.0')).toThrow('requires content-editor-react 0.1.19');
    expect(() => assertGalleryCohortVersion(range, '0.3.0-beta.0')).toThrow('requires content-editor-react 0.1.19');
});
