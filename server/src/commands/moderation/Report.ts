import { GuildMember, Message, TextChannel } from "discord.js";

import Argument from "../../structures/Argument";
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
            const reasonArguments: string[] = [];
            const commandArguments: string[] = args;
            delete commandArguments[0];
            delete commandArguments[1];

            commandArguments.forEach((argument: string): void => {
                reasonArguments.push(argument);
            });

            let member: GuildMember;
            let reason: string = commandArguments.join(" ");
            const reportChannel: TextChannel = message.guild.channels.cache.get("862529550495645766") as TextChannel;

            const memberArgument: Argument = new Argument({
                client: client,
                command: this,
                dispose: true,
                errorMessage: `${message.author.tag}, please provide a server member to report.`,
                filter: (msg: Message) => msg.author.id === message.author.id,
                message: message,
                idle: 15000,
                time: 15000,
            });

            const reasonArgument: Argument = new Argument({
                client: client,
                command: this,
                dispose: true,
                errorMessage: `${message.author.tag}, please provide a reason for warning this user.`,
                filter: (msg: Message) => msg.author.id === message.author.id,
                message: message,
                idle: 15000,
                time: 15000,
            });

            reasonArgument.exec = async (collected: Message) => {
                reason = collected.content;
                return this.sendReport(client, message, reportChannel, member, reason);
            };

            memberArgument.exec = async (collected: Message) => {
                let collectedMember = collected.mentions.members.first() || message.guild.members.cache.find(m => m.user.username.toLowerCase().includes(collected.content.toLowerCase())) || message.guild.members.cache.find(m => m.user.id === collected.content) || message.guild.members.cache.find(m => m.user.tag.toLowerCase().includes(collected.content.toLowerCase()));
                member = collectedMember;

                await reasonArgument.start();
            };

            if (!args[1]) {
                return memberArgument.start();
            }

            member = message.mentions.members.first() || message.guild.members.cache.find(m => m.user.username.toLowerCase().includes(args[1].toLowerCase())) || message.guild.members.cache.find(m => m.user.id === args[1]) || message.guild.members.cache.find(m => m.user.tag.toLowerCase().includes(args[1].toLowerCase()));

            if (!args[1]) {
                await memberArgument.start();
            } else if (!reason || !commandArguments[2]) {
                await reasonArgument.start();
            } else {
                await this.sendReport(client, message, reportChannel, member, reason);
            };
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
        };
    };

    public async sendReport(client: MatrixClient, message: Message, reportChannel: TextChannel, member: GuildMember, reason: string) {
        await reportChannel.send({
            embeds: [
                {
                    color: "RED",
                    author: {
                        name: `New report for ${member.user.tag}`,
                        iconURL: member.user.displayAvatarURL({ dynamic: true })
                    },
                    description: `${member} was reported by ${message.author} at ${time(new Date(), "T")}. [Click here](${message.url}) to jump to the message which was sent from ${message.channel}. The reason for the report was **${reason}**`,
                    fields: [
                        {
                            name: "User Information",
                            value: `**Username:** ${message.author.tag}\n**Joined:** ${time(message.member.joinedAt, "R")}\n**Created:** ${time(message.author.createdAt, "R")}`,
                            inline: true
                        },
                        {
                            name: "Reported User Information",
                            value: `**Username:** ${member.user.tag}\n**Joined:** ${time(member.joinedAt, "R")}\n**Created:** ${time(member.user.createdAt, "R")}`,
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
                        description: `**Successfully sent your report to the server moderators.**`
                    }
                ]
            })
        });
    }
};