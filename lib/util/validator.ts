import type { NextApiRequest, NextApiResponse } from "next";
import type { Response } from "../../typings/api";
import { prisma } from "../client";

export default async function validateCredentials(req: NextApiRequest, res: NextApiResponse<Response<unknown>>): Promise<boolean> {
    if (req.headers && !req.headers.authorization) {
        res.statusMessage = "401: Unauthorized";
        res.status(401).send({
            code: res.statusCode,
            message: res.statusMessage
        });

        return false;
    } else if (req.headers && !await prisma.apiUser.findUnique({
        where: {
            key: req.headers.authorization
        }
    })) {
        res.statusMessage = "401: Unauthorized";
        res.status(401).send({
            code: res.statusCode,
            message: res.statusMessage
        });

        return false;
    } else return true;
}