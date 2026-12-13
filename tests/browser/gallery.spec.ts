import { expect, test } from './fixtures';
import type { Page } from '@playwright/test';

async function ready(page: Page) {
    await page.goto('/');
    await expect(page.getByRole('group', { name: 'Slide canvas', exact: true })).toBeVisible();
    await expect(page.locator('style[data-site-theme="Sandstone"]')).toHaveCount(1);
}
async function geometry(page: Page) {
    await expect.poll(() => page.evaluate(() => {
        const footer = document.querySelector('.editor-page-statusbar')?.getBoundingClientRect();
        const center = document.querySelector('.lesson-slide-center')?.getBoundingClientRect();
        const controls = document.querySelector('.center-playback-footer')?.getBoundingClientRect();
        const columns = document.querySelector('.content-editor-columns')?.getBoundingClientRect();
        const volume = document.querySelector('.center-playback-footer .slide-volume')?.getBoundingClientRect();
        const play = document.querySelector('.center-playback-footer button[aria-label="Play"]')?.getBoundingClientRect();
        const time = document.querySelector('.slide-playback-status output')?.getBoundingClientRect();
        const rootFontSize = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
        const compactControls = Boolean(volume && play && time && Math.abs(volume.width - 5 * rootFontSize) < 1 && Math.abs((volume.top + volume.bottom) / 2 - (play.top + play.bottom) / 2) < 2 && Math.abs((volume.top + volume.bottom) / 2 - (time.top + time.bottom) / 2) < 2);
        return Boolean(compactControls && footer && center && controls && columns && footer.left >= -1 && Math.abs(footer.right - innerWidth) < 2 && Math.abs(footer.bottom - innerHeight) < 2 && center.top >= columns.top && center.bottom < footer.top && controls.bottom <= footer.top && document.documentElement.scrollWidth <= innerWidth);
    })).toBe(true);
}

test('the gallery composes the actual slide and content workspaces with inline editing and narration-only settings', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await ready(page);
    await expect(page.getByRole('complementary', { name: 'Slides tree' })).toBeVisible();
    await expect(page.getByRole('complementary', { name: 'Slide inspector' })).toBeVisible();
    await expect(page.getByRole('banner')).toHaveCount(0);
    await expect(page.getByRole('group', { name: 'Issues', exact: true })).toContainText('No issues');
    for (const name of ['Canvas', 'Settings', 'Source']) await expect(page.getByRole('tab', { name, exact: true })).toHaveClass(/\bnav-link\b/);
    const toolbar = page.getByRole('toolbar', { name: 'Slide editor actions' });
    await expect(toolbar.locator('button:not(.btn-outline-secondary)')).toHaveCount(0);
    await page.getByRole('heading', { name: 'Build clear presentations', exact: true }).click();
    await page.getByRole('textbox', { name: 'Edit heading on canvas', exact: true }).fill('Edited on the canvas');
    await page.getByRole('button', { name: 'Done editing', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Edited on the canvas', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Canvas settings', exact: true })).toHaveCount(0);
    await page.getByRole('button', { name: 'Layout', exact: true }).click();
    const layout = page.getByRole('menu', { name: 'Layout', exact: true });
    await expect(layout.getByText('Site', { exact: true })).toBeVisible();
    await expect(layout.getByText('Canvas', { exact: true }).first()).toBeVisible();
    async function choose(trigger: string, menu: string, choice: string) {
        const toggle = page.getByRole('button', { name: 'Layout', exact: true });
        if (await toggle.getAttribute('aria-expanded') !== 'true') await toggle.click();
        await page.getByRole('menuitem', { name: trigger, exact: true }).click();
        await page.getByRole('menu', { name: menu, exact: true }).getByRole('menuitemradio', { name: choice, exact: true }).click();
        await page.keyboard.press('Escape');
    }
    await expect(page.getByRole('menuitem', { name: 'Site width', exact: true })).toHaveCount(0);
    await choose('Canvas theme', 'Canvas theme', 'Flatly');
    await choose('Canvas variant', 'Canvas variant', 'Dark');
    await choose('Canvas width', 'Canvas width', 'xs (<576px)');
    await expect(page.getByRole('group', { name: 'Slide canvas', exact: true })).toHaveCSS('width', '375px');
    await page.getByRole('tab', { name: 'Settings', exact: true }).click();
    await expect(page.getByLabel('Narration enabled', { exact: true })).toBeVisible();
    await expect(page.getByRole('region', { name: 'Slide editor', exact: true }).getByLabel('Canvas theme', { exact: true })).toHaveCount(0);
    await expect(page.getByText('Lesson settings', { exact: true })).toHaveCount(0);
    await page.getByRole('tab', { name: 'Canvas', exact: true }).click();
    await geometry(page);
    await page.getByRole('button', { name: 'Preview', exact: true }).click();
    await expect(page.getByRole('group', { name: 'Slide canvas', exact: true })).toHaveAttribute('data-editing', 'false');
    await expect(page.getByRole('textbox', { name: 'Edit heading on canvas', exact: true })).toHaveCount(0);
    await page.getByRole('button', { name: 'Back to editing', exact: true }).click();
    const footer = page.locator('.editor-page-statusbar');
    await expect(footer).toHaveCount(1);
    await expect(page.locator('.gallery-footer')).toHaveCount(0);
    await expect(footer.getByRole('navigation', { name: 'Component selection', exact: true })).toBeVisible();
    await footer.scrollIntoViewIfNeeded();
    for (const name of ['Repository', 'Documentation', 'npm']) await expect(footer.getByRole('link', { name, exact: true })).toBeInViewport();
    await page.getByRole('toolbar', { name: 'Slide editor actions' }).scrollIntoViewIfNeeded();
    await geometry(page);
    await page.screenshot({ path: testInfo.outputPath('shared-gallery.png'), fullPage: false });
});

