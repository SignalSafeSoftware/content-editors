import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import type { ContentAuthoringWorkspace } from '@signalsafe/content-editor-react/ContentAuthoringWorkspace';
import type { GalleryContent } from '../showcase/src/model';
import type { PropertyField } from '@signalsafe/content-editor-react/PropertyField';
import { contentBlockSchema } from '@signalsafe/content-editor-react/componentValidation';
import { CanvasThemeProvider } from '@signalsafe/content-editor-react/CanvasTheme';
import { SlideGallery } from '../showcase/src/SlideGallery';

type AuthoringProps = Parameters<typeof ContentAuthoringWorkspace<GalleryContent['root']['props'], string>>[0];
let authoring: AuthoringProps;
let changeTransition: Parameters<typeof PropertyField<string>>[0]['onChange'];
vi.mock('@signalsafe/content-editor-react/PropertyField', async (importOriginal) => {
    const actual = await importOriginal<typeof import('@signalsafe/content-editor-react/PropertyField')>();
    return { ...actual, PropertyField: (props: Parameters<typeof PropertyField<string>>[0]) => {
        changeTransition = props.onChange;
        return <actual.PropertyField {...props} />;
    } };
});
vi.mock('@signalsafe/content-editor-react/ContentAuthoringWorkspace', () => ({ ContentAuthoringWorkspace: (props: AuthoringProps) => {
    authoring = props;
    return <>{props.settings}{props.settingsExtra}{props.jsonEditor}{props.children}{props.renderCanvas({ data: props.data, selectedId: '', selectBlock: vi.fn(), change: () => false, inline: { id: '', change: vi.fn(), close: vi.fn() }, inspectImage: vi.fn(), addContent: vi.fn() })}</>;
} }));
vi.mock('@signalsafe/content-editor-react/JsonTextEditor', () => ({ default: ({ ariaLabel, value, readOnly, onChange }: Readonly<{ ariaLabel: string; value: string; readOnly: boolean; onChange: (value: string) => void }>) => <><textarea aria-label={ariaLabel} value={value} readOnly={readOnly} /><button onClick={() => onChange('changed')}>Attempt source edit</button></> }));
const siteTheme = { themes: ['Sandstone'], theme: 'Sandstone', mode: 'light' as const, onThemeChange: vi.fn(), onModeChange: vi.fn() };
const speechGlobals = new Map(['SpeechSynthesisUtterance', 'speechSynthesis'].map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
afterEach(() => {
    cleanup();
    for (const [key, descriptor] of speechGlobals) {
        if (descriptor) Object.defineProperty(globalThis, key, descriptor);
        else Reflect.deleteProperty(globalThis, key);
    }
});

it('validates editor callbacks, projects changed titles and preserves unrelated slides', () => {
    render(<SlideGallery siteTheme={siteTheme} />);
    expect(authoring.validate(authoring.data)).toEqual({ success: true });
    expect(authoring.validate({ ...authoring.data, content: [{ type: 'Paragraph', props: { id: '', text: '' } }] })).toMatchObject({ success: false });
    const next = { ...authoring.data, root: { props: { title: 'Changed title' } } };
    act(() => authoring.onChange(next));
    expect(screen.getByRole('button', { name: '01 Changed title' })).toBeVisible();
    expect(screen.getByRole('button', { name: '02 Explain one idea' })).toBeVisible();
    expect(authoring.data).toEqual(next);
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(screen.getByRole('button', { name: '01 Build clear presentations' })).toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: 'Redo' }));
    expect(screen.getByRole('button', { name: '01 Changed title' })).toBeVisible();
    const json = screen.getByRole('textbox', { name: 'Slide content JSON' });
    expect(json).toHaveAttribute('readonly');
    fireEvent.click(screen.getByRole('button', { name: 'Attempt source edit' }));
    expect(authoring.data).toEqual(next);
    act(() => authoring.onCloseAdd());
    expect(authoring.addOpen).toBe(false);
});

it('accepts only valid transition and duration edits with stable per-slide identity', () => {
    render(<SlideGallery siteTheme={siteTheme} />);
    const transition = screen.getByRole('combobox', { name: 'Transition' });
    fireEvent.change(transition, { target: { value: 'zoom' } });
    expect(transition).toHaveValue('zoom');
    act(() => changeTransition('unsupported'));
    expect(transition).toHaveValue('zoom');
    const duration = screen.getByRole('spinbutton', { name: 'Duration (seconds)' });
    for (const value of ['', '0', '121']) {
        fireEvent.change(duration, { target: { value } });
        expect(duration).toHaveValue(12);
    }
    fireEvent.change(duration, { target: { value: '1.5' } });
    expect(duration).toHaveValue(1.5);
    fireEvent.click(screen.getByRole('button', { name: '02 Explain one idea' }));
    expect(duration).toHaveValue(12);
    expect(transition).toHaveValue('fade');
    fireEvent.click(screen.getByRole('button', { name: 'Play' }));
    expect(screen.getByRole('button', { name: 'Back to editing' })).toBeVisible();
});

it('adapts full and fixed canvas widths with and without a theme provider', () => {
    const view = render(<SlideGallery siteTheme={siteTheme} />);
    expect(authoring.previewViewport).toBe('full');
    act(() => authoring.onViewportChange?.('375'));
    view.unmount();
    const themed = render(<CanvasThemeProvider><SlideGallery siteTheme={siteTheme} /></CanvasThemeProvider>);
    act(() => authoring.onViewportChange?.('375'));
    expect(authoring.previewViewport).toBe('375');
    act(() => authoring.onViewportChange?.('full'));
    expect(authoring.previewViewport).toBe('full');
    expect(authoring.viewport?.width('full')).toBeUndefined();
    expect(authoring.viewport?.width('430')).toBe(430);
    const changed = vi.fn();
    const control = authoring.viewport?.control('full', changed);
    themed.rerender(<>{control}</>);
    fireEvent.change(screen.getByRole('combobox', { name: 'Canvas width' }), { target: { value: '375' } });
    expect(changed).toHaveBeenCalledWith('375');
});

it('renders collection thumbnails and persists narration changes in presentation history', () => {
    vi.stubGlobal('SpeechSynthesisUtterance', class { text = ''; });
    vi.stubGlobal('speechSynthesis', { getVoices: () => [], addEventListener: vi.fn(), removeEventListener: vi.fn(), cancel: vi.fn() });
    render(<SlideGallery siteTheme={siteTheme} />);
    fireEvent.click(screen.getByRole('button', { name: 'Slide overview' }));
    expect(screen.getAllByRole('heading', { name: 'Build clear presentations' }).length).toBeGreaterThan(0);
    const enabled = screen.getByRole('checkbox', { name: 'Narration enabled' });
    fireEvent.click(enabled);
    expect(enabled).toBeChecked();
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(enabled).not.toBeChecked();
    const image = contentBlockSchema.parse({ type: 'Image', props: { id: 'silent-image', src: '/sample.svg', alt: 'Silent image', alignment: 'center', caption: '', size: 'medium' } });
    act(() => authoring.onChange({ ...authoring.data, content: [image] }));
    expect(screen.getByLabelText('Current narration')).toHaveTextContent('No narration playing.');
});
