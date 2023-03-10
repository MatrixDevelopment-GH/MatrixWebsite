import type { Response } from "../../types/api";
import type { NextApiRequest, NextApiResponse } from "next";
import type {
    RateLimiter,
    RateLimitOptions,
    SendErrorOptions
} from "../../types/api";

import fetch from "node-fetch";
import LRU from "lru-cache";

/**
 * Fetches data from an API endpoint using node-fetch.
 * @param {string} endpoint The endpoint to fetch data from.
 * @returns
 */
export async function fetchData<T = any>(
    endpoint: string
): Promise<T | undefined> {
    let data: T | undefined = undefined;

    await fetch(endpoint, {
        headers: {
            Authorization: `Bot ${process.env.TOKEN}`
        }
    })
        // @ts-ignore
        .then((res): Promise<T> => res.json())
        .then((res: T): void => {
            if ((res as any).message === "401: Unauthorized") data = undefined;
            else data = res;
        })
        .catch((): void => (data = undefined));

    return data;
}

/**
 * Sends the data receives from `fetchData` to the site's API endpoint.
 * @param {NextApiResponse<Response<any>>} res `res` param from Next.js API route handler.
 * @param {any} data The data to send to the endpoint.
 * @returns
 */
export function sendData<DataType = any>(
    res: NextApiResponse<Response<DataType>>,
    data: DataType
): void {
    return res.send({
        code: 200,
        message: "Success",
        data
    });
}

/**
 * Sends an error message and status code to an API endpoint.
 * @param {NextApiResponse<Response<any>>} res `res` param from Next.js API route handler.
 * @param {SendErrorOptions} options Options for the error message.
 * @returns
 */
export function sendError<DataType = any>(
    res: NextApiResponse<Response<DataType>>,
    options: SendErrorOptions
): void {
    return res.send({
        code: options.code,
        message: options.message
    });
}

/**
 * API custom ratelimiter. An interval of 60 * 1000 represents 60 seconds and an uniqueTokenPerInterval of 500 means a maximum of 500 users per second.
 * @param {RateLimitOptions} options Options for the ratelimiter.
 * @returns
 */
export function rateLimiter<T extends NextApiResponse<Response<any>>>(
    options: RateLimitOptions
): RateLimiter<T> {
    const tokenCache: LRU<unknown, unknown> = new LRU({
        max: parseInt((options.uniqueTokenPerInterval || 500).toString(), 10),
        ttl: parseInt((options.interval || 60000).toString(), 10)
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
                        if (req.headers.authorization === process.env.API_KEY)
                            return resolve();
                        return callback(isRateLimited, reject, resolve);
                    } else callback(isRateLimited, reject, resolve);
                }
            )
    };
}

/**
 * Utility function to validate the credentials of an API request.
 * @param {NextApiRequest} req  `req` param from Next.js API route handler.
 * @param {NextApiResponse<Response<T>>} res `res` param from Next.js API route handler.
 * @param {boolean | undefined} privateRoute Determines whether the API route is private.
 * @returns
 */
export async function validateCredentials<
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
                        message: res.statusMessage
                    });

                    return false;
                }
            } else {
                res.statusMessage = "Unauthorized";
                res.status(401).send({
                    code: res.statusCode,
                    message: res.statusMessage
                });

                return false;
            }
        } else {
            res.statusMessage = "Unauthorized";
            res.status(401).send({
                code: res.statusCode,
                message: res.statusMessage
            });

            return false;
        }
    } else return true;
}
