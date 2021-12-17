import { Message } from "discord.js";

import Listener from "../structures/Listener";
import MatrixClient from "../client/Client";

export default class MessageReactionAddListener extends Listener {
    public constructor() {
        super("messageReactionAdd", {
            categoryID: "client",
            emitter: "client",
            name: "messageReactionAdd"
        });
    };

    public async exec(client: MatrixClient, oldMessage: Message, newMessage: Message): Promise<void> {
        try {

        } catch (error) {
            return console.log(`${client.util.getTime()} | [ Matrix Client ]: ${error.stack}`);
        };
    };
};