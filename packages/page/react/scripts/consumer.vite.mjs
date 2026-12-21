// The packed consumer is browser-only. Carry each module's client boundary
// to its emitted chunk, including split dependencies and lazy imports.
export default function consumerConfig() {
    const clients = new Set();
    const directive = '"use client";';
    return {
        plugins: [{
            name: 'preserve-client-directives',
            transform(code, id) {
                if (!/\.m?js$/.test(id) || !code.startsWith(directive)) return;
                clients.add(id);
                return code.slice(directive.length);
            },
            banner({ moduleIds }) {
                return moduleIds.some(id => clients.has(id)) ? directive : '';
            },
        }],
        build: {
            rolldownOptions: {
                output: {
                    strictExecutionOrder: true,
                    codeSplitting: {
                        includeDependenciesRecursively: false,
                        groups: [{ name: 'dependencies', test: 'node_modules', maxSize: 400_000 }],
                    },
                },
            },
        },
    };
}
