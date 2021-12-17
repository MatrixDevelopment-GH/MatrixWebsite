import { Message, MessageEmbed } from "discord.js";
import { EditSnipe } from "../../structures/Interfaces";

import Command from "../../structures/Command";
import MatrixClient from "../../client/Client";

import { configOptions } from "../../client/Config";

export default class EditSnipeCommand extends Command {
    public constructor() {
        super("editsnipe", {
            categoryID: "Utility",
            channel: "guild",
            cooldown: 3,
            description: "Views recently edited messages in a channel.",
            disabled: false,
            examples: [
                "editsnipe",
                "editsnipe 2"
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
            usage: "editsnipe [index]"
        });
    };

    public async exec(client: MatrixClient, message: Message, args: string[], Discord: typeof import("discord.js")) {
        try {
            const editSnipes: EditSnipe[] = client.editSnipes.get(message.channelId);

            if (!editSnipes) {
                return message.channel.send({
                    embeds: [
                        {
                            color: client.util.defaultEmbedColour,
                            description: `**No messages were found to have been recently edited in ${message.channel}.**`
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

                    if (editSnipes.length < index) return message.reply({
                        embeds: [
                            {
                                color: client.util.defaultEmbedColour,
                                description: "No snipes exist for the provided number. Please provide a smaller number."
                            }
                        ]
                    });
                };

                const editSnipe: EditSnipe = index === 1 ? editSnipes.at(-1) : editSnipes.at(-1 + (index - 1));
                
                const embed: MessageEmbed = new MessageEmbed({
                    color: client.util.defaultEmbedColour,
                    author: {
                        name: `Recently edited message by ${editSnipe.author.tag}`,
                        iconURL: editSnipe.author.displayAvatarURL({ dynamic: true })
                    },
                    description: `${editSnipe.author} recently edited a message in ${editSnipe.channel} at ${editSnipe.time.after}.\n\n**Before:** ${editSnipe.content.before}\n**After:** ${editSnipe.content.after}`
                });
    
                if (editSnipe.image.before) embed.setImage(editSnipe.image.before);
                if (editSnipe.image.after) embed.setImage(editSnipe.image.after);

                return message.channel.send({
                    embeds: [embed]
                });
            };
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
        }
    };
};