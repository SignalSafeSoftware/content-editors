import {
    createContext,
    useContext,
    useState,
    useEffect,
    useRef,
    useId,
    useMemo,
    useCallback,
    type ReactNode,
} from "react";

export type SlideAction = Readonly<{
    action?:
        | "none"
        | "link"
        | "toggle"
        | "show"
        | "hide"
        | "select-tab"
        | "next-slide"
        | "previous-slide";
    targetId?: string | null;
    targetKey?: string | null;
}>;
type InteractionState = Readonly<{ open?: boolean; selected?: string }>;
type InteractionBlock = Readonly<{ props: Readonly<{ id: string }> }>;
type NavigationAvailability = Readonly<{ next: boolean; previous: boolean }>;
type InteractionContext = Readonly<{
    authoring: boolean;
    canNavigate?: NavigationAvailability;
    playbackActive: boolean;
    scopeId: string;
    revision?: string | number;
    blockOrder: readonly string[];
    state: Readonly<Record<string, InteractionState>>;
    update: (id: string, patch: InteractionState) => void;
    execute: (action: SlideAction) => void;
}>;
const DEFAULT_CONTEXT: InteractionContext = {
    authoring: false,
    playbackActive: false,
    scopeId: "slide",
    blockOrder: [],
    state: {},
    update: () => undefined,
    execute: () => undefined,
};
const SlideInteractions = createContext<InteractionContext>(DEFAULT_CONTEXT);
export function SlideInteractionProvider({
    children,
    authoring = false,
    resetKey,
    playbackActive = false,
    onNavigate,
    canNavigate,
    blocks,
}: Readonly<{
    children: ReactNode;
    authoring?: boolean;
    resetKey?: string | number;
    playbackActive?: boolean;
    onNavigate?: (direction: "next" | "previous") => void;
    canNavigate?: NavigationAvailability;
    blocks?: readonly InteractionBlock[];
}>) {
    return (
        <InteractionSession
            resetKey={resetKey}
            authoring={authoring}
            playbackActive={playbackActive}
            onNavigate={onNavigate}
            canNavigate={canNavigate}
            blocks={blocks}
        >
            {children}
        </InteractionSession>
    );
}
function InteractionSession({
    children,
    authoring,
    playbackActive,
    resetKey,
    onNavigate,
    canNavigate,
    blocks,
}: Readonly<{
    children: ReactNode;
    resetKey?: string | number;
    authoring: boolean;
    playbackActive: boolean;
    onNavigate?: (direction: "next" | "previous") => void;
    canNavigate?: NavigationAvailability;
    blocks?: readonly InteractionBlock[];
}>) {
    const [state, setState] = useState<
        Readonly<Record<string, InteractionState>>
    >(() =>
        Object.fromEntries(
            (blocks ?? []).flatMap((block) =>
                "defaultOpen" in block.props &&
                typeof block.props.defaultOpen === "boolean"
                    ? [[block.props.id, { open: block.props.defaultOpen }]]
                    : [],
            ),
        ),
    );
    const scopeId = useId();
    const previousReset = useRef(resetKey);
    useEffect(() => {
        if (previousReset.current === resetKey) return;
        previousReset.current = resetKey;
        setState(
            Object.fromEntries(
                (blocks ?? []).flatMap((block) =>
                    "defaultOpen" in block.props &&
                    typeof block.props.defaultOpen === "boolean"
                        ? [[block.props.id, { open: block.props.defaultOpen }]]
                        : [],
                ),
            ),
        );
    }, [resetKey, blocks]);
    const update = useCallback((id: string, patch: InteractionState) =>
        setState((current) => ({
            ...current,
            [id]: { ...current[id], ...patch },
        })), []);
    const execute = useCallback((action: SlideAction) => {
        if (authoring) return;
        if (
            action.action === "next-slide" ||
            action.action === "previous-slide"
        ) {
            onNavigate?.(action.action === "next-slide" ? "next" : "previous");
            return;
        }
        if (!action.targetId) return;
        if (action.action === "select-tab" && action.targetKey)
            update(action.targetId, { selected: action.targetKey });
        if (
            action.action === "show" ||
            action.action === "hide" ||
            action.action === "toggle"
        ) {
            const id = action.targetId;
            setState((current) => ({
                ...current,
                [id]: {
                    ...current[id],
                    open:
                        action.action === "toggle"
                            ? !(current[id]?.open ?? false)
                            : action.action === "show",
                },
            }));
        }
    }, [authoring, onNavigate, update]);
    const blockOrder = useMemo(() => (blocks ?? []).map((block) => block.props.id), [blocks]);
    const value = useMemo(() => ({
        authoring,
        playbackActive,
        canNavigate,
        scopeId,
        revision: resetKey,
        blockOrder,
        state,
        update,
        execute,
    }), [authoring, playbackActive, canNavigate, scopeId, resetKey, blockOrder, state, update, execute]);
    return (
        <SlideInteractions.Provider value={value}
        >
            {children}
        </SlideInteractions.Provider>
    );
}
export function useSlideInteractions() {
    return useContext(SlideInteractions);
}
