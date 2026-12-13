import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { CopyComponentDialog } from '../src/CopyComponentDialog';
import { SlideIssuesPanel } from '../src/SlideIssuesPanel';
afterEach(cleanup);
const slides = [ { id:'one', title:'One', durationMs:1000, transition:'none' as const }, { id:'two', title:'Two', durationMs:1000, transition:'none' as const } ];
it('renders empty issues and copy validation without dismissing rejected operations',()=>{
    const close=vi.fn(),copy=vi.fn(()=> 'Unavailable');
    render(<><SlideIssuesPanel issues={[]} /><CopyComponentDialog slides={slides} sourceId="one" canCreate={false} onClose={close} onCopy={copy}/></>);
    expect(screen.getByText('No issues')).toBeInTheDocument();expect(screen.getByRole('option',{name:'New slide'})).toBeDisabled();
    fireEvent.click(screen.getByRole('button',{name:'Copy component'}));expect(screen.getByRole('alert')).toHaveTextContent('Unavailable');expect(close).not.toHaveBeenCalled();
    copy.mockReturnValueOnce('');fireEvent.click(screen.getByRole('button',{name:'Copy component'}));expect(close).toHaveBeenCalled();
});

it('applies copy destination changes and permits a new slide when it is the only option',()=>{
    const copy=vi.fn(()=>undefined),close=vi.fn();
    render(<CopyComponentDialog slides={[slides[0]]} sourceId="one" onClose={close} onCopy={copy}/>);
    fireEvent.change(screen.getByRole('combobox'),{target:{value:''}});fireEvent.click(screen.getByRole('button',{name:'Copy component'}));expect(copy).toHaveBeenCalledWith('');
    fireEvent.click(screen.getByRole('button',{name:'Cancel'}));expect(close).toHaveBeenCalled();
});
