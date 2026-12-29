import type { VideoAsset } from './shared.js';
export declare function joinMp4(clips: VideoAsset[], load: (id: string) => Promise<Buffer>, signal: AbortSignal): Promise<Buffer<ArrayBuffer>>;
