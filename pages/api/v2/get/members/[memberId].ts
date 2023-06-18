import type { APIGuildMember as GuildMember } from "discord-api-types/v10";
import type { NextApiRequest, NextApiResponse } from "next";

import Util from "lib/util";
import type { RateLimiter, Response } from "typings";

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse<Response<GuildMember | undefined>>
): Promise<void> {
	const {
		memberId,
		staff
	}: {
		[key: string]: string | string[];
	} = req.query;

	const limiter: RateLimiter<typeof res> = Util.rateLimiter({
		interval: 60 * 1000,
		uniqueTokenPerInterval: 500
	});

	if (req.method === "GET") {
		if (!(await Util.validateCredentials<typeof res>(req, res, true)))
			return;

		try {
			await limiter.check(req, res, 10, "CACHE_TOKEN");

			const data: GuildMember | undefined =
				staff === "true"
					? await Util.fetchData<GuildMember>(
							`https://discord.com/api/v${process.env.DISCORD_API_VERSION}/guilds/${process.env.STAFF_SERVER_ID}/members/${memberId}`
					  )
					: await Util.fetchData<GuildMember>(
							`https://discord.com/api/v${process.env.DISCORD_API_VERSION}/guilds/${process.env.SERVER_ID}/members/${memberId}`
					  );
			return Util.sendData(res, data);
		} catch {
			return Util.sendError(res, {
				code: 429,
				message: "Rate limit exceeded"
			});
		}
	}
}
