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
class CommandBlockedListener extends discord_akairo_1.Listener {
    constructor() {
        super("commandBlocked", {
            emitter: "commandHandler",
            event: "commandBlocked",
            category: "commandHandler"
        });
    }
    ;
    exec(message, command, reason) {
        return __awaiter(this, void 0, void 0, function* () {
            const client = this.client;
            if (reason === "ownerOnly") {
                return message.channel.send({
                    embeds: [
                        {
                            color: client.util.defaultEmbedColour,
                            author: {
                                name: "This command is reserved for legends only.",
                                iconURL: message.author.displayAvatarURL({ dynamic: true })
                            },
                            description: `Hey ${message.author}, unfortunately you do not have permission to use this command. This is reserved for only the owners and developers of ${this.client.user.username}. If you think this is a mistake you can get this sorted out with staff. Good luck, soldier.`
                        }
                    ]
                });
            }
            ;
        });
    }
    ;
}
exports.default = CommandBlockedListener;
;
