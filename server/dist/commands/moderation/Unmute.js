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
const ActionModel_1 = __importDefault(require("../../structures/database/models/ActionModel"));
const Command_1 = __importDefault(require("../../structures/Command"));
const Config_1 = require("../../client/Config");
const builders_1 = require("@discordjs/builders");
class UnmuteCommand extends Command_1.default {
    constructor() {
        super("unmute", {
            categoryID: "Moderation",
            channel: "guild",
            cooldown: 5,
            description: "Unmutes a provided user.",
            disabled: false,
            examples: [
                "unmute @Ascendus",
                "unmute dO1LjTwr4LyWvtn"
            ],
            exceptions: {
                ignoreCooldown: Config_1.configOptions.owners,
                ignorePermissions: Config_1.configOptions.owners
            },
            ownerOnly: false,
            permissions: {
                clientPermissions: ["MANAGE_ROLES"],
                userPermissions: ["MANAGE_ROLES"]
            },
            usage: "mute <user | case ID>"
        });
    }
    ;
    exec(client, message, args, Discord) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const repository = client.db.getRepository(ActionModel_1.default);
                const member = message.mentions.members.first() || message.guild.members.cache.find(m => m.user.username.toLowerCase().includes(args[1].toLowerCase())) || message.guild.members.cache.find(m => m.user.id === args[1]) || message.guild.members.cache.find(m => m.user.tag.toLowerCase().includes(args[1].toLowerCase())) || message.guild.members.cache.get((yield repository.findOne({
                    caseID: args[1]
                })).userID);
                const logChannel = message.guild.channels.cache.get("762678495733219398");
                const muteRole = message.guild.roles.cache.get("914053084311879720");
                if (!member)
                    return message.reply({
                        embeds: [
                            {
                                color: client.util.defaultEmbedColour,
                                description: "The provided member was unable to be resolved. Please try again."
                            }
                        ]
                    });
                const moderationCases = yield repository.find({
                    userID: member.user.id
                });
                const moderationCase = moderationCases[moderationCases.length - 1];
                if (!moderationCase.active) {
                    return message.reply({
                        embeds: [
                            {
                                color: client.util.defaultEmbedColour,
                                description: "The provided member is not currently server muted."
                            }
                        ]
                    });
                }
                if ((member.roles.highest.position > message.member.roles.highest.position) || (member.roles.highest.position === message.member.roles.highest.position)) {
                    return message.reply({
                        embeds: [
                            {
                                color: client.util.defaultEmbedColour,
                                description: "The provided member has roles either higher or equal to yours."
                            }
                        ]
                    });
                }
                else {
                    const roles = client.savedRoles.get(member.id);
                    yield member.roles.remove(muteRole);
                    yield member.roles.add(roles);
                    roles.delete(member.id);
                    repository.update(moderationCase, {
                        active: "false"
                    });
                    logChannel.send({
                        embeds: [
                            {
                                color: "GREEN",
                                author: {
                                    name: `${member.user.tag} - Server Mute (Case ID ${moderationCase.caseID})`,
                                    iconURL: member.user.displayAvatarURL({ dynamic: true })
                                },
                                /*thumbnail: {
                                    url: member.user.displayAvatarURL({ dynamic: true })
                                },*/
                                description: `${member.user.tag} (\`${member.id}\`) was unmuted by ${message.author.username} at ${(0, builders_1.time)(new Date(), "T")}`,
                                fields: [
                                    { name: "User", value: `${member.user}`, inline: true },
                                    { name: "Responsible Moderator", value: `${message.author}`, inline: true }
                                ]
                            }
                        ]
                    });
                    return message.channel.send({
                        embeds: [
                            {
                                color: "GREEN",
                                author: {
                                    name: `${member.user.tag} - Server Mute (Case ID ${moderationCase.caseID})`,
                                    iconURL: member.user.displayAvatarURL({ dynamic: true })
                                },
                                /*thumbnail: {
                                    url: member.user.displayAvatarURL({ dynamic: true })
                                },*/
                                description: `${member.user.tag} (\`${member.id}\`) was unmuted by ${message.author.username} at ${(0, builders_1.time)(new Date(), "T")}`,
                                fields: [
                                    { name: "User", value: `${member.user}`, inline: true },
                                    { name: "Responsible Moderator", value: `${message.author}`, inline: true }
                                ]
                            }
                        ]
                    });
                }
                ;
            }
            catch (error) {
                return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
            }
        });
    }
    ;
}
exports.default = UnmuteCommand;
;
