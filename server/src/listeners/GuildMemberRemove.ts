import { time } from "@discordjs/builders";
import { GuildChannel, GuildMember, Message, TextChannel } from "discord.js";

import MatrixClient from "../client/Client";
import Listener from "../structures/Listener";

export default class GuildMemberRemoveListener extends Listener {
    public constructor() {
        super("guildMemberRemove", {
            categoryID: "client",
            emitter: "client",
            name: "guildMemberRemove"
        });
    };

    public async exec(client: MatrixClient, member: GuildMember): Promise<Message | void> {
        try {
            const allMembers: GuildChannel = member.guild.channels.cache.get("821463761214242867") as GuildChannel;
            const members: GuildChannel = member.guild.channels.cache.get("821463764615561247") as GuildChannel;
            const bots: GuildChannel = member.guild.channels.cache.get("821463768138645515") as GuildChannel;
            const boostTier: GuildChannel = member.guild.channels.cache.get("821464465597923448") as GuildChannel;
            const lobby: TextChannel = member.guild.channels.cache.get("846921952949174292") as TextChannel;
            const logging: TextChannel = member.guild.channels.cache.get("762678453186986054") as TextChannel;

            allMembers.setName(`All Members: ${member.guild.memberCount}`);
            members.setName(`Members: ${(await member.guild.members.fetch()).filter(member => !member.user.bot).size}`);
            bots.setName(`Bots: ${(await member.guild.members.fetch()).filter(member => member.user.bot).size}`);

            switch (member.guild.premiumTier) {
                case "NONE": boostTier.setName(`Boost Tier: 0`);
                case "TIER_1": boostTier.setName(`Boost Tier: 1`);
                case "TIER_2": boostTier.setName(`Boost Tier: 2`);
                case "TIER_3": boostTier.setName(`Boost Tier: 3`);
            };

            client.user.setPresence({
                activities: [
                    {
                        name: `${(await client.guilds.fetch("755687537753718815")).memberCount} users | ${client.config.defaultPrefix}help`,
                        type: "WATCHING"
                    }
                ],
                status: "online"
            });

            lobby.send({
                embeds: [
                    {
                        color: "RED",
                        author: {
                            name: `${member.user.tag} (${member.id})`,
                            iconURL: member.user.displayAvatarURL({ dynamic: true })
                        },
                        thumbnail: {
                            url: member.user.displayAvatarURL({ dynamic: true })
                        },
                        description: `${member.user} left **${member.guild.name}** at ${time(new Date(), "T")}. This user joined ${time(member.joinedAt, "R")}.\n\n**Roles:** ${member.roles.cache.map(role => role).join(" ")}`
                    }
                ]
            });

            return logging.send({
                embeds: [
                    {
                        color: "RED",
                        author: {
                            name: `${member.user.tag} (${member.id})`,
                            iconURL: member.user.displayAvatarURL({ dynamic: true })
                        },
                        thumbnail: {
                            url: member.user.displayAvatarURL({ dynamic: true })
                        },
                        description: `${member.user} left **${member.guild.name}** at ${time(new Date(), "T")}. This user joined at ${time(member.joinedAt, "R")}.\n\n**Roles:** ${member.roles.cache.map(role => role).join(" ")}`
                    }
                ]
            });
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
        };
    };
};