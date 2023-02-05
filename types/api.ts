import type { NextApiRequest, NextApiResponse } from "next";

export interface RateLimiter<T> {
    check: (
        req: NextApiRequest,
        res: NextApiResponse<Response<T>>,
        limit: number,
        token: string
    ) => Promise<void>;
}

export interface RateLimitOptions {
    uniqueTokenPerInterval: number;
    interval: number;
}

export type Response<T = any> = {
    code: number;
    message: string;
    data?: T;
};

export interface SendErrorOptions {
    code: number;
    message: string;
}
