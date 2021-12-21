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
class BanCommand extends Command_1.default {
    constructor() {
        super("ban", {
            categoryID: "Moderation",
            channel: "guild",
            cooldown: 5,
            description: "Ban a provided user.",
            disabled: false,
            examples: [
                "ban @Ascendus",
                "ban Trxppy Being toxic"
            ],
            exceptions: {
                ignoreCooldown: Config_1.configOptions.owners,
                ignorePermissions: Config_1.configOptions.owners
            },
            ownerOnly: false,
            permissions: {
                clientPermissions: ["BAN_MEMBERS"],
                userPermissions: ["BAN_MEMBERS"]
            },
            usage: "ban <user> [reason]"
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
                const logChannel = message.guild.channels.cache.get("762678495733219398");
                const repository = client.db.getRepository(ActionModel_1.default);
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
                    if (member.bannable) {
                        yield member.createDM()
                            .then(channel => {
                            channel.send({
                                embeds: [
                                    {
                                        color: "RED",
                                        author: {
                                            name: `${message.guild.name} - Server Ban (Case ID ${caseID})`,
                                            iconURL: message.guild.iconURL({ dynamic: true })
                                        },
                                        description: `You were banned by **${message.author.tag}** at ${(0, builders_1.time)(new Date(), "T")}.`,
                                        fields: [
                                            { name: "Responsible Moderator", value: `${message.author}`, inline: true },
                                            { name: "Reason", value: reason || "No reason was provided.", inline: true }
                                        ]
                                    }
                                ]
                            }).then(() => __awaiter(this, void 0, void 0, function* () {
                                yield member.ban({
                                    reason: reason
                                }).then((member) => __awaiter(this, void 0, void 0, function* () {
                                    logChannel.send({
                                        embeds: [
                                            {
                                                color: "RED",
                                                author: {
                                                    name: `${member.user.tag} - Server Ban (Case ID ${caseID})`,
                                                    iconURL: member.user.displayAvatarURL({ dynamic: true })
                                                },
                                                /*thumbnail: {
                                                    url: member.user.displayAvatarURL({ dynamic: true })
                                                },*/
                                                description: `${member.user.tag} (\`${member.id}\`) was banned by ${message.author.username} at ${(0, builders_1.time)(new Date(), "T")}.`,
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
                                                    name: `${member.user.tag} - Server Ban (Case ID ${caseID})`,
                                                    iconURL: member.user.displayAvatarURL({ dynamic: true })
                                                },
                                                /*thumbnail: {
                                                    url: member.user.displayAvatarURL({ dynamic: true })
                                                },*/
                                                description: `${member.user.tag} (\`${member.id}\`) was banned by ${message.author.username} at ${(0, builders_1.time)(new Date(), "T")}.`,
                                                fields: [
                                                    { name: "User", value: `${member.user}`, inline: true },
                                                    { name: "Responsible Moderator", value: `${message.author}`, inline: true },
                                                    { name: "Reason", value: reason || "No reason was provided." }
                                                ]
                                            }
                                        ]
                                    }).catch(error => {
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
                                }));
                            }));
                        })
                            .catch(_error => null);
                    }
                    else {
                        return message.reply({
                            embeds: [
                                {
                                    color: client.util.defaultEmbedColour,
                                    description: "**Whoops!** Looks like this member is unable to be banned."
                                }
                            ]
                        });
                    }
                    ;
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
exports.default = BanCommand;
;
