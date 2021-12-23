import { GuildMember, Message } from "discord.js";

import Command from "../../structures/Command";
import MatrixClient from "../../client/Client";

import { configOptions } from "../../client/Config";

export default class InfoCommand extends Command {
    constructor() {
        super("info", {
            aliases: ["information"],
            categoryID: "Information",
            channel: "all",
            cooldown: 5,
            description: "Views information on a user, server, role, channel or bot.",
            disabled: false,
            examples: ["info user @Ascendus", "info server"],
            exceptions: {
                ignoreCooldown: configOptions.owners,
                ignorePermissions: configOptions.owners
            },
            permissions: {
                clientPermissions: ["SEND_MESSAGES", "USE_EXTERNAL_EMOJIS", "EMBED_LINKS", "MANAGE_MESSAGES"],
                userPermissions: []
            },
            ownerOnly: false,
            usage: "info <user | server | role | channel | bot> [user | role | channel]"
        });
    };

    public async exec(client: MatrixClient, message: Message, args: string[], Discord: typeof import("discord.js")) {
        try {
            if (!args[1]) return message.reply({
                embeds: [
                    {
                        color: client.util.defaultEmbedColour,
                        description: "Please provide an information option: `user`, `server`, `role`, `channel`, `bot`"
                    }
                ]
            });

            const type: string = args[1];
            if (type.toLowerCase() !== "user" || "server" || "role" || "channel" || "bot") return message.reply({
                embeds: [
                    {
                        color: client.util.defaultEmbedColour,
                        description: "Please provide a valid information option: `user`, `server`, `role`, `channel`, `bot`"
                    }
                ]
            });
            
            switch (type) {
                case "user":
                    const member: GuildMember = message.mentions.members.first() || message.guild.members.cache.find(m => m.user.username.toLowerCase().includes(args[1].toLowerCase())) || message.guild.members.cache.find(m => m.user.id === args[1]) || message.guild.members.cache.find(m => m.user.tag.toLowerCase().includes(args[1].toLowerCase()));
                    
                    if (!member || !args[1]) {
                        return message.channel.send({
                            embeds: [
                                {
                                    color: client.util.defaultEmbedColour,
                                    description: "Please provide a user to display information on."
                                }
                            ]
                        });
                    } else {
                        return message.channel.send({
                            embeds: [
                                {   
                                    color: client.util.defaultEmbedColour,
                                    author: {
                                        name: `${member.user.tag} (${member.id})`,
                                        iconURL: member.user.displayAvatarURL({ dynamic: true })
                                    },
                                    description: `${member.user}`,
                                    fields: [
                                        {
                                            name: "General Information",
                                            value: `**Username/Tag:** ${member.user.tag}\n**Server Nickname:** ${member.nickname}\n**User ID:** ${member.user.id}`
                                        }
                                    ]
                                }
                            ]
                        })
                    }
            }
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
        };
    };
};