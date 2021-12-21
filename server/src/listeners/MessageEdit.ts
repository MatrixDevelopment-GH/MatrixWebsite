import { Message, MessageEmbed, TextChannel } from "discord.js";
import { EditSnipe } from "../structures/Interfaces";

import Listener from "../structures/Listener";
import MatrixClient from "../client/Client";
import { time } from "@discordjs/builders";

export default class MessageEditListener extends Listener {
    public constructor() {
        super("messageUpdate", {
            categoryID: "client",
            emitter: "client",
            name: "messageUpdate"
        });
    };

    public async exec(client: MatrixClient, oldMessage: Message, newMessage: Message): Promise<void> {
        try {
            if (!client.editSnipes.get(oldMessage.channel.id)) client.editSnipes.set(oldMessage.channel.id, []);
            const editSnipes: EditSnipe[] = client.editSnipes.get(oldMessage.channel.id);
            editSnipes.push({
                content: {
                    before: oldMessage.embeds[0] ? `${oldMessage.embeds[0].description} (embed)` : oldMessage.content || "No text content was found in the deleted message.",
                    after: newMessage.embeds[0] ? `${newMessage.embeds[0].description} (embed)` : newMessage.content || "No text content was found in the deleted message.",
                },
                author: oldMessage.author,
                channel: oldMessage.channel,
                image: {
                    before: oldMessage.attachments.first() ? oldMessage.attachments.first().proxyURL : null,
                    after: newMessage.attachments.first() ? newMessage.attachments.first().proxyURL : null,
                },
                time: {
                    before: time(oldMessage.createdAt, "T"),
                    after: time(oldMessage.editedAt, "T")
                }
            });

            client.editSnipes.set(oldMessage.channel.id, editSnipes);

            setTimeout((): void => {
                delete client.editSnipes.get(oldMessage.channel.id)[0];
            }, 300000);

            const messageLoggingChannel: TextChannel = oldMessage.guild.channels.cache.get("762679420606742538") as TextChannel;
            const embed: MessageEmbed = new MessageEmbed({
                color: client.util.defaultEmbedColour,
                author: {
                    name: `Recently edited message by ${oldMessage.author.tag}`,
                    iconURL: oldMessage.author.displayAvatarURL({ dynamic: true })
                },
                description: `${oldMessage.author} recently edited a message in ${oldMessage.channel} at ${time(oldMessage.editedAt, "T")}.\n\n**Before:** ${oldMessage.embeds[0] ? `${oldMessage.embeds[0].description} (embed)` : oldMessage.content || "No text content was found in the deleted message."}\n**After:** ${newMessage.embeds[0] ? `${newMessage.embeds[0].description} (embed)` : newMessage.content || "No text content was found in the deleted message."}`
            });

            if (oldMessage.attachments.first()) embed.setImage(oldMessage.attachments.first().proxyURL);
            if (newMessage.attachments.first()) embed.setImage(newMessage.attachments.first().proxyURL);
            
            messageLoggingChannel.send({
                embeds: [
                    embed
                ]
            });
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ Matrix Client ]: ${error.stack}`);
        };
    };
};