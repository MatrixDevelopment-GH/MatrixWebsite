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
const discord_js_1 = require("discord.js");
const canvacord_1 = __importDefault(require("canvacord"));
const Command_1 = __importDefault(require("../../structures/Command"));
const Config_1 = require("../../client/Config");
class TriggerCommand extends Command_1.default {
    constructor() {
        super("trigger", {
            aliases: ["triggered"],
            categoryID: "Image",
            channel: "all",
            cooldown: 3,
            description: "Generate a triggered gif of a user's avatar",
            disabled: false,
            examples: ["trigger", "triggered @Ascendus"],
            exceptions: {
                ignoreCooldown: Config_1.configOptions.owners,
                ignorePermissions: Config_1.configOptions.owners
            },
            permissions: {
                clientPermissions: ["ATTACH_FILES", "SEND_MESSAGES"],
                userPermissions: ["SEND_MESSAGES"]
            },
            ownerOnly: false,
            usage: "trigger [user]"
        });
    }
    ;
    exec(client, message, args, Discord) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const member = message.mentions.members.first() || message.guild.members.cache.find(m => m.user.username.toLowerCase().includes(args[0].toLowerCase())) || message.guild.members.cache.find(m => m.user.id === args[0]) || message.guild.members.cache.find(m => m.user.tag.toLowerCase().includes(args[0].toLowerCase())) || message.member;
                const image = yield canvacord_1.default.Canvacord.trigger(member.user.displayAvatarURL({ format: "png", dynamic: false }));
                const attachment = new discord_js_1.MessageAttachment(image, `${member.id}-triggered.gif`);
                return message.reply({
                    attachments: [
                        attachment
                    ]
                });
            }
            catch (err) {
                return console.log(`${client.util.getTime()} | [ MatrixClient ] ${err.stack}`);
            }
            ;
        });
    }
    ;
}
exports.default = TriggerCommand;
;
