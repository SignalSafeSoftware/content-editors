import { expect, type Locator, type Page } from '@playwright/test';
import { EDITOR_THEMES, type EditorTheme, themeColorMode } from '../../../src/appearance/editorThemes';
import { EDITOR_VIEWPORT_PRESETS } from '../../../src/editor/chrome/EditorViewportSelect';
import { compoundFamilies } from '../../fixtures/compound-families.js';
import { selectCanvasChoice } from '../support/canvas-menu.js';
import { selectCanvasWidth } from '../support/canvas-width.js';
import { appendFixture } from '../support/editor-fixtures.js';
import { selectSiteChoice } from '../support/site-menu.js';
import { test } from '../support/test.js';
import { expectReadableText } from '../support/text-contrast.js';

const blocks = compoundFamilies.flatMap(family => [...family.blocks]);
const viewport = { width: 1600, height: 1000 };

// The site controls follow the site variant independently of the canvas palette.
test('dark site controls remain readable across all editor themes', async ({ page }) => {
    test.setTimeout(120000);
    await page.setViewportSize(viewport);
    await page.goto('/');
    await appendFixture(page, blocks, true);
    await selectSiteChoice(page, 'Dark');
    const controls = [
        page.locator('.editor-panel-header').first(),
        page.getByRole('button', { name: 'Preview', exact: true, pressed: false }),
        page.getByRole('button', { name: 'Keyboard shortcuts', exact: true }),
        page.locator('.editor-selection-toolbar .editor-path-link').first(),
    ];
    for (const theme of EDITOR_THEMES) {
        await test.step(theme, async () => {
            await selectSiteChoice(page, theme);
            await expect(page.locator('style[data-site-theme]')).toHaveAttribute('data-site-theme', theme);
            await expect(page.locator('html')).toHaveAttribute('data-bs-theme', 'dark');
            await expect(page.locator('html')).toHaveAttribute('data-editor-color-scheme', 'dark');
            await page.mouse.move(0, 0);
            for (const control of controls) {
                await expect(control).toBeVisible();
                await expect(async () => expectReadableText(control)).toPass({ timeout: 3000 });
            }
        });
    }
});

function contrast(foreground:string,background:string):number {
 const channels=(color:string)=>{
  const values=color.match(/[\d.]+/g)?.map(Number);
  if(!values||values.length<3)throw new Error(`Unsupported computed color ${color}`);
  return values.slice(0,3).map(value=>color.startsWith('color(srgb')?value:value/255);
 };
 const luminance=(color:string)=>channels(color).map(value=>value<=.04045?value/12.92:((value+.055)/1.055)**2.4).reduce((sum,value,index)=>sum+value*[.2126,.7152,.0722][index],0);
 const a=luminance(foreground),b=luminance(background);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
}

function palette(element: Element) {
    const style = getComputedStyle(element);
    return { background: style.backgroundColor, color: style.color, font: style.fontFamily };
}

