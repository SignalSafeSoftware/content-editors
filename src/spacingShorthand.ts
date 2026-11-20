import type { BootstrapPropertyValue } from "./bootstrapRegistry";
export type SpacingKind = "margin" | "padding";
const SIDES = ["Top", "End", "Bottom", "Start"] as const;
const LENGTH = /^(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)(?:px|rem|em|%)(?![\s\S])/;
export function parseSpacing(
    text: string,
    kind: SpacingKind,
):
    | { success: true; patch: Readonly<Record<string, BootstrapPropertyValue>> }
    | { success: false; error: string } {
    const tokens = text.trim()
        ? text.includes(",")
            ? text.split(",").map((part) => part.trim())
            : text.trim().split(/\s+/)
        : ["default"];
    if (
        tokens.length > 4 ||
        tokens.some(
            (token) =>
                !/^[0-5]$/.test(token) &&
                token !== "default" &&
                !LENGTH.test(token),
        )
    )
        return {
            success: false,
            error: "Enter 1–4 values: Bootstrap levels 0–5, lengths in px/rem/em/%, or default.",
        };
    const [top = "default", end = top, bottom = top, start = end] = tokens;
    const values = [top, end, bottom, start];
    return {
        success: true,
        patch: Object.fromEntries(
            SIDES.map((side, index) => {
                const value = values[index] ?? "default";
                return [
                    `${kind}${side}`,
                    value === "default"
                        ? null
                        : /^[0-5]$/.test(value)
                          ? Number(value)
                          : value,
                ];
            }),
        ),
    };
}
export function formatSpacing(
    values: readonly BootstrapPropertyValue[],
): string {
    if (values.every((value) => value === null)) return "";
    const [top, end, bottom, start] = values.map((value) =>
        value === null ? "default" : String(value),
    );
    if (top === end && top === bottom && top === start) return top ?? "";
    if (top === bottom && end === start) return `${top}, ${end}`;
    if (end === start) return `${top}, ${end}, ${bottom}`;
    return `${top}, ${end}, ${bottom}, ${start}`;
}
