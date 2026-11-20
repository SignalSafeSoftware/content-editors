import { summarizeDevice } from '@signalsafe/simulator-core/apps/deviceData';
import type { DeviceStore } from '@signalsafe/simulator-core/apps/store';
import type {
    DeviceCollection,
    DeviceRecords,
    DeviceQuery,
} from '@signalsafe/simulator-core/apps/deviceData';
import {
    mailSchema,
    type Photo,
    type SimulatorStore,
} from '@signalsafe/simulator-core/apps/contracts';

/** Runs synchronous work and reports thrown errors as rejections, like an async method. */
const settle = <T>(run: () => T): Promise<T> => Promise.resolve().then(run);

/** Capture time when readable, otherwise when the photo was added. */
const photoTime = ({ metadata, createdAt }: Photo): number => {
    const captured = Date.parse(metadata.capturedAt);
    return Number.isFinite(captured) ? captured : Date.parse(createdAt);
};
const newestFirst = (a: DeviceRecords[DeviceCollection], b: DeviceRecords[DeviceCollection]) =>
    'metadata' in a && 'metadata' in b
        ? photoTime(b) - photoTime(a) || a.id.localeCompare(b.id)
        : 0;

/** Preview-only host adapter. The packages neither choose nor own persistence. */
export function createSimulatorPreviewStore(
    initial: SimulatorStore,
    changed: () => void,
    onVaultFolderChange?: (from: string | null, to: string | null, destination: string) => void,
    vaultSecrets?: {
        saved: (secret: SimulatorStore['secrets'][number]) => void;
        removed: (id: string) => void;
    },
    photoMutations?: { saved: (photo: Photo) => void; removed: (id: string) => void }
): DeviceStore & { updateAuthored: (next: SimulatorStore) => void } {
    let state = structuredClone(initial);
    let authoredHome = JSON.stringify([
        initial.secrets,
        initial.photos,
        initial.vaultFolders,
        initial.lock,
    ]);
    let authoredMail = structuredClone(initial.mail);
    const records = <K extends DeviceCollection>(collection: K): DeviceRecords[K][] => {
        const collections: { [P in DeviceCollection]: DeviceRecords[P][] } = state;
        return collections[collection];
    };
    const commit = () => {
        state.revision += 1;
        changed();
        return true;
    };
    const filtered = <K extends DeviceCollection>(
        collection: K,
        query: DeviceQuery
    ): DeviceRecords[K][] =>
        records(collection).filter((record) => {
            if (query.folder !== undefined && 'folder' in record && record.folder !== query.folder)
                return false;
            if (
                query.threadId !== undefined &&
                (!('threadId' in record) || record.threadId !== query.threadId)
            )
                return false;
            return (
                !query.search ||
                JSON.stringify(record).toLowerCase().includes(query.search.toLowerCase())
            );
        });
    return {
        updateAuthored(next: SimulatorStore) {
            const home = JSON.stringify([next.secrets, next.photos, next.vaultFolders, next.lock]);
            if (home !== authoredHome) {
                state.lock = next.lock;
                state.secrets = structuredClone(next.secrets);
                state.photos = structuredClone(next.photos);
                state.vaultFolders = [...next.vaultFolders];
                authoredHome = home;
                commit();
            }
            if (JSON.stringify(authoredMail) === JSON.stringify(next.mail)) return;
            const previous = new Map(authoredMail.map((mail) => [mail.id, mail]));
            const incoming = new Map(next.mail.map((mail) => [mail.id, mail]));
            state.mail = state.mail.filter(
                (mail) => !previous.has(mail.id) || incoming.has(mail.id)
            );
            for (const mail of next.mail) {
                const baseline = previous.get(mail.id);
                if (JSON.stringify(mail) === JSON.stringify(baseline)) continue;
                const index = state.mail.findIndex((item) => item.id === mail.id);
                const patch = Object.fromEntries(
                    Object.entries(mail).filter(
                        ([key, value]) =>
                            !baseline ||
                            JSON.stringify(value) !== JSON.stringify(Reflect.get(baseline, key))
                    )
                );
                const updated = mailSchema.parse({ ...(state.mail[index] ?? mail), ...patch });
                if (index < 0) state.mail.push(updated);
                else state.mail[index] = updated;
            }
            authoredMail = structuredClone(next.mail);
            commit();
        },
        get data() {
            return summarizeDevice(state).metadata;
        },
        get counts() {
            return summarizeDevice(state).counts;
        },
        error: '',
        busy: false,
        reload: () => settle(() => changed()),
        get: (collection, id) =>
            settle(() =>
                structuredClone(records(collection).find((record) => record.id === id) ?? null)
            ),
        page: (collection, query) =>
            settle(() => {
                const matches = filtered(collection, query);
                if (collection === 'photos') matches.sort(newestFirst);
                if (collection === 'mail')
                    matches.sort((a, b) =>
                        'createdAt' in a && 'createdAt' in b
                            ? Date.parse(b.createdAt) - Date.parse(a.createdAt)
                            : 0
                    );
                const offset = query.offset ?? 0;
                return {
                    records: structuredClone(matches.slice(offset, offset + (query.limit ?? 20))),
                    total: matches.length,
                    revision: state.revision,
                };
            }),
        put: (collection, record) =>
            settle(() => {
                const items = records(collection);
                const index = items.findIndex((item) => item.id === record.id);
                if (index < 0) items.push(structuredClone(record));
                else items.splice(index, 1, structuredClone(record));
                if (collection === 'secrets') {
                    const secret = state.secrets.find((item) => item.id === record.id);
                    if (secret) vaultSecrets?.saved(structuredClone(secret));
                }
                if (collection === 'photos') {
                    const photo = state.photos.find((item) => item.id === record.id);
                    if (photo) photoMutations?.saved(structuredClone(photo));
                }
                return commit();
            }),
        remove: (collection, id) =>
            settle(() => {
                const items = records(collection);
                const index = items.findIndex((item) => item.id === id);
                if (index >= 0) items.splice(index, 1);
                if (collection === 'secrets') vaultSecrets?.removed(id);
                if (collection === 'photos') photoMutations?.removed(id);
                return commit();
            }),
        save: (metadata) =>
            settle(() => {
                state = { ...state, ...metadata };
                return commit();
            }),
        folder: (from, to, destination) =>
            settle(() => {
                state.vaultFolders = [
                    ...new Set([
                        ...state.vaultFolders.filter((folder) => folder !== from),
                        ...(to !== null || state.secrets.some((secret) => secret.folder === from)
                            ? [to ?? destination]
                            : []),
                    ]),
                ];
                for (const secret of state.secrets)
                    if (secret.folder === from) secret.folder = to ?? destination;
                onVaultFolderChange?.(from, to, destination);
                return commit();
            }),
        exportBackup: () => settle(() => structuredClone(state)),
        restore: (next: SimulatorStore) =>
            settle(() => {
                state = structuredClone(next);
                return commit();
            }),
    };
}
