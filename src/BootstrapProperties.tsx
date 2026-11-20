import { zPuckSlideContentInput } from "./contracts/zod.gen";
import { safeBootstrapUrl } from "./BootstrapInlineText";
import { SpacingEditor } from "./SpacingEditor";
import { appearanceProperties } from "./slideAppearance";
import type { PuckSlideContentInput } from "./contracts/types.gen";
import { useId, useState, useEffect } from "react";
import { Form } from "react-bootstrap";
import {
    bootstrapBlockDefinition,
    bootstrapPropertyValue,
    isBootstrapBlock,
    type BootstrapPropertyValue,
    type BootstrapPropertyDefinition,
} from "./bootstrapRegistry";

export function BootstrapProperties({
    block,
    onChange,
    blocks = [],
}: Readonly<{
    block: PuckSlideContentInput["content"][number];
    blocks?: readonly PuckSlideContentInput["content"][number][];
    onChange: (patch: Readonly<Record<string, BootstrapPropertyValue>>) => void;
}>) {
    const id = useId();
    const change = (name: string, value: BootstrapPropertyValue) =>
        onChange({ [name]: value });
    const acceptsValue = (name: string, value: BootstrapPropertyValue) =>
        zPuckSlideContentInput.safeParse({
            root: { props: { title: "", simulator: { visible: false, size: "medium", position: "right" } } },
            content: [{ ...block, props: { ...block.props, [name]: value } }],
        }).success;
    const definition = isBootstrapBlock(block)
        ? bootstrapBlockDefinition(block.type)
        : {
              label: block.type,
              properties: [
                  ...(block.type === "Image"
                      ? ([
                            {
                                name: "objectFit",
                                label: "Image fit",
                                kind: "select",
                                options: [
                                    "contain",
                                    "cover",
                                    "fill",
                                    "scale-down",
                                    "none",
                                ].map((value) => ({ label: value, value })),
                            },
                            {
                                name: "aspectRatio",
                                label: "Aspect ratio",
                                kind: "select",
                                options: ["1x1", "4x3", "16x9", "21x9"].map(
                                    (value) => ({ label: value, value }),
                                ),
                            },
                            {
                                name: "thumbnail",
                                label: "Thumbnail border",
                                kind: "boolean",
                            },
                        ] satisfies BootstrapPropertyDefinition[])
                      : block.type === "Row"
                        ? ([
                              {
                                  name: "justify",
                                  label: "Horizontal distribution",
                                  kind: "select",
                                  options: [
                                      "start",
                                      "center",
                                      "end",
                                      "between",
                                      "around",
                                      "evenly",
                                  ].map((value) => ({ label: value, value })),
                              },
                          ] satisfies BootstrapPropertyDefinition[])
                        : []),
                  ...appearanceProperties,
              ],
          };
    return (
        <section aria-label={`${definition.label} properties`}>
            <h3 className="h6">{definition.label} properties</h3>
            {block.type === "PracticeSelect" ? (
                <PracticeOptionsEditor
                    key={`${block.props.id}-options`}
                    options={block.props.options ?? []}
                    onChange={(options) =>
                        onChange({
                            options,
                            defaultValue: options.some(
                                (option) =>
                                    option.value === block.props.defaultValue,
                            )
                                ? (block.props.defaultValue ?? "")
                                : "",
                        })
                    }
                />
            ) : null}
            {block.type === "Button" || block.type === "DropdownItem" ? (
                <ActionEditor
                    key={block.props.id}
                    block={block}
                    blocks={blocks}
                    onChange={onChange}
                />
            ) : null}
            {definition.properties.map((field) => {
                if (
                    (block.type === "Button" ||
                        block.type === "DropdownItem") &&
                    [
                        "action",
                        "targetId",
                        "targetKey",
                        "href",
                        "newWindow",
                    ].includes(field.name)
                )
                    return null;
                if (block.type === "Container" && field.name === "fluid")
                    return (
                        <Form.Group
                            key="fluid"
                            controlId={`${id}-fluid`}
                            className="mb-2"
                        >
                            <Form.Label>Container width</Form.Label>
                            <Form.Select
                                value={
                                    block.props.fluid === true
                                        ? "fluid"
                                        : block.props.fluid || "fixed"
                                }
                                onChange={(event) =>
                                    change(
                                        "fluid",
                                        event.currentTarget.value === "fluid"
                                            ? true
                                            : event.currentTarget.value ===
                                                "fixed"
                                              ? false
                                              : event.currentTarget.value,
                                    )
                                }
                            >
                                <option value="fixed">Fixed</option>
                                <option value="fluid">Full width</option>
                                {["sm", "md", "lg", "xl", "xxl"].map(
                                    (value) => (
                                        <option key={value} value={value}>
                                            Full width below {value}
                                        </option>
                                    ),
                                )}
                            </Form.Select>
                        </Form.Group>
                    );

                if (field.name === "marginTop")
                    return (
                        <SpacingEditor
                            key={`${block.props.id}-spacing`}
                            block={block}
                            onChange={onChange}
                        />
                    );
                if (
                    /^(?:margin|padding)(?:Top|Bottom|Start|End)$/.test(
                        field.name,
                    )
                )
                    return null;
                const value = bootstrapPropertyValue(block, field.name);
                if (field.kind === "richText") return null;
                if (field.kind === "boolean")
                    return (
                        <Form.Check
                            key={field.name}
                            id={`${id}-${field.name}`}
                            className="mb-2"
                            label={field.label}
                            checked={value === true}
                            onChange={(event) =>
                                change(field.name, event.currentTarget.checked)
                            }
                        />
                    );
                return (
                    <Form.Group
                        key={field.name}
                        controlId={`${id}-${field.name}`}
                        className="mb-2"
                    >
                        <Form.Label>{field.label}</Form.Label>
                        {field.kind === "select" ? (
                            <Form.Select
                                value={value === null ? "" : String(value)}
                                onChange={(event) =>
                                    change(
                                        field.name,
                                        event.currentTarget.value || null,
                                    )
                                }
                            >
                                {acceptsValue(field.name, null) ? <option value="">Default</option> : null}
                                {field.options?.map((option) => (
                                    <option
                                        key={option.value}
                                        value={option.value}
                                    >
                                        {option.label}
                                    </option>
                                ))}
                            </Form.Select>
                        ) : field.kind === "text" ? (
                            <DraftTextProperty
                                key={`${block.props.id}-${field.name}`}
                                value={typeof value === "string" ? value : ""}
                                nullable={acceptsValue(field.name, null)}
                                accepts={(candidate) => acceptsValue(field.name, candidate)}
                                onCommit={(candidate) => change(field.name, candidate)}
                            />
                        ) : (
                            <Form.Control
                                type={
                                    field.kind === "number" ? "number" : "text"
                                }
                                value={
                                    typeof value === "boolean" || value === null
                                        ? ""
                                        : value
                                }
                                min={field.min}
                                max={field.max}
                                step={field.step}
                                onChange={(event) => {
                                    const raw = event.currentTarget.value;
                                    if (field.kind !== "number")
                                        change(field.name, raw);
                                    else if (raw === "")
                                        change(field.name, null);
                                    else if (Number.isFinite(Number(raw)))
                                        change(field.name, Number(raw));
                                }}
                            />
                        )}
                    </Form.Group>
                );
            })}
        </section>
    );
}

