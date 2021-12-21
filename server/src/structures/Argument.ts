import Command from "./Command";
import MatrixClient from "../client/Client";
import MatrixError from "./Error";

import { ArgumentOptions } from "./Types";
import { Collection, CollectorFilter, Message, MessageCollector } from "discord.js";

export default class Argument {
    private client: MatrixClient;
    private command: Command;
    private dispose?: boolean;
    private errorMessage: string;
    private filter: CollectorFilter<[Message]>;
    private idle: number;
    private message: Message;
    private max: number;
    private maxProcessed: number;
    private time: number;

    public constructor(options: ArgumentOptions) {
        this.client = options.client;
        this.command = options.command;
        this.dispose = options.dispose;
        this.errorMessage = options.errorMessage;
        this.filter = options.filter;
        this.idle = options.idle;
        this.message = options.message;
        this.max = options.max;
        this.maxProcessed = options.maxProcessed;
        this.time = options.time;
    };

    public async exec(collected: Message) {
        throw new MatrixError("NOT_IMPLEMENTED", this.client, this.constructor.name, this.exec.name);
    };

    public async start() {
        const currentPrefix = await this.client.commandHandler.prefix.fetch(this.message);

        return this.message.reply({
            embeds: [
                {
                    color: this.client.util.defaultEmbedColour,
                    author: {
                        name: this.errorMessage,
                        iconURL: this.message.author.displayAvatarURL({ dynamic: true })
                    },
                    description: `**Command Description:** ${this.command.description}\n**Command Usage:** \`${currentPrefix}${this.command.usage}\`\n**Usage Examples:** ${this.command.examples.map(example => `\`${currentPrefix + example}\``).join(", ")}\n**Command Cancellation:** \`cancel\``,
                    footer: {
                        text: `Warning: Ending command prompt for the ${this.command.id} command in ${this.time / 1000} seconds.`
                    }
                }
            ]
        })
            .then(async (message: Message) => {
                const collector: MessageCollector = message.channel.createMessageCollector({ filter: this.filter, time: this.time, idle: this.idle, dispose: this.dispose, max: this.max, maxProcessed: this.maxProcessed });

                collector.on("collect", async (m: Message) => {
                    if (m.content.toLowerCase() === "cancel") {
                        message.reply({
                            embeds: [
                                {
                                    color: this.client.util.defaultEmbedColour,
                                    description: `**Successfully cancelled the command prompt for the \`${this.command.id}\` command.**`
                                }
                            ]
                        });

                        return collector.stop();
                    } else {
                        await this.exec(m)
                            .then(() => {
                                return collector.stop();
                            });
                    };
                });

                collector.on("end", async (_collected: Collection<string, Message>, reason: string) => {
                    if (reason === "time") {
                        message.reply({
                            embeds: [
                                {
                                    color: this.client.util.defaultEmbedColour,
                                    description: `:stopwatch: **You took too long to respond. This command has now been cancelled.**`
                                }
                            ]
                        });
                    };

                    return collector.stop();
                });
            })
            .catch(error => {
                console.error(`${this.client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
                return this.message.reply({
                    embeds: [
                        {
                            color: this.client.util.defaultEmbedColour,
                            description: "**Whoops!** Looks like an unexpected error occurred. Please try again later."
                        }
                    ]
                });
            });
    };
};