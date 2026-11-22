import type { PuckSlideData } from './slideCanvasTypes';

type Block = PuckSlideData['content'][number];
const COLUMN_LAYOUTS = [
    { label: 'Equal columns', widths: [6, 6] },
    { label: 'Wide left', widths: [8, 4] },
    { label: 'Wide right', widths: [4, 8] },
    { label: 'Three equal columns', widths: [4, 4, 4] },
] as const;
export function LayoutPresets({
    selected,
    data,
    onChange,
}: Readonly<{
    selected: Block;
    data: PuckSlideData;
    onChange: (data: PuckSlideData, label?: string) => void;
}>) {
    if (selected.type === 'Column')
        return (
            <label>
                Mobile layout{' '}
                <select
                    className="form-select"
                    value={
                        selected.props.mobileWidth === 12
                            ? 'stack'
                            : selected.props.mobileWidth === selected.props.width
                              ? 'keep'
                              : 'custom'
                    }
                    onChange={(event) => {
                        if (event.target.value === 'custom') return;
                        onChange(
                            {
                                ...data,
                                content: data.content.map((block) =>
                                    block === selected
                                        ? {
                                              ...selected,
                                              props: {
                                                  ...selected.props,
                                                  mobileWidth:
                                                      event.target.value === 'stack'
                                                          ? 12
                                                          : selected.props.width,
                                              },
                                          }
                                        : block
                                ),
                            },
                            'Mobile layout changed'
                        );
                    }}
                >
                    <option value="stack">Stack full width</option>
                    <option value="keep">Use desktop width</option>
                    <option value="custom" disabled>
                        Custom width below
                    </option>
                </select>
            </label>
        );
    if (selected.type !== 'Row') return null;
    const columns = data.content.filter(
        (block) => block.type === 'Column' && block.props.parentId === selected.props.id
    );
    const preset = COLUMN_LAYOUTS.findIndex(
        (layout) =>
            layout.widths.length === columns.length &&
            columns.every(
                (column, index) =>
                    column.type === 'Column' && column.props.width === layout.widths[index]
            )
    );
    return (
        <>
            <label>
                Column layout{' '}
                <select
                    className="form-select"
                    value={preset < 0 ? '' : String(preset)}
                    disabled={columns.length < 2}
                    onChange={(event) => {
                        const layout = COLUMN_LAYOUTS[Number(event.target.value)];
                        if (!layout || layout.widths.length !== columns.length) return;
                        onChange(
                            {
                                ...data,
                                content: data.content.map((block) => {
                                    const index = columns.indexOf(block);
                                    const width = layout.widths[index];
                                    return block.type === 'Column' && width !== undefined
                                        ? { ...block, props: { ...block.props, width } }
                                        : block;
                                }),
                            },
                            'Column layout changed'
                        );
                    }}
                >
                    <option value="" disabled>
                        Custom widths
                    </option>
                    {COLUMN_LAYOUTS.map((layout, index) => (
                        <option
                            key={layout.label}
                            value={index}
                            disabled={layout.widths.length !== columns.length}
                        >
                            {layout.label}
                        </option>
                    ))}
                </select>
            </label>
            <button
                type="button"
                className="btn btn-outline-primary"
                disabled={!columns.length}
                onClick={() =>
                    onChange(
                        {
                            ...data,
                            content: data.content.map((block) =>
                                block.type === 'Column' &&
                                block.props.parentId === selected.props.id
                                    ? { ...block, props: { ...block.props, mobileWidth: 12 } }
                                    : block
                            ),
                        },
                        'Columns stacked on mobile'
                    )
                }
            >
                Stack columns on mobile
            </button>
            <small className="text-muted">
                {columns.length
                    ? `${columns.length} columns · ${columns.reduce((total, column) => total + (column.type === 'Column' ? column.props.width : 0), 0)} of 12 desktop units. Columns exceeding 12 wrap to the next line.`
                    : 'Add columns to this row to arrange content side by side.'}
            </small>
        </>
    );
}
