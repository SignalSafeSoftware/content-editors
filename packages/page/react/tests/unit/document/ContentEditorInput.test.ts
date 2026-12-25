import type { CanvasConfig as Config } from '../../../src/editor/canvas/ContentEditor';
import { createElement } from 'react';
import { expect, it } from 'vitest';
import { assertContentEditorInput } from "../../../src/editor/canvas/contentEditorInput";
const config: Config = {components:{}};

it.each(['2', '02', '2e1', '0x10', 'Infinity', '', ' ', 'items.2', 'a.4294967294', '4294967294', '4.294967294e9'])('rejects the ambiguous object mapping key %j', key => {
    expect(() => assertContentEditorInput({ root: { props: { metadata: { [key]: 'stored value' } } }, content: [] },config))
        .toThrow('expected a literal, nonnumeric object key');
});

it('accepts nested dense arrays, literal names and scalar numeric text without changing the input', () => {
    const shared = Object.freeze({ text: '2e1', label: 'items.2', empty: null });
    const data = Object.freeze({ root: { props: { metadata: shared, second: shared, items: [{ text: 'First', rows: [[1, 2], []] }] } }, content: [] });
    const before = JSON.stringify(data);
    expect(assertContentEditorInput(data,config)).toBeUndefined();
    expect(JSON.stringify(data)).toBe(before);
    expect(data.root.props.metadata).toBe(shared);
});

it('rejects sparse and named-property arrays by their own keys', () => {
    const sparse = new Array(3);
    sparse[1] = 'Middle';
    const named = Object.assign(['First'], { label: 'Metadata' });
    const fractional = Object.assign(new Array(2), { 0: 'First', '0.5': 'Fractional' });
    const oversizedSparse = new Array(4_294_967_295);
    for (const items of [sparse, named, fractional, oversizedSparse]) {
        expect(() => assertContentEditorInput({root:{props:{items}},content:[]},config)).toThrow('expected a dense array without named properties');
    }
});

it('rejects a circular mapping with a stable path while allowing repeated references', () => {
    const value: { child?: unknown } = {};
    value.child = value;
    expect(() => assertContentEditorInput({ root:{props:{value}},content:[] },config)).toThrow('Invalid content editor data at data.root.props["value"]["child"]: circular mapping.');
});

it('preserves leaves that the engine treats as atomic values', () => {
    expect(() => assertContentEditorInput({root:{props:{date: new Date('2026-01-01'), empty: undefined, enabled: false}},content:[]},config)).not.toThrow();
});

it('preserves opaque zone identifiers and literal brackets without treating them as field paths', () => {
    const node={type:'Card',props:{id:'component.[2]', 'bracket[key]':'Value'}};
    expect(() => assertContentEditorInput({root:{},content:[node],zones:{'owner.[2]:zone':[node], '2':[]}, metadata:{'2':'Opaque'}},config)).not.toThrow();
});

it.each([null, {root:[],content:[]}, {root:{props:[]},content:[]}, {root:{},content:{}}, {root:{},content:[null]}, {root:{},content:[],zones:[]}, {root:{},content:[],zones:{zone:{}}}])('rejects malformed engine collections before interpreting them', data => {
    expect(() => assertContentEditorInput(data,config)).toThrow(TypeError);
});

it('accepts canonical numeric properties only at actual component property roots', () => {
    const slotConfig: Config = {
        root: { fields: { group: { type: 'object', objectFields: { items: { type: 'array', arrayFields: { children: { type: 'slot' } } } } } } },
        components: { Item: { fields: { '1': { type: 'text' } }, render: () => createElement('div') } },
    };
    const child = { type: 'Item', props: { id: 'child', '1': 'Child field' } };
    const data = { root: { props: { '1': 'Root field', group: { items: [{ children: [child] }] } } }, content: [child] };
    expect(() => assertContentEditorInput(data, slotConfig)).not.toThrow();
    expect(() => assertContentEditorInput({ root: { props: { metadata: child } }, content: [] }, slotConfig)).toThrow('expected a literal, nonnumeric object key');
    for (const key of ['01', '1e1', '0x10', ' ']) {
        expect(() => assertContentEditorInput({ root: { props: { [key]: 'Field' } }, content: [] }, slotConfig)).toThrow('expected a literal, nonnumeric object key');
    }
});

it('checks root fields when the document omits the props container', () => {
    const data = { root: { metadata: { 'item.name': 'Title' } }, content: [] };
    expect(() => assertContentEditorInput(data, config)).toThrow('expected a literal, nonnumeric object key');
});

