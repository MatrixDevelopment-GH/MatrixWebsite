import { Activity, GuildMember, Message, MessageAttachment, MessageEmbed } from "discord.js";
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
                    const member: GuildMember = await client.util.getMember(args, memberArgument, message);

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
                    };

                    if (member.roles.cache.has("846824196847304755")) {
                        if (acknowledgements[0] === "None") {
                            acknowledgements.shift();
                            acknowledgements.push("Staff Member");
                        } else {
                            acknowledgements.push("Staff Member");
                        };
                    };

                    if (member.roles.cache.has("762809768921530369")) {
                        if (acknowledgements[0] === "None") {
                            acknowledgements.shift();
                            acknowledgements.push("Retired Staff");
                        } else {
                            acknowledgements.push("Retired Staff");
                        };
                    };

                    if (member.roles.cache.has("762790899431505990")) {
                        if (acknowledgements[0] === "None") {
                            acknowledgements.shift();
                            acknowledgements.push("Partner");
                        } else {
                            acknowledgements.push("Partner");
                        };
                    };

                    if (member.roles.cache.has("762420011150213140")) {
                        if (acknowledgements[0] === "None") {
                            acknowledgements.shift();
                            acknowledgements.push("Contributor");
                        } else {
                            acknowledgements.push("Contributor");
                        };
                    };

                    if (member.roles.cache.has("764581469108043788")) {
                        if (acknowledgements[0] === "None") {
                            acknowledgements.shift();
                            acknowledgements.push("Server Booster");
                        } else {
                            acknowledgements.push("Server Booster");
                        };
                    };

                    const flags: string = !member.user.flags ? "• None" : member.user.flags.toArray().join("")
                        .replace(
                            "HOUSE_BRAVERY",
                            `• ${client.util.emojis["bravery"]} HypeSquad Bravery`
                        ).replace(
                            "EARLY_SUPPORTER",
                            `• ${client.util.emojis["earlySupporter"]} Early Supporter`
                        ).replace(
                            "VERIFIED_DEVELOPER",
                            `• ${client.util.emojis["verifiedBotDeveloper"]} Verified Bot Developer`
                        ).replace(
                            "EARLY_VERIFIED_DEVELOPER",
                            `• ${client.util.emojis["verifiedBotDeveloper"]} Early Verified Bot Developer`
                        ).replace(
                            "HOUSE_BRILLIANCE",
                            `• ${client.util.emojis["brilliance"]} HypeSquad Brilliance`
                        ).replace(
                            "HOUSE_BALANCE",
                            `• ${client.util.emojis["balance"]} HypeSquad Balance`
                        ).replace(
                            "PARTNERED_SERVER_OWNER",
                            `• ${client.util.emojis["partner"]} Discord Partnered Server Owner`
                        ).replace(
                            "HYPESQUAD_EVENTS",
                            `• ${client.util.emojis["hypesquadEvents"]} Hypesquad Events`
                        ).replace(
                            "DISCORD_CLASSIC",
                            `• ${client.util.emojis["classicNitro"]} Discord Nitro Classic`
                        );

                    const embed: MessageEmbed = new MessageEmbed(                            {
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
                                value: `**• Server Nickname:** ${member.nickname}\n**• Joined At:** ${time(member.joinedAt)} (${time(member.joinedAt, "R")})\n**• Server Warns:** ${moderationCases.length}\n**• Server Booster:** ${member.roles.cache.has("764581469108043788") ? "Yes" : "No"}`
                            },
                            {
                                name: "« Acknowledgements »",
                                value: acknowledgements.join(", "),
                                inline: true
                            },
                            {
                                name: "« Discord Badges »",
                                value: flags,
                                inline: true
                            },
                            {
                                name: `« Roles [${member.roles.cache.size}] »`,
                                value: member.roles.cache.map(role => role).sort((role1, role2) => role2.position - role1.position).join(" ") //`${member.roles.cache.size > 10 ? `${member.roles.cache.map(role => role).sort((role1, role2) => role2.position - role1.position).slice(0, 11).join(" ")} +${member.roles.cache.size - 10} more...` : member.roles.cache.map(role => role).sort((role1, role2) => role2.position - role1.position).join(" ")}`
                            },
                            {
                                name: `« Permissions [${member.permissions.toArray().length}] »`,
                                value: member.permissions.toArray().map(permission => client.util.permission(permission)).join(", ")
                            }
                        ],
                        image: {
                            url: `attachment://${(await member.user.fetch(true)).bannerURL({ dynamic: true })}`
                        }
                    });

                    if (member.presence) {
                        member.presence.activities.forEach(activity => {
                            embed.addField(activity.id, activity.details)
                        })
                    }

                    return message.channel.send({
                        embeds: [
                            embed
                        ],
                        files: [
                            new MessageAttachment((await member.user.fetch(true)).bannerURL({ dynamic: true }), `banner-${member.id}`)
                        ]
                    });
            }
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
        };
    };
};