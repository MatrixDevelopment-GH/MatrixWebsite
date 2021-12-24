import { ChildProcess, exec } from "child_process";
import { Message } from "discord.js";

import Command from "../../structures/Command";
import MatrixClient from "../../client/Client";

import { configOptions } from "../../client/Config";

export default class SpamCommand extends Command {
    constructor() {
        super("spam", {
            categoryID: "Private",
            channel: "all",
            cooldown: 5,
            description: "Spams a provided message",
            disabled: false,
            examples: ["spam Test"],
            exceptions: {
                ignoreCooldown: configOptions.owners,
                ignorePermissions: configOptions.owners
            },
            permissions: {
                clientPermissions: [],
                userPermissions: []
            },
            ownerOnly: true,
            usage: "spam <message>"
        });
    };

    public async exec(client: MatrixClient, message: Message, args: string[], _Discord: typeof import("discord.js")) {
        const _arguments: string[] = [];
        const commandArguments: string[] = args;
        delete commandArguments[0];

        if (message.channelId !== "846856660039630870") return;

        commandArguments.forEach((argument: string): void => {
            _arguments.push(argument);
        });

        const msg: string = `${_arguments.join(" ")}\n`;

        if (_arguments.length === 0) return message.reply({
            embeds: [
                {
                    color: client.util.defaultEmbedColour,
                    description: `Please provide a message to spam!`
                }
            ]
        });

        setInterval(() => {
            message.channel.send(msg.repeat(66));
        }, 4000);
    };
};
