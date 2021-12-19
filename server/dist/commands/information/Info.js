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
class InfoCommand extends Command_1.default {
    constructor() {
        super("info", {
            aliases: ["information"],
            categoryID: "Information",
            channel: "all",
            cooldown: 5,
            description: "Views information on a user, server, role, channel or bot.",
            disabled: false,
            examples: ["info user @Ascendus", "info server"],
            exceptions: {
                ignoreCooldown: Config_1.configOptions.owners,
                ignorePermissions: Config_1.configOptions.owners
            },
            permissions: {
                clientPermissions: ["SEND_MESSAGES", "USE_EXTERNAL_EMOJIS", "EMBED_LINKS", "MANAGE_MESSAGES"],
                userPermissions: []
            },
            ownerOnly: false,
            usage: "info <user | server | role | channel | bot> [user | role | channel]"
        });
    }
    ;
    exec(client, message, args, Discord) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!args[1])
                    return message.reply({
                        embeds: [
                            {
                                color: client.util.defaultEmbedColour,
                                description: "Please provide an information option: `user`, `server`, `role`, `channel`, `bot`"
                            }
                        ]
                    });
                const type = args[1];
                if (type.toLowerCase() !== "user" || "server" || "role" || "channel" || "bot")
                    return message.reply({
                        embeds: [
                            {
                                color: client.util.defaultEmbedColour,
                                description: "Please provide a valid information option: `user`, `server`, `role`, `channel`, `bot`"
                            }
                        ]
                    });
                switch (type) {
                    case "user":
                        const member = message.mentions.members.first() || message.guild.members.cache.find(m => m.user.username.toLowerCase().includes(args[1].toLowerCase())) || message.guild.members.cache.find(m => m.user.id === args[1]) || message.guild.members.cache.find(m => m.user.tag.toLowerCase().includes(args[1].toLowerCase()));
                        if (!member || !args[1]) {
                            return message.channel.send({
                                embeds: [
                                    {
                                        color: client.util.defaultEmbedColour,
                                        description: "Please provide a user to display information on."
                                    }
                                ]
                            });
                        }
                        else {
                            return message.channel.send({
                                embeds: [
                                    {
                                        color: client.util.defaultEmbedColour,
                                        author: {
                                            name: `${member.user.tag} (${member.id})`,
                                            iconURL: member.user.displayAvatarURL({ dynamic: true })
                                        },
                                        description: `${member.user}`,
                                        fields: [
                                            {
                                                name: "General Information",
                                                value: `**Username/Tag:** ${member.user.tag}\n**Server Nickname:** ${member.nickname}\n**User ID:** ${member.user.id}`
                                            }
                                        ]
                                    }
                                ]
                            });
                        }
                }
            }
            catch (error) {
                return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
            }
            ;
        });
    }
    ;
}
exports.default = InfoCommand;
;
