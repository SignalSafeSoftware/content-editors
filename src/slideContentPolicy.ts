import { BOOTSTRAP_BLOCK_TYPES, type BootstrapBlockType } from '@signalsafe/content-editor-react/bootstrapRegistry';
import { createComponentPolicy } from '@signalsafe/content-editor-react/componentPolicy';
import type { PuckSlideContentInput } from './contracts/types.gen';

/** Lessons select their component set and extend the generic content palette with slide blocks. */
export const slideContentPolicy = createComponentPolicy({
    types: [
        'Heading', 'Paragraph', 'Callout', 'Image', ...BOOTSTRAP_BLOCK_TYPES,
    ] as const satisfies readonly PuckSlideContentInput['content'][number]['type'][],
});
export const slideActions = ['none', 'link', 'toggle', 'show', 'hide', 'select-tab', 'next-slide', 'previous-slide'] as const;

/** Common slide building blocks are offered first; application chrome stays opt-in. */
export const slidePaletteGroups = [
    { label: 'Explain and illustrate', types: ['Alert', 'ContentList', 'ContentListItem', 'DescriptionList', 'DescriptionTerm', 'DescriptionDetails', 'Figure', 'Figcaption', 'Blockquote', 'Cite', 'Video', 'Audio'] },
    { label: 'Explore and practice', types: ['Accordion', 'AccordionItem', 'Tabs', 'Tab', 'Reveal', 'Button', 'ButtonGroup', 'Carousel', 'CarouselItem', 'PracticeInput', 'PracticeSelect', 'PracticeCheck', 'PracticeRange'] },
    { label: 'Arrange content', types: ['Group', 'Stack', 'Container', 'Ratio', 'Divider', 'Text'] },
    { label: 'Tables', types: ['Table', 'TableHead', 'TableBody', 'TableFoot', 'TableRow', 'TableHeader', 'TableCell', 'TableCaption'] },
    { label: 'Cards', types: ['Card', 'CardHeader', 'CardBody', 'CardFooter', 'CardTitle', 'CardSubtitle', 'CardText', 'CardLink', 'CardImage', 'CardImageOverlay', 'CardGroup'] },
    { label: 'Indicators and lists', types: ['Indicator', 'Badge', 'ListGroup', 'ListGroupItem'] },
] satisfies readonly Readonly<{ label: string; types: readonly BootstrapBlockType[] }>[];
const primaryTypes = new Set<BootstrapBlockType>(slidePaletteGroups.flatMap((group) => group.types));
export const advancedSlidePaletteGroups = [{
    label: 'Advanced components',
    types: BOOTSTRAP_BLOCK_TYPES.filter((type) => !primaryTypes.has(type)),
}];
