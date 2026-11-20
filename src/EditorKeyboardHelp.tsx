import { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';

export function EditorKeyboardHelp() {
    const [open, setOpen] = useState(false);
    return (
        <>
            <Button
                size="sm"
                variant="outline-secondary"
                onClick={() => setOpen(true)}
                aria-label="Keyboard shortcuts"
                title="Keyboard shortcuts"
            >
                <i className="bi bi-keyboard" aria-hidden="true" />
            </Button>
            <Modal
                show={open}
                onHide={() => setOpen(false)}
                aria-labelledby="lesson-keyboard-title"
                centered
            >
                <Modal.Header closeButton>
                    <Modal.Title id="lesson-keyboard-title">Keyboard shortcuts</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <p>When a component is focused in the outline or canvas:</p>
                    <dl>
                        <dt>↑ / ↓ · Home / End</dt>
                        <dd>Select the previous, next, first or last component.</dd>
                        <dt>← / Escape</dt>
                        <dd>Select its parent, or return to slide properties.</dd>
                        <dt>Enter / F2</dt>
                        <dd>Edit text, open image controls, or focus the component properties.</dd>
                        <dt>Delete / Backspace</dt>
                        <dd>Remove the selected component. Undo restores it.</dd>
                        <dt>Ctrl / ⌘ + D</dt>
                        <dd>Duplicate the focused component.</dd>
                        <dt>Alt + ↑ / ↓ on a drag handle</dt>
                        <dd>Reorder within the same container.</dd>
                        <dt>← / → on a column divider</dt>
                        <dd>Resize adjacent columns by one Bootstrap grid unit.</dd>
                    </dl>
                    <p>
                        Text and form fields keep their normal editing keys. Escape exits inline
                        editing and returns focus to the component.
                    </p>
                </Modal.Body>
                <Modal.Footer>
                    <Button onClick={() => setOpen(false)}>Close</Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}
