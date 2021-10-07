import { Request } from "express";
import { User } from "discord.js";
import fetch from "node-fetch";
import MatrixClient from "../client/Client";

declare module "express-session" {
    export interface SessionData {
        token: string;
    }
};

export default class OAuth2 {
    protected client: MatrixClient;

    public constructor(client: MatrixClient) {
        this.client = client;
    };

    public async resolveInformation(req: Request): Promise <User | null> {
        if (!req.session.token) return null;

        const userReq = await fetch("https://discord.com/api/users/@me", {
            headers: {
                Authorization: `Bearer ${req.session.token}`,
            },
        });

        const user: User = await userReq.json();
        if (!user.id) return null;

        return user;
    };
};