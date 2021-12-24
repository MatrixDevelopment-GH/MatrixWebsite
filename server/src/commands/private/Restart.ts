import { ChildProcess, exec } from "child_process";
import { Message, GuildChannel } from "discord.js";

import Command from "../../structures/Command";
import MatrixClient from "../../client/Client";

import { configOptions } from "../../client/Config";

export default class UpdateCommand extends Command {
    constructor() {
        super("restart", {  
            categoryID: "Private",
            channel: "all",
            cooldown: 5,
            description: "Restarts the bot.",
            disabled: false,
            examples: ["restart"],
            exceptions: {
                ignoreCooldown: configOptions.owners,
                ignorePermissions: configOptions.owners
            },
            permissions: {
                clientPermissions: [],
                userPermissions: []
            },
            ownerOnly: true,
            usage: "restart "
        });
    };

    public async exec(client: MatrixClient, message: Message, _args: string[], _Discord: typeof import("discord.js")): Promise<void | Message> {
        const restartingMessage = await message.channel.send({
            embeds: [
                {
                    color: client.util.defaultEmbedColour,
                    description: `${client.util.emojis.loading} **[Warning]** Compiling changes and restarting client, please wait...`
                }
            ]
        });

        const channel = restartingMessage.channel;
        
        client.destroy();

        client.login(configOptions.token);
        const msg = await channel.messages.cache.get(restartingMessage.id);
        return msg.edit({
            embeds: [
                {
                    color: client.util.defaultEmbedColour,
                    description: `**[Success]** Successfully compiled changes and restarted client.`
                }
            ]
        });
    };
};
