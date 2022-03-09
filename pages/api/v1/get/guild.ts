import type { NextApiRequest, NextApiResponse } from "next";
import type { Response } from "../../../../typings/api";

import fetch from "node-fetch";
import validateCredentials from "../../../../lib/util/validator";

type GuildData = unknown;

export default async function handler(req: NextApiRequest, res: NextApiResponse<Response<GuildData>>): Promise<void> {
    if (req.method === "GET") {
        if (!await validateCredentials(req, res as NextApiResponse<unknown>)) return;

        const data: unknown = await (await fetch("https://discord.com/api/v9/guilds/755687537753718815", {
            headers: {
                "Authorization": `Bot ${process.env.TOKEN}`
            }
        })).json();

        res.statusMessage = "200: Success";

        return res.status(200).send({
            code: res.statusCode,
            message: res.statusMessage,
            data
        });
    }
}