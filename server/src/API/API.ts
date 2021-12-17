import express, { Application, Request, Response } from "express";

import GuildRouter from "./routers/GuildRouter";
import MatrixClient from "../client/Client";
import MemberRouter from "./routers/MemberRouter";
import OAuth2 from "../structures/OAuth2";
import OAuth2Router from "./routers/OAuth2Router";

import { createServer } from "http";
import cors from "cors";

export default class API {
    protected client: MatrixClient;
    protected server: Application;
    protected oauth: OAuth2;

    public constructor(client: MatrixClient) {
        this.client = client;
        this.oauth = new OAuth2(this.client);
    };

    public start(): void {
        this.server = express();
        this.server.use(express.json());
        this.server.use(cors({
            credentials: true,
            origin: ["https://matrixdev.xyz", "https://stone.cssudii.tk"]
        }));

        /**
        this.server.use((_req: Request, res: Response, next) => {
            res.append('Access-Control-Allow-Origin', ['*']);
            res.append('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE');
            res.append('Access-Control-Allow-Headers', 'Content-Type');
            next();
        });
        */

        new GuildRouter(this.server, this.client);
        new MemberRouter(this.server, this.client);
        new OAuth2Router(this.server, this.client, this.oauth);
        
        const port = process.env.PORT as any || 8080;

        createServer(this.server).listen(port, "0.0.0.0", (): void => console.log(`${this.client.util.getTime()} | [ Matrix API ] Matrix website API member and OAuth2 routers are online and running.`));
    };
};
