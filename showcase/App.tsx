import { useMemo, useState } from 'react';
import { CanvasThemeProvider } from '@signalsafe/content-editor-react/CanvasTheme';
import { useSiteColorMode } from '@signalsafe/content-editor-react/ColorModeSelect';
import { useSiteThemeStyles } from '@signalsafe/content-editor-react/useSiteThemeStyles';
import { EDITOR_THEMES, editorColorScheme, isEditorTheme, type EditorTheme } from '@signalsafe/content-editor-react/editorThemes';
import { SlideGallery } from './SlideGallery';
import { loadSiteTheme } from './siteTheme';
import '@signalsafe/content-editor-react/styles.css';
import '../src/slide-editor.css';
import './showcase.css';

/** Synthetic consumer composition; no lesson policies, learner API or simulator provider. */
export function App() {
    const [theme, setTheme] = useState<EditorTheme>('Sandstone');
    const [mode, setMode] = useSiteColorMode('slide-gallery-site-mode');
    useSiteThemeStyles(theme, loadSiteTheme, editorColorScheme(theme, mode), mode);
    const siteTheme = useMemo(() => ({ themes: EDITOR_THEMES, theme, mode, onThemeChange: (next: string) => { if (isEditorTheme(next)) setTheme(next); }, onModeChange: setMode }), [theme, mode, setMode]);
    return <CanvasThemeProvider>
        <header className="navbar navbar-dark bg-primary px-3">
            <h1 className="navbar-brand mb-0">Slide Editor</h1>
            <nav aria-label="Project links" className="d-flex flex-wrap gap-3 align-items-center">
                <span className="text-white-50">Sample workspace</span>
                <a className="text-white" href="https://github.com/SignalSafeSoftware/slide-editor-react">Repository</a>
                <a className="text-white" href="https://github.com/SignalSafeSoftware/slide-editor-react/blob/main/docs/README.md">Documentation</a>
                <a className="text-white" href="https://www.npmjs.com/package/@signalsafe/slide-editor-react">npm</a>
            </nav>
        </header>
        <main className="slide-gallery"><SlideGallery siteTheme={siteTheme} /></main>
    </CanvasThemeProvider>;
}
