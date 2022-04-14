import type { Guild, RateLimiter } from "../../../../types/api";
import type { NextApiRequest, NextApiResponse } from "next";
import type { Response } from "../../../../types/api";

import fetch from "node-fetch";
import rateLimiter from "../../../../lib/util/ratelimiter";
import validateCredentials from "../../../../lib/util/validator";

type GuildData = Guild;

const limiter: RateLimiter = rateLimiter({
    interval: 60 * 1000, // 60 seconds
    uniqueTokenPerInterval: 500, // Max 500 users per second
});

export default async function handler(req: NextApiRequest, res: NextApiResponse<Response<GuildData>>): Promise<void> {
    if (req.method === "GET") {
        if (!await validateCredentials(req, res as NextApiResponse<unknown>)) return;

        try {
            await limiter.check(req, res, 10, "CACHE_TOKEN");

            const data: Guild = await (await fetch("https://discord.com/api/v9/guilds/755687537753718815?with_counts=true", {
                headers: {
                    "Authorization": `Bot ${process.env.TOKEN}`
                }
            })).json() as Guild;
    
            res.statusMessage = "Success";
    
            return res.status(200).send({
                code: res.statusCode,
                message: res.statusMessage,
                data
            });
        } catch {
            res.statusMessage = "Rate limit exceeded"
            return res.status(429).send({
                code: res.statusCode,
                message: res.statusMessage
            });
        }
    }
}