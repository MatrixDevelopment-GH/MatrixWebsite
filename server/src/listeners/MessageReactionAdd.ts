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

    public async exec(client: MatrixClient, reaction: MessageReaction, user: User) {
        try {
            const member = reaction.message.guild.members.cache.get(user.id);
            if (reaction.message.id === "924067291304431636" && !member.roles.cache.has("924065404928806953") && reaction.emoji.name === "👍") {
                await member.roles.add("924065404928806953");
            };
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ Matrix Client ]: ${error.stack}`);
        };
    };
};