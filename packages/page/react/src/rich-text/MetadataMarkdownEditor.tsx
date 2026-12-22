/// <reference types="../styles.d.ts" preserve="true" />
import { useId } from 'react';
import { LexicalField } from './LexicalField';
import '../MetadataMarkdownEditor.css';

export interface MetadataMarkdownEditorProps {
    label: string;
    markdown: string;
    placeholder?: string;
    disabled?: boolean;
    onChange: (markdown: string) => void;
    onBlur?: () => void;
}

export default function MetadataMarkdownEditor(props: Readonly<MetadataMarkdownEditorProps>) {
    const labelId = useId();
    return (
        <section className="content-metadata-field mb-3" aria-labelledby={labelId}>
            <span id={labelId} className="form-label d-block">{props.label}</span>
            <div className="content-metadata-editor">
                <LexicalField {...props} metadata />
            </div>
        </section>
    );
}
