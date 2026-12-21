import { expect, type Page } from '@playwright/test';

type CanvasSection = 'Theme' | 'Variant' | 'Width';

/** The canonical gallery owns canvas preferences in Layout, shared with site preferences. */
export async function openCanvasSettings(page: Page, section: CanvasSection = 'Theme') {
    const tab = page.getByRole('tab', { name: 'Canvas', exact: true });
    if (await tab.getAttribute('aria-selected') !== 'true') await tab.click();
    const layout = page.getByRole('button', {name:'Layout',exact:true});
    if (await layout.getAttribute('aria-expanded') !== 'true') await layout.click();
    const name = `Canvas ${section.toLowerCase()}`;
    await page.getByRole('menuitem', {name,exact:true}).click();
    return page.getByRole('menu', {name,exact:true});
}
/** Apply through the real menu. Matrix tests check the result on the canvas or in the next open menu. */
export async function applyCanvasChoice(page: Page, section: CanvasSection, choice: string) {
    const menu = await openCanvasSettings(page, section);
    await menu.getByRole('menuitemradio', {name:choice,exact:true}).click();
    await page.keyboard.press('Escape'); await page.keyboard.press('Escape');
}

/** Preference and menu tests also verify the checked choice after reopening. */
export async function selectCanvasChoice(page: Page, section: CanvasSection, choice: string) {
    await applyCanvasChoice(page, section, choice);
    await expectCanvasChoices(page, {[section]:choice});
}
export async function expectCanvasChoices(page: Page, choices: Readonly<Partial<Record<CanvasSection, string>>>) {
    expect(Object.keys(choices).length).toBeGreaterThan(0);
    async function checkSection(section: CanvasSection) {
        const choice = choices[section];
        if (choice !== undefined) {
            const menu = await openCanvasSettings(page, section);
            await expect(menu.getByRole('menuitemradio',{name:choice,exact:true})).toHaveAttribute('aria-checked','true');
            await page.keyboard.press('Escape');
            await page.keyboard.press('Escape');
        }
    }
    await checkSection('Theme');
    await checkSection('Variant');
    await checkSection('Width');
}
