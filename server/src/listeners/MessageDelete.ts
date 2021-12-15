import { Message } from "discord.js";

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
            const snipes = client.snipes.get(message.channel.id);
            snipes.push({
                content: message.content,
                author: message.author,
                channel: message.channel,
                image: message.attachments.first() ? message.attachments.first().proxyURL : null,
                time: time(new Date())
            });

            client.snipes.set(message.channel.id, snipes);

            setTimeout((): void => {
                delete client.snipes.get(message.channel.id)[0];
            }, 300000);
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ Matrix Client ]: ${error.stack}`);
        };
    };
};