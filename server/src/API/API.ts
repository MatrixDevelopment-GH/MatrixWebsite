import express, { Application } from "express";
import { createServer } from "http";
import cors from "cors";
import MatrixClient from "../client/Client";

import MemberRouter from "./routers/MemberRouter";

export default class API {
    protected client: MatrixClient;
    protected server: Application;

    public constructor(client: MatrixClient) {
        this.client = client;
    };

    public start(): void {
        this.server = express();
        this.server.use(express.json());
        this.server.use(cors({
            credentials: true,
            origin: true
        }));

        new MemberRouter(this.server, this.client);

        createServer(this.server).listen(8888, (): void => console.log(`${this.client.util.time()} | [ Matrix Website API ] Matrix website API is online and running.`));
    };
};