it('checks implicit slot names at the root and on each rendered component', () => {
    const fields = { 'part.name': { type: 'slot' } } as const;
    const card = { type: 'Card', props: { id: 'card' } };
    const data = { root: { props: {} }, content: [card] };
    const withSlot: Config = { components: { Card: { fields, render: () => createElement('div') } } };
    expect(() => assertContentEditorInput(data, withSlot)).toThrow('data.content[0].props["part.name"]');
    const rootSlot: Config = { root: { fields }, components: {} };
    expect(() => assertContentEditorInput({ root: {}, content: [] }, rootSlot)).toThrow('data.root.props["part.name"]');
    const props = Object.defineProperty({}, 'part.name', { value: [] });
    expect(() => assertContentEditorInput({ root: { props }, content: [] }, rootSlot)).toThrow('data.root.props["part.name"]');
    expect(() => assertContentEditorInput({ ...data, content: [] }, withSlot)).not.toThrow();
});

it('keeps nested React-like values under ordinary object rules when Puck skips slot mapping', () => {
    const slotConfig: Config = {
        root: { fields: { group: { type: 'object', objectFields: { items: { type: 'slot' } } } } },
        components: {},
    };
    const items = [{ type: 'Card', props: { id: 'card', '1': 'Label' } }];
    const data = (group: object) => ({ root: { props: { group } }, content: [] });
    expect(() => assertContentEditorInput(data({ items }), slotConfig)).not.toThrow();
    expect(() => assertContentEditorInput(data({ $$typeof: 'custom', items }), slotConfig))
        .toThrow('expected a literal, nonnumeric object key');
});

it('checks extension slots in effective root defaults and respects explicit overrides', () => {
    const withDefaults: Config = {
        root: {
            fields: { sections: { type: 'slot' } },
            defaultProps: { sections: [{ type: 'Card', props: { id: 'card', metadata: { '1': 'Title' } } }] },
        },
        components: { Card: { render: () => createElement('div') } },
    };
    const data = { root: { props: { title: 'Page' } }, content: [] };
    expect(() => assertContentEditorInput(data, withDefaults)).toThrow('expected a literal, nonnumeric object key');
    const override = { root: { props: { sections: [] } }, content: [] };
    expect(() => assertContentEditorInput(override, withDefaults)).not.toThrow();
});

it('checks component identity, defaults, cyclic slots and invalid dynamic permissions before render', () => {
    const card = { type:'Card',props:{id:'card'} };
    const data = {root:{},content:[card]};
    const invalid = (item: unknown) => expect(() => assertContentEditorInput({ ...data, content:[item] },config)).toThrow('expected a component type and identifier');
    invalid({}); invalid({type:1,props:{id:'test'}}); invalid({type:'Card'}); invalid({type:'Card',props:{}});
    const definition = {render:()=>null,defaultProps:{ metadata:{'1':'unsafe'} }};
    expect(() => assertContentEditorInput(data,{components:{Card:definition}})).toThrow('expected a literal, nonnumeric object key');
    const cycle = {render:()=>null, fields:{body:{type:'slot' as const}},defaultProps:{body:[card]}};
    expect(() => assertContentEditorInput(data,{components:{Card:cycle}})).toThrow('circular mapping');
    const dynamic = {render:()=>null,resolvePermissions:()=>({drag:false})};
    expect(() => assertContentEditorInput(data,{components:{Card:dynamic}})).not.toThrow();
    for (const key of ['resolveData','resolvePermissions','resolveFields']) {
        const invalidResolver = { ...dynamic, [key]: true };
        expect(() => assertContentEditorInput(data,{components:{Card:invalidResolver}})).toThrow('Dynamic canvas resolvers');
    }
});

it('validates slots in React-like array rows and accepts empty optional slots', () => {
    const fields = { groups:{type:'array' as const,arrayFields:{items:{type:'slot' as const}}} };
    const slotConfig: Config = {root:{fields},components:{}};
    const data = (items:unknown) => ({root:{props:{groups:[{ $$typeof:'custom',items },{items:null}]}},content:[]});
    expect(() => assertContentEditorInput(data([{}]),slotConfig)).toThrow('expected a component type and identifier');
    expect(() => assertContentEditorInput(data(null),slotConfig)).not.toThrow();
    expect(() => assertContentEditorInput(data([]),slotConfig)).not.toThrow();
});
