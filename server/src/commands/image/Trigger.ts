import { GuildMember, Message, MessageAttachment } from "discord.js";

import Canvacord from "canvacord";
import Command from "../../structures/Command";
import MatrixClient from "../../client/Client";

import { configOptions } from "../../client/Config";

export default class TriggerCommand extends Command {
    public constructor() {
        super("trigger", {
            aliases: ["triggered"],
            categoryID: "Image",
            channel: "all",
            cooldown: 3,
            description: "Generate a triggered gif of a user's avatar",
            disabled: false, 
            examples: ["trigger", "triggered @Ascendus"],
            exceptions: {
                ignoreCooldown: configOptions.owners,
                ignorePermissions: configOptions.owners
            },
            permissions: {
                clientPermissions: ["ATTACH_FILES", "SEND_MESSAGES"],
                userPermissions: ["SEND_MESSAGES"]
            },
            ownerOnly: false,
            usage: "trigger [user]"
        });
    };

    public async exec(client: MatrixClient, message: Message, args: string[], Discord: typeof import("discord.js")) {
        try {   
            const member: GuildMember = message.mentions.members.first() || message.guild.members.cache.find(m => m.user.username.toLowerCase().includes(args[0].toLowerCase())) || message.guild.members.cache.find(m => m.user.id === args[0]) || message.guild.members.cache.find(m => m.user.tag.toLowerCase().includes(args[0].toLowerCase())) || message.member;
            const image: Buffer = await Canvacord.Canvacord.trigger(member.user.displayAvatarURL({ format: "png", dynamic: false }));
            const attachment: MessageAttachment = new MessageAttachment(image, `${member.id}-triggered.gif`);
            return message.reply({
                attachments: [
                    attachment
                ]
            });
        } catch (err) {
            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${err.stack}`);
        };
    };
};