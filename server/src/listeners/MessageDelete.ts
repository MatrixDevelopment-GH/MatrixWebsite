import { Message, MessageEmbed, TextChannel } from "discord.js";
import { Snipe } from "../structures/Interfaces";

import Listener from "../structures/Listener";
import MatrixClient from "../client/Client";
import { time } from "@discordjs/builders";

export default class MessageDeleteListener extends Listener {
    public constructor() {
        super("messageDelete", {
            categoryID: "client",
            emitter: "client",
            name: "messageDelete"
        });
    };

    public async exec(client: MatrixClient, message: Message): Promise<void> {
        try {
            if (!client.snipes.get(message.channel.id)) client.snipes.set(message.channel.id, []);
            const snipes: Snipe[] = client.snipes.get(message.channel.id);
            snipes.push({
                content: message.embeds[0] ? `${message.embeds[0].description} (embed)` : message.content || "No text content was found in the deleted message.",
                author: message.author,
                channel: message.channel,
                image: message.attachments.first() ? message.attachments.first().proxyURL : null,
                time: time(message.createdAt, "T")
            });

            client.snipes.set(message.channel.id, snipes);

            setTimeout((): void => {
                delete client.snipes.get(message.channel.id)[0];
            }, 300000);

            const messageLoggingChannel: TextChannel = message.guild.channels.cache.get("762679420606742538") as TextChannel;
            const embed: MessageEmbed = new MessageEmbed({
                color: client.util.defaultEmbedColour,
                author: {
                    name: `Recently deleted message by ${message.author.tag}`,
                    iconURL: message.author.displayAvatarURL({ dynamic: true })
                },
                description: `${message.author} recently deleted a message in ${message.channel} at ${time(new Date(), "T")}.\n\n${message.embeds[0] ? `${message.embeds[0].description} (embed)` : message.content || "No text content was found in the deleted message."}`
            });

            if (message.attachments.first()) embed.setImage(message.attachments.first().proxyURL);
            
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