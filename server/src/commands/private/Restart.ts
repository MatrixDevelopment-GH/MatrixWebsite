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

    public async exec(client: MatrixClient, message: Message, _args: string[], _Discord: typeof import("discord.js")): Promise<ChildProcess> {
        return message.channel.send("Restarting...")
            .then(() => {
                client.destroy();
            })
            .then(() => {
                return exec("cd .. && tsc", async (error, stdout, stderr) => {
                    await client.login(configOptions.token)
                        .then(() => {
                            if (error) return message.channel.send(`\`\`\`xl\n${error}\`\`\``);
                            if (stderr) return message.channel.send(`\`\`\`xl\n${stderr}\`\`\``);
                            return message.channel.send(`\`\`\`xl\n${stdout}\`\`\``);
                        });
                });
            });
    };
};
