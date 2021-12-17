import { Application, Router, Request, Response } from "express";
import { Guild } from "discord.js";

import MatrixClient from "../../client/Client";

export default class InviteRouter {
    protected app: Application;
    protected client: MatrixClient;
    protected router: Router;

    public constructor(app: Application, client: MatrixClient) {
        this.app = app;
        this.client = client;
        this.router = Router();

        this.app.use("/api/v1", this.router);

        this.router.get("/get/server/755687537753718815", async (req: Request, res: Response) => {
            const server: Guild = this.client.guilds.cache.get("755687537753718815");
            // Might fix the error....
            res.set("Access-Control-Allow-Origin", "*");
            return res.status(200).send({ code: "SUCCESS", guild: server });
        });
    };
};