import { Command, Listener } from "discord-akairo";
import { Message, MessageEmbed } from "discord.js";

import MatrixClient from "../../client/Client";

export default class CommandBlockedListener extends Listener {
    public constructor() {
        super("commandBlocked", {
            emitter: "commandHandler",
            event: "commandBlocked",
            category: "commandHandler"
        });
    };

    public async exec(message: Message, command: Command, reason: string): Promise<Message> {
        const client: MatrixClient = this.client as MatrixClient;

        if (reason === "ownerOnly") {
            return message.channel.send({
                embeds: [
                    {
                        color: client.util.defaultEmbedColour,
                        author: {
                            name: "This command is reserved for legends only.",
                            iconURL: message.author.displayAvatarURL({ dynamic: true })
                        },
                        description: `Hey ${message.author}, unfortunately you do not have permission to use this command. This is reserved for only the owners and developers of ${this.client.user.username}. If you think this is a mistake you can get this sorted out with staff. Good luck, soldier.`
                    }
                ]
            });
        };
    };
};