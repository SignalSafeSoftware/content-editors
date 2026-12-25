import type { CanvasConfig as Config, CanvasField as Field } from '../canvas/ContentEditor';

type PropertyFields = Readonly<Record<string, Field | undefined>>;
type PendingValue = Readonly<{
    value: unknown;
    path: string;
    fields: PropertyFields;
    propsRoot?: boolean;
    leaving?: boolean;
    entering?: boolean;
}>;

function isObject(value: unknown): value is Record<string, unknown> {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function assertDenseArray(value: unknown, path: string): asserts value is unknown[] {
    if (!Array.isArray(value)) {
        throw new TypeError(`Invalid content editor data at ${path}: expected an array.`);
    }
    const keys = Object.keys(value);
    if (
        keys.length !== value.length ||
        keys.some(key =>
            !Number.isInteger(Number(key)) ||
            String(Number(key)) !== key ||
            Number(key) < 0 ||
            Number(key) >= value.length
        )
    ) {
        throw new TypeError(`Invalid content editor data at ${path}: expected a dense array without named properties.`);
    }
}

/** Reject ambiguous property mappings before projecting configured slots. */
export function assertContentEditorInput(data: unknown, config: Config): void {
    const ancestors = new Set<object>();
    const pending: PendingValue[] = [];
    function addNode(value: unknown, path: string, root = false) {
        if (!isObject(value) || (value.props !== undefined && !isObject(value.props))) {
            throw new TypeError(`Invalid content editor data at ${path}: expected a component with object properties.`);
        }
        if (!root && ((value.type !== undefined && typeof value.type !== 'string') || !isObject(value.props) || typeof value.props.id !== 'string')) {
            throw new TypeError(`Invalid content editor data at ${path}: expected a component type and identifier.`);
        }
        const definition = root ? config.root : config.components[String(value.type)];
        for (const key of ['resolvePermissions', 'resolveFields', 'resolveData'] as const) {
            if (definition && key in definition && typeof definition[key] !== 'function') {
                throw new TypeError('Dynamic canvas resolvers must be functions.');
            }
        }
        const fields = definition?.fields ?? {};
        // Missing top-level slots are still materialized by renderers.
        for (const [key, field] of Object.entries(fields)) {
            if (field?.type === 'slot') {
                assertLiteralKey(key, false, true, `${path}.props[${JSON.stringify(key)}]`);
            }
        }
        // Keep the original identity on the cycle stack even when applying defaults.
        if (ancestors.has(value)) throw new TypeError(`Invalid content editor data at ${path}: circular mapping.`);
        const props = { ...definition?.defaultProps, ...(value.props ?? value) };
        pending.push(
            { value, path, fields, leaving: true },
            { value: props, path: `${path}.props`, fields, propsRoot: true },
            { value, path, fields, entering: true },
        );
    }
    function addNodes(value: unknown, path: string) {
        assertDenseArray(value, path);
        for (const [index, node] of Object.entries(value)) addNode(node, `${path}[${index}]`);
    }
    if (!isObject(data)) throw new TypeError('Invalid content editor data: expected a document.');
    addNode(data.root, 'data.root', true);
    addNodes(data.content, 'data.content');
    if (data.zones !== undefined) {
        if (!isObject(data.zones)) throw new TypeError('Invalid content editor data at data.zones: expected a zone mapping.');
        for (const [zone, nodes] of Object.entries(data.zones)) addNodes(nodes, `data.zones[${JSON.stringify(zone)}]`);
    }
    for (let next = pending.pop(); next; next = pending.pop()) {
        visitPropertyValue(next, ancestors, pending, addNodes);
    }
}

function nestedFields(child: unknown, field: Field | undefined, inherited: PropertyFields): PropertyFields {
    if (Array.isArray(child)) return field?.type === 'array' ? field.arrayFields : {};
    return field?.type === 'object' ? field.objectFields : inherited;
}

function assertLiteralKey(key: string, array: boolean, propsRoot: boolean | undefined, path: string) {
    const numericKey = !Number.isNaN(Number(key));
    if (!array && (key.includes('.') || (numericKey && (!propsRoot || String(Number(key)) !== key)))) {
        throw new TypeError(`Invalid content editor data at ${path}: expected a literal, nonnumeric object key.`);
    }
}

type AddNodes = (value: unknown, path: string) => void;

function visitPropertyChildren(next: PendingValue, value: object, array: boolean, pending: PendingValue[], addNodes: AddNodes) {
    // Check both the stored object and every configured slot even if a React-like
    // marker would make a consumer treat this subtree as opaque.
    const fields = next.fields;
    const opaque = !next.propsRoot && '$$typeof' in value && Object.keys(fields).length > 0;
    for (const key of Object.keys(value)) {
        const childPath = `${next.path}[${JSON.stringify(key)}]`;
        assertLiteralKey(key, array, next.propsRoot, childPath);
        const child: unknown = Reflect.get(value, key);
        const field = array ? undefined : fields[key];
        if (opaque) pending.push({ value: child, path: childPath, fields: {} });
        if (field?.type === 'slot') {
            if (child != null) addNodes(child, childPath);
            continue;
        }
        pending.push({ value: child, path: childPath, fields: nestedFields(child, field, fields) });
    }
}

function visitPropertyValue(next: PendingValue, ancestors: Set<object>, pending: PendingValue[], addNodes: AddNodes) {
    const {value, path} = next;
    if (value === null || typeof value !== 'object') return;
    if (next.entering) { ancestors.add(value); return; }
    if (next.leaving) {
        ancestors.delete(value);
        return;
    }
    const array = Array.isArray(value);
    if (!array && Object.prototype.toString.call(value) !== '[object Object]') return;
    if (ancestors.has(value)) throw new TypeError(`Invalid content editor data at ${path}: circular mapping.`);
    if (array) assertDenseArray(value, path);
    ancestors.add(value);
    pending.push({...next, leaving: true});
    visitPropertyChildren(next, value, array, pending, addNodes);
}
