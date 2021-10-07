import { Application, Router, Request, Response } from "express";
import fetch from "node-fetch";
import session from "express-session";
import OAuth2 from "../../structures/OAuth2";
import MatrixClient from "../../client/Client";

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
            secret: this.client.config.apiKey,
            resave: false,
            saveUninitialized: false,
            cookie: {
                secure: "auto",
                sameSite: false,
                httpOnly: false,
                maxAge: 6048e5,
            },
        }));

        this.app.use("/api/v1", this.router);

        this.router.get("/auth/login", (req: Request, res: Response) => {
            return res.redirect(`https://discord.com/api/oauth2/authorize?client_id=${this.client.user.id}&redirect_url=${encodeURIComponent(this.client.config.urls.callbackURL)}&response_type=code&scope=${encodeURIComponent("identify guilds")}`);
        });

        this.router.get("/auth/logout", (req: Request, res: Response) => {
            req.session.destroy(null);
            return res.redirect(this.client.config.urls.redirectURI);
        });

        this.router.get("/auth/callback", (req: Request, res: Response) => {
            fetch("https://discord.com/api/oauth/token", {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-urlencoded",
                },
                // @ts-ignore
                body: new URLSearchParams({
                    client_id: this.client.user.id,
                    client_secret: this.client.config.clientSecret,
                    grant_type: "authorization_code",
                    code: req.query.code,
                    redirect_uri: this.client.config.urls.callbackURL,
                    scope: "identify",
                }),
            })
                .then((res) => res.json())
                .then((res) => {
                    req.session.token = res["access_token"];
                    res.redirect(this.client.config.urls.redirectURI);
                });
        });

        this.router.get("/auth/details", async (req: Request, res: Response) => {
            const details = await this.oauth.resolveInformation(req);
            return res.status(200).json({ message: details });
        });
    };
};