test('Source uses the full JSON editor in read-only mode', async ({page}) => {
    await ready(page);
    await page.getByRole('tab', {name: 'Source', exact: true}).click();
    const editor = page.getByRole('application', {name: 'Slide content JSON', exact: true});
    await expect(editor.locator('.jsoneditor .ace_editor')).toBeVisible();
    const before = await editor.locator('.ace_content').innerText();
    await editor.locator('.ace_text-input').press('x');
    await expect.poll(() => editor.locator('.ace_content').innerText()).toBe(before);
    await expect(page.getByRole('toolbar', {name: 'Source actions'})).toHaveCount(0);
});

test('slide commands use the shared grip and preserve a saved sample across further edits', async ({ page }) => {
    await ready(page);
    await page.getByRole('button', { name: 'Add slide', exact: true }).click();
    await expect(page.getByRole('button', { name: '04 Slide 4', exact: true })).toBeVisible();
    const grip = page.getByRole('button', { name: 'Reorder slide 4', exact: true });
    await expect(grip).toHaveAttribute('draggable', 'true');
    await grip.press('Alt+ArrowUp');
    await expect(page.getByRole('button', { name: '03 Slide 4', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Move up', exact: true })).toHaveCount(0);
    await page.getByRole('button', { name: 'Save draft', exact: true }).click();
    await page.getByRole('button', { name: 'Duplicate slide', exact: true }).click();
    await expect(page.getByRole('button', { name: /04 Slide 4 \(copy\)/ })).toBeVisible();
    await page.getByRole('button', { name: 'Cancel', exact: true }).click();
    await expect(page.getByRole('button', { name: /04 Slide 4 \(copy\)/ })).toHaveCount(0);
});

test('narration and voice participate in saved presentation history', async ({ page }) => {
    await page.addInitScript(() => {
        Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: {
            getVoices: () => [{ voiceURI: 'sample-voice', name: 'Sample voice', lang: 'en-US' }],
            addEventListener: () => {}, removeEventListener: () => {}, cancel: () => {},
        } });
    });
    await ready(page);
    await page.getByRole('tab', { name: 'Settings', exact: true }).click();
    const enabled = page.getByLabel('Narration enabled', { exact: true });
    const voice = page.getByLabel('Narrator voice', { exact: true });
    await page.getByRole('button', { name: 'Save draft', exact: true }).click();
    await enabled.check();
    await voice.selectOption('sample-voice');
    await page.getByRole('button', { name: 'Undo', exact: true }).click();
    await expect(enabled).toBeChecked();
    await expect(voice).toHaveValue('');
    await page.getByRole('button', { name: 'Undo', exact: true }).click();
    await expect(enabled).not.toBeChecked();
    await page.getByRole('button', { name: 'Redo', exact: true }).click();
    await expect(enabled).toBeChecked();
    await page.getByRole('button', { name: 'Redo', exact: true }).click();
    await expect(voice).toHaveValue('sample-voice');
    await page.getByRole('button', { name: 'Cancel', exact: true }).click();
    await expect(enabled).not.toBeChecked();
    await expect(voice).toHaveValue('');
    await enabled.check();
    await voice.selectOption('sample-voice');
    await page.getByRole('button', { name: 'Save draft', exact: true }).click();
    await voice.selectOption('');
    await enabled.uncheck();
    await page.getByRole('button', { name: 'Cancel', exact: true }).click();
    await expect(enabled).toBeChecked();
    await expect(voice).toHaveValue('sample-voice');
});

test('narration uses the owning speech controls during actual preview playback', async ({ page }) => {
    await page.addInitScript(() => {
        Object.defineProperty(window, 'SpeechSynthesisUtterance', { configurable: true, value: class { constructor(public text: string) {} } });
        Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: {
            getVoices: () => [], addEventListener: () => {}, removeEventListener: () => {}, cancel: () => {},
            pause: () => { document.documentElement.dataset.speechPaused = 'true'; }, resume: () => {},
            speak: (utterance: SpeechSynthesisUtterance) => { document.documentElement.dataset.spoken = utterance.text; },
        } });
    });
    await ready(page);
    await page.getByRole('tab', { name: 'Settings', exact: true }).click();
    await page.getByLabel('Narration enabled', { exact: true }).check();
    await page.getByRole('tab', { name: 'Canvas', exact: true }).click();
    await page.getByRole('button', { name: 'Play', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Back to editing', exact: true })).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('data-spoken', 'Build clear presentations');
    await page.getByRole('button', { name: 'Pause', exact: true }).click();
    await expect(page.locator('html')).toHaveAttribute('data-speech-paused', 'true');
});

for (const theme of ['Sandstone', 'Bootstrap', 'Flatly', 'Darkly', 'Litera', 'Lux', 'Minty', 'Slate', 'Superhero', 'Cyborg']) {
    test(`site ${theme} and both variants retain independent canvas styling and workspace geometry`, async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 });
        await ready(page);
        await page.getByRole('button', { name: 'Layout', exact: true }).click();
        await page.getByRole('menuitem', { name: 'Theme', exact: true }).click();
        await page.getByRole('menuitemradio', { name: theme, exact: true }).click();
        await expect(page.locator(`style[data-site-theme="${theme}"]`)).toHaveCount(1);
        await page.keyboard.press('Escape');
        for (const mode of ['Light', 'Dark']) {
            await page.getByRole('button', { name: 'Layout', exact: true }).click();
            await page.getByRole('menuitem', { name: 'Variant', exact: true }).click();
            await page.getByRole('menuitemradio', { name: mode, exact: true }).click();
            await expect(page.locator('html')).toHaveAttribute('data-bs-theme', mode.toLowerCase());
            await page.keyboard.press('Escape');
            await expect(page.getByRole('group', { name: 'Slide canvas', exact: true })).toHaveAttribute('data-canvas-theme', 'Sandstone');
            await geometry(page);
        }
    });
}

