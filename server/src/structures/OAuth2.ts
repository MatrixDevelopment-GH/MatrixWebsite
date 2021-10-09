import { Guild, GuildMember, User } from "discord.js";
import { Request } from "express";

import MatrixClient from "../client/Client";

import fetch from "node-fetch";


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

    public async resolveInformation(req: Request): Promise<GuildMember | User | null> {
        if (!req.session.token) return null;

        const userRequest = await fetch("https://discord.com/api/users/@me", { 
            headers: {
                "Authorization": `Bearer ${req.session.token}`
            }
        });

        const user: User = await userRequest.json(); 
        if (!user.id) return null;

        return user;
    };
};