/** Keep incomplete units and URLs local until the author finishes the field. */
function DraftTextProperty({ value, nullable, accepts, onCommit }: Readonly<{
    value: string;
    nullable: boolean;
    accepts: (value: string | null) => boolean;
    onCommit: (value: string | null) => void;
}>) {
    const [draft, setDraft] = useState(value);
    const [invalid, setInvalid] = useState(false);
    useEffect(() => { setDraft(value); setInvalid(false); }, [value]);
    const commit = () => {
        const candidate = draft === "" && nullable ? null : draft;
        if (!accepts(candidate)) { setInvalid(true); return; }
        setInvalid(false);
        if (draft !== value) onCommit(candidate);
    };
    return <>
        <Form.Control
            value={draft}
            isInvalid={invalid}
            aria-invalid={invalid || undefined}
            onChange={(event) => { setDraft(event.currentTarget.value); setInvalid(false); }}
            onBlur={commit}
            onKeyDown={(event) => {
                if (event.key === "Enter") { event.preventDefault(); commit(); }
                if (event.key === "Escape") { setDraft(value); setInvalid(false); }
            }}
        />
        {invalid ? <Form.Control.Feedback type="invalid">Enter a valid value.</Form.Control.Feedback> : null}
    </>;
}

type PracticeOption = Readonly<{
    value: string;
    label: string;
    disabled?: boolean;
}>;
function PracticeOptionsEditor({
    options,
    onChange,
}: Readonly<{
    options: readonly PracticeOption[];
    onChange: (options: PracticeOption[]) => void;
}>) {
    const id = useId();
    const [draft, setDraft] = useState(options);
    useEffect(() => setDraft(options), [options]);
    const valid =
        draft.length <= 50 &&
        new Set(draft.map((option) => option.value)).size === draft.length;
    const changeOptions = (next: readonly PracticeOption[]) => setDraft(next);
    return (
        <fieldset className="mb-3">
            <legend className="h6">Choices</legend>
            {draft.map((option, index) => (
                <div key={index} className="border rounded p-2 mb-2">
                    <Form.Group controlId={`${id}-${index}-label`}>
                        <Form.Label>Choice {index + 1} label</Form.Label>
                        <Form.Control
                            value={option.label}
                            onChange={(event) =>
                                changeOptions(
                                    draft.map((entry, position) =>
                                        position === index
                                            ? {
                                                  ...entry,
                                                  label: event.currentTarget
                                                      .value,
                                              }
                                            : entry,
                                    ),
                                )
                            }
                        />
                    </Form.Group>
                    <Form.Group controlId={`${id}-${index}-value`}>
                        <Form.Label>Choice {index + 1} value</Form.Label>
                        <Form.Control
                            value={option.value}
                            onChange={(event) =>
                                changeOptions(
                                    draft.map((entry, position) =>
                                        position === index
                                            ? {
                                                  ...entry,
                                                  value: event.currentTarget
                                                      .value,
                                              }
                                            : entry,
                                    ),
                                )
                            }
                        />
                    </Form.Group>
                    <Form.Check
                        id={`${id}-${index}-disabled`}
                        label="Disabled"
                        checked={option.disabled ?? false}
                        onChange={(event) =>
                            changeOptions(
                                draft.map((entry, position) =>
                                    position === index
                                        ? {
                                              ...entry,
                                              disabled:
                                                  event.currentTarget.checked,
                                          }
                                        : entry,
                                ),
                            )
                        }
                    />
                    <button
                        type="button"
                        className="btn btn-outline-danger btn-sm"
                        onClick={() =>
                            changeOptions(
                                draft.filter(
                                    (_, position) => position !== index,
                                ),
                            )
                        }
                    >
                        Remove choice {index + 1}
                    </button>
                </div>
            ))}
            <button
                type="button"
                className="btn btn-primary btn-sm me-2"
                disabled={!valid}
                onClick={() => onChange([...draft])}
            >
                Apply choices
            </button>
            <button
                type="button"
                className="btn btn-outline-primary btn-sm"
                disabled={draft.length >= 50}
                onClick={() =>
                    changeOptions([
                        ...draft,
                        {
                            label: `Choice ${draft.length + 1}`,
                            value: `choice-${draft.length + 1}`,
                            disabled: false,
                        },
                    ])
                }
            >
                Add choice
            </button>
        </fieldset>
    );
}

