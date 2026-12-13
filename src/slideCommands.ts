import { insertSlide, removeSlide, reorderSlide, type Slide, type SlideDeck } from './deck';
import type { SlideWorkspaceState } from './useSlideWorkspace';
/** Bind immutable deck operations to host mutation policy and workspace selection/focus actions. */
export function slideCommands<S extends Slide,C>({ deck, workspace, canAdd, onChange, create, duplicate: duplicateFactory }: Readonly<{
    deck: SlideDeck<S,C>;
    workspace: Pick<SlideWorkspaceState<S>, 'index' | 'editing' | 'select' | 'requestSlideFocus' | 'setMoveAnnouncement'>;
    canAdd: boolean;
    onChange: (deck: SlideDeck<S,C>, label: string) => void;
    create: (index: number) => {slide:S;content:C};
    duplicate: (slide:S,content:C) => {slide:S;content:C} | undefined;
}>) {
    const {index,editing,select,requestSlideFocus,setMoveAnnouncement}=workspace;
    const add=()=>{if(!editing||!canAdd){return;}const next=create(deck.slides.length);onChange(insertSlide(deck,next.slide,next.content),'Slide added');select(deck.slides.length);};
    const duplicate=(position=index)=>{if(!editing||!canAdd){return;}const source=deck.slides[position];if(!source||!Object.hasOwn(deck.content,source.id)){return;}const next=duplicateFactory(source,deck.content[source.id]);if(!next){return;}onChange(insertSlide(deck,next.slide,next.content,position+1),'Slide duplicated');requestSlideFocus(next.slide.id);select(position+1);};
    const remove=(position=index)=>{if(!editing||deck.slides.length<=1){return;}const next=removeSlide(deck,deck.slides[position].id);onChange(next,'Slide deleted');const nextIndex=Math.min(position,next.slides.length-1);requestSlideFocus(next.slides[nextIndex].id);select(nextIndex);};
    const move=(offset:number,position=index)=>{const target=position+offset;if(!editing||target<0||target>=deck.slides.length){return;}const source=deck.slides[position];const slides=[...deck.slides];slides.splice(position,1);slides.splice(target,0,source);onChange({...deck,slides},'Slide moved');requestSlideFocus(source.id);select(target);};
    const reorder=(sourceId:string,targetId:string,after=false)=>{const source=deck.slides.find(item=>item.id===sourceId);if(!editing||!source||sourceId===targetId){return;}const next=reorderSlide(deck,sourceId,targetId,after);onChange(next,'Slide moved');select(next.slides.findIndex(item=>item.id===deck.slides[index].id));setMoveAnnouncement(`Slide order updated. ${source.title} is now slide ${next.slides.indexOf(source)+1}.`);};
    return {add,duplicate,remove,move,reorder};
}
