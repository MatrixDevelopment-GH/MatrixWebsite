import { Application, Router, Request, Response } from "express";
import { Guild, GuildMember } from "discord.js";

import MatrixClient from "../../client/Client";

export default class MemberRouter {
    protected app: Application;
    protected client: MatrixClient;
    protected router: Router;

    public constructor(app: Application, client: MatrixClient) {
        this.app = app;
        this.client = client;
        this.router = Router();

        this.app.use("/api/v1", this.router);

        this.router.get("/get/members/:id", async (req: Request, res: Response) => {
            const guild: Guild = this.client.guilds.cache.get("755687537753718815"); // Matrix Development server 
            if (!guild) return res.status(404).send({ code: this.client._api.errorCodes["guildNotFound"], user: null });

            res.set("Access-Control-Allow-Origin", "*");

            await guild.members.fetch(req.params.id)
                .then(member => {
                    return res.status(200).send({ code: "SUCCESS", user: member });
                }).catch(() => {
                    return res.status(404).send({ code: this.client._api.errorCodes["memberNotFound"], user: null });
                });
        });
    };
};