import { Router, Request, Response, Application } from "express";

import MatrixClient from "../../client/Client";
import OAuth2 from "../../structures/OAuth2";

import fetch from "node-fetch";
import session from "express-session";

export default class OAuth2Router {
    protected client: MatrixClient;
    protected app: Application;
    protected router: Router;
    protected oauth: OAuth2;

    public constructor(app: Application, client: MatrixClient, oauth: OAuth2) {
        this.app = app;
        this.client = client;
        this.router = Router();
        this.oauth = oauth;

        this.app.use(session({
            secret: this.client.API.apiKey,
            resave: false,
            saveUninitialized: false,
            cookie: {
                secure: "auto",
                sameSite: false,
                httpOnly: false,
                maxAge: 6048e5
            }
        }));

        this.app.use("/api/v1", this.router);

        this.router.get("/oauth/login", (req: Request, res: Response) => {
            return res.redirect(`https://discord.com/api/oauth2/authorize?client_id=${this.client.user.id}&redirect_uri=${encodeURIComponent(this.client.API.urls.callbackURL)}&response_type=code&scope=${encodeURIComponent("identify guilds")}`);
        });

        this.router.get("/oauth/logout", (req: Request, res: Response) => {
            req.session.destroy(null);
            return res.redirect(this.client.API.urls.redirectURI);
        });

        this.router.get("/oauth/callback", (req: Request, res: Response) => {
            fetch("https://discord.com/api/oauth2/token", {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                //@ts-ignore
                body: new URLSearchParams({
                    "client_id": this.client.user.id,
                    "client_secret": this.client.config.clientSecret,
                    "grant_type": "authorization_code",
                    "code": req.query.code,
                    "redirect_uri": this.client.API.urls.callbackURL,
                    "scope": "identify"
                })
            })
            .then(response => response.json())
            .then(response => {
                req.session.token = response["access_token"],
                res.redirect(this.client.API.urls.redirectURI);
            });
        });

        this.router.get("/oauth/details", async (req: Request, res: Response) => {
            const details = await this.oauth.resolveInformation(req);
            return details ? res.status(200).send(details) : res.status(404).send({ code: this.client.API.errorCodes["dataNotReceived"] });
        });
    };
};