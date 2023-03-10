import type { APIGuildScheduledEvent as GuildScheduledEvent } from "discord-api-types/v10";
import type { RateLimiter, Response } from "../../../../types/api";
import type { NextApiRequest, NextApiResponse } from "next";

import {
    fetchData,
    rateLimiter,
    sendData,
    sendError,
    validateCredentials
} from "../../../../lib/util/api";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse<Response<GuildScheduledEvent[] | undefined>>
): Promise<void> {
    const limiter: RateLimiter<typeof res> = rateLimiter({
        interval: 60 * 1000,
        uniqueTokenPerInterval: 500
    });

    if (req.method === "GET") {
        if (!(await validateCredentials<typeof res>(req, res, true))) return;

        try {
            await limiter.check(req, res, 10, "CACHE_TOKEN");

            const data: GuildScheduledEvent[] | undefined = await fetchData<
                GuildScheduledEvent[]
            >(
                `https://discord.com/api/v${process.env.DISCORD_API_VERSION}/guilds/${process.env.SERVER_ID}/scheduled-events?with_user_count=true`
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
