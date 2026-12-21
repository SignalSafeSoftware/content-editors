import { expect, type Page } from '@playwright/test';
import { EDITOR_VIEWPORT_PRESETS } from '../../../src/editor/chrome/EditorViewportSelect';
import { applyCanvasChoice } from './canvas-menu.js';

export async function selectCanvasWidth(page: Page, width: number) {
    const preset = EDITOR_VIEWPORT_PRESETS.find(item => item.width === width);
    if (!preset) throw new Error(`Missing Bootstrap canvas size ${width}`);
    await applyCanvasChoice(page, 'Width', preset.label);
    await expect(page.locator('.content-authoring-canvas')).toHaveAttribute('data-viewport', String(width));
}
