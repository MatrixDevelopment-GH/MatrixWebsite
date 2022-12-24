import type {
    APIGuild as Guild,
    APIGuildMember as GuildMember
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

const limiter: RateLimiter = rateLimiter({
    interval: 60 * 1000,
    uniqueTokenPerInterval: 500
});

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse<Response<GuildMember[]>>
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

            let boosters: GuildMember[] = [];
            let highestId: string | undefined = undefined;

            const members: number = (
                await fetchData<Guild>(
                    `https://discord.com/api/v${process.env.DISCORD_API_VERSION}/guilds/${process.env.SERVER_ID}?with_counts=true`
                )
            ).approximate_member_count!;
            const threshold: number = parseInt(
                (parseInt(members.toString()[0]) + 1).toString() + "000"
            );

            for (let i: number = 1000; i <= threshold; i += 1000) {
                if (!highestId) {
                    const data: GuildMember[] = await fetchData<GuildMember[]>(
                        `https://discord.com/api/v${process.env.DISCORD_API_VERSION}/guilds/${process.env.SERVER_ID}/members?limit=1000`
                    );
                    highestId = data[data.length - 1].user?.id;

                    data.filter(
                        (member: GuildMember): boolean =>
                            member.roles?.includes(
                                "764581469108043788"
                            ) as boolean
                    ).forEach((member: GuildMember): number =>
                        boosters.push(member)
                    );
                } else if (highestId) {
                    const data: GuildMember[] = await fetchData<GuildMember[]>(
                        `https://discord.com/api/v${process.env.DISCORD_API_VERSION}/guilds/${process.env.SERVER_ID}/members?limit=1000&after=${highestId}`
                    );
                    highestId = data[data.length - 1].user?.id;

                    data.filter(
                        (member: GuildMember): boolean =>
                            member.roles?.includes(
                                "764581469108043788"
                            ) as boolean
                    ).forEach((member: GuildMember): number =>
                        boosters.push(member)
                    );
                }
            }

            return boosters.length !== 0
                ? sendData(res, boosters)
                : sendError(res, {
                      code: 404,
                      message: "No boosters found"
                  });
        } catch {
            return sendError(res, {
                code: 429,
                message: "Rate limit exceeded"
            });
        }
    }
}
