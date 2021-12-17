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
const os_1 = __importDefault(require("os"));
class UpdateCommand extends Command_1.default {
    constructor() {
        super("instance", {
            categoryID: "Private",
            channel: "all",
            cooldown: 5,
            description: "Detects the instance of the bot that is running.",
            disabled: false,
            examples: ["instance"],
            exceptions: {
                ignoreCooldown: Config_1.configOptions.owners,
                ignorePermissions: Config_1.configOptions.owners
            },
            permissions: {
                clientPermissions: [],
                userPermissions: []
            },
            ownerOnly: true,
            usage: "instance"
        });
    }
    ;
    exec(client, message, _args, _Discord) {
        return __awaiter(this, void 0, void 0, function* () {
            if (os_1.default.userInfo().username === "ascen")
                return message.channel.send({
                    embeds: [
                        {
                            color: client.util.defaultEmbedColour,
                            description: "**[Dev Instance]** This instance of Matrix Bot is running on **Ascendus#6316**'s device."
                        }
                    ]
                });
            if (os_1.default.hostname() === "server-mt3")
                return message.channel.send({
                    embeds: [
                        {
                            color: client.util.defaultEmbedColour,
                            description: "**[Main Instance]**This instance of Matrix Bot is running on **lucaslah#9297**'s device. (Main instance)"
                        }
                    ]
                });
        });
    }
    ;
}
exports.default = UpdateCommand;
;
