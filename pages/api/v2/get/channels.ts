import type {
    APIGuildChannel as GuildChannel,
    GuildChannelType
} from "discord-api-types/v10";
import type { RateLimiter, Response } from "../../../../types/api";
import type { NextApiRequest, NextApiResponse } from "next";

import {
    fetchData,
    rateLimiter,
    sendData,
    sendError,
    validateCredentials
} from "../../../../lib/util/api";

const limiter: RateLimiter<GuildChannel<GuildChannelType>[]> = rateLimiter({
    interval: 60 * 1000,
    uniqueTokenPerInterval: 500
});

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse<Response<GuildChannel<GuildChannelType>[]>>
): Promise<void> {
    if (req.method === "GET") {
        if (
            !(await validateCredentials<GuildChannel<GuildChannelType>[]>(
                req,
                res,
                true
            ))
        )
            return;

        try {
            await limiter.check(req, res, 10, "CACHE_TOKEN");

            const data: GuildChannel<GuildChannelType>[] = await fetchData<
                GuildChannel<GuildChannelType>[]
            >(
                `https://discord.com/api/v${process.env.DISCORD_API_VERSION}/guilds/${process.env.SERVER_ID}/channels`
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
