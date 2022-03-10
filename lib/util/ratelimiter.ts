import type { NextApiResponse } from "next";
import type { RateLimiter } from "../../typings/api";
import LRU from "lru-cache";

type RateLimitOptions = {
    uniqueTokenPerInterval: number;
    interval: number;
};

export default function rateLimiter(options: RateLimitOptions): RateLimiter {
    const tokenCache: LRU<unknown, unknown> = new LRU({
        max: parseInt((options.uniqueTokenPerInterval || 500).toString(), 10),
        maxAge: parseInt((options.interval || 60000).toString(), 10),
    });

    return {
        check: (res: NextApiResponse<any>, limit: number, token: string): Promise<void> =>
            new Promise((resolve: (value: void) => void, reject: (reason?: any) => void): void => {
                const tokenCount: number[] = tokenCache.get(token) as number[] || [0];
                if (tokenCount[0] === 0) {
                    tokenCache.set(token, tokenCount);
                }
                tokenCount[0] += 1;

                const currentUsage: number = tokenCount[0];
                const isRateLimited: boolean = currentUsage >= parseInt(limit.toString(), 10);
                res.setHeader("X-RateLimit-Limit", limit);
                res.setHeader(
                    "X-RateLimit-Remaining",
                    isRateLimited ? 0 : limit - currentUsage
                );

                return isRateLimited ? reject() : resolve();
            }),
    };
};