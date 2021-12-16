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
        return exec("cd .. && cd .. && cd .. && cd .. && cd .. && git pull", (error, stdout, stderr) => {
            if (error) return message.channel.send(`\`\`\`cmd\n${error}\`\`\``);
            if (stderr) return message.channel.send(`\`\`\`cmd\n${stderr}\`\`\``);
            return message.channel.send(`\`\`\`cmd\n${stdout}\`\`\``);
        });
    };
};
