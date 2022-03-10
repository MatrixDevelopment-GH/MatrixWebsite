import type { NextApiRequest, NextApiResponse } from "next";
import type { RateLimiter } from "../../../../typings/api";
import type { Response } from "../../../../typings/api";

import fetch from "node-fetch";
import rateLimiter from "../../../../lib/util/ratelimiter";
import validateCredentials from "../../../../lib/util/validator";

type GuildData = unknown;

const limiter: RateLimiter = rateLimiter({
    interval: 60 * 1000, // 60 seconds
    uniqueTokenPerInterval: 500, // Max 500 users per second
});

export default async function handler(req: NextApiRequest, res: NextApiResponse<Response<GuildData>>): Promise<void> {
    if (req.method === "GET") {
        try {
            await limiter.check(res, 10, "CACHE_TOKEN");
            if (!await validateCredentials(req, res as NextApiResponse<unknown>)) return;

            const data: unknown = await (await fetch("https://discord.com/api/v9/guilds/755687537753718815", {
                headers: {
                    "Authorization": `Bot ${process.env.TOKEN}`
                }
            })).json();
    
            res.statusMessage = "200: Success";
    
            return res.status(200).send({
                code: res.statusCode,
                message: res.statusMessage,
                data
            });
        } catch {
            res.statusMessage = "429: Rate limit exceeded"
            return res.status(429).send({
                code: res.statusCode,
                message: res.statusMessage
            });
        }
    }
}