import type { SimulatorEntryPoint } from '@signalsafe/simulator-core/devicePayload';
import { SimulatorApp } from '@signalsafe/simulator-core/simulatorApp';
import type { SimulatorSessionState } from '@signalsafe/simulator-react/types/session';
import { getCurrentScreenForApp } from '@signalsafe/simulator-react/types/session';

interface StartingSelection {
    homePage: 'vault' | 'photos' | null;
    conversationId?: string;
    contactId?: string;
    emailId?: string;
    vaultId?: string;
    vaultFolder?: string | null;
    photoId?: string;
}
/** Capture navigation only, never preview mutations or unsaved field values. */
export function simulatorStartingPosition(
    state: SimulatorSessionState,
    selection: StartingSelection
): SimulatorEntryPoint {
    const app = state.view.activeApp;
    const screen = getCurrentScreenForApp(state.view);
    const result: SimulatorEntryPoint = { app, screen };
    if (app === SimulatorApp.Home && screen === 'home') {
        if (selection.homePage === 'vault')
            result.target = selection.vaultId
                ? { kind: 'vault-entry', id: selection.vaultId }
                : { kind: 'vault-folder', folder: selection.vaultFolder ?? null };
        if (selection.homePage === 'photos' && selection.photoId)
            result.target = { kind: 'photo', id: selection.photoId };
    } else if (app === SimulatorApp.Phone && screen === 'contacts' && selection.contactId) {
        result.target = { kind: 'contact', id: selection.contactId };
    } else if (
        app === SimulatorApp.Phone &&
        screen === 'history' &&
        state.view.phone.selectedHistoryEntryId
    ) {
        result.target = { kind: 'call', id: state.view.phone.selectedHistoryEntryId };
    } else if (
        app === SimulatorApp.Messages &&
        screen === 'thread_detail' &&
        selection.conversationId
    ) {
        result.target = { kind: 'conversation', id: selection.conversationId };
    } else if (app === SimulatorApp.Email && selection.emailId) {
        result.screen = 'detail';
        result.target = { kind: 'email', id: selection.emailId };
    }
    return result;
}
