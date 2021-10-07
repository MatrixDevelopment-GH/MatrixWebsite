import { Command } from "discord-akairo";
import { Message } from "discord.js";
import MatrixClient from "../../client/Client";

export default class PingCommand extends Command {
    constructor() {
        super("ping", {
            category: "Information",
            aliases: ["ping"],
            description: {
                content: "Check the latency of the ping to the Discord API.",
                usage: "ping",
                examples: ["ping"]
            }
        });
    };

    public async exec(message: Message): Promise<void | Message> {
        const client: MatrixClient = this.client as MatrixClient;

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
                                    description: `**:ping_pong: Pong! Discord websocket ping is:** \`${client.ws.ping.toFixed(2)}ms\``
                                }
                            ]
                        }
                        );
                    }, 3000);
                })
                .catch((error: Error) => console.log(`[ MatrixClient ] ${error.stack}`));
        } catch (error) {
            return console.log(`${client.util.time()}[ MatrixClient ] ${error.stack}`);
        };
    };
};