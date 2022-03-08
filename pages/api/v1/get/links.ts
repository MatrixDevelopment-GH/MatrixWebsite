import type { NextApiRequest, NextApiResponse } from "next";
import type { Response } from "../../../../typings/api";

type LinkData = {
    website: string;
    server: string;
}

export default function handler(_req: NextApiRequest, res: NextApiResponse<Response<LinkData>>): void {
    res.statusMessage = "Success";

    return res.status(200).send({
        code: res.statusCode,   
        status: res.statusMessage,
        data: {
            website: "https://matrixxdev.xyz",
            server: "https://matrixdev.xyz/discord"
        },
    });
}