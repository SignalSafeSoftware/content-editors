// @vitest-environment node
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync, mkdirSync, existsSync, readFileSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { selectCIShard } from '../../showcase/ci-shards.mjs';
import { test } from 'vitest';
import { EDITOR_THEMES } from '../../src/appearance/editorThemes';
import {
    discoverContrastMatrix,
    readContrastReport,
    verifyContrastMatrix,
    verifyContrastResults,
} from '../../showcase/check-contrast-matrix.mjs';

const inventory = discoverContrastMatrix();
const complete = discoverContrastMatrix({ fullSuite: true });
const shardCount = 8;
function changedInventory(change) {
    const report = structuredClone(inventory);
    change(report.suites[0].specs);
    return report;
}
test('accepts the actual complete discovered browser matrix', () => {
    assert.equal(verifyContrastMatrix(inventory), inventory.suites[0].specs.length);
});
test('keeps every theme in the visual browser suites', () => {
    assert.equal(new Set(EDITOR_THEMES).size, 10);
    // Focused functional cases can share the same file without a theme prefix.
    const casesPerTheme = {
        'appearance/color-modes.spec.ts': 1,
        'appearance/dropdown-readability.spec.ts': 1,
        'appearance/native-themes.spec.ts': 1,
        'appearance/themes.spec.ts': 1,
        'chrome/command-status-bar.spec.ts': 2,
        'chrome/inspector-scroll.spec.ts': 1,
        'guides/carousel-guide-edges.spec.ts': 2,
        'guides/component-guides.spec.ts': 2,
        'guides/dropdown-guides.spec.ts': 1,
        'overlays/overlay-matrix.spec.ts': 6,
    };
    for (const [file, count] of Object.entries(casesPerTheme)) {
        const suite = complete.suites.find(entry => entry.file === file);
        assert(suite, `Missing browser suite: ${file}`);
        const palettes = suite.specs.map(spec => spec.title.replace(/^content: /, '').split(/[ :]/)[0]);
        for (const theme of EDITOR_THEMES)
            assert.equal(palettes.filter(name => name === theme).length, count, `${file}: ${theme}`);
    }
});
test('rejects a missing editor/theme/mode/size combination', () => {
    assert.throws(
        () => verifyContrastMatrix(changedInventory((specs) => specs.pop())),
        /the content editor/
    );
});
test('rejects duplicate matrix identities even when the case count is unchanged', () => {
    const report = changedInventory((specs) => {
        specs[1].tests[0].annotations = structuredClone(specs[0].tests[0].annotations);
    });
    assert.throws(() => verifyContrastMatrix(report), /Duplicate or unexpected/);
});
for (const state of ['hover', 'focus', 'selected', 'disabled'])
    test(`rejects missing ${state} coverage`, () => {
        const report = changedInventory((specs) => {
            specs[0].tags = specs[0].tags.filter((tag) => tag !== state);
        });
        assert.throws(() => verifyContrastMatrix(report), new RegExp(`Missing ${state}`));
    });
test('rejects skipped and failing-by-design cases', () => {
    const report = changedInventory((specs) => {
        specs[0].tests[0].expectedStatus = 'skipped';
    });
    assert.throws(() => verifyContrastMatrix(report), /Skipped\/failing-by-design/);
});
for (const type of ['skip', 'fixme'])
    test(`rejects ${type} annotations`, () => {
        const report = changedInventory((specs) => {
            specs[0].tests[0].annotations.push({ type });
        });
        assert.throws(() => verifyContrastMatrix(report), /Skipped contrast case/);
    });

