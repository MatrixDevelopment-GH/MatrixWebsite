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
class CooldownListener extends discord_akairo_1.Listener {
    constructor() {
        super("cooldown", {
            emitter: "commandHandler",
            event: "cooldown",
            category: "commandHandler"
        });
    }
    ;
    exec(message, command, remaining) {
        return __awaiter(this, void 0, void 0, function* () {
            const client = this.client;
            return message.channel.send({
                embeds: [
                    {
                        color: client.util.defaultEmbedColour,
                        description: `<:time:795827549044473956> ${message.author}, please wait **${Math.floor(remaining / 1000)}** second(s) before reusing the \`${command.id}\` command.`
                    }
                ]
            });
        });
    }
    ;
}
exports.default = CooldownListener;
;
