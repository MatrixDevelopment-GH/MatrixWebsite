import type { NextApiRequest, NextApiResponse } from "next";

import passport from "passport";

export default async function handler(req: NextApiRequest, res: NextApiResponse<void>): Promise<void> {
    passport.authenticate("discord", {
        failureRedirect: "/forbidden",
        successRedirect: "/"
    });
}