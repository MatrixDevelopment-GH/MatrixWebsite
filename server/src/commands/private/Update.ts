import { Message } from "discord.js";

import Command from "../../structures/Command";
import MatrixClient from "../../client/Client";
import { exec } from "child_process";

import { configOptions } from "../../client/Config";

export default class UpdateCommand extends Command {
    constructor() {
        super("update", {
            categoryID: "Private",
            channel: "all",
            cooldown: 5,
            description: "Updates the bot from github",
            disabled: false,
            examples: ["update"],
            exceptions: {
                ignoreCooldown: configOptions.owners,
                ignorePermissions: configOptions.owners
            },
            permissions: {
                clientPermissions: ["SEND_MESSAGES", "USE_EXTERNAL_EMOJIS", "EMBED_LINKS", "MANAGE_MESSAGES"],
                userPermissions: ["SEND_MESSAGES"]
            },
            ownerOnly: true,
            usage: "update"
        });
    };

    public async exec(client: MatrixClient, message: Message, args: string[], Discord: typeof import("discord.js")): Promise<void> {
        exec("cd .. && cd .. && cd .. && cd .. && git pull", (error, stdout, stderr) => {
            // Chnage messages to embeds if you want
            if (error) return message.channel.send("Failed to update from github!");
            return message.channel.send("Updated code!");
        });
    };
};