function executedInventory() {
    const report = structuredClone(inventory);
    for (const spec of report.suites[0].specs) spec.tests[0].results = [{ status: 'passed' }];
    return report;
}
test('requires successful execution of the scheduled contrast matrix', () => {
    assert.equal(
        verifyContrastResults(executedInventory(), inventory),
        inventory.suites[0].specs.length
    );
});
test('rejects a scheduled case missing from the execution report', () => {
    const report = executedInventory();
    report.suites[0].specs.pop();
    assert.throws(
        () => verifyContrastResults(report, inventory),
        /missing from the execution report/
    );
});
for (const status of ['skipped', 'failed', 'timedOut', 'interrupted'])
    test(`rejects ${status} contrast execution`, () => {
        const report = executedInventory();
        report.suites[0].specs[0].tests[0].results[0].status = status;
        assert.throws(
            () => verifyContrastResults(report, inventory),
            /did not execute successfully/
        );
    });
test('rejects a discovered case that never ran', () => {
    assert.throws(
        () => verifyContrastResults(inventory, inventory),
        /did not execute successfully/
    );
});
test('rejects a failed first attempt hidden by a passing retry', () => {
    const report = executedInventory();
    report.suites[0].specs[0].tests[0].results.unshift({ status: 'failed' });
    assert.throws(() => verifyContrastResults(report, inventory), /did not execute successfully/);
});
test('the eight CI shards schedule every contrast case exactly once', () => {
    const expected = new Set(inventory.suites[0].specs.map((spec) => spec.id));
    for (let shard = 1; shard <= shardCount; shard++) {
        const before = expected.size;
        const report = selectCIShard(complete, `${shard}/${shardCount}`).scheduled;
        for (const suite of report.suites)
            for (const spec of suite.specs) {
                if (!spec.file.endsWith('property-control-contrast.spec.ts')) continue;
                assert(
                    expected.delete(spec.id),
                    `Duplicated/unexpected case on shard ${shard}: ${spec.title}`
                );
            }
        assert.equal(before - expected.size, 15, `Unbalanced contrast cases on shard ${shard}`);
    }
    assert.equal(expected.size, 0, 'CI shards omit contrast cases.');
});

