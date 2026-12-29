import type { Context } from '@deepseek-ai/cordis';
import type { VideoAsset, VideoHistoryAsset } from './shared.js';
import { type StoredVideo } from './video-store.js';
/** Join finished clips in the given order into one stored MP4 that keeps their original audio. */
export declare function mergeVideos(ctx: Context, film: {
    id: string;
    title: string;
    reference?: VideoHistoryAsset['reference'];
    storyboard?: VideoHistoryAsset['storyboard'];
}, owner: string, clips: VideoAsset[], signal: AbortSignal, target?: {
    root: string;
    path: string;
}): Promise<StoredVideo>;
