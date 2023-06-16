import {
	faRocket,
	faSmile,
	faStarHalfStroke,
	faUserFriends,
	faWrench,
} from "@fortawesome/free-solid-svg-icons";
import type {
	APIEmbed as Embed,
	APIGuild as Guild,
	APIGuildMember as GuildMember,
} from "discord-api-types/v10";
import LRU from "lru-cache";
import type { NextApiRequest, NextApiResponse } from "next";
import type { Session } from "next-auth";
import fetch from "node-fetch";

import { applicationWebhooks } from "./constants";
import Format from "./format";
import type {
	Feature,
	FormAnswer,
	FormType,
	RateLimitOptions,
	RateLimiter,
	Response,
	SendErrorOptions,
} from "../../typings";

/**
 * Utility class for handling APIs.
 */
export default class Util {
	/**
	 * Fetches data from an API endpoint using node-fetch.
	 * @param {string} endpoint The endpoint to fetch data from.
	 * @returns
	 */
	public static async fetchData<T = any>(
		endpoint: string
	): Promise<T | undefined> {
		let data: T | undefined = undefined;

		await fetch(endpoint, {
			headers: {
				Authorization: `Bot ${process.env.TOKEN}`,
			},
		})
			// @ts-ignore
			.then((res): Promise<T> => res.json())
			.then((res: T): void => {
				if ((res as any).message === "401: Unauthorized")
					data = undefined;
				else data = res;
			})
			.catch((): void => (data = undefined));

		return data;
	}

	/**
	 * Fetches the features of the Discord server.
	 * @param {Guild} data The guild data from the API.
	 * @returns
	 */
	public static getFeatures = (data: Guild | null): Feature[] => {
		return [
			{
				icon: faUserFriends,
				title: `${
					data && data["approximate_member_count"]
						? data["approximate_member_count"]
						: 2000
				} Members`,
				description:
					"A welcoming, interactive and engaging community environment with giveaways, events, self roles and much more.",
				color: "orange",
			},
			{
				icon: faSmile,
				title: `${
					data && data["emojis"] ? data["emojis"].length : 141
				} Emojis`,
				description:
					"Stand out among the crowd with the wide variety of awesome, shiny emojis for you to use to express yourself!",
				color: "green",
			},
			{
				icon: faStarHalfStroke,
				title: `${data && data.roles ? data.roles.length : 87} Roles`,
				description:
					"Assign yourself some shiny new roles to let us know who you are, or simply assign yourself notification roles to be notified when important updates are announced.",
				color: "blue",
			},
			{
				title: "Extensive Products",
				description:
					"We've created several Discord bots for our members to use for free ranging from music to server management.",
				color: "purple",
			},
			{
				icon: faWrench,
				title: "Various Services",
				description:
					"We offer services regarding front/backend, API's (web development) and Discord bot development.",
				color: "indigo",
			},
			{
				icon: faRocket,
				title: `Level ${
					data && data["premium_tier"] ? data["premium_tier"] : "2"
				} Boosted`,
				description: `Enjoy the Nitro perks of a level ${
					data ? data["premium_tier"] : "2"
				} boosted Discord server, including a wider range of emojis, better audio quality and enhanced streaming quality.`,
				color: "pink",
			},
		];
	};

	/**
	 * Posts an application to the Discord applications webhook.
	 * @param {FormType} type The form type.
	 * @param {FormAnswer[]} form The form answers.
	 * @param {GuildMember} member The guild member who submitted the form.
	 * @param {Session["user"] | undefined} user The user who submitted the form.
	 */
	public static async postApplication(
		type: FormType,
		form: FormAnswer[],
		member: GuildMember | null,
		user?: Session["user"]
	): Promise<void> {
		const message: { embeds?: Embed[] } = {
			embeds: [
				{
					author: {
						name: `${Format.capitalise(
							type
						)} Application submitted by ${member?.user?.username}#${
							member?.user?.discriminator
						}`,
						icon_url: `https://cdn.discordapp.com/avatars/${member?.user?.id}/${member?.user?.avatar}.png?size=4096`,
					},
					color: 0x2f3136,
					thumbnail: {
						url: `https://cdn.discordapp.com/avatars/${member?.user?.id}/${member?.user?.avatar}.png?size=4096`,
					},
					description:
						`**__Applicant Information__**\n**Username:** ${member?.user?.username}#${member?.user?.discriminator}\n**Email:** ${user?.email}\n**ID:** ${user?.id}\n\n**__Applicant Answers__**\n` +
						form
							.map(
								(question: FormAnswer): string =>
									`${question.question} ${question.answer}`
							)
							.join("\n"),
					timestamp: new Date().toISOString(),
				},
			],
		};

		fetch(applicationWebhooks[type], {
			method: "POST",
			headers: {
				"content-type": "application/json",
			},
			body: JSON.stringify(message),
		});
	}

