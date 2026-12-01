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
        <main className="slide-gallery"><SlideGallery siteTheme={siteTheme} /></main>
        <footer className="gallery-footer border-top">
            <nav aria-label="Project links" className="d-flex flex-wrap gap-3">
                <a href="https://github.com/SignalSafeSoftware/slide-editor-react">Repository</a>
                <a href="https://github.com/SignalSafeSoftware/slide-editor-react/blob/main/docs/README.md">Documentation</a>
                <a href="https://www.npmjs.com/package/@signalsafe/slide-editor-react">npm</a>
            </nav>
        </footer>
    </CanvasThemeProvider>;
}
