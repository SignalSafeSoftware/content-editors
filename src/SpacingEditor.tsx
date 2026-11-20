import { useId, useState } from "react";
import { Form } from "react-bootstrap";
import {
    bootstrapPropertyValue,
    type BootstrapPropertyValue,
} from "./bootstrapRegistry";
import {
    formatSpacing,
    parseSpacing,
    type SpacingKind,
} from "./spacingShorthand";

function SpacingField({
    kind,
    value,
    onChange,
}: Readonly<{
    kind: SpacingKind;
    value: string;
    onChange: (patch: Readonly<Record<string, BootstrapPropertyValue>>) => void;
}>) {
    const id = useId();
    const [draft, setDraft] = useState<{
        source: string;
        text: string;
        error: string;
    } | null>(null);
    const current = draft?.source === value ? draft : null;
    const commit = () => {
        if (!current || current.text === value) {
            setDraft(null);
            return;
        }
        const parsed = parseSpacing(current?.text ?? value, kind);
        if (!parsed.success)
            setDraft({
                source: value,
                text: current?.text ?? value,
                error: parsed.error,
            });
        else {
            onChange(parsed.patch);
            setDraft(null);
        }
    };
    return (
        <Form.Group controlId={id} className="mb-2">
            <Form.Label>{kind === "margin" ? "Margin" : "Padding"}</Form.Label>
            <Form.Control
                type="text"
                value={current?.text ?? value}
                placeholder="Default"
                aria-describedby={current?.error ? `${id}-error` : undefined}
                aria-invalid={Boolean(current?.error)}
                isInvalid={Boolean(current?.error)}
                onChange={(event) =>
                    setDraft({
                        source: value,
                        text: event.currentTarget.value,
                        error: "",
                    })
                }
                onBlur={commit}
                onKeyDown={(event) => {
                    if (event.key === "Enter") {
                        event.preventDefault();
                        event.stopPropagation();
                        commit();
                    }
                    if (event.key === "Escape") {
                        event.preventDefault();
                        event.stopPropagation();
                        setDraft(null);
                    }
                }}
            />
            <Form.Control.Feedback type="invalid" id={`${id}-error`}>
                {current?.error}
            </Form.Control.Feedback>
        </Form.Group>
    );
}
export function SpacingEditor({
    block,
    onChange,
}: Readonly<{
    block: { props: { id: string } };
    onChange: (patch: Readonly<Record<string, BootstrapPropertyValue>>) => void;
}>) {
    return (
        <>
            {(["margin", "padding"] as const).map((kind) => (
                <SpacingField
                    key={`${block.props.id}-${kind}`}
                    kind={kind}
                    value={formatSpacing(
                        ["Top", "End", "Bottom", "Start"].map((side) =>
                            bootstrapPropertyValue(block, `${kind}${side}`),
                        ),
                    )}
                    onChange={onChange}
                />
            ))}
        </>
    );
}
