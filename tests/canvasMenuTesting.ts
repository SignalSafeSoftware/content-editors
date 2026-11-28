import { fireEvent, screen, within } from '@testing-library/react';
export function chooseCanvasWidth(label: string) {
    const editing = screen.queryByRole('button', {name: 'Back to editing', exact: true}) === null;
    if (editing) fireEvent.click(screen.getByRole('tab', {name: 'Settings', exact: true}));
    const field = screen.getByRole('combobox', {name: 'Canvas width', exact: true});
    const option = within(field).getByRole('option', {name: label, exact: true});
    fireEvent.change(field, {target: {value: option.getAttribute('value')}});
    if (editing) fireEvent.click(screen.getByRole('tab', {name: 'Canvas', exact: true}));
}