	/**
	 * Sends the data receives from `fetchData` to the site's API endpoint.
	 * @param {NextApiResponse<Response<any>>} res `res` param from Next.js API route handler.
	 * @param {any} data The data to send to the endpoint.
	 * @returns
	 */
	public static sendData<DataType = any>(
		res: NextApiResponse<Response<DataType>>,
		data: DataType
	): void {
		return res.send({
			code: 200,
			message: "Success",
			data,
		});
	}

	/**
	 * Sends an error message and status code to an API endpoint.
	 * @param {NextApiResponse<Response<any>>} res `res` param from Next.js API route handler.
	 * @param {SendErrorOptions} options Options for the error message.
	 * @returns
	 */
	public static sendError<DataType = any>(
		res: NextApiResponse<Response<DataType>>,
		options: SendErrorOptions
	): void {
		return res.send({
			code: options.code,
			message: options.message,
		});
	}

	/**
	 * API custom ratelimiter. An interval of 60 * 1000 represents 60 seconds and an uniqueTokenPerInterval of 500 means a maximum of 500 users per second.
	 * @param {RateLimitOptions} options Options for the ratelimiter.
	 * @returns
	 */
	public static rateLimiter<T extends NextApiResponse<Response<any>>>(
		options: RateLimitOptions
	): RateLimiter<T> {
		const tokenCache: LRU<unknown, unknown> = new LRU({
			max: parseInt(
				(options.uniqueTokenPerInterval || 500).toString(),
				10
			),
			ttl: parseInt((options.interval || 60000).toString(), 10),
		});

		function callback(
			isRateLimited: boolean,
			reject: (reason?: any) => void,
			resolve: (value: void) => void
		): void {
			return isRateLimited ? reject() : resolve();
		}

		return {
			check: (
				req: NextApiRequest,
				res: T,
				limit: number,
				token: string
			): Promise<void> =>
				new Promise(
					(
						resolve: (value: void) => void,
						reject: (reason?: any) => void
					): void => {
						const tokenCount: number[] = (tokenCache.get(
							token
						) as number[]) || [0];

						if (tokenCount[0] === 0) {
							tokenCache.set(token, tokenCount);
						}

						tokenCount[0] += 1;

						const currentUsage: number = tokenCount[0];
						const isRateLimited: boolean =
							currentUsage >= parseInt(limit.toString(), 10);
						res.setHeader("X-RateLimit-Limit", limit);
						res.setHeader(
							"X-RateLimit-Remaining",
							isRateLimited ? 0 : limit - currentUsage
						);

						if (req.headers.authorization) {
							if (
								req.headers.authorization ===
								process.env.API_KEY
							)
								return resolve();
							return callback(isRateLimited, reject, resolve);
						} else callback(isRateLimited, reject, resolve);
					}
				),
		};
	}

	/**
	 * Utility function to validate the credentials of an API request.
	 * @param {NextApiRequest} req  `req` param from Next.js API route handler.
	 * @param {NextApiResponse<Response<T>>} res `res` param from Next.js API route handler.
	 * @param {boolean | undefined} privateRoute Determines whether the API route is private.
	 * @returns
	 */
	public static async validateCredentials<
		T extends NextApiResponse<Response<any>>
	>(req: NextApiRequest, res: T, privateRoute?: boolean): Promise<boolean> {
		if (privateRoute) {
			if (req.headers) {
				if (typeof req.headers.authorization === "string") {
					if (req.headers.authorization === process.env.API_KEY)
						return true;
					else {
						res.statusMessage = "Unauthorized";
						res.status(401).send({
							code: res.statusCode,
							message: res.statusMessage,
						});

						return false;
					}
				} else {
					res.statusMessage = "Unauthorized";
					res.status(401).send({
						code: res.statusCode,
						message: res.statusMessage,
					});

					return false;
				}
			} else {
				res.statusMessage = "Unauthorized";
				res.status(401).send({
					code: res.statusCode,
					message: res.statusMessage,
				});

				return false;
			}
		} else return true;
	}
}
