import type { UiLanguage } from './locale-language.js';
import { type VideoHistoryAsset, type VideoStudioInput } from '../shared.js';
import { type VideoPlan } from '../video-plan.js';
interface StudioProps {
    lang: UiLanguage;
    initialImage?: VideoStudioInput['reference'];
    initialPrompt?: string;
    initialSource?: {
        asset: VideoHistoryAsset;
        parentId?: string;
    };
    workspaceId?: string | undefined;
    initialPlan?: VideoPlan;
    onReturn?: ((plan?: VideoPlan) => void) | undefined;
}
export declare function VideoStudio({ lang, initialImage, initialPrompt, initialSource, workspaceId, initialPlan, onReturn }: StudioProps): import("react").JSX.Element;
export {};