function ActionEditor({
    block,
    blocks,
    onChange,
}: Readonly<{
    block: Extract<
        PuckSlideContentInput["content"][number],
        { type: "Button" | "DropdownItem" }
    >;
    blocks: readonly PuckSlideContentInput["content"][number][];
    onChange: (patch: Readonly<Record<string, BootstrapPropertyValue>>) => void;
}>) {
    const id = useId();
    const [action, setAction] = useState(block.props.action ?? "none");
    const [targetId, setTargetId] = useState(block.props.targetId ?? "");
    const [targetKey, setTargetKey] = useState(block.props.targetKey ?? "");
    const [href, setHref] = useState(block.props.href ?? "");
    const [newWindow, setNewWindow] = useState(block.props.newWindow ?? false);
    useEffect(() => {
        setAction(block.props.action ?? "none");
        setTargetId(block.props.targetId ?? "");
        setTargetKey(block.props.targetKey ?? "");
        setHref(block.props.href ?? "");
        setNewWindow(block.props.newWindow ?? false);
    }, [
        block.props.action,
        block.props.targetId,
        block.props.targetKey,
        block.props.href,
        block.props.newWindow,
    ]);
    const targets = blocks.filter((candidate) =>
        action === "select-tab"
            ? candidate.type === "Tabs"
            : ["Reveal", "Modal", "Offcanvas", "Toast"].includes(
                  candidate.type,
              ),
    );
    const tabs = blocks.filter(
        (candidate) =>
            candidate.type === "Tab" &&
            candidate.props.parentId === targetId &&
            !candidate.props.disabled,
    );
    const needsTarget = ["toggle", "show", "hide", "select-tab"].includes(
        action,
    );
    return (
        <fieldset className="border rounded p-2 mb-3">
            <legend className="h6">Button action</legend>
            <Form.Group controlId={`${id}-action`}>
                <Form.Label>Action</Form.Label>
                <Form.Select
                    value={action}
                    onChange={(event) => {
                        const value = event.currentTarget.value;
                        if (
                            value === "none" ||
                            value === "link" ||
                            value === "toggle" ||
                            value === "show" ||
                            value === "hide" ||
                            value === "select-tab" ||
                            value === "next-slide" ||
                            value === "previous-slide"
                        )
                            setAction(value);
                    }}
                >
                    {[
                        "none",
                        "link",
                        "toggle",
                        "show",
                        "hide",
                        "select-tab",
                        "next-slide",
                        "previous-slide",
                    ].map((value) => (
                        <option key={value} value={value}>
                            {value}
                        </option>
                    ))}
                </Form.Select>
            </Form.Group>
            {action === "link" ? (
                <>
                    <Form.Group controlId={`${id}-href`}>
                        <Form.Label>Link URL</Form.Label>
                        <Form.Control
                            value={href}
                            onChange={(event) =>
                                setHref(event.currentTarget.value)
                            }
                        />
                    </Form.Group>
                    <Form.Check
                        id={`${id}-window`}
                        label="Open in a new window"
                        checked={newWindow}
                        onChange={(event) =>
                            setNewWindow(event.currentTarget.checked)
                        }
                    />
                </>
            ) : null}
            {needsTarget ? (
                <Form.Group controlId={`${id}-target`}>
                    <Form.Label>Target component</Form.Label>
                    <Form.Select
                        value={targetId}
                        onChange={(event) => {
                            setTargetId(event.currentTarget.value);
                            setTargetKey("");
                        }}
                    >
                        <option value="">Choose a component</option>
                        {targets.map((candidate) => (
                            <option
                                key={candidate.props.id}
                                value={candidate.props.id}
                            >
                                {candidate.type} · {candidate.props.id}
                            </option>
                        ))}
                    </Form.Select>
                </Form.Group>
            ) : null}
            {action === "select-tab" ? (
                <Form.Group controlId={`${id}-tab`}>
                    <Form.Label>Target tab</Form.Label>
                    <Form.Select
                        value={targetKey}
                        onChange={(event) =>
                            setTargetKey(event.currentTarget.value)
                        }
                    >
                        <option value="">Choose a tab</option>
                        {tabs.map((candidate) =>
                            candidate.type === "Tab" ? (
                                <option
                                    key={candidate.props.id}
                                    value={candidate.props.eventKey}
                                >
                                    {candidate.props.title}
                                </option>
                            ) : null,
                        )}
                    </Form.Select>
                </Form.Group>
            ) : null}
            <button
                type="button"
                className="btn btn-primary btn-sm mt-2"
                disabled={
                    (needsTarget &&
                        !targets.some(
                            (target) => target.props.id === targetId,
                        )) ||
                    (action === "select-tab" &&
                        !tabs.some(
                            (tab) =>
                                tab.type === "Tab" &&
                                tab.props.eventKey === targetKey,
                        )) ||
                    (action === "link" && !safeBootstrapUrl(href))
                }
                onClick={() =>
                    onChange({
                        action,
                        targetId: needsTarget ? targetId : null,
                        targetKey: action === "select-tab" ? targetKey : null,
                        href: action === "link" ? href : null,
                        newWindow: action === "link" && newWindow,
                    })
                }
            >
                Apply action
            </button>
        </fieldset>
    );
}
