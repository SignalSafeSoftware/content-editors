import { MarkdownEditor } from '@signalsafe/content-editor-react/MarkdownEditor';
export function SlideMarkdownEditor({
    markdown,
    onChange,
}: Readonly<{ markdown: string; onChange: (markdown: string) => void }>) {
    return <MarkdownEditor label="Text" markdown={markdown} onChange={onChange} />;
}
