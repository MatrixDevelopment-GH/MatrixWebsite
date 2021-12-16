import { Message, MessageEmbed } from "discord.js";
import { Snipe } from "../../structures/Interfaces";

import Command from "../../structures/Command";
import MatrixClient from "../../client/Client";

import { configOptions } from "../../client/Config";

export default class SnipeCommand extends Command {
    public constructor() {
        super("snipe", {
            categoryID: "Utility",
            channel: "guild",
            cooldown: 3,
            description: "Views recently deleted messages in a channel.",
            disabled: false,
            examples: [
                "snipe",
                "snipe 2"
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
            usage: "snipe [index]"
        });
    };

    public async exec(client: MatrixClient, message: Message, args: string[], Discord: typeof import("discord.js")) {
        try {
            const snipes: Snipe[] = client.snipes.get(message.channelId);

            if (!snipes) {
                return message.channel.send({
                    embeds: [
                        {
                            color: client.util.defaultEmbedColour,
                            description: `**No messages were found to have been recently deleted in ${message.channel}.**`
                        }
                    ]
                });
            } else {
                let index: number = 1

                if (args[1]) {
                    if (!parseInt(args[1])) return message.reply({
                        embeds: [
                            {
                                color: client.util.defaultEmbedColour,
                                description: "Please provide a valid number to index this channel's snipes with."
                            }
                        ]
                    });

                    index = parseInt(args[1]);

                    if (snipes.length < index) return message.reply({
                        embeds: [
                            {
                                color: client.util.defaultEmbedColour,
                                description: "No snipes exist for the provided number. Please provide a smaller number."
                            }
                        ]
                    });
                };

                const snipe: Snipe = index === 1 ? snipes.at(-1) : snipes.at(-1 + (index - 1));

                const embed: MessageEmbed = new MessageEmbed({
                    color: client.util.defaultEmbedColour,
                    author: {
                        name: `Recently deleted message by ${snipe.author.tag}`,
                        iconURL: snipe.author.displayAvatarURL({ dynamic: true })
                    },
                    description: `${snipe.author} recently deleted a message in ${snipe.channel} at ${snipe.time}.\n\n${snipe.content.embeds ? snipe.content.embeds[0].description : snipe.content.content || "No text content was found in the deleted message."}`
                });

                if (snipe.image) embed.setImage(snipe.image);

                return message.channel.send({
                    embeds: [embed]
                });
            };
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
        }
    };
};