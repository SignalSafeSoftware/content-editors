import { expect, type Locator } from '@playwright/test';

/** Sample the settled paint and its label together, sharing color decoding only within this snapshot. */
async function measureContrast(target: Element | Element[], property: string) {
    const elements = Array.isArray(target) ? target : [target];
    await Promise.all(elements.flatMap(element => element.getAnimations().map(animation => animation.finished.catch(() => undefined))));
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('Missing color measurement context');
    const decoded = new Map<string, number[]>();
    const rgba = (color: string) => {
        const cached = decoded.get(color);
        if (cached) return cached;
        context.clearRect(0, 0, 1, 1);
        context.fillStyle = color;
        context.fillRect(0, 0, 1, 1);
        const channels = Array.from(context.getImageData(0, 0, 1, 1).data);
        decoded.set(color, channels);
        return channels;
    };
    return elements.map(element => {
        if (!element.isConnected) throw new Error('Control detached before contrast measurement');
        // Backgrounds behind the first opaque surface cannot affect the painted color.
        const colors: number[][] = [];
        for (let node: Element | null = element; node; node = node.parentElement) {
            const color = rgba(getComputedStyle(node).backgroundColor);
            colors.unshift(color);
            if (color[3] === 255) break;
        }
        const background = colors.reduce((back, front) => {
            const alpha = (front[3] ?? 0) / 255;
            return [0, 1, 2].map(index => (front[index] ?? 0) * alpha + (back[index] ?? 0) * (1 - alpha)).concat(255);
        }, [255, 255, 255, 255]);
        const ink = rgba(getComputedStyle(element).getPropertyValue(property));
        const alpha = (ink[3] ?? 0) / 255;
        const foreground = [0, 1, 2].map(index => (ink[index] ?? 0) * alpha + (background[index] ?? 0) * (1 - alpha));
        const [a = 0, b = 0] = [foreground, background].map(color => {
            const linear = color.slice(0, 3).map(value => {
                const channel = value / 255;
                return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
            });
            return (linear[0] ?? 0) * 0.2126 + (linear[1] ?? 0) * 0.7152 + (linear[2] ?? 0) * 0.0722;
        });
        return { ratio: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05), text: element.textContent };
    });
}

async function expectReadableColor(target: Locator, property: string, minimum: number) {
    const [sample] = await target.evaluate(measureContrast, property);
    expect(sample.ratio, `${property} contrast for ${sample.text}`).toBeGreaterThanOrEqual(minimum);
}

export async function expectReadableText(target: Locator) { await expectReadableColor(target, 'color', 4.5); }
export async function expectReadableBorder(target: Locator) { await expectReadableColor(target, 'border-top-color', 3); }

/** Only batch choices that are already fully in view. Otherwise let Playwright scroll each into place. */
export async function expectReadableMenuChoices(menu: Locator, count: number) {
    const choices = menu.getByRole('menuitemradio');
    await expect(choices).toHaveCount(count);
    const inView = await choices.evaluateAll(nodes => {
        const container = nodes[0]?.closest('[role="menu"]');
        if (!container || container.scrollHeight > container.clientHeight || container.scrollWidth > container.clientWidth)
            return false;
        const bounds = container.getBoundingClientRect();
        return nodes.every(node => {
            const box = node.getBoundingClientRect();
            return box.width > 0 && box.height > 0 &&
                box.top >= Math.max(0, bounds.top) && box.bottom <= Math.min(innerHeight, bounds.bottom) &&
                box.left >= Math.max(0, bounds.left) && box.right <= Math.min(innerWidth, bounds.right);
        });
    });
    if (!inView) {
        for (let index = 0; index < count; index++) {
            const choice = choices.nth(index);
            await choice.scrollIntoViewIfNeeded();
            await expectReadableText(choice);
        }
        return;
    }
    const samples = await choices.evaluateAll(measureContrast, 'color');
    expect(samples).toHaveLength(count);
    for (const { ratio, text } of samples) {
        expect(ratio, `color contrast for ${text}`).toBeGreaterThanOrEqual(4.5);
    }
}
