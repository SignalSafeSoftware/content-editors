import { StrictMode } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import {
    ContentEditor, useContentSelector, useGetContentEditor, type CanvasConfig, type CanvasData,
} from '@signalsafe/content-editor-react/ContentEditor';

afterEach(cleanup);

type Blocks = { Title: { text: string } };
type Root = { title: string };
type Page = CanvasData<Blocks, Root>;

it('migrates extension title reads across controlled replacements and rejected edits', () => {
    const report = vi.fn();
    function Title() {
        const title = useContentSelector<string, Page>(state => state.data.root.props?.title ?? '');
        const read = useGetContentEditor<Page>();
        return <button type="button" onClick={() => {
            const {data, change} = read();
            report(data.root.props?.title);
            change({...data, root: {props: {title: 'Proposed'}}});
        }}>{title}</button>;
    }
    const config: CanvasConfig<Blocks, Root> = {components: {Title: {render: Title}}};
    const onChange = vi.fn();
    const onSelect = vi.fn();
    const page = (title: string): Page => ({
        root: {props: {title}},
        content: [{type: 'Title', props: {id: 'same', text: 'Preserved'}}],
    });
    const first = page('First');
    const second = page('Second');
    const canvas = (data: Page, rejectionRevision = 0) => (
        <ContentEditor data={data} config={config} selectedId="same" onSelect={onSelect}
            onChange={onChange} rejectionRevision={rejectionRevision} />
    );
    const view = render(canvas(first), {wrapper: StrictMode});
    const title = screen.getByRole('button', {name: 'First'});
    view.rerender(canvas(second));
    expect(title).toHaveAccessibleName('Second');
    fireEvent.click(title);
    expect(report).toHaveBeenCalledExactlyOnceWith('Second');
    expect(onChange).toHaveBeenCalledExactlyOnceWith(page('Proposed'));
    expect(title).toHaveAccessibleName('Proposed');
    view.rerender(canvas(second, 1));
    expect(title).toHaveAccessibleName('Second');
    expect(second).toEqual(page('Second'));
    expect(onChange).toHaveBeenCalledTimes(1);
});
