import { describe, expect, it, vi } from 'vitest';
import { contentSchema, createBlock, createDeck, createSample, deckSchema, duplicateContent, MAX_SLIDES, parseContent } from '../showcase/src/model';
import { loadSiteTheme } from '../showcase/src/siteTheme';

describe('portable gallery sample authority', () => {
    it('creates supported blocks, fallback titles and independent duplicate identities', () => {
        expect(createBlock('Heading', 'heading')).toEqual({ type: 'Heading', props: { id: 'heading', text: 'A clear heading', level: 2 } });
        expect(createBlock('Paragraph', 'paragraph')).toEqual({ type: 'Paragraph', props: { id: 'paragraph', text: 'Explain one idea at a time.' } });
        expect(createBlock('unsupported', 'unknown')).toBeUndefined();
        const deck = createDeck();
        expect(deck.slides).toHaveLength(3);
        expect(deckSchema.parse(deck)).toEqual(deck);
        expect(createSample(3).slide.title).toBe('Slide 4');
        const original = deck.content[deck.slides[0].id];
        const duplicate = duplicateContent(original, 'Copied title');
        expect(duplicate.root.props.title).toBe('Copied title');
        expect(duplicate.content.map(block => block.props.id)).not.toEqual(original.content.map(block => block.props.id));
        expect(duplicate.content.map(block => block.type)).toEqual(original.content.map(block => block.type));
        expect(original.root.props.title).toBe('Build clear presentations');
        expect(parseContent(original)).toEqual({ success: true, data: original });
    });
    it('rejects unsupported types, invalid rich text, invalid content and excessive slide counts', () => {
        const deck = createDeck();
        const original = deck.content[deck.slides[0].id];
        const unsupported = { root: original.root, content: [{ type: 'Button', props: { id: 'button', text: 'Toggle', action: 'toggle', targetId: 'absent' } }] };
        const rejected = contentSchema.safeParse(unsupported);
        expect(rejected.success).toBe(false);
        if (rejected.success) throw new Error('Unsupported button passed validation');
        expect(rejected.error.issues.some(issue => issue.message.includes('portable sample supports'))).toBe(true);
        expect(rejected.error.issues.some(issue => issue.path[0] === 'content')).toBe(true);
        const malformed = { ...original, content: [{ type: 'Paragraph', props: { id: 'unsafe', text: '<strong>unclosed', format: 'html' } }] };
        expect(contentSchema.safeParse(malformed).success).toBe(false);
        expect(parseContent(null)).toMatchObject({ success: false, message: expect.any(String) });
        const samples = Array.from({ length: MAX_SLIDES + 1 }, (_, index) => createSample(index));
        expect(deckSchema.safeParse({ slides: samples.map(sample => sample.slide), content: Object.fromEntries(samples.map(sample => [sample.slide.id, sample.content])) }).success).toBe(false);
    });
    it('provides a stable diagnostic if a validator has no individual issue message', () => {
        const invalid = contentSchema.safeParse(null);
        if (invalid.success) throw new Error('Null content passed validation');
        invalid.error.issues.splice(0);
        const validate = vi.spyOn(contentSchema, 'safeParse').mockReturnValueOnce(invalid);
        expect(parseContent({})).toEqual({ success: false, message: 'Invalid slide content.' });
        validate.mockRestore();
    });
    it('loads licensed case-insensitive site themes and rejects unavailable assets', async () => {
        for (const theme of ['Sandstone', 'Bootstrap', 'Flatly', 'Darkly', 'Litera', 'Lux', 'Minty', 'Slate', 'Superhero', 'Cyborg']) {
            await expect(loadSiteTheme(theme)).resolves.toContain('Bootstrap');
        }
        await expect(loadSiteTheme('missing')).rejects.toThrow('Unknown site theme.');
    });
});
