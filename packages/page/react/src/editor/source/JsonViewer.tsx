/**
 * Reusable read-only JSON display using the host-supplied JSONEditor runtime.
 * Falls back to a disabled textarea when the library is not available.
 */
import { forwardRef, useEffect, useId, useImperativeHandle, useRef, useState, useSyncExternalStore } from 'react';
import { Form } from 'react-bootstrap';

import { createExternalSnapshot } from '../../internal/externalSnapshot';
import '../../JsonEditor.css';

/** Instance API we use from the CDN jsoneditor library (loaded in index.html). */
interface JsonEditorInstance {
    set: (json: Record<string, unknown>) => void;
    update?: (json: Record<string, unknown>) => void;
    destroy: () => void;
    expandAll?: () => void;
    collapseAll?: () => void;
    /** Present on CDN jsoneditor; reflow when the container size changes. */
    resize?: () => void;
}

/** Options we pass to the CDN JSONEditor constructor. */
interface JsonEditorOptions {
    mode?: string;
    search?: boolean;
    mainMenuBar?: boolean;
    navigationBar?: boolean;
    history?: boolean;
    onEditable?: () => boolean;
    onError?: (err: unknown) => void;
}

/** Constructor type for the CDN library. */
type JsonEditorConstructor = new (
    container: HTMLElement,
    options?: JsonEditorOptions,
    initialJson?: Record<string, unknown>
) => JsonEditorInstance;

/** Window with optional JSONEditor from CDN. */
interface JsonEditorWindow {
    JSONEditor?: JsonEditorConstructor;
}

function getJsonEditorConstructor(): JsonEditorConstructor | null {
    const w = globalThis as typeof globalThis & JsonEditorWindow;
    return typeof w.JSONEditor === 'function' ? w.JSONEditor : null;
}

function buildJsonEditorOptions(reportError: (message: string) => void): JsonEditorOptions {
    return {
        mode: 'view',
        search: true,
        mainMenuBar: false,
        navigationBar: true,
        history: false,
        onEditable: () => false,
        onError: () => {
            reportError('The JSON display could not render this value.');
        },
    };
}

function attachResizeObserver(
    container: HTMLElement,
    editor: JsonEditorInstance
): (() => void) | undefined {
    if (typeof ResizeObserver !== 'function') return undefined;
    const resizeObserver = new ResizeObserver(() => {
        editor.resize?.();
    });
    resizeObserver.observe(container);
    const frame = requestAnimationFrame(() => {
        editor.resize?.();
    });
    return () => {
        cancelAnimationFrame(frame);
        resizeObserver.disconnect();
    };
}

function destroyJsonEditor(editor: JsonEditorInstance): void {
    try {
        editor.destroy();
    } catch {
        // A third-party cleanup failure must not prevent the owner from unmounting.
    }
}

interface ViewerState {
    editor?: JsonEditorInstance | null;
    error: string;
}

export interface JsonEditorProps {
    /** Current JSON value (object). */
    value: Record<string, unknown>;
    className?: string;
}

export interface JsonEditorHandle {
    expandAll: () => void;
    collapseAll: () => void;
}

/**
 * Graph JSON uses view mode with package-owned styling and a read-only fallback.
 */
const JsonEditor = forwardRef<JsonEditorHandle, JsonEditorProps>(function JsonEditor(
    { value, className },
    ref
) {
    const errorId = useId();
    const containerRef = useRef<HTMLDivElement>(null);
    const latestValue = useRef(value);
    const [viewer] = useState(() => createExternalSnapshot<ViewerState>({ error: '' }));
    const { editor, error: editorError } = useSyncExternalStore(
        viewer.subscribe, viewer.getSnapshot, viewer.getSnapshot
    );

    useImperativeHandle(
        ref,
        () => ({
            expandAll: () => viewer.getSnapshot().editor?.expandAll?.(),
            collapseAll: () => viewer.getSnapshot().editor?.collapseAll?.(),
        }),
        [viewer]
    );

    // A host can install the runtime in its layout effect.
    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;
        const JSONEditorClass = getJsonEditorConstructor();
        if (!JSONEditorClass) {
            viewer.set({ editor: null, error: '' });
            return;
        }
        let instance: JsonEditorInstance | undefined;
        let stopResize: (() => void) | undefined;
        try {
            instance = new JSONEditorClass(
                container,
                buildJsonEditorOptions(error => viewer.set({ ...viewer.getSnapshot(), error })),
                latestValue.current
            );
            stopResize = attachResizeObserver(container, instance);
            viewer.set({ ...viewer.getSnapshot(), editor: instance });
        } catch {
            if (instance) destroyJsonEditor(instance);
            viewer.set({ editor: null, error: '' });
            return;
        }
        return () => {
            stopResize?.();
            destroyJsonEditor(instance);
            viewer.set({ error: '' });
        };
    }, [viewer]);

    useEffect(() => {
        latestValue.current = value;
        const { editor: active, error } = viewer.getSnapshot();
        if (active) {
            try {
                if (typeof active.update === 'function') active.update(value);
                else active.set(value);
            } catch {
                active.set(value);
            }
        } else if (error) {
            viewer.set({ editor: null, error: '' });
        }
    }, [value, viewer]);

    if (editor === null) {
        return (
            <Form.Group
                className={`h-100 d-flex flex-column min-h-0 json-editor-embedded-in-panel ${className ?? ''}`}
            >
                <Form.Control
                    as="textarea"
                    aria-label="JSON editor"
                    aria-invalid={editorError ? true : undefined}
                    aria-describedby={editorError ? errorId : undefined}
                    rows={4}
                    className="font-monospace small flex-grow-1 min-h-0 border-top-0 rounded-top-0"
                    style={{ minHeight: 0, height: '100%', resize: 'none' }}
                    value={JSON.stringify(value, null, 2)}
                    disabled
                />
                {editorError && (
                    <p id={errorId} role="alert" className="text-danger mb-0">
                        {editorError}
                    </p>
                )}
            </Form.Group>
        );
    }

    return (
        <>
            <div
                ref={containerRef}
                className={`h-100 min-h-0 json-editor-embedded-in-panel ${className ?? ''}`}
                style={{ height: '100%', minHeight: 0, minWidth: 0 }}
                role="application"
                aria-label="JSON editor"
                aria-describedby={editorError ? errorId : undefined}
            />
            {editorError && (
                <p id={errorId} role="alert" className="text-danger mb-0">
                    {editorError}
                </p>
            )}
        </>
    );
});

export default JsonEditor;
