import type { NextApiRequest, NextApiResponse } from "next";

export type RateLimiter = {
    check: (req: NextApiRequest, res: NextApiResponse<Response>, limit: number, token: string) => Promise<void>;
}

export type Response<T = any> = {
    code: number;
    message: string;
    data?: T;
};