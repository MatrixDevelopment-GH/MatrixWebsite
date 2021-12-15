import { Message } from "discord.js";

import Command from "../../structures/Command";
import MatrixClient from "../../client/Client";

import { configOptions } from "../../client/Config";

export default class MuteCommand extends Command {
    public constructor() {
        super("snipe", {
            categoryID: "Utility",
            channel: "guild",
            cooldown: 5,
            description: "Views recently deleted messages in a channel.",
            disabled: false,
            examples: [
                "snipe",
                "snipe 2"
            ],
            exceptions: {
                ignoreCooldown: configOptions.owners,
                ignorePermissions: configOptions.owners
            },
            ownerOnly: false,
            permissions: {
                clientPermissions: [],
                userPermissions: []
            },
            usage: "snipe [index]"
        });
    };

    public async exec(client: MatrixClient, message: Message, args: string[], Discord: typeof import("discord.js")) {
        try {
            return message.reply({
                embeds: [
                    {
                        color: client.util.defaultEmbedColour,
                        description: "This command is still under development. Please try again later."
                    }
                ]
            });
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
        }
    };
};