import type { ScriptedConversationClock } from '@signalsafe/simulator-react/contract/scriptedConversationClock';
import type { PhotoNavigation } from '@signalsafe/simulator-react/apps/photos/Photos';
import type { VaultNavigation } from '@signalsafe/simulator-react/apps/vault/Vault';
import type { Secret } from '@signalsafe/simulator-core/apps/contracts';
import { regionalCountryOptions } from '@signalsafe/simulator-editor-react/simulatorRegionalOptions';
import { simulatorHomeContent } from './simulatorHomeContent';
import { isSupportedCountry, parsePhoneNumberFromString } from 'libphonenumber-js';
import { simulatorStartingPosition } from './simulatorStartingPosition';
import type { SimulatorEntryPoint } from '@signalsafe/simulator-core/devicePayload';
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react';
import { SimulatorApp } from '@signalsafe/simulator-core/simulatorApp';
import {
    SimulatorHomeScreenId,
    SimulatorPhoneScreenId,
} from '@signalsafe/simulator-core/devicePayload';
import { createSimulatorId } from '@signalsafe/simulator-core/apps/id';
import type { DeviceStore } from '@signalsafe/simulator-core/apps/store';
import { SimulatorDeviceApps } from '@signalsafe/simulator-device/apps/SimulatorDeviceApps';
import SimulatorPhoneDevice from '@signalsafe/simulator-device/phone/SimulatorPhoneDevice';
import ContactDetailActions from '@signalsafe/simulator-react/views/contacts/ContactDetailActions';
import { SimulatorLocaleProvider } from '@signalsafe/simulator-react/i18n/SimulatorLocale';
import { SimulatorRegionalPresentationProvider } from '@signalsafe/simulator-react/contract/regionalPresentation';
import RegionalSettings from '@signalsafe/simulator-react/apps/settings/RegionalSettings';
import {
    RegionalDateFormat,
    RegionalTimeFormat,
    regionalLocale,
    type RegionalPreferences,
} from '@signalsafe/simulator-react/apps/settings/regionalFormats';
import {
    SimulatorDispatchActionType,
    type SimulatorDispatchAction,
} from '@signalsafe/simulator-react/state/simulatorDispatchActions';
import type {
    SimulatorSessionContact,
    SimulatorSessionState,
} from '@signalsafe/simulator-react/types/session';
import type { MessageComposeOptions } from '@signalsafe/simulator-react/contract/messageComposeContract';
import type { ContactFormDetails } from '@signalsafe/simulator-react/views/contacts/contactFormModel';
import {
    appearanceStyle,
    defaultAppearance,
    type SimulatorAppearance,
} from '@signalsafe/simulator-theme-bootstrap/appearance';
import {
    SimulatorContactFormAdapter,
    useSimulatorContactEdits,
} from './SimulatorContactFormAdapter';

interface ContactRoute {
    contact?: SimulatorSessionContact;
    details?: ContactFormDetails;
    save: (contact: SimulatorSessionContact, details: ContactFormDetails) => void;
    close: () => void;
}
const ContactRouteContext = createContext<ContactRoute | null>(null);
function PreviewContactRoute() {
    const route = useContext(ContactRouteContext);
    const [blank] = useState<SimulatorSessionContact>(() => ({
        id: createSimulatorId(),
        displayName: '',
        number: '',
    }));
    if (!route) throw new Error('The preview contact route requires its data provider.');
    return (
        <SimulatorContactFormAdapter
            key={route.contact?.id ?? 'new'}
            adding={!route.contact}
            contact={route.contact ?? blank}
            details={route.details}
            onSave={route.save}
            onBack={route.close}
        />
    );
}
const screenOverrides = { phone: { add_contact: PreviewContactRoute } };
function homePageForSection(section?: string): 'vault' | 'photos' | null {
    if (section === 'home.vault' || section === 'vault') return 'vault';
    if (section === 'home.photos' || section === 'photos') return 'photos';
    return null;
}

