import { SpacingEditor } from "./SpacingEditor";
import { appearanceProperties } from "./slideAppearance";
import type { PuckSlideContentInput } from "./contracts/types.gen";
import { useId } from "react";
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
}: Readonly<{
    block: PuckSlideContentInput["content"][number];
    onChange: (patch: Readonly<Record<string, BootstrapPropertyValue>>) => void;
}>) {
    const id = useId();
    const change = (name: string, value: BootstrapPropertyValue) =>
        onChange({ [name]: value });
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
            {definition.properties.map((field) => {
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
                                <option value="">Default</option>
                                {field.options?.map((option) => (
                                    <option
                                        key={option.value}
                                        value={option.value}
                                    >
                                        {option.label}
                                    </option>
                                ))}
                            </Form.Select>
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