test('balanced CI test lists schedule every Chromium case exactly once and spread each file', () => {
    function allSpecs(suites) {
        return suites.flatMap((suite) => [...suite.specs, ...allSpecs(suite.suites ?? [])]);
    }
    const expected = new Set(allSpecs(complete.suites).map((spec) => spec.id));
    const files = new Map();
    const directory = mkdtempSync(join(tmpdir(), 'balanced-ci-inventory-'));
    try {
        for (let shard = 1; shard <= shardCount; shard++) {
            const label = `${shard}/${shardCount}`;
            const selection = selectCIShard(complete, label);
            assert.deepEqual(selectCIShard(complete, label), selection);
            const path = join(directory, `${shard}.txt`);
            writeFileSync(path, selection.list);
            const actual = discoverContrastMatrix({ fullSuite: true, testList: path });
            const cases = allSpecs(actual.suites);
            const compareIdentity = (left, right) => Number(left > right) - Number(left < right);
            assert.deepEqual(cases.map((spec) => spec.id).sort(compareIdentity),
                selection.scheduled.suites[0].specs.map((spec) => spec.id).sort(compareIdentity));
            for (const spec of cases) {
                assert(expected.delete(spec.id), `Duplicated/unexpected case: ${spec.title}`);
                if (!files.has(spec.file)) files.set(spec.file, new Array(shardCount).fill(0));
                files.get(spec.file)[shard - 1]++;
            }
        }
        assert.equal(expected.size, 0, 'Balanced CI shards omit cases.');
        for (const [file, counts] of files)
            assert(Math.max(...counts) - Math.min(...counts) <= 1, `Unbalanced file: ${file}`);
    } finally {
        rmSync(directory, { recursive: true, force: true });
    }
}, 60000);
test('uses case history within a file and reassigns the final case to the lighter shard', () => {
    const suite = complete.suites.find(entry => entry.file === 'appearance/color-modes.spec.ts');
    const quick = suite.specs.find(spec => spec.title.startsWith('selected-tab contrast'));
    const slow = suite.specs.find(spec => spec.title.startsWith('content: Minty '));
    const others = suite.specs.filter(spec => spec !== quick && spec !== slow).slice(0, 3);
    const specs = [quick, ...others, slow];
    const report = { suites: [{ specs }] };
    const first = selectCIShard(report, '1/2');
    const second = selectCIShard(report, '2/2');
    assert.deepEqual(first.scheduled.suites[0].specs, [slow, others[2]]);
    assert.deepEqual(second.scheduled.suites[0].specs, [others[0], others[1], quick]);
    // The other three cases use their file estimate even if moved or renamed.
    const renamed = others.map(spec => ({ ...spec, title: `new ${spec.title}`, line: 1 }));
    const moved = selectCIShard({ suites: [{ specs: [quick, ...renamed, slow] }] }, '1/2');
    assert.equal(moved.estimatedSeconds, first.estimatedSeconds);
    assert.deepEqual(moved.scheduled.suites[0].specs, [slow, renamed[2]]);
});
test('schedules new files on the lighter shard even when case counts differ', () => {
    const specs = ['new-a.spec.ts', 'guides/component-guides.spec.ts', 'new-b.spec.ts'].map(
        (file, index) => ({ ...inventory.suites[0].specs[index], file })
    );
    const report = { suites: [{ specs }] };
    const heavy = selectCIShard(report, '1/2');
    const light = selectCIShard(report, '2/2');
    assert.deepEqual(heavy.scheduled.suites[0].specs, [specs[1]]);
    assert.deepEqual(light.scheduled.suites[0].specs, [specs[0], specs[2]]);
    assert(heavy.estimatedSeconds > light.estimatedSeconds);
});
test('rejects duplicate discovered IDs and shard counts larger than the suite', () => {
    const spec = inventory.suites[0].specs[0];
    assert.throws(() => selectCIShard({ suites: [{ specs: [spec, spec] }] }, '1/2'), /Duplicate case IDs/);
    assert.throws(() => selectCIShard({ suites: [{ specs: [spec] }] }, '1/2'), /must not be empty/);
});
test('formats unnamed projects without inventing a project prefix', () => {
    const report = structuredClone(inventory);
    report.suites[0].specs[0].tests[0].projectName = '';
    const selection = selectCIShard(report, '1/4');
    assert(selection.list.includes('property-control-contrast.spec.ts:'));
    assert(!selection.list.startsWith('[]'));
});
test('keeps nested suite titles in the exact Playwright test-list identity', () => {
    const spec = structuredClone(inventory.suites[0].specs[0]);
    const selection = selectCIShard({ suites: [{ specs: [], suites: [{ title: 'Nested group', specs: [spec] }] }] }, '1/1');
    assert(selection.list.includes(` › Nested group › ${spec.title}\n`));
    assert.deepEqual(selection.scheduled.suites[0].specs, [spec]);
});
for (const shard of ['0/4', '5/4', '1/0', '1', '1.5/4'])
    test(`rejects invalid balanced CI shard ${shard}`, () => {
        assert.throws(() => selectCIShard(inventory, shard), /CI shard/);
    });

test('rejects report paths outside the fixed Playwright results file', () => {
    for (const filename of ['../../package.json', '/etc/passwd', 'test-results/other.json']) {
        assert.throws(() => readContrastReport(filename), /Results must use/);
    }
});

test('reads the fixed report and rejects a symlink to an external file', () => {
    const report = fileURLToPath(new URL('../../test-results/results.json', import.meta.url));
    const previous = existsSync(report) ? readFileSync(report) : null;
    const directory = mkdtempSync(join(tmpdir(), 'contrast-report-path-'));
    const external = join(directory, 'external.json');
    mkdirSync(dirname(report), { recursive: true });
    try {
        writeFileSync(report, '{"suites":[]}');
        assert.deepEqual(readContrastReport(report), { suites: [] });
        writeFileSync(external, '{"external":true}');
        rmSync(report);
        symlinkSync(external, report);
        assert.throws(() => readContrastReport(report), /Results must not be a symbolic link/);
    } finally {
        rmSync(report, { force: true });
        if (previous !== null) writeFileSync(report, previous);
        rmSync(directory, { recursive: true, force: true });
    }
});
