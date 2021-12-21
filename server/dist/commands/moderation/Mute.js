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
class MuteCommand extends Command_1.default {
    constructor() {
        super("mute", {
            aliases: ["m"],
            categoryID: "Moderation",
            channel: "guild",
            cooldown: 5,
            description: "Mutes a provided user.",
            disabled: false,
            examples: [
                "mute @Ascendus",
                "mute Trxppy Being toxic"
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
            usage: "mute <user> [reason]"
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
                                description: "The provided member was unable to be resolved. Please try again."
                            }
                        ]
                    });
                const reasonArguments = [];
                const commandArguments = args;
                delete commandArguments[0];
                delete commandArguments[1];
                commandArguments.forEach((argument) => {
                    reasonArguments.push(argument);
                });
                const member = message.mentions.members.first() || message.guild.members.cache.find(m => m.user.username.toLowerCase().includes(args[1].toLowerCase())) || message.guild.members.cache.find(m => m.user.id === args[1]) || message.guild.members.cache.find(m => m.user.tag.toLowerCase().includes(args[1].toLowerCase()));
                const reason = commandArguments[2] ? commandArguments.join(" ") : "No reason was provided.";
                const muteRole = message.guild.roles.cache.get("914053084311879720");
                const logChannel = message.guild.channels.cache.get("762678495733219398");
                const repository = client.db.getRepository(ActionModel_1.default);
                const moderationCases = yield repository.find({
                    userID: member.id,
                    type: "mute"
                });
                let caseID = client.util.generateString(15);
                do {
                    caseID = client.util.generateString(15);
                } while (!repository.findOne({
                    caseID: caseID
                }));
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
                    repository.insert({
                        caseID: caseID,
                        moderatorID: message.author.id,
                        userID: member.id,
                        reason: reason ? reason : "No reason was provided.",
                        timestamp: (0, builders_1.time)(new Date(), "T"),
                        type: "mute",
                        active: "true"
                    }).then(() => __awaiter(this, void 0, void 0, function* () {
                        client.savedRoles.set(member.id, member.roles.cache);
                        yield member.roles.remove(member.roles.cache);
                        yield member.roles.add(muteRole);
                        yield member.createDM()
                            .then(channel => {
                            return channel.send({
                                embeds: [
                                    {
                                        color: "RED",
                                        author: {
                                            name: `${message.guild.name} - Server Mute (Case ID ${caseID})`,
                                            iconURL: message.guild.iconURL({ dynamic: true })
                                        },
                                        description: `You were muted by **${message.author.tag}** at ${(0, builders_1.time)(new Date(), "T")}. This is your **${moderationCases.length === 0 ? 1 : moderationCases.length}${client.util.getDateSuffix(moderationCases.length === 0 ? 1 : moderationCases.length)}** mute case.`,
                                        fields: [
                                            { name: "Responsible Moderator", value: `${message.author}`, inline: true },
                                            { name: "Reason", value: reason || "No reason was provided.", inline: true }
                                        ]
                                    }
                                ]
                            });
                        }).catch(_error => null);
                        logChannel.send({
                            embeds: [
                                {
                                    color: "RED",
                                    author: {
                                        name: `${member.user.tag} - Server Mute (Case ID ${caseID})`,
                                        iconURL: member.user.displayAvatarURL({ dynamic: true })
                                    },
                                    /*thumbnail: {
                                        url: member.user.displayAvatarURL({ dynamic: true })
                                    },*/
                                    description: `${member.user.tag} (\`${member.id}\`) was muted by ${message.author.username} at ${(0, builders_1.time)(new Date(), "T")}. This is their **${moderationCases.length === 0 ? 1 : moderationCases.length}${client.util.getDateSuffix(moderationCases.length === 0 ? 1 : moderationCases.length)}** mute case.`,
                                    fields: [
                                        { name: "User", value: `${member.user}`, inline: true },
                                        { name: "Responsible Moderator", value: `${message.author}`, inline: true },
                                        { name: "Reason", value: reason || "No reason was provided." }
                                    ]
                                }
                            ]
                        });
                        return message.channel.send({
                            embeds: [
                                {
                                    color: "RED",
                                    author: {
                                        name: `${member.user.tag} - Server Mute (Case ID ${caseID})`,
                                        iconURL: member.user.displayAvatarURL({ dynamic: true })
                                    },
                                    /*thumbnail: {
                                        url: member.user.displayAvatarURL({ dynamic: true })
                                    },*/
                                    description: `${member.user.tag} (\`${member.id}\`) was muted by ${message.author.username} at ${(0, builders_1.time)(new Date(), "T")}. This is their **${moderationCases.length === 0 ? 1 : moderationCases.length}${client.util.getDateSuffix(moderationCases.length === 0 ? 1 : moderationCases.length)}** moderation case.`,
                                    fields: [
                                        { name: "User", value: `${member.user}`, inline: true },
                                        { name: "Responsible Moderator", value: `${message.author}`, inline: true },
                                        { name: "Reason", value: reason || "No reason was provided." }
                                    ]
                                }
                            ]
                        });
                    })).catch(error => {
                        console.error(error);
                        return message.reply({
                            embeds: [
                                {
                                    color: client.util.defaultEmbedColour,
                                    description: "**Whoops!** Looks like something went wrong. Please try again later."
                                }
                            ]
                        });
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
exports.default = MuteCommand;
;
