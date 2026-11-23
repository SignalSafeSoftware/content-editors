import { IMAGE_DEFAULT_PROPS } from './LessonImage';
import { authoringUuid } from './authoringUuid';
import { zPuckSlideContentInput } from './contracts/zod.gen';
import type { PuckSlideContentInput } from './contracts/types.gen';

export const SLIDE_TEMPLATES = [
    { id: 'title', label: 'Title slide', title: 'Title slide', icon: 'bi-type-h1' },
    { id: 'summary', label: 'Summary', title: 'Summary', icon: 'bi-list-check' },
    {
        id: 'image-left',
        label: 'Image and text',
        title: 'Image and text',
        icon: 'bi-layout-sidebar',
    },
    {
        id: 'image-right',
        label: 'Text and image',
        title: 'Text and image',
        icon: 'bi-layout-sidebar-reverse',
    },
    { id: 'introduction', label: 'Introduction', title: 'Introduction', icon: 'bi-card-heading' },
    { id: 'two-column', label: 'Two column', title: 'Two-column slide', icon: 'bi-layout-split' },
    {
        id: 'comparison',
        label: 'Comparison',
        title: 'Compare your options',
        icon: 'bi-layout-three-columns',
    },
    { id: 'takeaway', label: 'Key takeaway', title: 'Key takeaway', icon: 'bi-chat-square-text' },
] as const;
export type SlideTemplateId = (typeof SLIDE_TEMPLATES)[number]['id'];

type TemplateContent = PuckSlideContentInput['content'];
type AppendText = (text: string, parentId?: string) => number;
function appendImageColumns(template: 'image-left' | 'image-right', content: TemplateContent, heading: AppendText, paragraph: AppendText): void {
    const row = authoringUuid();
    content.push({ type: 'Row', props: { id: row, gap: 3, alignment: 'center' } });
    for (const imageColumn of template === 'image-left' ? [true, false] : [false, true]) {
        const column = authoringUuid();
        content.push({
            type: 'Column',
            props: { id: column, parentId: row, width: 6, mobileWidth: 12 },
        });
        if (imageColumn)
            content.push({
                type: 'Image',
                props: { id: authoringUuid(), parentId: column, ...IMAGE_DEFAULT_PROPS },
            });
        else {
            heading('Explain the image', column);
            paragraph('Add context and explain what learners should notice.', column);
        }
    }
}
function appendTextColumns(template: 'two-column' | 'comparison', content: TemplateContent, heading: AppendText, paragraph: AppendText): void {
    const row = authoringUuid();
    if (template === 'comparison') heading('Compare your options');
    content.push({ type: 'Row', props: { id: row, gap: 3, alignment: 'start' } });
    for (const [index, title] of ['Main idea', 'Supporting explanation'].entries()) {
        const column = authoringUuid();
        content.push({
            type: 'Column',
            props: { id: column, parentId: row, width: 6, mobileWidth: 12 },
        });
        if (template === 'comparison') {
            heading(index === 0 ? 'Option A' : 'Option B', column);
            paragraph('Describe the benefits and tradeoffs.', column);
        } else if (index === 0) heading(title, column);
        else paragraph(title, column);
    }
}

/** Templates create a new slide; they never replace authored content. */
export function createSlideTemplate(template: SlideTemplateId): PuckSlideContentInput {
    const definition = SLIDE_TEMPLATES.find((item) => item.id === template);
    const content: PuckSlideContentInput['content'] = [];
    const heading = (text: string, parentId?: string) =>
        content.push({
            type: 'Heading',
            props: { id: authoringUuid(), text, ...(parentId ? { parentId } : {}) },
        });
    const paragraph = (text: string, parentId?: string) =>
        content.push({
            type: 'Paragraph',
            props: { id: authoringUuid(), text, ...(parentId ? { parentId } : {}) },
        });
    if (template === 'title') {
        content.push(
            {
                type: 'Heading',
                props: {
                    id: authoringUuid(),
                    text: 'Your lesson title',
                    level: 1,
                    alignment: 'center',
                    spacing: 'relaxed',
                },
            },
            {
                type: 'Paragraph',
                props: {
                    id: authoringUuid(),
                    text: 'A short introduction to what learners will discover.',
                    alignment: 'center',
                },
            }
        );
    } else if (template === 'summary') {
        heading('What you learned');
        paragraph('- Your first key point\n- Your second key point\n- Your next action');
        content.push({
            type: 'Callout',
            props: {
                id: authoringUuid(),
                text: 'Put what you learned into practice.',
                variant: 'info',
                showAfterSeconds: 0,
                hideAfterSeconds: 16,
            },
        });
    } else if (template === 'image-left' || template === 'image-right') {
        appendImageColumns(template, content, heading, paragraph);
    } else if (template === 'two-column' || template === 'comparison') {
        appendTextColumns(template, content, heading, paragraph);
    } else {
        heading(template === 'introduction' ? 'Introduce the lesson' : 'Remember this');
        paragraph(
            template === 'introduction'
                ? 'Explain what learners will be able to do.'
                : 'Summarize the most important action.'
        );
        if (template === 'takeaway')
            content.push({
                type: 'Callout',
                props: {
                    id: authoringUuid(),
                    text: 'Your key takeaway',
                    variant: 'info',
                    showAfterSeconds: 0,
                    hideAfterSeconds: 16,
                },
            });
    }
    return zPuckSlideContentInput.parse({
        root: {
            props: {
                title: definition?.title,
                simulator: { visible: false, size: 'medium', position: 'right' },
            },
        },
        content,
    });
}
