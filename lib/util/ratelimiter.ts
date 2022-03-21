import type { NextApiRequest, NextApiResponse } from "next";
import type { RateLimiter } from "../../types/api";
import LRU from "lru-cache";

type RateLimitOptions = {
    uniqueTokenPerInterval: number;
    interval: number;
};

export default function rateLimiter(options: RateLimitOptions): RateLimiter {
    const tokenCache: LRU<unknown, unknown> = new LRU({
        max: parseInt((options.uniqueTokenPerInterval || 500).toString(), 10),
        ttl: parseInt((options.interval || 60000).toString(), 10)
    });

    return {
        check: (req: NextApiRequest, res: NextApiResponse<any>, limit: number, token: string): Promise<void> =>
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

                if (req.headers.authorization) {
                    if (req.headers.authorization === process.env.API_KEY) return resolve();
                    return isRateLimited ? reject() : resolve();
                } else isRateLimited ? reject() : resolve();
            }),
    };
};