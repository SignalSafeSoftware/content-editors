import { z } from 'zod';
import { contentBlockSchema } from '@signalsafe/content-editor-react/componentValidation';
import { reusableContentIssues } from '@signalsafe/content-editor-react/contentTreeValidation';
import { createComponentPolicy } from '@signalsafe/content-editor-react/componentPolicy';
import type { CanvasData } from '@signalsafe/content-editor-react/ContentAuthoringWorkspace';
import type { ContentBlock } from '@signalsafe/content-editor-react/contentModel';
import { createSlideDeckSchema, slideSchema } from '@signalsafe/slide-editor-react/deck';

export const CORE_TYPES = ['Heading', 'Paragraph'] as const;
export const MAX_SLIDES = 20;
export const MAX_BLOCKS = 50;
export const policy = createComponentPolicy({ types: CORE_TYPES });
const containerSchema = z.strictObject({
    fluid: z.union([z.boolean(), z.enum(['sm', 'md', 'lg', 'xl', 'xxl'])]).optional(),
    padding: z.number().int().min(0).max(5).optional(),
    background: z.enum(['transparent', 'body', 'primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark']).optional(),
});
const rootSchema = z.strictObject({ title: z.string().min(1).max(200), container: containerSchema.optional() });
export type GalleryContent = CanvasData<z.infer<typeof rootSchema>>;
export const contentSchema: z.ZodType<GalleryContent> = z.strictObject({
    root: z.strictObject({ props: rootSchema }),
    content: z.array(contentBlockSchema).max(MAX_BLOCKS),
}).superRefine((document, context) => {
    for (const block of document.content) {
        if (!policy.allows(block.type)) context.addIssue({ code: 'custom', message: 'This portable sample supports Heading and Paragraph components.' });
    }
    for (const issue of reusableContentIssues(document.content)) context.addIssue({ code: 'custom', path: ['content', issue.index, issue.property], message: issue.message });
});
export const deckSchema = createSlideDeckSchema(slideSchema, contentSchema).superRefine((deck, context) => {
    if (deck.slides.length > MAX_SLIDES) context.addIssue({ code: 'custom', message: `Use at most ${MAX_SLIDES} slides in this sample.` });
});
export type GalleryDeck = z.infer<typeof deckSchema>;

export function createBlock(type: string, id: string): ContentBlock | undefined {
    switch (type) {
        case 'Heading': return { type, props: { id, text: 'A clear heading', level: 2 } };
        case 'Paragraph': return { type, props: { id, text: 'Explain one idea at a time.' } };
        default: return undefined;
    }
}
export function createSample(index: number) {
    const id = crypto.randomUUID();
    const titles = ['Build clear presentations', 'Explain one idea', 'Make the next step clear'];
    const title = titles[index] ?? `Slide ${index + 1}`;
    const heading = createBlock('Heading', crypto.randomUUID());
    if (!heading || heading.type !== 'Heading') throw new Error('Missing sample heading.');
    heading.props.text = title;
    const paragraph = createBlock('Paragraph', crypto.randomUUID());
    if (!paragraph) throw new Error('Missing sample paragraph.');
    return {
        slide: { id, title, durationMs: 12000, transition: 'fade' as const },
        content: contentSchema.parse({ root: { props: { title, container: { fluid: true, padding: 3, background: 'body' } } }, content: [heading, paragraph] }),
    };
}
export function createDeck(): GalleryDeck {
    const samples = [createSample(0), createSample(1), createSample(2)];
    return { slides: samples.map(sample => sample.slide), content: Object.fromEntries(samples.map(sample => [sample.slide.id, sample.content])) };
}
export function duplicateContent(content: GalleryContent, title: string): GalleryContent {
    return contentSchema.parse({
        root: { props: { ...content.root.props, title } },
        content: content.content.map(block => ({ ...block, props: { ...block.props, id: crypto.randomUUID() } })),
    });
}
export function parseContent(value: unknown) {
    const result = contentSchema.safeParse(value);
    return result.success ? { success: true as const, data: result.data } : { success: false as const, message: result.error.issues[0]?.message ?? 'Invalid slide content.' };
}
