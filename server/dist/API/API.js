"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const GuildRouter_1 = __importDefault(require("./routers/GuildRouter"));
const MemberRouter_1 = __importDefault(require("./routers/MemberRouter"));
const OAuth2_1 = __importDefault(require("../structures/OAuth2"));
const OAuth2Router_1 = __importDefault(require("./routers/OAuth2Router"));
const http_1 = require("http");
const cors_1 = __importDefault(require("cors"));
class API {
    constructor(client) {
        this.client = client;
        this.oauth = new OAuth2_1.default(this.client);
    }
    ;
    start() {
        this.server = (0, express_1.default)();
        this.server.use(express_1.default.json());
        this.server.use((0, cors_1.default)({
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
        new GuildRouter_1.default(this.server, this.client);
        new MemberRouter_1.default(this.server, this.client);
        new OAuth2Router_1.default(this.server, this.client, this.oauth);
        const port = process.env.PORT || 8080;
        (0, http_1.createServer)(this.server).listen(port, "0.0.0.0", () => console.log(`${this.client.util.getTime()} | [ Matrix API ] Matrix website API member and OAuth2 routers are online and running.`));
    }
    ;
}
exports.default = API;
;
