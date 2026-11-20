import type { Data } from '@puckeditor/core';
import type {
    LessonSlide,
    PuckSlideContentInput,
    SlideRootContainer,
    SlideSimulatorLayoutInput,
} from './contracts/types.gen';

export type SlideCanvasBlock = PuckSlideContentInput['content'][number];
export type SlideCanvasComponents = {
    [Block in SlideCanvasBlock as Block['type']]: Omit<Block['props'], 'id'>;
};
export type SlideCanvasRootProps = {
    container?: SlideRootContainer | null;
    title?: string;
    simulator?: SlideSimulatorLayoutInput;
    // Metadata view fields are bound to lesson.slides by the host adapter.
    transition?: LessonSlide['transition'];
    durationSeconds?: number;
};
export type PuckSlideData = Data<SlideCanvasComponents, SlideCanvasRootProps>;
