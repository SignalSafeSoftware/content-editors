import { z } from 'zod';

export const slideSchema = z.strictObject({
    id: z.string().min(1),
    title: z.string().min(1),
    durationMs: z.number().int().positive(),
    transition: z.enum(['none', 'fade', 'slide', 'zoom']),
});
export type Slide = z.infer<typeof slideSchema>;

/** Content and additional slide metadata are validated by their registered owner. */
export interface SlideDeck<S extends Slide, Content> {
    slides: S[];
    content: Record<string, Content>;
}

export function createSlideDeckSchema<S extends Slide, Content>(
    slide: z.ZodType<S>, content: z.ZodType<Content>,
) {
    return z.strictObject({ slides: z.array(slide).min(1), content: z.record(z.string(), content) })
        .superRefine((deck, context) => {
            const ids = deck.slides.map(item => item.id);
            if (new Set(ids).size !== ids.length || ids.length !== Object.keys(deck.content).length
                || ids.some(id => !Object.hasOwn(deck.content, id)))
                context.addIssue({ code: 'custom', message: 'Each slide requires a unique identity and exactly one content document.' });
        });
}

export function replaceSlides<S extends Slide, C>(deck: SlideDeck<S, C>, slides: S[], content = deck.content): SlideDeck<S, C> {
    const ids = slides.map(slide => slide.id);
    if (!ids.length || new Set(ids).size !== ids.length || ids.length !== Object.keys(content).length
        || ids.some(id => !Object.hasOwn(content, id))) throw new Error('Invalid slide identities or content mapping.');
    return { slides, content };
}

export function insertSlide<S extends Slide, C>(deck: SlideDeck<S, C>, slide: S, content: C, position = deck.slides.length): SlideDeck<S, C> {
    if (Object.hasOwn(deck.content, slide.id) || !Number.isInteger(position) || position < 0 || position > deck.slides.length)
        throw new Error('Cannot insert this slide.');
    const slides = [...deck.slides]; slides.splice(position, 0, slide);
    return replaceSlides(deck, slides, { ...deck.content, [slide.id]: content });
}

export function removeSlide<S extends Slide, C>(deck: SlideDeck<S, C>, id: string): SlideDeck<S, C> {
    if (!deck.slides.some(slide => slide.id === id)) throw new Error('Unknown slide.');
    const content = { ...deck.content }; delete content[id];
    return replaceSlides(deck, deck.slides.filter(slide => slide.id !== id), content);
}

export function reorderSlide<S extends Slide, C>(deck: SlideDeck<S, C>, sourceId: string, targetId: string, after = false): SlideDeck<S, C> {
    if (sourceId === targetId) return deck;
    const source = deck.slides.find(slide => slide.id === sourceId);
    if (!source || !deck.slides.some(slide => slide.id === targetId)) throw new Error('Unknown slide reorder target.');
    const slides = deck.slides.filter(slide => slide.id !== sourceId);
    slides.splice(slides.findIndex(slide => slide.id === targetId) + Number(after), 0, source);
    return replaceSlides(deck, slides);
}
