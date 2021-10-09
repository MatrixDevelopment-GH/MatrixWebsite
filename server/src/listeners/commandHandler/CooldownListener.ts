import { Command, Listener } from "discord-akairo";
import { Message } from "discord.js";

import MatrixClient from "../../client/Client";

export default class CooldownListener extends Listener {
    public constructor() {
        super("cooldown", {
            emitter: "commandHandler",
            event: "cooldown",
            category: "commandHandler"
        });
    };

    public async exec(message: Message, command: Command, remaining: number) {
        const client: MatrixClient = this.client as MatrixClient;

        return message.channel.send({
            embeds: [
                {
                    color: client.util.defaultEmbedColour,
                    description: `<:time:795827549044473956> ${message.author}, please wait **${Math.floor(remaining / 1000)}** second(s) before reusing the \`${command.id}\` command.`
                }
            ]
        });
    };
};