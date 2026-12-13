import { useCallback, type ReactNode } from 'react';
import { Button } from 'react-bootstrap';
import { EditorPanel } from '@signalsafe/content-editor-react/EditorPanel';
import { EditorCollectionAdd } from '@signalsafe/content-editor-react/EditorCollectionAdd';
import { CollectionRowActions } from '@signalsafe/content-editor-react/CollectionRowActions';
import { isContentEditingTarget } from '@signalsafe/content-editor-react/contentEditingCommands';
import { collectionEditingCommand } from '@signalsafe/content-editor-react/collectionNavigation';
import { SlideOutline } from './SlideOutline';
import { SlideOverview } from './SlideOverview';
import type { Slide } from './deck';
import type { SlideWorkspaceState } from './useSlideWorkspace';

/** Shared slide navigation and mutation controls; factories and policy stay with the caller. */
export function SlideCollectionPanel<S extends Slide>({ slides, workspace, readOnly, canAdd, title, renderThumbnail,
    onAdd, onDuplicate, onMove, onRemove, onReorder, onAddContent, children }: Readonly<{
    slides: readonly S[];
    workspace: Pick<SlideWorkspaceState<S>, 'index' | 'expanded' | 'setExpanded' | 'overview' | 'setOverview' | 'select' | 'requestSlideFocus' | 'editing'>;
    readOnly: boolean;
    canAdd: boolean;
    title?: (slide: S) => string;
    renderThumbnail: (slide: S) => ReactNode;
    onAdd: () => void;
    onDuplicate: (position?: number) => void;
    onMove: (offset: number, position?: number) => void;
    onRemove: (position?: number) => void;
    onReorder: (source: string, target: string, after?: boolean) => void;
    onAddContent: () => void;
    children?: ReactNode;
}>) {
    const { index, expanded, setExpanded, overview, setOverview, select, requestSlideFocus, editing } = workspace;
    const renderActions = useCallback((position: number) => editing && position === index && <CollectionRowActions className="slide-row-actions" index={index} count={slides.length} readOnly={!editing}
                                    duplicateDisabled={!canAdd} addDisabled={false} showMove={false}
                                    labels={{ duplicate: 'Duplicate slide', up: 'Move up', down: 'Move down', add: 'Add element', delete: 'Remove slide' }}
                                    titles={{ duplicate: 'Duplicate slide', up: 'Move up', down: 'Move down', add: 'Add element', delete: 'Remove slide' }}
                                    onDuplicate={onDuplicate} onMove={onMove} onAdd={onAddContent} onDelete={onRemove} />, [editing, index, slides.length, canAdd, onDuplicate, onMove, onAddContent, onRemove]);
    const slide = slides[index];
    if (!slide) throw new Error('A slide collection must contain a slide.');
    return (
                    <EditorPanel title="Slides" fields={false} className="slide-tree-panel" actions={<>                            {!readOnly && (
                                <Button
                                    variant="outline-secondary"
                                    size="sm"
                                    type="button"
                                    className="ms-auto me-2"
                                    aria-label="Slide overview"
                                    title={overview ? 'Show outline' : 'Show slide thumbnails'}
                                    aria-pressed={overview}
                                    onClick={(event) => {
                                        event.preventDefault();
                                        event.stopPropagation();
                                        setOverview(!overview);
                                    }}
                                >
                                    <i className={overview ? 'bi bi-list-ul' : 'bi bi-grid-3x2-gap'} aria-hidden="true" />
                                </Button>
                            )}
                            {editing && (
                                <EditorCollectionAdd label="Add slide" disabled={!canAdd} onAdd={onAdd} />
                            )}
                        </>}>
                        {overview ? (
                            <SlideOverview
                                slides={slides}
                                renderThumbnail={renderThumbnail}
                                selectedId={slide.id}
                                editing={editing}
                                onSelect={select}
                                onReorder={onReorder}
                            />
                        ) : (
                            <SlideOutline slides={slides} selectedId={slide.id} editing={editing} expanded={expanded}
                                title={item => title?.(item) || item.title}
                                onSelect={select} onToggle={position => { if (position === index) setExpanded(value => !value); else select(position); }}
                                onReorder={onReorder} onKeyDown={(event, position) => {
                                    const item = slides[position];
                                    if (isContentEditingTarget(event.target)) return;
                                    const command = collectionEditingCommand(event, position, slides.length);
                                    if (!command || (!editing && command.kind !== 'select')) return;
                                    event.preventDefault(); event.stopPropagation();
                                    switch (command.kind) {
                                        case 'select': { requestSlideFocus(slides[command.index].id); select(command.index); break; }
                                        case 'move': onMove(command.offset, position); break;
                                        case 'duplicate': onDuplicate(position); break;
                                        case 'delete': onRemove(position); break;
                                        case 'collapse': requestSlideFocus(item.id); select(position); setExpanded(false); break;
                                        case 'expand': requestSlideFocus(item.id, position === index && expanded ? 'child' : 'row'); select(position); break;
                                        case 'edit': requestSlideFocus(item.id, 'inspector'); select(position); break;
                                    }
                                }} actions={renderActions}>
                                {children}
                            </SlideOutline>
                        )}
                    </EditorPanel>

    );
}
