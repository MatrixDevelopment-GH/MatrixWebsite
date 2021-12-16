import { ChildProcess, exec } from "child_process";
import { Message } from "discord.js";

import Command from "../../structures/Command";
import MatrixClient from "../../client/Client";

import { configOptions } from "../../client/Config";

export default class UpdateCommand extends Command {
    constructor() {
        super("update", {
            categoryID: "Private",
            channel: "all",
            cooldown: 5,
            description: "Updates the bot from GitHub.",
            disabled: false,
            examples: ["update"],
            exceptions: {
                ignoreCooldown: configOptions.owners,
                ignorePermissions: configOptions.owners
            },
            permissions: {
                clientPermissions: [],
                userPermissions: []
            },
            ownerOnly: true,
            usage: "update"
        });
    };

    public async exec(client: MatrixClient, message: Message, _args: string[], _Discord: typeof import("discord.js")): Promise<ChildProcess> {
        return exec("cd .. && cd .. && cd .. && cd .. && git pull", (error, stdout, _stderr) => {
            if (error) {
                console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
                return message.channel.send({
                    embeds: [
                        {
                            color: client.util.defaultEmbedColour,
                            description: "Failed to update code from GitHub as an unexpected error occurred."
                        }
                    ]
                });
            };

            return message.channel.send(`\`\`\`${stdout}\`\`\``);
        });
    };
};