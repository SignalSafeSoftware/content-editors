import { simulatorHomeContent } from './simulatorHomeContent';
import { migrateDeviceEmailLinks } from './simulatorEmailBody';
import { contentObject } from '@signalsafe/simulator-editor-react/SimulatorContentFields';
import { simulatorEmailFolder } from '@signalsafe/simulator-editor-react/simulatorEmailFolders';
import type { SimulatorEmailMessageRow } from '@signalsafe/simulator-core/devicePayload';
import {
    emptySimulatorStore,
    secretSchema,
    photoSchema,
    mailFolderSchema,
    type Mail,
} from '@signalsafe/simulator-core/apps/contracts';
import { validateDeviceJson } from '@signalsafe/simulator-core/validateDeviceJson';
import { conversationDevice } from './simulatorConversationsAdapter';

/** Project authored email into the package mailbox's host data store. */
export function simulatorPreviewData(document: Record<string, unknown>) {
    const source = migrateDeviceEmailLinks(conversationDevice(document));
    const email = contentObject(source.email) ? source.email : {};
    const authoredRows: unknown[] = Array.isArray(email.messages) ? email.messages : [];
    const device: unknown = source;
    validateDeviceJson(device);
    const store = emptySimulatorStore();
    const home = simulatorHomeContent(document);
    store.lock = home.settings.lock ?? null;
    store.secrets = home.vault.items.filter((item) => secretSchema.safeParse(item).success);
    store.vaultFolders = home.vault.folders;
    store.photos = home.photos.items.filter((item) => photoSchema.safeParse(item).success);
    const detail = device.email?.detail;
    const rows = device.email?.messages ?? [];
    const dated = (text: string | undefined) =>
        text && Number.isFinite(Date.parse(text))
            ? new Date(text).toISOString()
            : new Date(0).toISOString();
    const mail = (row: SimulatorEmailMessageRow): Mail => {
        const content = detail?.id === row.id ? detail : undefined;
        const authored = authoredRows.find((item) => contentObject(item) && item.id === row.id);
        const rowContent = contentObject(authored) ? authored : {};
        const authoredText = (key: string) =>
            typeof rowContent[key] === 'string' ? rowContent[key] : undefined;
        const date = content?.date_at ?? row.date_at;
        const sentAt =
            date && Number.isFinite(Date.parse(date)) ? new Date(date).toISOString() : null;
        const body =
            contentObject(authored) && typeof authored.body === 'string'
                ? authored.body
                : (row.snippet ?? '');
        return {
            id: row.id,
            threadId: row.id,
            sourceRecordId: null,
            folder: simulatorEmailFolder(row.folder_id),
            previousFolder: mailFolderSchema.enum.inbox,
            from: content?.from_addr ?? content?.from ?? row.from_addr ?? row.from,
            to: content?.to ?? authoredText('to') ?? store.identity,
            cc: content?.cc ?? authoredText('cc') ?? '',
            bcc: content?.bcc ?? authoredText('bcc') ?? '',
            subject: content?.subject ?? row.subject,
            body: content?.body ?? body,
            attachments: [],
            read: !(content?.unread ?? row.unread),
            ...{ sentAt },
            createdAt: dated(date),
            updatedAt: dated(date),
        };
    };
    store.mail = rows.map(mail);
    if (detail && !rows.some((row) => row.id === detail.id))
        store.mail.push(mail({ ...detail, folder_id: mailFolderSchema.enum.inbox }));
    return store;
}
