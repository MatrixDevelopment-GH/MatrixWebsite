import { ChildProcess, exec, ExecException } from "child_process";
import { Message } from "discord.js";
import util from "util";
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

    public async exec(_client: MatrixClient, message: Message, _args: string[], _Discord: typeof import("discord.js")): Promise<void> {
        new Promise((resolve, reject) => {
            resolve(
                exec("git pull origin main", (error, stdout, stderr) => {
                    if (error) return message.channel.send(`\`\`\`xl\n${error}\`\`\``);
                    if (stderr) return message.channel.send(`\`\`\`xl\n${stderr}\`\`\``);
                    return message.channel.send(`\`\`\`xl\n${stdout}\`\`\``);
                })
            )
        
            reject((_error: ExecException) => console.error)
        })
            .then(() => {
                exec("cd server && yarn tsc", (error, stdout, stderr) => {
                    if (error) return message.channel.send(`\`\`\`xl\n${error}\`\`\``);
                    if (stderr) return message.channel.send(`\`\`\`xl\n${stderr}\`\`\``);
                    return message.channel.send(`\`\`\`xl\n${stdout}\`\`\``);
                });
            })
    };
};
