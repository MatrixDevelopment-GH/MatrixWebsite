import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse<void>): Promise<void> {
    const clientID: string = "859422848199819284";
    const callbackURL: string = encodeURIComponent(process.env.NODE_ENV !== "production" ? "http://localhost:3000" + process.env.CALLBACK_URL : "https://matrixdev.xyz" + process.env.CALLBACK_URL);
    res.redirect(`https://discord.com/api/oauth2/authorize?client_id=${clientID}&redirect_url=${encodeURIComponent("http://localhost:3000/api/oauth/redirect")}&response_type=code&scope=${encodeURIComponent("identify guilds")}`);
}