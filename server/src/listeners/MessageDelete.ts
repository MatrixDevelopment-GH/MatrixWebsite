import { Message } from "discord.js";

import Listener from "../structures/Listener";
import MatrixClient from "../client/Client";

export default class MessageDeleteListener extends Listener {
    public constructor() {
        super("messageDelete", {
            categoryID: "client",
            emitter: "client",
            name: "messageDelete"
        });
    };

    public async exec(client: MatrixClient, message: Message): Promise<any> {
        try {
            client.snipes.set(message.channel.id, {
                content: message.content,
                author: message.author,
                channel: message.channel,
                image: message.attachments.first() ? message.attachments.first().proxyURL : null
            });
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ Matrix Client ]: ${error.stack}`);
        };
    };
};