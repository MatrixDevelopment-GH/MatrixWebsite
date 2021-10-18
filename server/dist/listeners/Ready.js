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
const API_1 = __importDefault(require("../API/API"));
const Listener_1 = __importDefault(require("../structures/Listener"));
const discord_js_1 = require("discord.js");
class ReadyListener extends Listener_1.default {
    constructor() {
        super("ready", {
            categoryID: "client",
            emitter: "client",
            name: "ready"
        });
    }
    ;
    exec(client) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const statuses = {
                    "online": "Online",
                    "idle": "Idle",
                    "dnd": "Do Not Disturb",
                    "invisible": "Offline"
                };
                const platforms = {
                    "web": "Browser",
                    "mobile": "Mobile",
                    "desktop": "Desktop App"
                };
                console.log(`${client.util.getTime()} | [ discord.js ] discord.js Version: ${discord_js_1.version}`);
                client.user.setPresence({
                    activities: [
                        {
                            name: `${yield (yield client.guilds.fetch("755687537753718815")).memberCount} users | ${client.config.defaultPrefix}help`,
                            type: "WATCHING"
                        }
                    ],
                    status: "online"
                });
                new API_1.default(client).start();
                /*client.webhooks.botStatus.send({
                    embeds: [
                        {
                            color: client.util.defaultEmbedColour,
                            author: {
                                name: `Matrix Development: ${client.user.username} | Bot Status Update`,
                                icon_url: client.user.displayAvatarURL({ dynamic: true })
                            },
                            thumbnail: {
                                url: client.user.displayAvatarURL({ dynamic: true })
                            },
                            fields: [
                                { name: "Client Status", value: `${client.util.emojis.online.toString()} ${(statuses[client.user.presence.status as string]).toString()}`, inline: true },
                                { name: "Time", value: client.util.getTime().toString(), inline: true },
                                { name: "Platform", value: platforms[client.user.presence.clientStatus as keyof ClientPresenceStatusData].toString() }
                            ]
                        }
                    ]
                });*/
                return console.log(`${client.util.getTime()} | [ MatrixClient ] ${client.user.tag} is ready and online | Status: ${statuses[client.user.presence.status]} | Websocket Ping: ${client.ws.ping.toFixed(2)}ms`);
            }
            catch (error) {
                return console.log(`${client.util.getTime()} | [ Matrix Client ]: ${error.stack}`);
            }
            ;
        });
    }
    ;
}
exports.default = ReadyListener;
;
