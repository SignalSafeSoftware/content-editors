import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';

const lessonSchema = {
    ...defaultSchema,
    tagNames: [...new Set(defaultSchema.tagNames).add('u')],
};

/** Match the rich-text editor's Markdown while sanitizing all embedded HTML. */
export function LessonMarkdown({
    children,
    components,
}: Readonly<{
    children: string;
    components?: Components;
}>) {
    return (
        <ReactMarkdown
            components={components}
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw, [rehypeSanitize, lessonSchema]]}
        >
            {children}
        </ReactMarkdown>
    );
}
