import { Message, MessageEmbed, MessageReaction, TextChannel, User } from "discord.js";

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

    public async exec(client: MatrixClient, reaction: MessageReaction, user: User): Promise<void> {
        try {
            if (reaction.message.id === "924067291304431636" && !(await reaction.message.guild.members.fetch(user.id)).roles.cache.has("924065404928806953") && reaction.emoji.name === "thumbsup") {
                (await reaction.message.guild.members.fetch(user.id)).roles.add("924065404928806953");
            };
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ Matrix Client ]: ${error.stack}`);
        };
    };
};