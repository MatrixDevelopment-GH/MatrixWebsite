"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const builders_1 = require("@discordjs/builders");
const Listener_1 = __importDefault(require("../structures/Listener"));
class GuildMemberAddListener extends Listener_1.default {
    constructor() {
        super("guildMemberAdd", {
            categoryID: "client",
            emitter: "client",
            name: "guildMemberAdd"
        });
    }
    ;
    exec(client, member) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const allMembers = member.guild.channels.cache.get("821463761214242867");
                const members = member.guild.channels.cache.get("821463764615561247");
                const bots = member.guild.channels.cache.get("821463768138645515");
                const boostTier = member.guild.channels.cache.get("821464465597923448");
                const lobby = member.guild.channels.cache.get("846921952949174292");
                const logging = member.guild.channels.cache.get("762678453186986054");
                allMembers.setName(`All Members: ${member.guild.memberCount}`);
                members.setName(`Members: ${(yield member.guild.members.fetch()).filter(member => !member.user.bot).size}`);
                bots.setName(`Bots: ${(yield member.guild.members.fetch()).filter(member => member.user.bot).size}`);
                client.user.setPresence({
                    activities: [
                        {
                            name: `${(yield client.guilds.fetch("755687537753718815")).memberCount} users | ${client.config.defaultPrefix}help`,
                            type: "WATCHING"
                        }
                    ],
                    status: "online"
                });
                switch (member.guild.premiumTier) {
                    case "NONE": boostTier.setName(`Boost Tier: 0`);
                    case "TIER_1": boostTier.setName(`Boost Tier: 1`);
                    case "TIER_2": boostTier.setName(`Boost Tier: 2`);
                    case "TIER_3": boostTier.setName(`Boost Tier: 3`);
                }
                ;
                lobby.send({
                    embeds: [
                        {
                            color: "GREEN",
                            author: {
                                name: `${member.user.tag} (${member.id})`,
                                iconURL: member.user.displayAvatarURL({ dynamic: true })
                            },
                            thumbnail: {
                                url: member.user.displayAvatarURL({ dynamic: true })
                            },
                            description: `${member.user} joined **${member.guild.name}** at ${(0, builders_1.time)(member.joinedAt, "T")} and is the **${(yield member.guild.members.fetch()).size}${client.util.getDateSuffix((yield member.guild.members.fetch()).size)}** member to join. This account was created ${(0, builders_1.time)(member.user.createdAt, "R")}`
                        }
                    ]
                });
                return logging.send({
                    embeds: [
                        {
                            color: "GREEN",
                            author: {
                                name: `${member.user.tag} (${member.id})`,
                                iconURL: member.user.displayAvatarURL({ dynamic: true })
                            },
                            thumbnail: {
                                url: member.user.displayAvatarURL({ dynamic: true })
                            },
                            description: `${member.user} joined **${member.guild.name}** at ${(0, builders_1.time)(member.joinedAt, "T")} and is the **${(yield member.guild.members.fetch()).size}${client.util.getDateSuffix((yield member.guild.members.fetch()).size)}** member to join. This account was created ${(0, builders_1.time)(member.user.createdAt, "R")}`
                        }
                    ]
                });
            }
            catch (error) {
                return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
            }
            ;
        });
    }
    ;
}
exports.default = GuildMemberAddListener;
;
