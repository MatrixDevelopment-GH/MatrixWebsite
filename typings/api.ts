import type { NextApiResponse } from "next";

export type RateLimiter = {
    check: (res: NextApiResponse<any>, limit: number, token: string) => Promise<void>;
}

export type Response<T> = {
    code: number;
    message: string;
    data?: T;
};