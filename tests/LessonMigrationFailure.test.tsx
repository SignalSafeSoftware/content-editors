import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { LessonDocumentEditor } from '../src/LessonDocumentEditor';
import { createSlideDocument } from '../src/slideDocument';
vi.mock('../src/slideDocument', async importOriginal => {
    const actual=await importOriginal<typeof import('../src/slideDocument')>();
    return {...actual,migrateLessonDocumentGrids:()=>{throw new Error('Migration unavailable');}};
});
vi.mock('@signalsafe/content-editor-react/MarkdownEditor',()=>({MarkdownEditor:()=>null}));
vi.mock('../src/SlideSimulator',()=>({SlideSimulator:()=>null}));
afterEach(cleanup);
it('keeps the original valid draft editable when an optional saved-grid upgrade fails',()=>{
    const text=JSON.stringify(createSlideDocument()),change=vi.fn();
    render(<LessonDocumentEditor text={text} properties={null} onChange={change} />);
    expect(screen.getByRole('group',{name:'Slide canvas'})).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab',{name:'Source'}));
    expect(screen.getByRole('textbox',{name:'Lesson content JSON'})).toHaveValue(text);
    expect(change).not.toHaveBeenCalled();
});
