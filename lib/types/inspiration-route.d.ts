import type { IncomingMessage, ServerResponse } from 'node:http';
export interface InspirationRouteDeps {
    fetch?: typeof fetch;
    /** Resolve the transport for each request so settings changes take effect without a restart. */
    getFetch?: () => typeof fetch;
}
export declare function createInspirationRoute(deps?: InspirationRouteDeps): (req: IncomingMessage, res: ServerResponse) => Promise<void>;
export declare function drainCacheWrites(): Promise<void>;
