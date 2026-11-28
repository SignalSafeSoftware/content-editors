import { expect, it } from 'vitest';
import { removeBlockFamily } from '@signalsafe/content-editor-react/authoringActions';
import { validateSlideContent } from '../src/slideDocument';
import type { PuckSlideContentInput } from '../src/contracts/types.gen';
it('keeps a slide valid when deleting a referenced tab and preserves other actions', () => {
    const blocks: PuckSlideContentInput['content'] = [
        {type:'Tabs',props:{id:'tabs',defaultActiveKey:'first'}},
        {type:'Tab',props:{id:'first',parentId:'tabs',eventKey:'first',title:'First'}},
        {type:'Text',props:{id:'text',parentId:'first',text:'Removed with tab'}},
        {type:'Tab',props:{id:'second',parentId:'tabs',eventKey:'second',title:'Second'}},
        {type:'Button',props:{id:'first-action',action:'select-tab',targetId:'tabs',targetKey:'first'}},
        {type:'Button',props:{id:'second-action',action:'select-tab',targetId:'tabs',targetKey:'second'}},
    ];
    const content = removeBlockFamily(blocks,'first');
    expect(content.map(block => block.props.id)).not.toContain('text');
    expect(content.find(block => block.props.id === 'first-action')?.props).toMatchObject({action:'none'});
    expect(content.find(block => block.props.id === 'second-action')?.props).toMatchObject({action:'select-tab',targetId:'tabs',targetKey:'second'});
    expect(content.find(block => block.props.id === 'tabs')?.props).toMatchObject({defaultActiveKey:''});
    const result = validateSlideContent({root:{props:{title:'Example',simulator:{visible:false,size:'medium',position:'right'}}},content});
    expect(result.success ? [] : result.error.issues).toEqual([]);
});
