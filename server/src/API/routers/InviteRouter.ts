import { Application, Router, Request, Response } from "express";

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

        this.router.get("/invite/server", async (req: Request, res: Response) => {
            return res.redirect("https://discord.gg/s8rg88XF7N");
        });
    };
};