import { createContext, useContext, useId } from 'react';

type Path = readonly (string | number)[];
type NumberRule = { min: number; max: number; fallback: number; integer?: boolean };
const numberRules: Record<string, NumberRule> = {
    durationMs: { min: 1000, max: 120000, fallback: 16000, integer: true },
    atMs: { min: 0, max: 120000, fallback: 0, integer: true },
    gap: { min: 0, max: 5, fallback: 3, integer: true },
    width: { min: 1, max: 12, fallback: 6, integer: true },
    mobileWidth: { min: 1, max: 12, fallback: 12, integer: true },
    showAfterSeconds: { min: 0, max: 120, fallback: 6 },
    hideAfterSeconds: { min: 0, max: 120, fallback: 13 },
};
const cursorNumberRules: Record<string, NumberRule> = {
    durationMs: { min: 100, max: 120000, fallback: 1000, integer: true },
    rotationDegrees: { min: -180, max: 180, fallback: 0, integer: true },
};
function record(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}
export function atPath(value: unknown, path: Path): unknown {
    return path.reduce<unknown>(
        (node, key) => {
            if (Array.isArray(node) && typeof key === 'number') return node[key];
            if (record(node)) return node[key];
            return undefined;
        },
        value
    );
}
export function replacePath(value: unknown, path: Path, replacement: unknown): unknown {
    const [key, ...rest] = path;
    if (key === undefined) return replacement;
    if (Array.isArray(value) && typeof key === 'number')
        return value.map((item, index) =>
            index === key ? replacePath(item, rest, replacement) : item
        );
    if (record(value)) return { ...value, [key]: replacePath(value[key], rest, replacement) };
    return value;
}
function identity(value: unknown): unknown {
    if (!record(value)) return undefined;
    return value.id ?? (record(value.props) ? value.props.id : undefined);
}
function remapPath(source: unknown, target: unknown, path: Path): Path | null {
    if (!path.length) return [];
    const [key, ...rest] = path;
    if (key === undefined) return [];
    let mapped = key;
    if (typeof key === 'number' && Array.isArray(source) && Array.isArray(target)) {
        const id = identity(source[key]);
        const index = id === undefined ? key : target.findIndex((item) => identity(item) === id);
        if (index < 0 || index >= target.length) return null;
        mapped = index;
    }
    const next = atPath(target, [mapped]);
    if (next === undefined) return null;
    const tail = remapPath(atPath(source, [key]), next, rest);
    return tail ? [mapped, ...tail] : null;
}
/** Invalid numeric text stays in serialized JSON; safe values are used only to render. */
export function projectAuthoringNumbers(value: unknown) {
    const pending: { path: Path; raw: unknown }[] = [];
    function visit(node: unknown, path: Path): unknown {
        if (Array.isArray(node)) return node.map((item, index) => visit(item, [...path, index]));
        if (!record(node)) return node;
        const slidePath =
            path[0] === 'lesson' && path[1] === 'slides' && typeof path[2] === 'number';
        const eventPath =
            slidePath && path.length === 5 && path[3] === 'events' && typeof path[4] === 'number';
        const blockPropsPath =
            path.length === 5 &&
            path[0] === 'content' &&
            typeof path[1] === 'string' &&
            path[2] === 'content' &&
            typeof path[3] === 'number' &&
            path[4] === 'props';
        const allowed = (slidePath && path.length === 3) || eventPath || blockPropsPath;
        const cursorEvent = eventPath && node.command === 'cursor';
        return Object.fromEntries(
            Object.entries(node).map(([key, child]) => {
                const rule = (cursorEvent ? cursorNumberRules[key] : undefined) ?? numberRules[key];
                if (
                    allowed &&
                    rule &&
                    (typeof child !== 'number' ||
                        !Number.isFinite(child) ||
                        child < rule.min ||
                        child > rule.max ||
                        (rule.integer && !Number.isInteger(child)))
                ) {
                    pending.push({ path: [...path, key], raw: child });
                    return [key, rule.fallback];
                }
                return [key, visit(child, [...path, key])];
            })
        );
    }
    const projected = visit(value, []);
    return {
        projected,
        preserve(next: unknown) {
            return pending.reduce<unknown>((result, item) => {
                const path = remapPath(value, result, item.path);
                return path ? replacePath(result, path, item.raw) : result;
            }, next);
        },
    };
}
export const AuthoringNumbers = createContext<{
    value: unknown;
    change: (path: Path, value: string | number) => void;
} | null>(null);

export function AuthoringNumberField({
    path,
    label,
    value,
    onChange,
    scale = 1,
    min,
    max,
    step = 1,
    error,
}: Readonly<{
    path: Path;
    label: string;
    value: number;
    onChange: (value: number) => void;
    scale?: number;
    min: number;
    max: number;
    step?: number;
    error?: string;
}>) {
    const context = useContext(AuthoringNumbers);
    const id = useId();
    const raw = context ? atPath(context.value, path) : value * scale;
    let displayed = '';
    if (typeof raw === 'number') displayed = String(raw / scale);
    else if (typeof raw === 'string') displayed = raw;
    const number = Number(displayed);
    const invalid =
        !displayed.trim() ||
        !Number.isFinite(number) ||
        number < min ||
        number > max ||
        (step === 1 && !Number.isInteger(number));
    return (
        <label className="d-block">
            {label}
            <input
                className="form-control"
                type="number"
                min={min}
                max={max}
                step={step}
                value={displayed}
                aria-label={label}
                aria-invalid={invalid || Boolean(error)}
                aria-describedby={invalid || error ? id : undefined}
                onChange={(event) => {
                    const text = event.target.value;
                    const numeric = Number(text);
                    const valid =
                        text.trim() !== '' &&
                        Number.isFinite(numeric) &&
                        numeric >= min &&
                        numeric <= max &&
                        (step !== 1 || Number.isInteger(numeric));
                    if (context)
                        context.change(
                            path,
                            valid ? Math.round(numeric * scale * 1000) / 1000 : text
                        );
                    else if (valid) onChange(numeric);
                }}
            />
            {(invalid || error) && (
                <span id={id} role="alert" className="text-danger small">
                    {error ||
                        `Enter ${step === 1 ? 'a whole number' : 'a number'} from ${min} to ${max}.`}
                </span>
            )}
        </label>
    );
}
