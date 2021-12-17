import { ChildProcess, exec } from "child_process";
import { Message } from "discord.js";

import Command from "../../structures/Command";
import MatrixClient from "../../client/Client";

import { configOptions } from "../../client/Config";
import os from "os";

export default class UpdateCommand extends Command {
    constructor() {
        super("instance", {
            categoryID: "Private",
            channel: "all",
            cooldown: 5,
            description: "Detects the instance of the bot that is running.",
            disabled: false,
            examples: ["instance"],
            exceptions: {
                ignoreCooldown: configOptions.owners,
                ignorePermissions: configOptions.owners
            },
            permissions: {
                clientPermissions: [],
                userPermissions: []
            },
            ownerOnly: true,
            usage: "instance"
        });
    };

    public async exec(client: MatrixClient, message: Message, _args: string[], _Discord: typeof import("discord.js")) {
        if (os.userInfo().username === "ascen") return message.channel.send({
            embeds: [
                {
                    color: client.util.defaultEmbedColour,
                    description: "**[Dev Instance]** This instance of Matrix Bot is running on **Ascendus#6316**'s device."
                }
            ]
        });

        if (os.hostname() === "server-mt3") return message.channel.send({
            embeds: [
                {
                    color: client.util.defaultEmbedColour,
                    description: "**[Main Instance]**This instance of Matrix Bot is running on **lucaslah#9297**'s device. (Main instance)"
                }
            ]
        });
    };
};
