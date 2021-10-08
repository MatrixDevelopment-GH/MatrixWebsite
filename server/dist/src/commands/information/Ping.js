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
Object.defineProperty(exports, "__esModule", { value: true });
const discord_akairo_1 = require("discord-akairo");
class PingCommand extends discord_akairo_1.Command {
    constructor() {
        super("ping", {
            category: "Information",
            aliases: ["ping"],
            description: {
                content: "Check the latency of the ping to the Discord API.",
                usage: "ping",
                examples: ["ping"]
            }
        });
    }
    ;
    exec(message) {
        return __awaiter(this, void 0, void 0, function* () {
            const client = this.client;
            try {
                return message.channel.send({
                    embeds: [
                        {
                            color: client.util.defaultEmbedColour,
                            description: `${client.util.emojis.loadingEmoji} **Pinging...**`
                        }
                    ]
                })
                    .then((msg) => {
                    setTimeout(function () {
                        msg.delete();
                        return message.channel.send({
                            embeds: [
                                {
                                    color: client.util.defaultEmbedColour,
                                    description: `**:ping_pong: Pong! Discord websocket ping is:** \`${client.ws.ping.toFixed(2)}ms\``
                                }
                            ]
                        });
                    }, 3000);
                })
                    .catch((error) => console.log(`[ MatrixClient ] ${error.stack}`));
            }
            catch (error) {
                return console.log(`${client.util.time()}[ MatrixClient ] ${error.stack}`);
            }
            ;
        });
    }
    ;
}
exports.default = PingCommand;
;
