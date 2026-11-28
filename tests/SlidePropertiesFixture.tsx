import { BootstrapProperties } from '@signalsafe/content-editor-react/BootstrapProperties';
import type { ComponentProps } from 'react';
import { zPuckSlideContentInput } from '../src/contracts/zod.gen';
import { slideActions } from '../src/slideContentPolicy';

export function SlidePropertiesFixture(props: Omit<ComponentProps<typeof BootstrapProperties>, 'acceptsValue'>) {
    return <BootstrapProperties {...props} actions={slideActions} acceptsValue={(name, value) =>
        zPuckSlideContentInput.safeParse({
            root: { props: { title: '', simulator: { visible: false, size: 'medium', position: 'right' } } },
            content: [{ ...props.block, props: { ...props.block.props, [name]: value } }],
        }).success
    } />;
}
