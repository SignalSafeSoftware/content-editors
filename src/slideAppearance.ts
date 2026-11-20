import type { CSSProperties } from "react";
import type { BootstrapProps } from "./contracts/types.gen";
import type { BootstrapPropertyDefinition } from "./bootstrapRegistry";

const choices = (values: readonly string[]) =>
    values.map((value) => ({ label: value, value }));
const select = (
    name: string,
    label: string,
    values: readonly string[],
): BootstrapPropertyDefinition => ({
    name,
    label,
    kind: "select",
    options: choices(values),
});
export const appearanceProperties: readonly BootstrapPropertyDefinition[] = [
    select("background", "Background", [
        "primary",
        "secondary",
        "success",
        "danger",
        "warning",
        "info",
        "light",
        "dark",
        "body",
        "transparent",
    ]),
    ...["margin", "padding"].flatMap((prefix) =>
        ["Top", "Bottom", "Start", "End"].map((side) => ({
            name: `${prefix}${side}`,
            label: `${prefix === "margin" ? "Margin" : "Padding"} ${side.toLowerCase()}`,
            kind: "number" as const,
            min: 0,
            max: 5,
            step: 1,
        })),
    ),
    select("textColor", "Text color", [
        "primary",
        "secondary",
        "success",
        "danger",
        "warning",
        "info",
        "light",
        "dark",
        "body",
        "muted",
        "white",
    ]),
    {
        name: "fontSize",
        label: "Font size",
        kind: "number",
        min: 1,
        max: 6,
        step: 1,
    },
    {
        name: "displayHeading",
        label: "Display heading size",
        kind: "number",
        min: 1,
        max: 6,
        step: 1,
    },
    select("fontWeight", "Font weight", [
        "light",
        "normal",
        "medium",
        "semibold",
        "bold",
    ]),
    select("lineHeight", "Line height", ["1", "sm", "base", "lg"]),
    select("textTransform", "Text transform", [
        "lowercase",
        "uppercase",
        "capitalize",
    ]),
    select("textWrap", "Text wrapping", ["wrap", "nowrap", "break"]),
    select("border", "Border sides", [
        "all",
        "top",
        "bottom",
        "start",
        "end",
        "none",
    ]),
    select("borderColor", "Border color", [
        "primary",
        "secondary",
        "success",
        "danger",
        "warning",
        "info",
        "light",
        "dark",
    ]),
    {
        name: "borderWidth",
        label: "Border width",
        kind: "number",
        min: 1,
        max: 5,
        step: 1,
    },
    select("rounded", "Rounded corners", [
        "0",
        "1",
        "2",
        "3",
        "4",
        "5",
        "circle",
        "pill",
    ]),
    select("shadow", "Shadow", ["none", "sm", "normal", "lg"]),
    select("widthValue", "Width (%)", ["auto", "25", "50", "75", "100"]),
    select("heightValue", "Height (%)", ["auto", "25", "50", "75", "100"]),
    select("verticalAlign", "Inline vertical alignment", [
        "baseline",
        "top",
        "middle",
        "bottom",
    ]),
];
export function slideAppearance(
    props: Partial<Omit<BootstrapProps, "alignment">>,
): string {
    const classes: string[] = [];
    for (const [prefix, short] of [
        ["margin", "m"],
        ["padding", "p"],
    ] as const) {
        for (const [side, suffix] of [
            ["Top", "t"],
            ["Bottom", "b"],
            ["Start", "s"],
            ["End", "e"],
        ] as const) {
            const value = props[`${prefix}${side}`];
            if (typeof value === "number")
                classes.push(`${short}${suffix}-${value}`);
            else if (typeof value === "string")
                classes.push(`lesson-custom-${short}${suffix}`);
        }
    }
    for (const [key, prefix] of [
        ["background", "bg"],
        ["textColor", "text"],
        ["fontSize", "fs"],
        ["fontWeight", "fw"],
        ["lineHeight", "lh"],
        ["textTransform", "text"],
        ["textWrap", "text"],
        ["borderColor", "border"],
        ["borderWidth", "border"],
        ["rounded", "rounded"],
        ["widthValue", "w"],
        ["heightValue", "h"],
        ["verticalAlign", "align"],
        ["displayHeading", "display"],
    ] as const) {
        if (props[key] != null) classes.push(`${prefix}-${props[key]}`);
    }
    if (props.border)
        classes.push(
            props.border === "all"
                ? "border"
                : props.border === "none"
                  ? "border-0"
                  : `border-${props.border}`,
        );
    if (props.shadow)
        classes.push(
            props.shadow === "normal" ? "shadow" : `shadow-${props.shadow}`,
        );
    return classes.join(" ");
}

export function spacingStyles(
    props: Partial<Omit<BootstrapProps, "alignment">>,
): CSSProperties & Record<`--lesson-${string}`, string | number | undefined> {
    const style: CSSProperties &
        Record<`--lesson-${string}`, string | number | undefined> = {};
    for (const kind of ["margin", "padding"] as const) {
        for (const [side, cssSide] of [
            ["Top", "Top"],
            ["End", "InlineEnd"],
            ["Bottom", "Bottom"],
            ["Start", "InlineStart"],
        ] as const) {
            const value = props[`${kind}${side}`];
            if (typeof value === "string") {
                style[`${kind}${cssSide}`] = value;
                style[`--lesson-${kind}${side}`] = value;
            }
        }
    }
    return style;
}

export function headingAppearance(
    props: Partial<Omit<BootstrapProps, "alignment">>,
): string {
    return slideAppearance({
        fontSize: props.fontSize,
        fontWeight: props.fontWeight,
        lineHeight: props.lineHeight,
        displayHeading: props.displayHeading,
    });
}