async function expectInlinePalette(page: Page, theme: EditorTheme) {
    const canvas = await page.locator('.content-authoring-canvas').evaluate(palette);
    const toolbar = page.locator('.content-inline-editor .content-text-toolbar');
    expect(await toolbar.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    const blockType = page.getByRole('combobox', { name: 'Block type', exact: true });
    expect(await blockType.evaluate(el => getComputedStyle(el).backgroundColor)).toBe(canvas.background);
    await blockType.click();
    const list = page.getByRole('listbox');
    await expect(list).toBeVisible();
    expect(await list.evaluate(palette)).toEqual(canvas);
    const paragraph = page.getByRole('option', { name: 'Paragraph', exact: true });
    if (themeColorMode(theme) === 'dark') {
        const selected = await paragraph.evaluate(palette);
        expect(contrast(selected.color, selected.background)).toBeGreaterThanOrEqual(4.5);
    }
    await paragraph.click();
    await expect(async () => expectReadableText(blockType)).toPass({ timeout: 3000 });
}

async function expectSourcePalette(page: Page, theme: EditorTheme, site: ReturnType<typeof palette>) {
    await page.getByRole('tab', { name: 'Source', exact: true }).click();
    const source = page.locator('.ace_editor:visible');
    await expect(source).toHaveCSS('color', site.color);
    for (const selector of ['.ace_variable', '.ace_string', '.ace_constant.ace_numeric']) {
        const token = source.locator(selector).first();
        if (await token.count()) {
            await expect(async () => {
                const foreground = await token.evaluate(el => getComputedStyle(el).color);
                expect(contrast(foreground, site.background), `${theme} ${selector}: ${foreground} on ${site.background}`).toBeGreaterThanOrEqual(4.5);
            }).toPass({ timeout: 3000 });
        }
    }
    expect(await source.evaluate(el => getComputedStyle(el).backgroundColor)).toBe(site.background);
    await page.getByRole('tab', { name: 'Canvas', exact: true }).click();
}

async function editAndUndo(page: Page, editable: Locator, text: Locator) {
    await editable.fill('Theme editing parity');
    await page.getByRole('button', { name: 'Done editing', exact: true }).click();
    await expect(text).toHaveText('Theme editing parity');
    await page.getByRole('button', { name: 'Undo', exact: true }).click();
    await expect(text).toContainText('Tabs body 1');
}

for (const theme of EDITOR_THEMES) test(`${theme}: native styling and editing persist at every Bootstrap canvas size`, async ({ page }, info) => {
    test.setTimeout(120000);
    await page.setViewportSize(viewport);
    await page.goto('/');
    await selectCanvasChoice(page, 'Theme', theme);
    const canvas = page.locator('.content-authoring-canvas');
    await expect(canvas).toHaveAttribute('data-canvas-theme', theme);
    await page.evaluate(() => document.fonts.ready);
    await appendFixture(page, blocks, true);

    const dropdown = compoundFamilies.find(family => family.type === 'Dropdown');
    const tabText = compoundFamilies.find(family => family.type === 'Tabs')?.blocks.find(block => block.type === 'Text');
    if (!dropdown || !tabText) throw new Error('Missing dropdown or tab text fixture');
    const toggle = canvas.locator(`[data-block-id="${dropdown.blocks[0].props.id}"] .dropdown-toggle`);
    const text = canvas.locator(`[data-block-id="${tabText.props.id}"]`);
    const editable = page.getByRole('textbox', { name: 'Edit text on canvas', exact: true });
    const status = page.locator('.editor-selection-toolbar');

    for (const { width } of EDITOR_VIEWPORT_PRESETS) {
        await selectCanvasWidth(page, width);
        await page.mouse.move(0, 0);
        await toggle.click();
        await expect(toggle).toHaveAttribute('aria-expanded', 'true');
        await toggle.press('Space');
        await expect(toggle).toHaveAttribute('aria-expanded', 'false');
        await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);

        await text.click();
        await expect(editable).toBeVisible();
        const site = await status.evaluate(palette);
        await expectInlinePalette(page, theme);
        await editAndUndo(page, editable, text);
        await expectSourcePalette(page, theme, site);
        if (width === 375 || width === 1400) {
            await info.attach(`content-${theme}-${width}`, { body: await page.screenshot(), contentType: 'image/png' });
        }
    }

    const foreground = await status.evaluate(el => getComputedStyle(el).color);
    await page.getByRole('button', { name: 'Preview', exact: true }).click();
    await page.getByRole('tab', { name: 'Source', exact: true }).click();
    await expect(page.locator('.jsoneditor-tree .jsoneditor-field').first()).toHaveCSS('color', foreground);
    await page.getByRole('tab', { name: 'Canvas', exact: true }).click();
    await page.getByRole('button', { name: 'Back to editing', exact: true }).click();
});
