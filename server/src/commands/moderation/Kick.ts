import { DMChannel, GuildMember, Message, Role, TextChannel } from "discord.js";
import { Repository } from "typeorm";

import ActionModel from "../../structures/database/models/ActionModel";
import Command from "../../structures/Command";
import MatrixClient from "../../client/Client";

import { configOptions } from "../../client/Config";
import { time } from "@discordjs/builders";

export default class KickCommand extends Command {
    public constructor() {
        super("kick", {
            categoryID: "Moderation",
            channel: "guild",
            cooldown: 5,
            description: "Kick a provided user.",
            disabled: false,
            examples: [
                "kick @Ascendus",
                "kick Trxppy Being toxic"
            ],
            exceptions: {
                ignoreCooldown: configOptions.owners,
                ignorePermissions: configOptions.owners
            },
            ownerOnly: false,
            permissions: {
                clientPermissions: ["KICK_MEMBERS"],
                userPermissions: ["KICK_MEMBERS"]
            },
            usage: "kick <user> [reason]"
        });
    };

    public async exec(client: MatrixClient, message: Message, args: string[], Discord: typeof import("discord.js")) {
        try {
            if (!args[1]) return message.reply({
                embeds: [
                    {
                        color: client.util.defaultEmbedColour,
                        description: "The provided member was unable to be resolved. Please try again."
                    }
                ]
            });

            const reasonArguments: string[] = [];
            const commandArguments: string[] = args;
            delete commandArguments[0];
            delete commandArguments[1];

            commandArguments.forEach((argument: string): void => {
                reasonArguments.push(argument);
            });

            const member: GuildMember = message.mentions.members.first() || message.guild.members.cache.find(m => m.user.username.toLowerCase().includes(args[1].toLowerCase())) || message.guild.members.cache.find(m => m.user.id === args[1]) || message.guild.members.cache.find(m => m.user.tag.toLowerCase().includes(args[1].toLowerCase()));
            const reason: string = commandArguments[2] ? commandArguments.join(" ") : "No reason was provided.";
            const logChannel: TextChannel = message.guild.channels.cache.get("762678495733219398") as TextChannel;
            const repository: Repository<ActionModel> = client.db.getRepository(ActionModel);
            let caseID: string = client.util.generateString(15);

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
            } else {
                if (member.kickable) {
                     await member.createDM()
                        .then(channel => {
                            channel.send({
                                embeds: [
                                    {
                                        color: "RED",
                                        author: {
                                            name: `${message.guild.name} - Server Kick (Case ID ${caseID})`,
                                            iconURL: message.guild.iconURL({ dynamic: true })
                                        },
                                        description: `You were kicked by **${message.author.tag}** at ${time(new Date(), "T")}.`,
                                        fields: [
                                            { name: "Responsible Moderator", value: `${message.author}`, inline: true },
                                            { name: "Reason", value: reason || "No reason was provided.", inline: true }
                                        ]
                                    }
                                ]
                            }).then(async () => {
                                await member.kick(reason).then(async member => {
                                    logChannel.send({
                                        embeds: [
                                            {
                                                color: "RED",
                                                author: {
                                                    name: `${member.user.tag} - Server Kick (Case ID ${caseID})`,
                                                    iconURL: member.user.displayAvatarURL({ dynamic: true })
                                                },
                                                /*thumbnail: {
                                                    url: member.user.displayAvatarURL({ dynamic: true })
                                                },*/
                                                description: `${member.user.tag} (\`${member.id}\`) was kicked by ${message.author.username} at ${time(new Date(), "T")}.`,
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
                                                    name: `${member.user.tag} - Server Kick (Case ID ${caseID})`,
                                                    iconURL: member.user.displayAvatarURL({ dynamic: true })
                                                },
                                                /*thumbnail: {
                                                    url: member.user.displayAvatarURL({ dynamic: true })
                                                },*/
                                                description: `${member.user.tag} (\`${member.id}\`) was kicked by ${message.author.username} at ${time(new Date(), "T")}.`,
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
                                });
                            })
                        })
                        .catch(_error => null);
                } else {
                    return message.reply({
                        embeds: [
                            {
                                color: client.util.defaultEmbedColour,
                                description: "**Whoops!** Looks like this member is unable to be kicked."
                            }
                        ]
                    });
                };
            };
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
        }
    };
};