import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");
await rm(output, { recursive: true, force: true });
execFileSync(
    process.execPath,
    [
        require.resolve("typescript/bin/tsc"),
        "-p",
        path.join(root, "tsconfig.json"),
    ],
    { stdio: "inherit" },
);
const extension = (text) =>
    text.replace(
        /((?:from\s*|import\s*\(\s*|import\s*)['"])(\.[^'"]+)(['"])/g,
        (match, prefix, specifier, suffix) =>
            /\.(?:css|js|json)$/.test(specifier)
                ? match
                : `${prefix}${specifier}.js${suffix}`,
    );
async function compile(dir, relative = "") {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
        const input = path.join(dir, entry.name);
        const destination = path.join(output, relative, entry.name);
        if (entry.isDirectory()) {
            await mkdir(destination, { recursive: true });
            await compile(input, path.join(relative, entry.name));
        } else if (/\.tsx?$/.test(entry.name)) {
            const source = await readFile(input, "utf8");
            const result = ts.transpileModule(source, {
                fileName: input,
                compilerOptions: {
                    target: ts.ScriptTarget.ES2022,
                    module: ts.ModuleKind.ESNext,
                    jsx: ts.JsxEmit.ReactJSX,
                    isolatedModules: true,
                },
            });
            await writeFile(
                destination.replace(/\.tsx?$/, ".js"),
                extension(result.outputText),
            );
            const declaration = destination.replace(/\.tsx?$/, ".d.ts");
            await writeFile(
                declaration,
                extension(await readFile(declaration, "utf8")),
            );
        } else await cp(input, destination);
    }
}
await compile(path.join(root, "src"));
const fingerprints = {};
async function fingerprint(directory, prefix) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
        const relative = path.posix.join(prefix, entry.name);
        if (entry.isDirectory())
            await fingerprint(path.join(directory, entry.name), relative);
        else
            fingerprints[relative] = createHash("sha256")
                .update(await readFile(path.join(directory, entry.name)))
                .digest("hex");
    }
}
await fingerprint(path.join(root, "src"), "src");
for (const file of ["package.json", "tsconfig.json", "scripts/build.mjs"])
    fingerprints[file] = createHash("sha256")
        .update(await readFile(path.join(root, file)))
        .digest("hex");
await writeFile(
    path.join(output, "source-manifest.json"),
    JSON.stringify(fingerprints, null, 2) + "\n",
);
console.log("Built portable ESM and strict declarations.");
