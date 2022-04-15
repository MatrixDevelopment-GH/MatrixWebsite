import type { GuildMember, RateLimiter, Response } from "../../../../../types/api";
import type { NextApiRequest, NextApiResponse } from "next";

import fetch from "node-fetch";
import rateLimiter from "../../../../../lib/util/ratelimiter";
import validateCredentials from "../../../../../lib/util/validator";

const limiter: RateLimiter = rateLimiter({
    interval: 60 * 1000, // 60 seconds
    uniqueTokenPerInterval: 500, // Max 500 users per second
});

export default async function handler(req: NextApiRequest, res: NextApiResponse<Response<GuildMember>>): Promise<void> {
    const { memberId, staff }: {
        [key: string]: string | string[];
    } = req.query;

    if (req.method === "GET") {
        if (!await validateCredentials(req, res as NextApiResponse<unknown>, true)) return;

        try {
            await limiter.check(req, res, 10, "CACHE_TOKEN");

            const data: GuildMember = staff === "true" ? await (await fetch(`https://discord.com/api/v9/guilds/844417768555151362/members/${memberId}`, {
                headers: {
                    "Authorization": `Bot ${process.env.TOKEN}`
                }
            })).json() as GuildMember : await (await fetch(`https://discord.com/api/v9/guilds/755687537753718815/members/${memberId}`, {
                headers: {
                    "Authorization": `Bot ${process.env.TOKEN}`
                }
            })).json() as GuildMember;
    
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