import type { APIGuildScheduledEvent as GuildScheduledEvent } from "discord-api-types/v10";
import type { NextApiRequest, NextApiResponse } from "next";

import Util from "lib/util";
import type { RateLimiter, Response } from "typings";

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse<Response<GuildScheduledEvent[] | undefined>>
): Promise<void> {
	const limiter: RateLimiter<typeof res> = Util.rateLimiter({
		interval: 60 * 1000,
		uniqueTokenPerInterval: 500
	});

	if (req.method === "GET") {
		if (!(await Util.validateCredentials<typeof res>(req, res, true)))
			return;

		try {
			await limiter.check(req, res, 10, "CACHE_TOKEN");

			const data: GuildScheduledEvent[] | undefined =
				await Util.fetchData<GuildScheduledEvent[]>(
					`https://discord.com/api/v${process.env.DISCORD_API_VERSION}/guilds/${process.env.SERVER_ID}/scheduled-events?with_user_count=true`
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
