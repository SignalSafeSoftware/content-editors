import { validInlineMarkup, validSlideUrl } from './inlineMarkup';
import { lessonSimulatorPayload } from './LessonSimulatorLibrary';
import { layoutParent, orderedSlideBlocks } from './layout';
import { cursorTimingIssues } from './timelineCursor';
import { authoringUuid } from './authoringUuid';
import type {
    PuckSlideContentInput,
    LessonSlideDocumentInput,
} from './contracts/types.gen';
import { zLessonSlideDocumentInput } from './contracts/zod.gen';
import { validateDeviceJson } from '@signalsafe/simulator-core/validateDeviceJson';
const requiredParents: Readonly<Record<string, readonly string[]>> = {
    ContentListItem: ['ContentList'],
    DescriptionTerm: ['DescriptionList'],
    DescriptionDetails: ['DescriptionList'],
    Column: ['Row'],
    TableCaption: ['Table'],
    TableHead: ['Table'],
    TableBody: ['Table'],
    TableFoot: ['Table'],
    TableRow: ['TableHead', 'TableBody', 'TableFoot'],
    TableHeader: ['TableRow'],
    TableCell: ['TableRow'],
    ListGroupItem: ['ListGroup'],
    CardHeader: ['Card'],
    CardBody: ['Card'],
    CardFooter: ['Card'],
    CardImage: ['Card'],
    CardImageOverlay: ['Card'],
    CardTitle: ['Card', 'CardHeader', 'CardBody', 'CardFooter', 'CardImageOverlay'],
    CardSubtitle: ['Card', 'CardHeader', 'CardBody', 'CardFooter', 'CardImageOverlay'],
    CardText: ['Card', 'CardHeader', 'CardBody', 'CardFooter', 'CardImageOverlay'],
    CardLink: [
        'Card',
        'CardHeader',
        'CardBody',
        'CardFooter',
        'CardImageOverlay',
        'TableHeader',
        'TableCell',
    ],
    Figcaption: ['Figure'],
    Cite: ['Blockquote', 'Figcaption', 'TableCaption'],
};
const structuralChildren: Readonly<Record<string, readonly string[]>> = {
    ContentList: ['ContentListItem'],
    DescriptionList: ['DescriptionTerm', 'DescriptionDetails'],
    Row: ['Column'],
    Table: ['TableCaption', 'TableHead', 'TableBody', 'TableFoot'],
    TableHead: ['TableRow'],
    TableBody: ['TableRow'],
    TableFoot: ['TableRow'],
    TableRow: ['TableHeader', 'TableCell'],
    ListGroup: ['ListGroupItem'],
    CardGroup: ['Card'],
    Card: [
        'CardHeader',
        'CardBody',
        'CardFooter',
        'CardImage',
        'CardImageOverlay',
        'CardTitle',
        'CardSubtitle',
        'CardText',
        'CardLink',
    ],
    Figure: ['Text', 'Image', 'Figcaption'],
    Cite: ['Text'],
};
const flowParents = new Set([
    'Stack', 'Alert', 'ContentListItem', 'DescriptionDetails', 'DescriptionTerm',
    'Container',
    'Column',
    'ListGroupItem',
    'CardHeader',
    'CardBody',
    'CardFooter',
    'CardImageOverlay',
    'Blockquote',
    'Figcaption',
    'TableCaption',
    'TableCell',
    'TableHeader',
]);
type SlideBlock = PuckSlideContentInput['content'][number];
export function canContainSlideBlock(
    parent: SlideBlock['type'] | undefined,
    child: SlideBlock['type']
): boolean {
    const required = requiredParents[child];
    if (required && (!parent || !required.includes(parent))) return false;
    return !parent || (structuralChildren[parent]?.includes(child) ?? flowParents.has(parent));
}
/** Rendering requires safe identities, layout relationships and portable device data. */
export const slideDocumentStructureSchema = zLessonSlideDocumentInput.superRefine(
    (document, context) => {
        const expectedFormat = `deliveryplus-slides-v${document.version}`;
        if (document.lesson.format !== expectedFormat)
            context.addIssue({
                code: 'custom',
                path: ['lesson', 'format'],
                message: 'The lesson format must match the document version.',
            });
        const ids = document.lesson.slides.map((slide) => slide.id);
        if (
            new Set(ids).size !== ids.length ||
            ids.length !== Object.keys(document.content).length ||
            ids.some((id) => !document.content[id])
        )
            context.addIssue({
                code: 'custom',
                message: 'Slides must have unique identities and matching content.',
            });
        for (const [slideIndex, slide] of document.lesson.slides.entries()) {
            if (new Set(slide.events.map((event) => event.id)).size !== slide.events.length)
                context.addIssue({
                    code: 'custom',
                    path: ['lesson', 'slides', slideIndex, 'events'],
                    message: 'Events must have unique identities and fit the slide duration.',
                });
        }
        for (const [slideId, content] of Object.entries(document.content)) {
            const blockIds = content.content.map((block) => block.props.id);
            if (new Set(blockIds).size !== blockIds.length || blockIds.includes('__simulator__'))
                context.addIssue({
                    code: 'custom',
                    path: ['content', slideId],
                    message: 'Block identities must be unique.',
                });
            const snapshot = content.root.props.simulator?.snapshot;
            if (snapshot) {
                try {
                    validateDeviceJson(snapshot.simulator);
                    if (snapshot.simulator_content)
                        lessonSimulatorPayload(snapshot.simulator, snapshot.simulator_content);
                } catch {
                    context.addIssue({
                        code: 'custom',
                        path: ['content', slideId, 'root', 'props', 'simulator', 'snapshot'],
                        message: 'Invalid simulator content.',
                    });
                }
            }
            const blocks = new Map(content.content.map((block) => [block.props.id, block]));
            for (const [index, block] of content.content.entries()) {
                if (
                    'format' in block.props &&
                    block.props.format === 'html' &&
                    'text' in block.props &&
                    !validInlineMarkup(block.props.text)
                )
                    context.addIssue({
                        code: 'custom',
                        path: ['content', slideId, 'content', index, 'props', 'text'],
                        message:
                            'Rich text must contain balanced, supported inline markup and safe links.',
                    });
                const parentId = layoutParent(block);
                const parent = parentId ? blocks.get(parentId) : undefined;
                const issue = (message: string) =>
                    context.addIssue({
                        code: 'custom',
                        path: ['content', slideId, 'content', index, 'props', 'parentId'],
                        message,
                    });
                {
                    const allowedParents = requiredParents[block.type];
                    if (parentId && !parent) issue('The parent component does not exist.');
                    else if (parent && allowedParents && !allowedParents.includes(parent.type))
                        issue('This component cannot belong to the selected parent.');
                    else if (!parent && allowedParents)
                        issue('This component requires an owning parent.');
                    if (
                        parent &&
                        !(
                            structuralChildren[parent.type]?.includes(block.type) ??
                            flowParents.has(parent.type)
                        )
                    )
                        issue('The selected parent cannot contain this component.');
                    const ancestors = new Set([block.props.id]);
                    let ancestor = parent;
                    let depth = 1;
                    while (ancestor) {
                        if (ancestors.has(ancestor.props.id)) {
                            issue('Component relationships cannot contain cycles.');
                            break;
                        }
                        if (block.type === 'Table' && ancestor.type === 'TableCaption')
                            issue('Table captions cannot contain descendant tables.');
                        ancestors.add(ancestor.props.id);
                        if (++depth > 12) {
                            issue('Components cannot be nested more than 12 levels.');
                            break;
                        }
                        const next = layoutParent(ancestor);
                        ancestor = next ? blocks.get(next) : undefined;
                    }
                    if (
                        parent?.type === 'Cite' &&
                        !('element' in block.props && block.props.element === 'span')
                    )
                        issue('Citations contain inline span text only.');
                    if (block.type === 'Figure') {
                        const children = content.content.filter(
                            (item) => layoutParent(item) === block.props.id
                        );
                        const captions = children.flatMap((item, index) =>
                            item.type === 'Figcaption' ? [index] : []
                        );
                        if (
                            captions.length > 1 ||
                            (captions.length === 1 &&
                                captions[0] !== 0 &&
                                captions[0] !== children.length - 1)
                        )
                            issue(
                                'Figures require at most one caption, before or after their images.'
                            );
                    }
                    if (block.type === 'Table') {
                        const children = content.content.filter(
                            (item) => layoutParent(item) === block.props.id
                        );
                        const singleton = ['TableCaption', 'TableHead', 'TableFoot'];
                        if (
                            singleton.some(
                                (type) => children.filter((item) => item.type === type).length > 1
                            )
                        )
                            issue('Table captions, heads and feet must be unique.');
                        const ranks: Readonly<Record<string, number>> = {
                            TableCaption: 0,
                            TableHead: 1,
                            TableBody: 2,
                            TableFoot: 3,
                        };
                        if (
                            children.some(
                                (item, index) =>
                                    index > 0 &&
                                    (ranks[item.type] ?? 0) <
                                        (ranks[children[index - 1]!.type] ?? 0)
                            )
                        )
                            issue('Table sections must follow caption, head, body and foot order.');
                    }
                }
            }
        }
        try {
            validateDeviceJson(document.simulator);
            if (document.simulator_content)
                lessonSimulatorPayload(document.simulator, document.simulator_content);
        } catch {
            context.addIssue({ code: 'custom', message: 'Invalid simulator content.' });
        }
    }
);
/** Validate canvas edits with the same tree, simulator and markup policy as imported v3 documents. */
export function validateSlideContent(content: unknown) {
    return slideDocumentStructureSchema.safeParse({
        version: 3,
        narration: { enabled: false, voice: '' },
        lesson: {
            format: 'deliveryplus-slides-v3',
            slides: [
                {
                    id: 'validation-slide',
                    title: 'Validation',
                    body: '',
                    note: '',
                    transition: 'none',
                    durationMs: 16000,
                    events: [],
                },
            ],
        },
        content: { 'validation-slide': content },
        simulator: { entry_point: { app: 'home', screen: 'home' } },
    });
}
/** Publication additionally requires coherent timing; drafts retain unfinished timing. */
export const slideDocumentSchema = slideDocumentStructureSchema.superRefine((document, context) => {
    for (const [slideId, content] of Object.entries(document.content)) {
        content.content.forEach((block, index) => {
            if (block.type === 'Image' && block.props.src && !validSlideUrl(block.props.src))
                context.addIssue({
                    code: 'custom',
                    path: ['content', slideId, 'content', index, 'props', 'src'],
                    message: 'Image URLs must use HTTP(S) or a site-relative path.',
                });
        });
    }
    for (const [slideIndex, slide] of document.lesson.slides.entries()) {
        slide.events.forEach((event, eventIndex) => {
            if (event.atMs > slide.durationMs)
                context.addIssue({
                    code: 'custom',
                    path: ['lesson', 'slides', slideIndex, 'events', eventIndex, 'atMs'],
                    message: 'Events must have unique identities and fit the slide duration.',
                });
        });
        for (const issue of cursorTimingIssues(slide))
            context.addIssue({
                code: 'custom',
                path: [
                    'lesson',
                    'slides',
                    slideIndex,
                    'events',
                    slide.events.findIndex((event) => event.id === issue.eventId),
                ],
                message: issue.message,
            });
    }
    for (const [slideId, content] of Object.entries(document.content)) {
        content.content.forEach((block, index) => {
            if (
                block.type === 'Callout' &&
                block.props.hideAfterSeconds <= block.props.showAfterSeconds
            )
                context.addIssue({
                    code: 'custom',
                    path: ['content', slideId, 'content', index, 'props', 'hideAfterSeconds'],
                    message: 'Hide time must be later than show time.',
                });
        });
    }
});
export function createSlideDocument(
    markdown = '',
    title = 'Slide 1',
    topics: readonly { name: string; description: string }[] = []
): LessonSlideDocumentInput {
    const items = topics.length ? [...topics] : [{ name: title || 'Slide 1', description: '' }];
    const slides = items.map((item) => ({
        id: authoringUuid(),
        title: item.name.slice(0, 200) || 'Slide',
        body: '',
        note: '',
        transition: 'fade' as const,
        durationMs: 16000,
        events: [],
    }));
    const markdownBlocks = Array.from(
        { length: Math.ceil(markdown.length / 32000) },
        (_, index) => ({
            type: 'Callout' as const,
            props: {
                id: authoringUuid(),
                showAfterSeconds: 6,
                hideAfterSeconds: 13,
                text: markdown.slice(index * 32000, (index + 1) * 32000),
            },
        })
    );
    return slideDocumentSchema.parse({
        version: 3,
        narration: { enabled: true, voice: '' },
        lesson: { format: 'deliveryplus-slides-v3', slides },
        content: Object.fromEntries(
            slides.map((slide, index) => [
                slide.id,
                {
                    root: {
                        props: {
                            title: slide.title,
                            simulator: { visible: false, size: 'medium', position: 'right' },
                        },
                    },
                    content: [
                        {
                            type: 'Heading',
                            props: {
                                id: authoringUuid(),
                                text: items[index]?.name ?? slide.title,
                            },
                        },
                        {
                            type: 'Paragraph',
                            props: {
                                id: authoringUuid(),
                                text: items[index]?.description ?? '',
                            },
                        },
                        ...(index === 0 && markdownBlocks.length
                            ? markdownBlocks
                            : [
                                  {
                                      type: 'Callout',
                                      props: {
                                          id: authoringUuid(),
                                          text: '',
                                          showAfterSeconds: 6,
                                          hideAfterSeconds: 13,
                                      },
                                  },
                              ]),
                    ],
                },
            ])
        ),
        simulator: { entry_point: { app: 'home', screen: 'home' } },
    });
}
export function slideMarkdown(document: LessonSlideDocumentInput): string {
    return document.lesson.slides
        .map(
            (slide) =>
                orderedSlideBlocks(document.content[slide.id]?.content ?? [])
                    .map((block) =>
                        block.type === 'Heading'
                            ? `## ${block.props.text}`
                            : block.type === 'Image'
                              ? [block.props.alt, block.props.caption].filter(Boolean).join('\n\n')
                              : 'text' in block.props
                                ? block.props.text
                                : ''
                    )
                    .join('\n\n') ?? ''
        )
        .join('\n\n---\n\n');
}
