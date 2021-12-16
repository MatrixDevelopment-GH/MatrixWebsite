import { GuildMember, Message, TextChannel } from "discord.js";

import Command from "../../structures/Command";
import MatrixClient from "../../client/Client";

import { configOptions } from "../../client/Config";
import { time } from "@discordjs/builders";

export default class ReportCommand extends Command {
    public constructor() {
        super("report", {
            categoryID: "Moderation",
            channel: "guild",
            cooldown: 10,
            description: "Report a provided user.",
            disabled: false,
            examples: [
                "report Trxppy Being toxic",
                "report @Ascendus Being toxic"
            ],
            exceptions: {
                ignoreCooldown: configOptions.owners,
                ignorePermissions: configOptions.owners
            },
            ownerOnly: false,
            permissions: {
                clientPermissions: [],
                userPermissions: []
            },
            usage: "report <user> <reason>"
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
            const reason: string = commandArguments.join(" ");
            const reportChannel: TextChannel = message.guild.channels.cache.get("862529550495645766") as TextChannel;

            if (!reason || !commandArguments[2]) { 
                return message.reply({
                    embeds: [
                        {
                            color: client.util.defaultEmbedColour,
                            description: "You cannot report a user without a valid reason. Please provide a reason."
                        }
                    ]
                });
            } else {
                await reportChannel.send({
                    embeds: [
                        {
                            color: "RED",
                            author: {
                                name: `New report for ${member.user.tag}`,
                                iconURL: member.user.displayAvatarURL({ dynamic: true })
                            },
                            description: `${member} was reported by ${message.author} at ${time(new Date())}. [Click here](${message.url}) to jump to the message which was sent from ${message.channel}. The reason for the report was **${reason}**`,
                            fields: [
                                {
                                    name: "User Information",
                                    value: `**Username:** ${message.author.tag}\n**Joined At:** ${time(message.member.joinedAt)}\n**Created At:** ${time(message.author.createdAt)}`,
                                    inline: true
                                },
                                {
                                    name: "Reported User Information",
                                    value: `**Username:** ${member.user.tag}\n**Joined At:** ${time(member.joinedAt)}\n**Created At:** ${time(member.user.createdAt)}`,
                                    inline: true
                                }
                            ] 
                        }
                    ]
                }).then(() => {
                    return message.channel.send({
                        embeds: [
                            {
                                color: client.util.defaultEmbedColour,
                                description: `Successfully sent your report to the server moderators.`
                            }
                        ]
                    })
                });
            };
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
        };
    };
};