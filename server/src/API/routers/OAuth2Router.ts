import { Router, Request, Response, Application } from "express";
import { URLSearchParams } from "url";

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
            secret: this.client._api.apiKey,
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
            res.set("Access-Control-Allow-Origin", "*");
            return res.redirect(`https://discord.com/api/oauth2/authorize?client_id=${this.client.user.id}&redirect_uri=${encodeURIComponent(this.client._api.urls.callbackURL)}&response_type=code&scope=${encodeURIComponent("identify guilds")}`);
        });

        this.router.get("/oauth/logout", (req: Request, res: Response) => {
            res.set("Access-Control-Allow-Origin", "*");
            req.session.destroy(null);
            return res.redirect(this.client._api.urls.redirectURI);
        });

        this.router.get("/oauth/callback", (req: Request, res: Response) => {
            res.set("Access-Control-Allow-Origin", "*");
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
                    "redirect_uri": this.client._api.urls.callbackURL,
                    "scope": "identify"
                })
            })
            .then(response => response.json())
            .then(response => {
                req.session.token = response["access_token"],
                res.redirect(this.client._api.urls.redirectURI);
            });
        });

        this.router.get("/oauth/details", async (req: Request, res: Response): Promise<Response> => {
            res.set("Access-Control-Allow-Origin", "*");
            const details = await this.oauth.resolveInformation(req);
            return res.status(200).send({ code: "SUCCESS", user: details });
        });
    };
};