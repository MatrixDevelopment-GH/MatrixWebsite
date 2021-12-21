import { Collection, GuildMember, Message, Role, TextChannel } from "discord.js";
import { Repository } from "typeorm";

import ActionModel from "../../structures/database/models/ActionModel";
import Command from "../../structures/Command";
import MatrixClient from "../../client/Client";

import { configOptions } from "../../client/Config";
import { time } from "@discordjs/builders";

export default class UnmuteCommand extends Command {
    public constructor() {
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
                ignoreCooldown: configOptions.owners,
                ignorePermissions: configOptions.owners
            },
            ownerOnly: false,
            permissions: {
                clientPermissions: ["MANAGE_ROLES"],
                userPermissions: ["MANAGE_ROLES"]
            },
            usage: "mute <user | case ID>"
        });
    };

    public async exec(client: MatrixClient, message: Message, args: string[], Discord: typeof import("discord.js")) {
        try {
            const repository: Repository<ActionModel> = client.db.getRepository(ActionModel);
            const member: GuildMember = message.mentions.members.first() || message.guild.members.cache.find(m => m.user.username.toLowerCase().includes(args[1].toLowerCase())) || message.guild.members.cache.find(m => m.user.id === args[1]) || message.guild.members.cache.find(m => m.user.tag.toLowerCase().includes(args[1].toLowerCase())) || message.guild.members.cache.get((await repository.findOne({
                caseID: args[1]
            })).userID);
            const logChannel: TextChannel = message.guild.channels.cache.get("762678495733219398") as TextChannel;
            const muteRole: Role = message.guild.roles.cache.get("914053084311879720");

            if (!member) return message.reply({
                embeds: [
                    {
                        color: client.util.defaultEmbedColour,
                        description: "The provided member was unable to be resolved. Please try again."
                    }
                ]
            });

            const moderationCases: ActionModel[] = await repository.find({
                userID: member.user.id
            });

            const moderationCase: ActionModel = moderationCases[moderationCases.length - 1];

            if (!moderationCase.active) {
                return message.reply({
                    embeds: [
                        {
                            color: client.util.defaultEmbedColour,
                            description: "The provided member is not currently server muted."
                        }
                    ]
                })
            }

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
                const roles: Collection<string, Role> = client.savedRoles.get(member.id);
                await member.roles.remove(muteRole);
                await member.roles.add(roles);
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
                            description: `${member.user.tag} (\`${member.id}\`) was unmuted by ${message.author.username} at ${time(new Date(), "T")}`,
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
                            description: `${member.user.tag} (\`${member.id}\`) was unmuted by ${message.author.username} at ${time(new Date(), "T")}`,
                            fields: [
                                { name: "User", value: `${member.user}`, inline: true },
                                { name: "Responsible Moderator", value: `${message.author}`, inline: true }
                            ]
                        }
                    ]
                });
            };
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
        }
    };
};