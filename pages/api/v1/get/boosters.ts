import type { Guild, GuildMember, RateLimiter, Response } from "../../../../types/api";
import type { NextApiRequest, NextApiResponse } from "next";

import fetch from "node-fetch";
import rateLimiter from "../../../../lib/util/ratelimiter";
import validateCredentials from "../../../../lib/util/validator";

const limiter: RateLimiter = rateLimiter({
    interval: 60 * 1000, // 60 seconds
    uniqueTokenPerInterval: 500, // Max 500 users per second
});

export default async function handler(req: NextApiRequest, res: NextApiResponse<Response<GuildMember[]>>): Promise<void> {
    if (req.method === "GET") {
        if (!await validateCredentials(req, res as NextApiResponse<unknown>, true)) return;

        try {
            await limiter.check(req, res, 10, "CACHE_TOKEN");
            let boosters: GuildMember[] = [];
            let highestId: string | undefined = undefined;

            const members: number = (await (await fetch("https://discord.com/api/v10/guilds/755687537753718815?with_counts=true", {
                headers: {
                    "Authorization": `Bot ${process.env.TOKEN}`
                }
            })).json() as Guild).approximate_member_count;

            const threshold: number = parseInt((parseInt(members.toString()[0]) + 1).toString() + "000");

            for (let i: number = 1000; i <= threshold; i += 1000) {
                // @ts-ignore
                if (!highestId) {
                    const data: GuildMember[] = await (await fetch(`https://discord.com/api/v10/guilds/755687537753718815/members?limit=1000`, {
                        headers: {
                            "Authorization": `Bot ${process.env.TOKEN}`
                        }
                    })).json() as GuildMember[];

                    highestId = data[data.length - 1].user.id;

                    data.filter((member: GuildMember): boolean => member.roles?.includes("764581469108043788") as boolean).forEach((member: GuildMember): number => boosters.push(member));
                } else if (highestId) {
                    const data: GuildMember[] = await (await fetch(`https://discord.com/api/v10/guilds/755687537753718815/members?limit=1000&after=${highestId}`, {
                        headers: {
                            "Authorization": `Bot ${process.env.TOKEN}`
                        }
                    })).json() as GuildMember[];

                    highestId = data[data.length - 1].user.id;
                    data.filter((member: GuildMember): boolean => member.roles?.includes("764581469108043788") as boolean).forEach((member: GuildMember): number => boosters.push(member));
                }
            }

            res.statusMessage = "Success";

            return res.status(200).send({
                code: res.statusCode,
                message: res.statusMessage,
                data: boosters.length !== 0 ? boosters : undefined
            });
        } catch {
            res.statusMessage = "Rate limit exceeded";
            return res.status(429).send({
                code: res.statusCode,
                message: res.statusMessage
            });
        }
    }
}