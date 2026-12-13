import { useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { EditorSidebarLayout } from '@signalsafe/content-editor-react/EditorSidebarLayout';
import type { EditorSiteTheme } from '@signalsafe/content-editor-react/EditorLayoutMenu';
import type { Slide } from './deck';
import type { SlideWorkspaceState } from './useSlideWorkspace';
/** Portable three-column workspace. Domain content, diagnostics and toolbar commands are slots. */
export function SlideWorkspace<S extends Slide>({ workspace, className, columnsClassName, label = 'Slide workspace', readOnly,
    siteTheme, layoutCanvas, authoring, controlsTarget, tools, collection, issues, children }: Readonly<{
    workspace: Pick<SlideWorkspaceState<S>, 'root' | 'editing' | 'preview' | 'moveAnnouncement' | 'setInspector'>;
    className?: string;
    columnsClassName?: string;
    label?: string;
    readOnly: boolean;
    siteTheme?: EditorSiteTheme;
    layoutCanvas?: boolean;
    /** Explicit host composition state; independent of content editor DOM or tab labels. */
    authoring?: { playbackVisible: boolean };
    controlsTarget?: HTMLElement | null;
    tools?: ReactNode;
    collection: ReactNode;
    issues?: ReactNode;
    children: ReactNode;
}>) {
    const [sidebarControlsTarget, setSidebarControlsTarget] = useState<HTMLSpanElement | null>(null);
    const { root, editing, preview, moveAnnouncement, setInspector } = workspace;
    const controls = <div className="lesson-workspace-tools d-flex flex-wrap align-items-center gap-2"><span ref={setSidebarControlsTarget} />{tools}</div>;
    return <section ref={root} className={['slide-editor content-editor-shell', className].filter(Boolean).join(' ')} data-preview={preview} data-read-only={readOnly} aria-label={label}>
        {!readOnly && (controlsTarget ? createPortal(controls, controlsTarget) : controls)}
        <EditorSidebarLayout className={columnsClassName} showRight={editing && !preview} controlsTarget={sidebarControlsTarget} siteTheme={siteTheme} layoutCanvas={layoutCanvas}>
            <aside aria-label="Slides tree"><output className="visually-hidden">{moveAnnouncement}</output>{collection}{issues}</aside>
            <div className="lesson-slide-center" data-authoring={Boolean(authoring)} data-playback-visible={authoring?.playbackVisible ?? true}>{children}</div>
            {editing && <aside className="content-editor-inspector" ref={setInspector} aria-label="Slide inspector" />}
        </EditorSidebarLayout>
    </section>;
}
