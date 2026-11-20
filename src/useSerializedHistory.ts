import { useCallback, useRef, useState } from 'react';

const HISTORY_LIMIT = 100;
const TEXT_GROUP_MS = 600;
type Entry = { value: string; label: string };

/** Snapshots remain serialized JSON, including incomplete author input. */
export function useSerializedHistory(initial: string) {
    const [history, setHistory] = useState<{ past: Entry[]; present: Entry; future: Entry[] }>({
        past: [],
        present: { value: initial, label: '' },
        future: [],
    });
    const lastEdit = useRef(0);
    const change = useCallback((value: string, label = 'Text edited') => {
        const now = Date.now();
        const group = label.endsWith('edited') && now - lastEdit.current < TEXT_GROUP_MS;
        lastEdit.current = label.endsWith('edited') ? now : 0;
        setHistory((current) =>
            value === current.present.value
                ? current
                : {
                      past:
                          group && current.present.label === label
                              ? current.past
                              : [...current.past, current.present].slice(-HISTORY_LIMIT),
                      present: { value, label },
                      future: [],
                  }
        );
    }, []);
    const undo = useCallback(() => {
        lastEdit.current = 0;
        setHistory((current) => {
            const previous = current.past.at(-1);
            return previous
                ? {
                      past: current.past.slice(0, -1),
                      present: previous,
                      future: [current.present, ...current.future],
                  }
                : current;
        });
    }, []);
    const redo = useCallback(() => {
        lastEdit.current = 0;
        setHistory((current) => {
            const next = current.future[0];
            return next
                ? {
                      past: [...current.past, current.present],
                      present: next,
                      future: current.future.slice(1),
                  }
                : current;
        });
    }, []);
    return {
        value: history.present.value,
        label: history.present.label,
        change,
        undo,
        redo,
        canUndo: history.past.length > 0,
        canRedo: history.future.length > 0,
    };
}
