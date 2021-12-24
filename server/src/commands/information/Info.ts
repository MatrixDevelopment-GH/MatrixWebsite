import { GuildMember, Message } from "discord.js";
import { Repository } from "typeorm";

import ActionModel from "../../structures/database/models/ActionModel";
import Command from "../../structures/Command";
import MatrixClient from "../../client/Client";

import { configOptions } from "../../client/Config";
import { time } from "@discordjs/builders";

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

            const type: string = args[1].toLowerCase();
            if (!["user", "server", "role", "channel", "bot"].includes(type)) return message.reply({
                embeds: [
                    {
                        color: client.util.defaultEmbedColour,
                        description: "Please provide a valid information option: `user`, `server`, `role`, `channel`, `bot`"
                    }
                ]
            });

            switch (type) {
                case "user":
                    const memberArguments: string[] = [];
                    const commandArguments: string[] = args;
                    delete commandArguments[0];
                    delete commandArguments[1];

                    commandArguments.forEach((argument: string): void => {
                        memberArguments.push(argument);
                    });

                    const memberArgument: string = memberArguments.join(" ");
                    const member: GuildMember = !args[2] ? message.member : message.mentions.members.first() || message.guild.members.cache.get(args[2]) || message.guild.members.cache.find(m => m.user.username.toLowerCase().includes(memberArgument.toLowerCase())) || message.guild.members.cache.find(m => m.user.tag.toLowerCase().includes(memberArgument.toLowerCase())) || message.guild.members.cache.find(m => m.nickname.toLowerCase().includes(memberArgument.toLowerCase()));

                    const repository: Repository<ActionModel> = client.db.getRepository(ActionModel);
                    const moderationCases: ActionModel[] = await repository.find({
                        userID: member.id,
                        type: "warn"
                    });

                    let acknowledgements = ["None"];

                    if (member.id === member.guild.ownerId) {
                        acknowledgements.shift();
                        acknowledgements.push("Server Owner");
                    };

                    if (member.permissions.has("ADMINISTRATOR")) {
                        if (acknowledgements[0] === "None") {
                            acknowledgements.shift();
                            acknowledgements.push("Administrator");
                        } else {
                            acknowledgements.push("Administrator");
                        };
                    };

                    if (member.roles.cache.has("846812280414535710")) {
                        if (acknowledgements[0] === "None") {
                            acknowledgements.shift();
                            acknowledgements.push("Department Leader");
                        } else {
                            acknowledgements.push("Department Leader");
                        };
                    }

                    return message.channel.send({
                        embeds: [
                            {
                                color: (await member.user.fetch(true)).accentColor || member.roles.highest.color,
                                author: {
                                    name: `${member.user.tag}`,
                                    iconURL: member.user.displayAvatarURL({ dynamic: true })
                                },
                                thumbnail: {
                                    url: member.user.displayAvatarURL({ dynamic: true })
                                },
                                description: `${member.user}`,
                                fields: [
                                    {
                                        name: "« General Information »",
                                        value: `**• Username/Tag:** ${member.user.tag}\n**• User ID:** ${member.user.id}\n**• Created At:** ${time(member.user.createdAt)} (${time(member.user.createdAt, "R")})\n**• Bot Account:** ${member.user.bot ? "Yes" : "No"}\n**• Nitro Account:** ${member.premiumSince ? "Yes" : "No"}`
                                    },
                                    {
                                        name: "« Member Information »",
                                        value: `**• Server Nickname:** ${member.nickname}\n**• Joined At:** ${time(member.joinedAt)} (${time(member.joinedAt, "R")})\n**• Server Warns:** ${moderationCases.length}`
                                    },
                                    {
                                        name: "« Acknowledgements »",
                                        value: acknowledgements.join(", ")
                                    },
                                    {
                                        name: `« Roles [${member.roles.cache.size}] »`,
                                        value: member.roles.cache.map(role => role).sort((role1, role2) => role2.position - role1.position).join(" ") //`${member.roles.cache.size > 10 ? `${member.roles.cache.map(role => role).sort((role1, role2) => role2.position - role1.position).slice(0, 11).join(" ")} +${member.roles.cache.size - 10} more...` : member.roles.cache.map(role => role).sort((role1, role2) => role2.position - role1.position).join(" ")}`
                                    },
                                    {
                                        name: `« Permissions [${member.permissions.toArray().length}] »`,
                                        value: member.permissions.toArray().map(permission => client.util.permission(permission)).join(", ")
                                    }
                                ]
                            }
                        ]
                    });
            }
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
        };
    };
};