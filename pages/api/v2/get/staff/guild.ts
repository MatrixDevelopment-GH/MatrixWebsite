import type { APIGuild as Guild } from "discord-api-types/v10";
import type { RateLimiter, Response } from "../../../../../types/api";
import type { NextApiRequest, NextApiResponse } from "next";

import {
    fetchData,
    sendData,
    sendError,
    rateLimiter,
    validateCredentials
} from "../../../../../lib/util/api";

const limiter: RateLimiter = rateLimiter({
    interval: 60 * 1000,
    uniqueTokenPerInterval: 500
});

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse<Response<Guild>>
): Promise<void> {
    if (req.method === "GET") {
        if (
            !(await validateCredentials(
                req,
                res as NextApiResponse<unknown>,
                true
            ))
        )
            return;

        try {
            await limiter.check(req, res, 10, "CACHE_TOKEN");

            const data: Guild = await fetchData<Guild>(
                `https://discord.com/api/v${process.env.DISCORD_API_VERSION}/guilds/${process.env.STAFF_SERVER_ID}?with_counts=true`
            );
            return sendData(res, data);
        } catch {
            return sendError(res, {
                code: 429,
                message: "Rate limit exceeded"
            });
        }
    }
}
