import type { EditorSiteTheme } from '@signalsafe/content-editor-react/EditorLayoutMenu';
import { useSiteColorMode } from '@signalsafe/content-editor-react/ColorModeSelect';
import { useSiteThemeStyles } from '@signalsafe/content-editor-react/useSiteThemeStyles';
import { loadSiteTheme } from './siteTheme';
import { EDITOR_THEMES, isEditorTheme, themeColorMode, themeStylesheet, type EditorTheme } from '@signalsafe/content-editor-react/editorThemes';
import { useEffect, useState } from 'react';
import { LessonEditor } from '@signalsafe/lesson-editor-react/LessonEditor';
import { useContentHistory } from '@signalsafe/content-editor-react/useContentHistory';
import { exampleDocument } from './fixtures';

function Example({ empty, siteTheme }: Readonly<{ empty: boolean; siteTheme: EditorSiteTheme }>) {
    const [initial] = useState(() => JSON.stringify(exampleDocument(empty), null, 2));
    const history = useContentHistory(initial);
    const [saved, setSaved] = useState(initial);
    const [savedAt, setSavedAt] = useState<Date | null>(null);
    const [message, setMessage] = useState('');
    return <form aria-label="Lesson showcase" onSubmit={event => { event.preventDefault(); setMessage('Review this local example in Preview before saving.'); }}>
        {message && <p role="status">{message}</p>}
        <LessonEditor siteTheme={siteTheme} title={empty ? 'Empty lesson' : 'Lesson editor example'} text={history.value} onChange={history.change} history={history}
            properties={<p className="m-0">This portable showcase uses the same lesson editor as DeliveryPlus. Changes stay in this example.</p>}
            draftState={{ failed: false, failureMessage: '', saving: false, dirty: history.value !== saved, savedAt }}
            workflow={{ saveDraft: () => { setSaved(history.value); setSavedAt(new Date()); }, cancel: () => { history.reset(saved); setMessage('Returned to the saved example.'); } }} />
    </form>;
}
export function App() {
    const [theme, setTheme] = useState<EditorTheme>('Sandstone');
    const [siteMode, setSiteMode] = useSiteColorMode('signalsafe.lesson-editor.site-color-mode');
    useSiteThemeStyles(theme, loadSiteTheme, themeColorMode(theme), siteMode);
    useEffect(() => {
        const link = document.getElementById('showcase-theme');
        if (link instanceof HTMLLinkElement) { link.media = 'not all'; link.href = `${new URL('.', document.baseURI).href}${themeStylesheet(theme)}`; }
    }, [theme]);
    return <>
        <a className="visually-hidden-focusable" href="#showcase-main">Skip to lesson</a>
        <main id="showcase-main" className="lesson-showcase-main"><Example empty={false} siteTheme={{themes: EDITOR_THEMES, theme, onThemeChange: value => { if (isEditorTheme(value)) setTheme(value); }, mode: siteMode, onModeChange: setSiteMode}} /></main>
    </>;
}
