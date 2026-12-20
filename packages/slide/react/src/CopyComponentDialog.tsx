import { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';


export function CopyComponentDialog({
    slides,
    sourceId,
    onClose,
    onCopy,
    canCreate = true,
}: Readonly<{
    slides: readonly Readonly<{ id: string; title: string }>[];
    sourceId: string;
    canCreate?: boolean;
    onClose: () => void;
    onCopy: (targetId: string) => string | undefined;
}>) {
    const [target, setTarget] = useState(slides.find((item) => item.id !== sourceId)?.id ?? '');
    const [error, setError] = useState('');
    return (
        <Modal show onHide={onClose} aria-labelledby="copy-component-title" centered>
            <Modal.Header closeButton>
                <Modal.Title id="copy-component-title">Copy component to slide</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <p>
                    The original stays in place. Nested content and appearance are copied with new
                    identities.
                </p>
                <label className="d-block">
                    Destination slide{' '}
                    <select
                        className="form-select mt-1"
                        value={target}
                        onChange={(event) => {
                            setTarget(event.target.value);
                            setError('');
                        }}
                    >
                        <option value="" disabled={!canCreate}>
                            New slide
                        </option>
                        {slides
                            .filter((slide) => slide.id !== sourceId)
                            .map((slide) => (
                                <option key={slide.id} value={slide.id}>
                                    {slide.title}
                                </option>
                            ))}
                    </select>
                </label>
                {error && (
                    <p role="alert" className="text-danger mt-3">
                        {error}
                    </p>
                )}
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onClose}>
                    Cancel
                </Button>
                <Button
                    onClick={() => {
                        const message = onCopy(target);
                        if (message) setError(message);
                        else onClose();
                    }}
                >
                    Copy component
                </Button>
            </Modal.Footer>
        </Modal>
    );
}
