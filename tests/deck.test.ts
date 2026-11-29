import { expect, it } from 'vitest';
import { z } from 'zod';
import { createSlideDeckSchema, insertSlide, removeSlide, reorderSlide, replaceSlides, slideSchema } from '../src/deck';
const one = { id: 'one', title: 'One', durationMs: 1000, transition: 'none' as const };
const two = { ...one, id: 'two', title: 'Two' };
const deck = { slides: [one, two], content: { one: 'first', two: 'second' } };
it('validates registered content, closed objects, exact scalar types and a complete identity mapping', () => {
    const schema = createSlideDeckSchema(slideSchema, z.string());
    expect(schema.parse(deck)).toEqual(deck);
    for (const value of [
        { ...deck, extra: 1 }, { ...deck, slides: [] }, { ...deck, slides: [one, one] },
        { ...deck, content: { one: 'first' } }, { ...deck, content: { one: 'first', two: null } },
        { ...deck, slides: [{ ...one, durationMs: '1000' }, two] },
    ]) expect(schema.safeParse(value).success).toBe(false);
});
it('inserts, removes and reorders without mutating content or registered metadata', () => {
    expect(reorderSlide(deck, 'one', 'two', true).slides).toEqual([two, one]);
    expect(reorderSlide(deck, 'two', 'one').slides).toEqual([two, one]);
    expect(reorderSlide(deck, 'one', 'one')).toBe(deck);
    expect(deck.slides).toEqual([one, two]);
    expect(insertSlide(deck, { ...one, id: 'three' }, 'third').slides).toHaveLength(3);
    expect(removeSlide(deck, 'one')).toEqual({ slides: [two], content: { two: 'second' } });
    expect(replaceSlides(deck, [two, one]).content).toBe(deck.content);
    for (const action of [
        () => insertSlide(deck, one, 'duplicate'), () => insertSlide(deck, { ...one, id: 'three' }, '', -1),
        () => insertSlide(deck, { ...one, id: 'three' }, '', 4), () => insertSlide(deck, { ...one, id: 'three' }, '', 0.5),
        () => removeSlide(deck, 'missing'), () => removeSlide({ slides: [one], content: { one: '' } }, 'one'),
        () => reorderSlide(deck, 'missing', 'two'), () => reorderSlide(deck, 'one', 'missing'),
        () => replaceSlides(deck, [one, one]), () => replaceSlides(deck, [one]),
    ]) expect(action).toThrow();
});
