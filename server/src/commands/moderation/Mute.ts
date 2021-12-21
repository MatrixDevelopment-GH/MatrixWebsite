import { DMChannel, GuildMember, Message, Role, TextChannel } from "discord.js";
import { Repository } from "typeorm";

import ActionModel from "../../structures/database/models/ActionModel";
import Command from "../../structures/Command";
import MatrixClient from "../../client/Client";

import { configOptions } from "../../client/Config";
import { time } from "@discordjs/builders";

export default class MuteCommand extends Command {
    public constructor() {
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
                ignoreCooldown: configOptions.owners,
                ignorePermissions: configOptions.owners
            },
            ownerOnly: false,
            permissions: {
                clientPermissions: ["MANAGE_ROLES"],
                userPermissions: ["MANAGE_ROLES"]
            },
            usage: "mute <user> [reason]"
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
            const muteRole: Role = message.guild.roles.cache.get("914053084311879720");
            const logChannel: TextChannel = message.guild.channels.cache.get("762678495733219398") as TextChannel;
            const repository: Repository<ActionModel> = client.db.getRepository(ActionModel);
            const moderationCases: ActionModel[] = await repository.find({
                userID: member.id,
                type: "mute"
            });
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
                })
            } else {
                repository.insert({
                    caseID: caseID,
                    moderatorID: message.author.id,
                    userID: member.id,
                    reason: reason ? reason : "No reason was provided.",
                    timestamp: time(new Date(), "T"),
                    type: "mute",
                    active: "true"
                }).then(async (): Promise<Message> => {
                    client.savedRoles.set(member.id, member.roles.cache);
                    await member.roles.remove(member.roles.cache);
                    await member.roles.add(muteRole);
                    await member.createDM()
                        .then(channel => {
                            return channel.send({
                                embeds: [
                                    {
                                        color: "RED",
                                        author: {
                                            name: `${message.guild.name} - Server Mute (Case ID ${caseID})`,
                                            iconURL: message.guild.iconURL({ dynamic: true })
                                        },
                                        description: `You were muted by **${message.author.tag}** at ${time(new Date(), "T")}. This is your **${moderationCases.length === 0 ? 1 : moderationCases.length}${client.util.getDateSuffix(moderationCases.length === 0 ? 1 : moderationCases.length)}** mute case.`,
                                        fields: [
                                            { name: "Responsible Moderator", value: `${message.author}`, inline: true },
                                            { name: "Reason", value: reason || "No reason was provided.", inline: true }
                                        ]
                                    }
                                ]
                            })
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
                                description: `${member.user.tag} (\`${member.id}\`) was muted by ${message.author.username} at ${time(new Date(), "T")}. This is their **${moderationCases.length === 0 ? 1 : moderationCases.length}${client.util.getDateSuffix(moderationCases.length === 0 ? 1 : moderationCases.length)}** mute case.`,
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
                                description: `${member.user.tag} (\`${member.id}\`) was muted by ${message.author.username} at ${time(new Date(), "T")}. This is their **${moderationCases.length === 0 ? 1 : moderationCases.length}${client.util.getDateSuffix(moderationCases.length === 0 ? 1 : moderationCases.length)}** moderation case.`,
                                fields: [
                                    { name: "User", value: `${member.user}`, inline: true },
                                    { name: "Responsible Moderator", value: `${message.author}`, inline: true },
                                    { name: "Reason", value: reason || "No reason was provided." }
                                ]
                            }
                        ]
                    });
                }).catch(error => {
                    console.error(error);
                    return message.reply({
                        embeds: [
                            {
                                color: client.util.defaultEmbedColour,
                                description: "**Whoops!** Looks like something went wrong. Please try again later."
                            }
                        ]
                    })
                });
            };
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
        }
    };
};