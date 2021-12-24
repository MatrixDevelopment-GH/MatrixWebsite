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
const discord_js_1 = require("discord.js");
const ActionModel_1 = __importDefault(require("../../structures/database/models/ActionModel"));
const Command_1 = __importDefault(require("../../structures/Command"));
const Config_1 = require("../../client/Config");
const builders_1 = require("@discordjs/builders");
class InfoCommand extends Command_1.default {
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
                ignoreCooldown: Config_1.configOptions.owners,
                ignorePermissions: Config_1.configOptions.owners
            },
            permissions: {
                clientPermissions: ["SEND_MESSAGES", "USE_EXTERNAL_EMOJIS", "EMBED_LINKS", "MANAGE_MESSAGES"],
                userPermissions: []
            },
            ownerOnly: false,
            usage: "info <user | server | role | channel | bot> [user | role | channel]"
        });
    }
    ;
    exec(client, message, args, Discord) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!args[1])
                    return message.reply({
                        embeds: [
                            {
                                color: client.util.defaultEmbedColour,
                                description: "Please provide an information option: `user`, `server`, `role`, `channel`, `bot`"
                            }
                        ]
                    });
                const type = args[1].toLowerCase();
                if (!["user", "server", "role", "channel", "bot"].includes(type))
                    return message.reply({
                        embeds: [
                            {
                                color: client.util.defaultEmbedColour,
                                description: "Please provide a valid information option: `user`, `server`, `role`, `channel`, `bot`"
                            }
                        ]
                    });
                switch (type) {
                    case "user":
                        const memberArguments = [];
                        const commandArguments = args;
                        delete commandArguments[0];
                        delete commandArguments[1];
                        commandArguments.forEach((argument) => {
                            memberArguments.push(argument);
                        });
                        const memberArgument = memberArguments.join(" ");
                        const member = yield client.util.getMember(args, memberArgument, message);
                        const repository = client.db.getRepository(ActionModel_1.default);
                        const moderationCases = yield repository.find({
                            userID: member.id,
                            type: "warn"
                        });
                        let acknowledgements = ["None"];
                        if (member.id === member.guild.ownerId) {
                            acknowledgements.shift();
                            acknowledgements.push("Server Owner");
                        }
                        ;
                        if (member.permissions.has("ADMINISTRATOR")) {
                            if (acknowledgements[0] === "None") {
                                acknowledgements.shift();
                                acknowledgements.push("Administrator");
                            }
                            else {
                                acknowledgements.push("Administrator");
                            }
                            ;
                        }
                        ;
                        if (member.roles.cache.has("846812280414535710")) {
                            if (acknowledgements[0] === "None") {
                                acknowledgements.shift();
                                acknowledgements.push("Department Leader");
                            }
                            else {
                                acknowledgements.push("Department Leader");
                            }
                            ;
                        }
                        ;
                        if (member.roles.cache.has("846824196847304755")) {
                            if (acknowledgements[0] === "None") {
                                acknowledgements.shift();
                                acknowledgements.push("Staff Member");
                            }
                            else {
                                acknowledgements.push("Staff Member");
                            }
                            ;
                        }
                        ;
                        if (member.roles.cache.has("762809768921530369")) {
                            if (acknowledgements[0] === "None") {
                                acknowledgements.shift();
                                acknowledgements.push("Retired Staff");
                            }
                            else {
                                acknowledgements.push("Retired Staff");
                            }
                            ;
                        }
                        ;
                        if (member.roles.cache.has("762790899431505990")) {
                            if (acknowledgements[0] === "None") {
                                acknowledgements.shift();
                                acknowledgements.push("Partner");
                            }
                            else {
                                acknowledgements.push("Partner");
                            }
                            ;
                        }
                        ;
                        if (member.roles.cache.has("762420011150213140")) {
                            if (acknowledgements[0] === "None") {
                                acknowledgements.shift();
                                acknowledgements.push("Contributor");
                            }
                            else {
                                acknowledgements.push("Contributor");
                            }
                            ;
                        }
                        ;
                        if (member.roles.cache.has("764581469108043788")) {
                            if (acknowledgements[0] === "None") {
                                acknowledgements.shift();
                                acknowledgements.push("Server Booster");
                            }
                            else {
                                acknowledgements.push("Server Booster");
                            }
                            ;
                        }
                        ;
                        const flags = !member.user.flags ? "• None" : member.user.flags.toArray().join("")
                            .replace("HOUSE_BRAVERY", `• ${client.util.emojis["bravery"]} HypeSquad Bravery`).replace("EARLY_SUPPORTER", `• ${client.util.emojis["earlySupporter"]} Early Supporter`).replace("VERIFIED_DEVELOPER", `• ${client.util.emojis["verifiedBotDeveloper"]} Verified Bot Developer`).replace("EARLY_VERIFIED_DEVELOPER", `• ${client.util.emojis["verifiedBotDeveloper"]} Early Verified Bot Developer`).replace("HOUSE_BRILLIANCE", `• ${client.util.emojis["brilliance"]} HypeSquad Brilliance`).replace("HOUSE_BALANCE", `• ${client.util.emojis["balance"]} HypeSquad Balance`).replace("PARTNERED_SERVER_OWNER", `• ${client.util.emojis["partner"]} Discord Partnered Server Owner`).replace("HYPESQUAD_EVENTS", `• ${client.util.emojis["hypesquadEvents"]} Hypesquad Events`).replace("DISCORD_CLASSIC", `• ${client.util.emojis["classicNitro"]} Discord Nitro Classic`);
                        const embed = new discord_js_1.MessageEmbed({
                            color: (yield member.user.fetch(true)).accentColor || member.roles.highest.color,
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
                                    value: `**• Username/Tag:** ${member.user.tag}\n**• User ID:** ${member.user.id}\n**• Created At:** ${(0, builders_1.time)(member.user.createdAt)} (${(0, builders_1.time)(member.user.createdAt, "R")})\n**• Bot Account:** ${member.user.bot ? "Yes" : "No"}\n**• Nitro Account:** ${member.premiumSince ? "Yes" : "No"}`
                                },
                                {
                                    name: "« Member Information »",
                                    value: `**• Server Nickname:** ${member.nickname}\n**• Joined At:** ${(0, builders_1.time)(member.joinedAt)} (${(0, builders_1.time)(member.joinedAt, "R")})\n**• Server Warns:** ${moderationCases.length}\n**• Server Booster:** ${member.roles.cache.has("764581469108043788") ? "Yes" : "No"}`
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
                                url: `attachment://${(yield member.user.fetch(true)).bannerURL({ dynamic: true })}`
                            }
                        });
                        if (member.presence) {
                            member.presence.activities.forEach(activity => {
                                embed.addField(activity.id, activity.details);
                            });
                        }
                        return message.channel.send({
                            embeds: [
                                embed
                            ],
                            files: [
                                new discord_js_1.MessageAttachment((yield member.user.fetch(true)).bannerURL({ dynamic: true }), `banner-${member.id}`)
                            ]
                        });
                }
            }
            catch (error) {
                return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
            }
            ;
        });
    }
    ;
}
exports.default = InfoCommand;
;
