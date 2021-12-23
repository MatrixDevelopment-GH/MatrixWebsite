import { Message, TextChannel } from "discord.js";

import Command from "../../structures/Command";
import MatrixClient from "../../client/Client";

import { configOptions } from "../../client/Config";
import { time } from "@discordjs/builders";

export default class PurgeCommand extends Command {
    public constructor() {
        super("purge", {
            aliases: ["clear"],
            categoryID: "Moderation",
            channel: "guild",
            cooldown: 5,
            description: "Purges a provided number of messages in a channel.",
            disabled: false,
            examples: [
                "purge 10",
                "clear 10"
            ],
            exceptions: {
                ignoreCooldown: configOptions.owners,
                ignorePermissions: configOptions.owners
            },
            ownerOnly: false,
            permissions: {
                clientPermissions: ["MANAGE_MESSAGES"],
                userPermissions: ["MANAGE_MESSAGES"]
            },
            usage: "purge <number>"
        });
    };

    public async exec(client: MatrixClient, message: Message, args: string[], Discord: typeof import("discord.js")) {
        try {
            if (!args[1]) return message.reply({
                embeds: [
                    {
                        color: client.util.defaultEmbedColour,
                        description: "Please add a number of messages to delete in this channel."
                    }
                ]
            })
            else if (!parseInt(args[1])) return message.reply({
                embeds: [
                    {
                        color: client.util.defaultEmbedColour,
                        description: "Please provide a valid number of messages to delete in this channel."
                    }
                ]
            }) 
            else if (parseInt(args[1]) < 1) return message.reply({
                embeds: [
                    {
                        color: client.util.defaultEmbedColour,
                        description: "Please provide a number of messages higher than one."
                    }
                ]
            }) 
            else if (parseInt(args[1]) > 100) return message.reply({
                embeds: [
                    {
                        color: client.util.defaultEmbedColour,
                        description: "Please provide a number of messages lower than 100."
                    }
                ]
            })
            else {
                await (message.channel as TextChannel).bulkDelete(parseInt(args[1]))
                    .then((messages) => {
                        const loggingChannel: TextChannel = message.guild.channels.cache.get("762679420606742538") as TextChannel;

                        loggingChannel.send({
                            embeds: [
                                {
                                    author: {
                                        name: `Recent bulkdelete in #${message.guild.channels.cache.get(message.channelId).name} by ${message.author.tag}`,
                                        iconURL: message.author.displayAvatarURL({ dynamic: true })
                                    },
                                    description: `${message.author} recently bulkdeleted ${messages.size} messages in ${message.channel} at ${time(new Date(), "T")}`
                                }
                            ]
                        })

                        return message.channel.send({
                            embeds: [
                                {
                                    color: client.util.defaultEmbedColour,
                                    description: `Successfully deleted ${messages.size} messages in ${message.channel}.`
                                }
                            ]
                        });
                    })
                    .catch(() => {
                        return message.channel.send({
                            embeds: [
                                {
                                    color: client.util.defaultEmbedColour,
                                    description: `An unexpected error occurred and I was unable to delete messages.`
                                }
                            ]
                        });
                    });
            };
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
        }
    };
};