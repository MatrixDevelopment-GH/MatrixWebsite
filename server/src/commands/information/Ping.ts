import { Message } from "discord.js";

import Command from "../../structures/Command";
import MatrixClient from "../../client/Client";

import { configOptions } from "../../client/Config";

export default class PingCommand extends Command {
    constructor() {
        super("ping", {
            categoryID: "Information",
            channel: "all",
            cooldown: 5,
            description: "Check the latency of the ping to the Discord API.",
            disabled: false,
            examples: ["ping"],
            exceptions: {
                ignoreCooldown: configOptions.owners,
                ignorePermissions: configOptions.owners
            },
            permissions: {
                clientPermissions: ["SEND_MESSAGES", "USE_EXTERNAL_EMOJIS", "EMBED_LINKS", "MANAGE_MESSAGES"],
                userPermissions: ["SEND_MESSAGES"]
            },
            ownerOnly: false,
            usage: "ping"
        });
    };

    public async exec(client: MatrixClient, message: Message, args: string[], Discord: typeof import("discord.js")): Promise<void> {
        try {
            return message.channel.send({
                embeds: [
                    {
                        color: client.util.defaultEmbedColour,
                        description: `${client.util.emojis.loadingEmoji} **Pinging...**`
                    }
                ]
            })
                .then((msg: Message) => {
                    setTimeout(function () {
                        msg.delete();
                        return message.channel.send({
                            embeds: [
                                {
                                    color: client.util.defaultEmbedColour,
                                    description: `**:ping_pong: Pong! Latency of ping to Discord API is:** \`${client.ws.ping.toFixed(2)}ms\``
                                }
                            ]
                        }
                        );
                    }, 3000);
                })
                .catch((error: Error) => console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`));
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
        };
    };
};