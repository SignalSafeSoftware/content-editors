import {
    LessonSimulatorLibraryContext,
    type LessonSimulatorLibrary,
} from './LessonSimulatorLibrary';
import { LessonImageLibraryContext, type LessonImageLibrary } from './ImageAssetPicker';
import { AuthoringNumbers, projectAuthoringNumbers, replacePath } from './authoringNumbers';
import type { ReactNode } from 'react';
import JsonTextEditor from './JsonTextEditor';
import { LessonSlides } from './LessonSlides';
import { slideDocumentSchema, slideDocumentStructureSchema } from './slideDocument';

export function LessonDocumentEditor({
    text,
    onChange,
    properties,
    disabled = false,
    controlsTarget,
    imageAssets,
    simulatorLibrary,
}: Readonly<{
    text: string;
    onChange: (text: string, label?: string) => void;
    properties: ReactNode;
    disabled?: boolean;
    controlsTarget?: HTMLElement | null;
    imageAssets?: LessonImageLibrary;
    simulatorLibrary?: LessonSimulatorLibrary;
}>) {
    let value: unknown;
    try {
        value = JSON.parse(text);
    } catch {
        value = null;
    }
    // Structural safety is distinct from cross-field publication validity.
    const numeric = projectAuthoringNumbers(value);
    const renderable = slideDocumentStructureSchema.safeParse(numeric.projected);
    const strict = slideDocumentSchema.safeParse(value);
    const canRender = renderable.success;
    const document = renderable.success ? renderable.data : null;
    const jsonEditor = (
        <JsonTextEditor
            ariaLabel="Lesson content JSON"
            value={text}
            onChange={onChange}
            disabled={disabled}
        />
    );
    return (
        <LessonSimulatorLibraryContext.Provider value={simulatorLibrary ?? null}>
            <LessonImageLibraryContext.Provider value={imageAssets ?? null}>
                <fieldset disabled={disabled} className="border-0 p-0 m-0">
                    {!canRender && (
                        <div role="alert" className="alert alert-warning">
                            The slide JSON is incomplete or invalid. Your draft text is preserved.
                            Correct it to resume Canvas editing.
                            {!strict.success && (
                                <ul>
                                    {strict.error.issues.map((issue, index) => (
                                        <li key={index}>
                                            {issue.path.join(' → ')}: {issue.message}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    )}
                    {!canRender
                        ? jsonEditor
                        : document && (
                              <AuthoringNumbers.Provider
                                  value={{
                                      value,
                                      change: (path, raw) =>
                                          onChange(
                                              JSON.stringify(replacePath(value, path, raw), null, 2)
                                          ),
                                  }}
                              >
                                  <LessonSlides
                                      controlsTarget={controlsTarget}
                                      document={document}
                                      properties={properties}
                                      jsonEditor={
                                          <div className="slide-editor-properties">
                                              {jsonEditor}
                                          </div>
                                      }
                                      validationIssues={strict.success ? [] : strict.error.issues}
                                      onChange={(next, label) =>
                                          onChange(
                                              JSON.stringify(numeric.preserve(next), null, 2),
                                              label
                                          )
                                      }
                                  />
                              </AuthoringNumbers.Provider>
                          )}
                </fieldset>
            </LessonImageLibraryContext.Provider>
        </LessonSimulatorLibraryContext.Provider>
    );
}
