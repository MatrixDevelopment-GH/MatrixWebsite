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
const discord_akairo_1 = require("discord-akairo");
const discord_js_1 = require("discord.js");
const API_1 = __importDefault(require("../../API/API"));
class ReadyListener extends discord_akairo_1.Listener {
    constructor() {
        super("ready", {
            category: "client",
            emitter: "client",
            event: "ready"
        });
    }
    ;
    exec() {
        return __awaiter(this, void 0, void 0, function* () {
            const client = this.client;
            try {
                const statuses = {
                    "online": "Online",
                    "idle": "Idle",
                    "dnd": "Do Not Disturb",
                    "invisible": "Offline"
                };
                console.log(`${client.util.time()} | [ discord-akairo ] discord-akairo Version: ${discord_akairo_1.version}\n${client.util.time()} | [ discord.js ] discord.vs Version: ${discord_js_1.version}`);
                client.user.setPresence({
                    activities: [
                        {
                            name: `${client.guilds.cache.size} servers | ${client.config.defaultPrefix}help`,
                            type: "WATCHING"
                        }
                    ],
                    status: "online"
                });
                new API_1.default(client).start();
                return console.log(`${client.util.time()} | [ MatrixClient ] ${client.user.tag} is ready and online | Status: ${statuses[client.user.presence.status]} | Websocket Ping: ${client.ws.ping.toFixed(2)}ms`);
            }
            catch (error) {
                return console.log(`${client.util.time()} | [ Matrix Client ]: ${error.stack}`);
            }
            ;
        });
    }
    ;
}
exports.default = ReadyListener;
;
