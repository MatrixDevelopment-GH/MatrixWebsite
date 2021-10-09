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
const Command_1 = __importDefault(require("../../structures/Command"));
const Config_1 = require("../../client/Config");
class PingCommand extends Command_1.default {
    constructor() {
        super("ping", {
            categoryID: "Information",
            channel: "all",
            cooldown: 5,
            description: "Check the latency of the ping to the Discord API.",
            disabled: false,
            examples: ["ping"],
            exceptions: {
                ignoreCooldown: Config_1.configOptions.owners,
                ignorePermissions: Config_1.configOptions.owners
            },
            permissions: {
                clientPermissions: ["SEND_MESSAGES", "USE_EXTERNAL_EMOJIS", "EMBED_LINKS", "MANAGE_MESSAGES"],
                userPermissions: ["SEND_MESSAGES"]
            },
            ownerOnly: false,
            usage: "ping"
        });
    }
    ;
    exec(client, message, args, Discord) {
        return __awaiter(this, void 0, void 0, function* () {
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
                                    description: `**:ping_pong: Pong! Latency of ping to Discord API is:** \`${client.ws.ping.toFixed(2)}ms\``
                                }
                            ]
                        });
                    }, 3000);
                })
                    .catch((error) => console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`));
            }
            catch (error) {
                return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
            }
            ;
        });
    }
    ;
}
exports.default = PingCommand;
;
