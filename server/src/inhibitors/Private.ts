import { Inhibitor, Command } from "discord-akairo";
import { Message } from "discord.js";

export default class PrivateInhibitor extends Inhibitor {
    public constructor() {
        super("ownerOnly", {
            reason: "ownerOnly",
            category: "client",
            priority: 2
        });
    };

    public async exec(message: Message, command: Command): Promise<boolean> {
        return command.ownerOnly && !this.client.ownerID.includes(message.author.id) ? true : false;
    };
};