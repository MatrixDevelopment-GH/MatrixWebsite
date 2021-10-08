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
const node_fetch_1 = __importDefault(require("node-fetch"));
;
class OAuth2 {
    constructor(client) {
        this.client = client;
    }
    ;
    resolveInformation(req) {
        return __awaiter(this, void 0, void 0, function* () {
            if (!req.session.token)
                return null;
            const userReq = yield (0, node_fetch_1.default)("https://discord.com/api/users/@me", {
                headers: {
                    "Authorization": `Bearer ${req.session.token}`
                }
            });
            const user = yield userReq.json();
            if (!user.id)
                return null;
            const guild = this.client.guilds.cache.get("755687537753718815"); // Matrix Development server 
            if (!guild)
                return {
                    user: user
                };
            const member = yield guild.members.fetch(user.id);
            if (!member)
                return {
                    user: user
                };
            return {
                user: member
            };
        });
    }
    ;
}
exports.default = OAuth2;
;