test('canvas scrollbars support dragging and reset the origin across every responsive width', async ({page}) => {
    await ready(page);
    await page.getByText('Explain one idea at a time.', {exact: true}).dblclick();
    await page.locator('[contenteditable="true"]').fill('Long slide content. '.repeat(400));
    await page.getByRole('tab', {name: 'Canvas', exact: true}).click();
    async function selectWidth(label: string) {
        await page.getByRole('button', {name: 'Layout', exact: true}).click();
        await page.getByRole('menuitem', {name: 'Canvas width', exact: true}).click();
        await page.getByRole('menu', {name: 'Canvas width', exact: true}).getByRole('menuitemradio', {name: label, exact: true}).click();
        await page.keyboard.press('Escape');
    }
    await selectWidth('xxl (1400px)');
    const canvas = page.getByRole('region', {name: 'Slide canvas scrolling', exact: true});
    await expect.poll(() => canvas.evaluate(element => element.scrollWidth > element.clientWidth && element.scrollHeight > element.clientHeight)).toBe(true);
    await expect(canvas).toHaveAttribute('data-horizontal-overflow', 'true');
    const horizontal = page.getByRole('scrollbar', {name: 'Canvas horizontal scroll', exact: true});
    await expect(horizontal).toBeVisible();
    await expect(horizontal).toHaveCSS('height', '14px');
    await horizontal.press('End');
    await expect.poll(() => canvas.evaluate(element => element.scrollLeft)).toBeGreaterThan(0);
    await horizontal.press('Home');
    await expect.poll(() => canvas.evaluate(element => element.scrollLeft)).toBe(0);
    const thumb = await horizontal.locator('.editor-canvas-horizontal-thumb').boundingBox();
    const track = await horizontal.boundingBox();
    if (!thumb || !track) throw new Error('Missing horizontal scrollbar geometry');
    await page.mouse.move(thumb.x + thumb.width / 2, thumb.y + thumb.height / 2);
    await page.mouse.down();
    await page.mouse.move(track.x + track.width - 2, thumb.y + thumb.height / 2);
    await page.mouse.up();
    await expect.poll(() => canvas.evaluate(element => element.scrollLeft)).toBeGreaterThan(0);
    for (const axis of ['horizontal', 'vertical'] as const) {
        const bar = page.getByRole('scrollbar', {name: `Canvas ${axis} scroll`, exact: true});
        if (await bar.count()) {
            await expect(bar).toBeVisible();
            await bar.press('End');
            await expect.poll(() => canvas.evaluate((element, direction) => direction === 'horizontal' ? element.scrollLeft : element.scrollTop, axis)).toBeGreaterThan(0);
        } else {
            expect(await canvas.evaluate((element, direction) => element instanceof HTMLElement ? (direction === 'horizontal' ? element.offsetHeight - element.clientHeight : element.offsetWidth - element.clientWidth) : 0, axis)).toBeGreaterThan(1);
        }
    }
    for (const label of ['md (768px)', 'xl (1200px)', 'xs (<576px)', 'sm (576px)', 'lg (992px)', 'xxl (1400px)', 'Available']) {
        await selectWidth(label);
        await expect.poll(() => canvas.evaluate(element => element.scrollLeft)).toBe(0);
        const edges = await canvas.evaluate(element => {
            const content = element.querySelector('.content-authoring-canvas');
            if (!content) throw new Error('Missing slide content canvas');
            return {content: content.getBoundingClientRect().left, viewport: element.getBoundingClientRect().left + element.clientLeft};
        });
        expect(Math.abs(edges.content - edges.viewport)).toBeLessThanOrEqual(1);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
        if (label !== 'Available') await canvas.evaluate(element => { element.scrollLeft = element.scrollWidth; });
    }
});

