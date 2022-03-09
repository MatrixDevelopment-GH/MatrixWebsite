import type { NextApiRequest, NextApiResponse } from "next";
import type { Response } from "../../../../typings/api";

type LinkData = {
    website: string;
    server: string;
};

export default async function handler(req: NextApiRequest, res: NextApiResponse<Response<LinkData>>): Promise<void> {
    res.statusMessage = "200: Success";

    return res.status(200).send({
        code: res.statusCode,
        message: res.statusMessage,
        data: {
            website: "https://matrixxdev.xyz",
            server: "https://matrixdev.xyz/discord"
        }
    });
}