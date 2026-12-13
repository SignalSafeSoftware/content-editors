// @vitest-environment node
import { ESLint } from 'eslint';
import { expect, it } from 'vitest';
import configuration from '../eslint.config.mjs';

const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: configuration });

it('preserves direct-owner imports and accessible authored JSX', async () => {
    const [forwarding] = await eslint.lintText("export { value } from './owner';", { filePath: 'src/lint-policy-fixture.ts' });
    expect(forwarding.messages.map(message => message.ruleId)).toContain('no-restricted-syntax');
    const [image] = await eslint.lintText('export const picture = <img src="photo.png" />;', { filePath: 'src/lint-policy-fixture.tsx' });
    expect(image.messages.map(message => message.ruleId)).toContain('jsx-a11y/alt-text');
});

it('checks undefined names in every owned Node tooling directory while allowing Node globals', async () => {
    for (const directory of ['scripts', 'showcase/tooling', 'tests/package']) {
        const filePath = `${directory}/lint-policy-fixture.mjs`;
        const [valid] = await eslint.lintText('console.log(process.cwd());', { filePath });
        expect(valid.messages).toEqual([]);
        const [invalid] = await eslint.lintText('missingToolingName();', { filePath });
        expect(invalid.messages.map(message => message.ruleId)).toContain('no-undef');
    }
});
