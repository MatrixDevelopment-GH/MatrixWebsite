import type { NextApiRequest, NextApiResponse } from "next";
import { Response } from "../../../types/api";
import Strategy from "passport-discord";

export default async function handler(req: NextApiRequest, res: NextApiResponse<Response<Strategy.Profile>>): Promise<void> {
    let data: undefined | any = undefined;
    if (req.method === "POST") {
        data = JSON.parse(req.body);
    } else if (req.method === "GET") {
        res.statusMessage = "Success";
        return res.status(200).send({
            code: res.statusCode,
            message: res.statusMessage,
            data: data
        });
    }
}