test('rapid edits coalesce within one field but undo separate components independently', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-13T12:00:00Z'));
    await ready(page);
    await page.getByRole('heading', { name: 'Build clear presentations', exact: true }).click();
    const heading = page.getByRole('textbox', { name: 'Edit heading on canvas', exact: true });
    await heading.fill('First heading draft');
    await heading.fill('Final heading draft');
    await page.getByRole('button', { name: 'Done editing', exact: true }).click();
    await page.getByText('Explain one idea at a time.', { exact: true }).dblclick();
    await page.locator('[contenteditable="true"]').fill('A separate paragraph edit');
    await page.getByRole('tab', { name: 'Canvas', exact: true }).click();
    const undo = page.getByRole('button', { name: 'Undo', exact: true });
    await undo.click();
    await expect(page.getByText('Explain one idea at a time.', { exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Final heading draft', exact: true })).toBeVisible();
    await undo.click();
    await expect(page.getByRole('heading', { name: 'Build clear presentations', exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Redo', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Final heading draft', exact: true })).toBeVisible();
});

for (const width of [320, 430]) {
    test(`authoring tabs explicitly control playback and retain child controls at ${width}px and 200% text`, async ({ page }) => {
        await page.setViewportSize({ width, height: 1200 });
        await ready(page);
        await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
        const center = page.locator('.lesson-slide-center');
        const playback = page.locator('.center-playback-footer');
        await expect(center).toHaveAttribute('data-authoring', 'true');
        await expect(playback).toBeVisible();
        for (const tab of ['Settings', 'Source']) {
            await page.getByRole('tab', { name: tab, exact: true }).click();
            await expect(center).toHaveAttribute('data-playback-visible', 'false');
            await expect(playback).toBeHidden();
        }
        await page.getByRole('tab', { name: 'Canvas', exact: true }).click();
        await expect(center).toHaveAttribute('data-playback-visible', 'true');
        await expect(playback).toBeVisible();
        await playback.scrollIntoViewIfNeeded();
        const clipping = await playback.evaluate(footer => {
            const bounds = footer.getBoundingClientRect();
            return [...footer.querySelectorAll('button,input,select,output')].filter(child => {
                const rect = child.getBoundingClientRect();
                return rect.width <= 0 || rect.height <= 0 || rect.left < bounds.left - 1 || rect.right > bounds.right + 1 || rect.top < bounds.top - 1 || rect.bottom > bounds.bottom + 1;
            }).map(child => child.getAttribute('aria-label') ?? child.tagName);
        });
        expect(clipping, 'Playback child controls remain within their visible footer').toEqual([]);
        await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    });
}

test('rapid container property edits undo separately by field', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-13T12:00:00Z'));
    await ready(page);
    const padding = page.getByRole('combobox', { name: 'Slide padding', exact: true });
    const background = page.getByRole('combobox', { name: 'Slide background', exact: true });
    await padding.selectOption('4');
    await padding.selectOption('5');
    await background.selectOption('primary');
    await page.getByRole('button', { name: 'Undo', exact: true }).click();
    await expect(padding).toHaveValue('5');
    await expect(background).toHaveValue('body');
    await page.getByRole('button', { name: 'Undo', exact: true }).click();
    await expect(padding).toHaveValue('3');
});
