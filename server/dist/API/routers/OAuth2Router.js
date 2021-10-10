"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const url_1 = require("url");
const node_fetch_1 = __importDefault(require("node-fetch"));
const express_session_1 = __importDefault(require("express-session"));
class OAuth2Router {
    constructor(app, client, oauth) {
        this.app = app;
        this.client = client;
        this.router = (0, express_1.Router)();
        this.oauth = oauth;
        this.app.use((0, express_session_1.default)({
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
        this.router.get("/oauth/login", (req, res) => {
            console.log(`https://discord.com/api/oauth2/authorize?client_id=${this.client.user.id}&redirect_uri=${encodeURIComponent(this.client._api.urls.callbackURL)}&response_type=code&scope=${encodeURIComponent("identify guilds")}`);
            return res.redirect(`https://discord.com/api/oauth2/authorize?client_id=${this.client.user.id}&redirect_uri=${encodeURIComponent(this.client._api.urls.callbackURL)}&response_type=code&scope=${encodeURIComponent("identify guilds")}`);
        });
        this.router.get("/oauth/logout", (req, res) => {
            req.session.destroy(null);
            return res.redirect(this.client._api.urls.redirectURI);
        });
        this.router.get("/oauth/callback", (req, res) => {
            (0, node_fetch_1.default)("https://discord.com/api/oauth2/token", {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                //@ts-ignore
                body: new url_1.URLSearchParams({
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
        this.router.get("/oauth/details", (req, res) => __awaiter(this, void 0, void 0, function* () {
            const details = yield this.oauth.resolveInformation(req);
            return res.status(200).send({ code: "SUCCESS", user: details });
        }));
    }
    ;
}
exports.default = OAuth2Router;
;
