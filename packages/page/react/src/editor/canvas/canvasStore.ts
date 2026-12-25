import { createContext, useLayoutEffect } from 'react';
import type { CanvasData, ContentControls } from './ContentEditor';

type Snapshot = ContentControls<CanvasData>;
export function createCanvasStore() {
    let snapshot: Snapshot | null | undefined;
    let valid = false;
    return {
        isCurrent(value: Snapshot) { return valid && value === snapshot; },
        invalidate() { valid = false; },
        read(initial: Snapshot) {
            if (snapshot === null) throw new Error('ContentEditor has unmounted.');
            return snapshot ?? initial;
        },
        publish(next: Snapshot | null) { snapshot = next; valid = next !== null; },
    };
}

type Store = ReturnType<typeof createCanvasStore>;
export const CanvasStore = createContext<Store | null>(null);

// The first sibling publishes before extension layout effects, including Strict Mode replays.
export function CanvasCommit({store, value}: Readonly<{store: Store; value: Snapshot}>) {
    useLayoutEffect(() => {
        store.publish(value);
        return () => store.publish(null);
    }, [store, value]);
    return null;
}