/** Same published device-app composition as the public demo; only host data differs. */
export function SimulatorPreviewDevice({
    onStartingPositionChange,
    conversationId,
    document,
    navigationSection,
    onHomePageSelect,
    onHomePageClose,
    state,
    dispatch,
    store,
    contactDetails,
    messageCompose,
    navigationKey,
    onVaultFolderSelect,
    photoNavigation,
    onPhotoSelect,
    vaultNavigation,
    vaultSecretDraft,
    onVaultSecretDraftChange,
    onVaultSecretSelect,
    onEmailSelect,
    selectedEmailId,
    selectedContactId,
    scriptedConversationClock,
}: Readonly<{
    document: Record<string, unknown>;
    conversationId?: string;
    onStartingPositionChange?: (position: SimulatorEntryPoint) => void;
    navigationSection?: string;
    onHomePageClose?: () => void;
    onHomePageSelect?: (page: 'settings' | 'vault' | 'photos') => void;
    navigationKey?: number;
    onVaultFolderSelect?: (folder: string | null) => void;
    photoNavigation?: PhotoNavigation;
    onPhotoSelect?: (id: string | undefined) => void;
    vaultNavigation?: VaultNavigation;
    vaultSecretDraft?: Secret | null;
    onVaultSecretDraftChange?: (draft: Secret | null) => void;
    onVaultSecretSelect?: (id: string) => void;
    onEmailSelect?: (id: string | undefined) => void;
    selectedEmailId?: string;
    selectedContactId?: string;
    scriptedConversationClock?: ScriptedConversationClock;
    state: SimulatorSessionState;
    dispatch: (action: SimulatorDispatchAction) => void;
    store: DeviceStore;
    contactDetails: Readonly<Record<string, ContactFormDetails>>;
    messageCompose: MessageComposeOptions;
}>) {
    const [contactId, setContactId] = useState<string>();
    const [emailId, setEmailId] = useState<string>();
    const [photoId, setPhotoId] = useState<string>();
    const [vaultSelection, setVaultSelection] = useState<{ id?: string; folder?: string | null }>(
        {}
    );
    const followVaultFolder = useCallback(
        (folder: string | null) => {
            setVaultSelection({ folder });
            onVaultFolderSelect?.(folder);
        },
        [onVaultFolderSelect]
    );
    const followVaultSecret = useCallback(
        (id: string) => {
            setVaultSelection((previous) => ({ ...previous, id }));
            onVaultSecretSelect?.(id);
        },
        [onVaultSecretSelect]
    );
    const followPhoto = useCallback(
        (id: string | undefined) => {
            setPhotoId(id);
            onPhotoSelect?.(id);
        },
        [onPhotoSelect]
    );
    const followEmail = useCallback(
        (id: string | undefined) => {
            setEmailId(id);
            onEmailSelect?.(id);
        },
        [onEmailSelect]
    );
    const target = state.payload.entryPoint?.target;
    const startingPage =
        target?.kind === 'vault-folder' || target?.kind === 'vault-entry'
            ? 'vault'
            : target?.kind === 'photo'
              ? 'photos'
              : null;
    const requestedHomePage =
        homePageForSection(navigationSection) ??
        (navigationSection === undefined || navigationSection === 'entry_point'
            ? startingPage
            : null);
    const authored = useMemo(() => simulatorHomeContent(document).settings, [document]);
    const [homePage, setHomePage] = useState(() => requestedHomePage);
    const [homeNavigation, setHomeNavigation] = useState({
        key: navigationKey,
        section: navigationSection,
    });
    const visibleHomePage =
        homeNavigation.key === navigationKey && homeNavigation.section === navigationSection
            ? homePage
            : requestedHomePage;
    useEffect(() => {
        setHomePage(requestedHomePage);
        setHomeNavigation({ key: navigationKey, section: navigationSection });
    }, [navigationKey, navigationSection, requestedHomePage]);
    const position = useMemo(
        () =>
            simulatorStartingPosition(state, {
                homePage: visibleHomePage,
                conversationId,
                contactId,
                emailId,
                photoId,
                vaultId: vaultSelection.id,
                vaultFolder: vaultSelection.folder,
            }),
        [state, visibleHomePage, conversationId, contactId, emailId, photoId, vaultSelection]
    );
    useEffect(() => {
        onStartingPositionChange?.(position);
    }, [position, onStartingPositionChange]);
    const consumedVaultNavigation = useRef<number | undefined>(undefined);
    useEffect(() => {
        if (!vaultNavigation || consumedVaultNavigation.current === vaultNavigation.revision)
            return;
        consumedVaultNavigation.current = vaultNavigation.revision;
        setHomePage('vault');
        dispatch({ type: SimulatorDispatchActionType.SwitchApp, app: SimulatorApp.Home });
        dispatch({
            type: SimulatorDispatchActionType.NavLocal,
            app: SimulatorApp.Home,
            screen: SimulatorHomeScreenId.Home,
        });
    }, [vaultNavigation, dispatch]);
    const consumedPhotoNavigation = useRef<number | undefined>(undefined);
    useEffect(() => {
        if (!photoNavigation || consumedPhotoNavigation.current === photoNavigation.revision)
            return;
        consumedPhotoNavigation.current = photoNavigation.revision;
        setHomePage('photos');
        dispatch({ type: SimulatorDispatchActionType.SwitchApp, app: SimulatorApp.Home });
        dispatch({
            type: SimulatorDispatchActionType.NavLocal,
            app: SimulatorApp.Home,
            screen: SimulatorHomeScreenId.Home,
        });
    }, [photoNavigation, dispatch]);
    const contacts = useSimulatorContactEdits(contactDetails);
    const [editingId, setEditingId] = useState<string | null>(null);
    const records = contacts.apply(state.payload.contacts ?? []);
    const editing = records.find((item) => item.id === editingId);
    const onContactRoute =
        state.view.activeApp === SimulatorApp.Phone &&
        state.view.phone.screen === SimulatorPhoneScreenId.AddContact;
    useEffect(() => {
        if (!onContactRoute) setEditingId(null);
    }, [onContactRoute]);
    const [appearance, setAppearance] = useState<SimulatorAppearance>(defaultAppearance);
    const [regional, setRegional] = useState<RegionalPreferences>(() => ({
        country: 'US',
        language: 'en',
        currency: 'USD',
        dateFormat: RegionalDateFormat.Locale,
        timeFormat: RegionalTimeFormat.TwelveHour,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    }));
    useEffect(() => {
        if (authored.appearance) setAppearance(authored.appearance);
    }, [authored.appearance]);
    useEffect(() => {
        if (authored.regional) setRegional(authored.regional);
    }, [authored.regional]);
    const [locked, setLocked] = useState(Boolean(store.data?.lock));
    const lock = store.data?.lock;
    useEffect(() => setLocked(Boolean(lock)), [lock]);
    const closeContact = () => {
        setEditingId(null);
        dispatch({ type: SimulatorDispatchActionType.BackToPrimary });
    };
    return (
        <div className="simulator-root simulator-host-device" style={appearanceStyle(appearance)}>
            <SimulatorLocaleProvider locale={regionalLocale(regional)} timeZone={regional.timeZone}>
                <SimulatorRegionalPresentationProvider value={regional}>
                    <SimulatorDeviceApps
                        onSelectedVaultFolderChange={followVaultFolder}
                        photoNavigation={
                            navigationSection === 'entry_point' ? undefined : photoNavigation
                        }
                        onSelectedPhotoChange={followPhoto}
                        vaultNavigation={
                            navigationSection === 'entry_point' ? undefined : vaultNavigation
                        }
                        vaultSecretDraft={vaultSecretDraft}
                        onVaultSecretDraftChange={onVaultSecretDraftChange}
                        onSelectedVaultSecretChange={followVaultSecret}
                        homePage={visibleHomePage}
                        onHomePageChange={(page) => {
                            setHomePage(page);
                            if (page) onHomePageSelect?.(page);
                            else onHomePageClose?.();
                        }}
                        key={`${navigationKey ?? 0}:${JSON.stringify(state.payload.entryPoint)}`}
                        store={store}
                        selectedEmailId={selectedEmailId}
                        onSelectedEmailChange={followEmail}
                        state={state}
                        dispatch={dispatch}
                        unlocked={!locked}
                        onUnlock={() => setLocked(false)}
                        onLock={() => setLocked(true)}
                        openSettings={() => {
                            onHomePageSelect?.('settings');
                            dispatch({
                                type: SimulatorDispatchActionType.NavLocal,
                                app: SimulatorApp.Home,
                                screen: SimulatorHomeScreenId.Settings,
                            });
                        }}
                        homeClock={{
                            locale: regionalLocale(regional),
                            timeZone: regional.timeZone,
                            hour12: regional.timeFormat === RegionalTimeFormat.TwelveHour,
                        }}
                        settings={{
                            appearance: {
                                value: appearance,
                                onApply: setAppearance,
                                onReset: () => setAppearance(defaultAppearance),
                                resetValue: defaultAppearance,
                            },
                            regional: (
                                <RegionalSettings
                                    value={regional}
                                    countries={regionalCountryOptions}
                                    onSave={setRegional}
                                />
                            ),
                        }}
                    >
                        <ContactRouteContext.Provider
                            value={{
                                contact: editing,
                                details: editing ? contacts.detailsFor(editing) : undefined,
                                save: (next, details) =>
                                    editing
                                        ? contacts.save(editing, next, details)
                                        : contacts.add(next, details),
                                close: closeContact,
                            }}
                        >
                            <SimulatorPhoneDevice
                                scriptedConversationClock={scriptedConversationClock}
                                onSelectedContactChange={setContactId}
                                state={{
                                    ...state,
                                    payload: {
                                        ...state.payload,
                                        contacts: records,
                                        ...(selectedContactId
                                            ? {
                                                  entryPoint: {
                                                      app: SimulatorApp.Phone,
                                                      screen: SimulatorPhoneScreenId.Contacts,
                                                      target: {
                                                          kind: 'contact',
                                                          id: selectedContactId,
                                                      },
                                                  },
                                              }
                                            : {}),
                                    },
                                }}
                                dispatch={dispatch}
                                messageCompose={{
                                    ...messageCompose,
                                    onSend: (draft) => {
                                        const number = parsePhoneNumberFromString(
                                            draft.phoneNumber,
                                            {
                                                defaultCountry: isSupportedCountry(regional.country)
                                                    ? regional.country
                                                    : undefined,
                                                extract: false,
                                            }
                                        );
                                        return messageCompose.onSend?.({
                                            ...draft,
                                            phoneNumber:
                                                number?.isPossible() && !number.ext
                                                    ? number.number
                                                    : draft.phoneNumber.trim(),
                                        });
                                    },
                                }}
                                screenOverrides={screenOverrides}
                                contactDetail={{
                                    renderActions: ({ contact, onBack }) => (
                                        <ContactDetailActions
                                            onEdit={() => {
                                                setEditingId(contact.id);
                                                dispatch({
                                                    type: SimulatorDispatchActionType.NavLocal,
                                                    app: SimulatorApp.Phone,
                                                    screen: SimulatorPhoneScreenId.AddContact,
                                                });
                                            }}
                                            onDelete={() => {
                                                const source = records.find(
                                                    (item) => item.id === contact.id
                                                );
                                                if (source) contacts.remove(source);
                                                onBack();
                                            }}
                                        />
                                    ),
                                }}
                            />
                        </ContactRouteContext.Provider>
                    </SimulatorDeviceApps>
                </SimulatorRegionalPresentationProvider>
            </SimulatorLocaleProvider>
        </div>
    );
}
