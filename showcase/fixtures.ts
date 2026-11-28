import { createBootstrapBlock } from '@signalsafe/content-editor-react/bootstrapRegistry';
import { createSlideDocument, slideDocumentSchema } from '@signalsafe/lesson-editor-react/slideDocument';

export function exampleDocument(empty = false) {
    const initial = createSlideDocument('', 'Introduction', [
        { name: 'Introduction', description: 'Edit text, arrange Bootstrap content, and preview this lesson.' },
        { name: 'Summary', description: 'Add another component or explore the slide settings.' },
    ]);
    const slides = initial.lesson.slides.map((slide, index) => ({ ...slide, id: `00000000-0000-4000-8000-${String(index + 1).padStart(12, '0')}` }));
    const content = Object.fromEntries(initial.lesson.slides.map((slide, index) => {
        const data = initial.content[slide.id];
        const blocks = empty ? [] : data.content.filter(block => block.type !== 'Callout').map((block, blockIndex) => ({
            ...block, props: { ...block.props, id: `00000000-0000-4000-8000-${String(100 + index * 10 + blockIndex).padStart(12, '0')}` },
        }));
        const family = [createBootstrapBlock('Card', 'card'), createBootstrapBlock('CardBody', 'body'), createBootstrapBlock('CardTitle', 'title'), createBootstrapBlock('CardText', 'description')];
        family[1].props.parentId = 'card';
        family[2].props.parentId = 'body';
        family[3].props.parentId = 'body';
        return [slides[index].id, { ...data, content: [...blocks, ...(!empty && index === 0 ? family : [])] }];
    }));
    return slideDocumentSchema.parse({ ...initial, narration: { enabled: false, voice: '' }, lesson: { ...initial.lesson, slides }, content });
}
