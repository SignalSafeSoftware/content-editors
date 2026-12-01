import { expect, test, type Page } from '@playwright/test';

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

test('the gallery composes the actual slide and content workspaces with inline editing and narration-only settings', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await ready(page);
    await expect(page.getByRole('complementary', { name: 'Slides tree' })).toBeVisible();
    await expect(page.getByRole('complementary', { name: 'Slide inspector' })).toBeVisible();
    await expect(page.getByRole('banner')).toHaveCount(0);
    for (const name of ['Canvas', 'Settings', 'Source']) await expect(page.getByRole('tab', { name, exact: true })).toHaveClass(/\bnav-link\b/);
    const toolbar = page.getByRole('toolbar', { name: 'Slide editor actions' });
    await expect(toolbar.locator('button:not(.btn-outline-secondary)')).toHaveCount(0);
    await page.getByRole('heading', { name: 'Build clear presentations', exact: true }).click();
    await page.getByRole('textbox', { name: 'Edit heading on canvas', exact: true }).fill('Edited on the canvas');
    await page.getByRole('button', { name: 'Done editing', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Edited on the canvas', exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Canvas settings', exact: true }).click();
    await page.getByLabel('Canvas theme', { exact: true }).selectOption('Flatly');
    await page.getByLabel('Canvas variant', { exact: true }).selectOption('dark');
    await page.getByLabel('Canvas width', { exact: true }).selectOption('375');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('group', { name: 'Slide canvas', exact: true })).toHaveCSS('width', '375px');
    await page.getByRole('tab', { name: 'Settings', exact: true }).click();
    await expect(page.getByLabel('Narration enabled', { exact: true })).toBeVisible();
    await expect(page.getByLabel('Canvas theme', { exact: true })).toHaveCount(0);
    await expect(page.getByText('Lesson settings', { exact: true })).toHaveCount(0);
    await page.getByRole('tab', { name: 'Canvas', exact: true }).click();
    await geometry(page);
    await page.getByRole('button', { name: 'Preview', exact: true }).click();
    await expect(page.getByRole('group', { name: 'Slide canvas', exact: true })).toHaveAttribute('data-editing', 'false');
    await expect(page.getByRole('textbox', { name: 'Edit heading on canvas', exact: true })).toHaveCount(0);
    await page.getByRole('button', { name: 'Back to editing', exact: true }).click();
    const footer = page.locator('.gallery-footer');
    await footer.scrollIntoViewIfNeeded();
    for (const name of ['Repository', 'Documentation', 'npm']) await expect(footer.getByRole('link', { name, exact: true })).toBeInViewport();
    await page.getByRole('toolbar', { name: 'Slide editor actions' }).scrollIntoViewIfNeeded();
    await geometry(page);
    await page.screenshot({ path: '/tmp/slide-editor-shared-gallery.png', fullPage: false });
});

test('source validation retains unfinished text and valid edits share history with the canvas', async ({ page }) => {
    await ready(page);
    await page.getByRole('tab', { name: 'Source', exact: true }).click();
    const editor = page.getByLabel('Slide content JSON', { exact: true });
    const original = await editor.inputValue();
    await editor.fill('{');
    await expect(page.getByRole('alert')).toContainText('unfinished text is retained');
    await expect(page.getByRole('button', { name: 'Save draft', exact: true })).toBeDisabled();
    await page.getByRole('tab', { name: 'Canvas', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Build clear presentations', exact: true })).toBeVisible();
    await page.getByRole('tab', { name: 'Source', exact: true }).click();
    await expect(editor).toHaveValue('{');
    await editor.fill(original.replace('Explain one idea at a time.', 'Edited in source.'));
    await expect(page.getByRole('button', { name: 'Save draft', exact: true })).toBeEnabled();
    await page.getByRole('tab', { name: 'Canvas', exact: true }).click();
    await expect(page.getByText('Edited in source.', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Undo', exact: true }).click();
    await expect(page.getByText('Explain one idea at a time.', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Redo', exact: true }).click();
    await expect(page.getByText('Edited in source.', { exact: true })).toBeVisible();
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
