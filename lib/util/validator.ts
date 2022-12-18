import type { NextApiRequest, NextApiResponse } from "next";
import type { Response } from "../../types/api";
// import { prisma } from "../client";

export default async function validateCredentials(req: NextApiRequest, res: NextApiResponse<Response<unknown>>, privateRoute?: boolean): Promise<boolean> {
    if (privateRoute) {
        if (req.headers) {
            if (typeof req.headers.authorization === "string") {
                if (req.headers.authorization === process.env.API_KEY) return true;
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
    } /*else {
        if (req.headers && typeof req.headers.authorization === "undefined") {
            res.statusMessage = "Unauthorized";
            res.status(401).send({
                code: res.statusCode,
                message: res.statusMessage
            });

            return false;
        } else if (typeof req.headers.authorization !== "undefined" && (!await prisma.apiUser.findUnique({
            where: {
                key: req.headers.authorization
            }
        }) || req.headers.authorization !== process.env.API_KEY)) {
            res.statusMessage = "Unauthorized";
            res.status(401).send({
                code: res.statusCode,
                message: res.statusMessage
            });

            return false;
        }*/ else return true;
    // }
}