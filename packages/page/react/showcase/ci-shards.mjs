import assert from 'node:assert/strict';

// Rounded median seconds from Editor verification runs 9, 15 and 16. Normalize
// each shard by its median contrast duration relative to that run's median.
// Keep individual titles where timings differ from the file median by >= 4s.
// Renaming a test only changes its estimate. Discovery owns the inventory.
const historicalSeconds = new Map([
    ['appearance/canvas-preferences.spec.ts', 16],
    ['appearance/color-modes.spec.ts', 45],
    ['appearance/color-modes.spec.ts › selected-tab contrast still rejects a permanently unreadable control', 1],
    ['appearance/color-modes.spec.ts › content: Minty light and dark modes remain independent and persist', 50],
    ['appearance/dropdown-readability.spec.ts', 78],
    ['appearance/dropdown-readability.spec.ts › content: Lux dropdowns remain readable and unclipped in both modes at every width', 71],
    ['appearance/native-themes.spec.ts', 15],
    ['appearance/property-control-contrast.spec.ts', 12],
    ['appearance/theme-isolation.spec.ts', 16],
    ['appearance/themes.spec.ts', 23],
    ['appearance/themes.spec.ts › dark site controls remain readable across all editor themes', 15],
    ['blocks/embed-safety.spec.ts', 4],
    ['canvas/canvas-horizontal-scroll.spec.ts', 24],
    ['chrome/command-status-bar.spec.ts', 22],
    ['chrome/command-status-bar.spec.ts › content: undo and redo restore the imported document from the command bar', 8],
    ['chrome/controls.spec.ts', 5],
    ['chrome/controls.spec.ts › panel layout retains right sidebar disclosure at mobile and desktop widths', 11],
    ['documents/content-workflow.spec.ts', 15],
    ['documents/page-settings.spec.ts', 26],
    ['documents/saved-grid-migration.spec.ts', 3],
    ['editor/component-picker.spec.ts', 20],
    ['editor/dropdown-selection.spec.ts', 11],
    ['editor/editors.spec.ts', 6],
    ['editor/outline-names.spec.ts', 15],
    ['editor/shared-behaviors.spec.ts › content: rich inline accordion prose survives editing, formatting and undo', 14],
    ['editor/shared-behaviors.spec.ts › content: nested outline labels truncate beside row actions', 25],
    ['editor/shared-behaviors.spec.ts › content: tabs and accordions disclose content while editing', 14],
    ['editor/shared-behaviors.spec.ts › content: preview protects history and Source', 5],
    ['editor/shared-behaviors.spec.ts › content: compound content paints and native dropdown state stays accurate at every Bootstrap size', 17],
    ['guides/component-guides.spec.ts', 102],
    ['guides/component-guides.spec.ts › Bootstrap light: complete catalog edit guides are independent of site appearance at six sizes', 92],
    ['guides/component-guides.spec.ts › Bootstrap dark: complete catalog edit guides are independent of site appearance at six sizes', 88],
    ['guides/component-guides.spec.ts › Lux dark: complete catalog edit guides are independent of site appearance at six sizes', 97],
    ['guides/component-guides.spec.ts › Minty dark: complete catalog edit guides are independent of site appearance at six sizes', 110],
    ['guides/dropdown-guides.spec.ts', 12],
    ['layout/empty-columns.spec.ts', 29],
    ['layout/layout-presets.spec.ts', 18],
    ['overlays/overlay-matrix.spec.ts', 12],
    ['reference/sandstone.spec.ts', 6],
    ['reference/sandstone.spec.ts › all official sections and ten local themes are available', 22],
    ['reference/sandstone.spec.ts › reference inline semantics remain editable through changes and undo', 10],
]);

// One case from a file per shard each round keeps every matrix evenly spread.
// Rotate tie-breaks to vary repeated theme, mode and width positions.
function fileRounds(entries, total) {
    const rounds = [];
    for (const cases of Map.groupBy(entries, entry => entry.spec.file).values()) {
        cases.sort((a, b) => b.seconds - a.seconds);
        for (let start = 0; start < cases.length; start += total) {
            rounds.push({ row: cases.slice(start, start + total), offset: (start / total) % total });
        }
    }
    return rounds.sort((a, b) => b.row[0].seconds - a.row[0].seconds);
}

function balanceShards(entries, total) {
    assert(total <= entries.length, 'CI shard must not be empty.');
    const shards = Array.from({ length: total }, () => ({ entries: [], seconds: 0 }));
    for (const { row, offset } of fileRounds(entries, total)) {
        // Re-rank after every round so the longest cases go to the lightest shards.
        const ranked = shards.slice(offset).concat(shards.slice(0, offset));
        ranked.sort((a, b) => a.seconds - b.seconds || a.entries.length - b.entries.length);
        for (const [index, entry] of row.entries()) {
            const shard = ranked[index];
            shard.entries.push(entry);
            shard.seconds += entry.seconds;
        }
    }
    return shards;
}

export function selectCIShard(report, shard) {
    const match = /^(\d+)\/(\d+)$/.exec(shard);
    assert(match, 'Expected CI shard current/total.');
    const current = Number(match[1]);
    const total = Number(match[2]);
    assert(Number.isSafeInteger(total) && current >= 1 && current <= total, 'Invalid CI shard.');
    const entries = [];
    function visit(suite, titles) {
        for (const spec of suite.specs) {
            assert.equal(spec.tests.length, 1, 'CI expects one Chromium project per case.');
            const project = spec.tests[0].projectName;
            const title = [...titles, spec.title].join(' › ');
            const projectPrefix = project ? '[' + project + '] › ' : '';
            entries.push({
                spec,
                seconds: historicalSeconds.get(`${spec.file} › ${title}`) ?? historicalSeconds.get(spec.file) ?? 9,
                line: `${projectPrefix}${spec.file}:${spec.line}:${spec.column} › ${title}`,
            });
        }
        for (const child of suite.suites ?? []) visit(child, [...titles, child.title]);
    }
    for (const suite of report.suites) visit(suite, []);
    assert.equal(new Set(entries.map(({ spec }) => spec.id)).size, entries.length, 'Duplicate case IDs.');
    const { entries: selected, seconds } = balanceShards(entries, total)[current - 1];
    return {
        estimatedSeconds: seconds,
        list: `${selected.map(({ line }) => line).join('\n')}\n`,
        scheduled: { suites: [{ specs: selected.map(({ spec }) => spec) }] },
    };
}
