import { APIUser, APIMember } from "./Interfaces";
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

    public async resolveInformation(req: Request): Promise <APIUser | APIMember | null> {
        if (!req.session.token) return null;

        const userReq = await fetch("https://discord.com/api/users/@me", { 
            headers: {
                "Authorization": `Bearer ${req.session.token}`
            }
        });

        const user: User = await userReq.json(); 
        if (!user.id) return null;

        const guild: Guild = this.client.guilds.cache.get("755687537753718815"); // Matrix Development server 
        if (!guild) return {
            user: user
        };

        const member: GuildMember = await guild.members.fetch(user.id);
        if (!member) return {
            user: user
        };

        return {
            user: member
        };
    };
};