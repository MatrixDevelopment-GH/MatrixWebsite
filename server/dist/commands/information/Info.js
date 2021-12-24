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
                        let member;
                        try {
                            member = yield client.util.getMember(args, memberArgument, message);
                        }
                        catch (error) {
                            return message.reply({
                                embeds: [
                                    {
                                        color: client.util.defaultEmbedColour,
                                        description: "The provided member was unable to be resolved. Please try again."
                                    }
                                ]
                            });
                        }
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
                        let platform;
                        if (member.presence && member.presence.status !== ("invisible" || "offline") && member.presence.clientStatus) {
                            if (member.presence.clientStatus.desktop)
                                platform = "Desktop";
                            if (member.presence.clientStatus.mobile)
                                platform = "Mobile";
                            if (member.presence.clientStatus.web)
                                platform = "Browser";
                        }
                        ;
                        let status = "None";
                        if (member.presence && member.presence.activities[0]) {
                            status = `${client.util.capitalize(member.presence.activities[0].type.toLowerCase())} ${member.presence.activities[0].name}`;
                            if (member.presence.activities[0].type === "LISTENING")
                                status = `${client.util.capitalize(member.presence.activities[0].type.toLowerCase())} to ${member.presence.activities[0].name}`;
                            if (member.presence.activities[0].type === "COMPETING")
                                status = `${client.util.capitalize(member.presence.activities[0].type.toLowerCase())} in ${member.presence.activities[0].name}`;
                        }
                        ;
                        const flags = !member.user.flags ? "• None" : member.user.flags.toArray().join("")
                            .replace("HOUSE_BRAVERY", `• ${client.util.emojis["bravery"]} HypeSquad Bravery`).replace("EARLY_SUPPORTER", `• ${client.util.emojis["earlySupporter"]} Early Supporter`).replace("VERIFIED_DEVELOPER", `• ${client.util.emojis["verifiedBotDeveloper"]} Verified Bot Developer`).replace("EARLY_VERIFIED_BOT_DEVELOPER", `• ${client.util.emojis["verifiedBotDeveloper"]} Early Verified Bot Developer`).replace("HOUSE_BRILLIANCE", `• ${client.util.emojis["brilliance"]} HypeSquad Brilliance`).replace("HOUSE_BALANCE", `• ${client.util.emojis["balance"]} HypeSquad Balance`).replace("PARTNERED_SERVER_OWNER", `• ${client.util.emojis["partner"]} Discord Partnered Server Owner`).replace("HYPESQUAD_EVENTS", `• ${client.util.emojis["hypesquadEvents"]} Hypesquad Events`).replace("DISCORD_CLASSIC", `• ${client.util.emojis["classicNitro"]} Discord Nitro Classic`);
                        const embed = new discord_js_1.MessageEmbed({
                            color: member.roles.hoist.color,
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
                                },
                                {
                                    name: `« Miscellaneous »`,
                                    value: `**• Avatar:** ${(0, builders_1.hyperlink)("png", member.user.displayAvatarURL({ dynamic: true, format: "png" }))} | ${(0, builders_1.hyperlink)("png", member.user.displayAvatarURL({ dynamic: true, format: "jpg" }))} | ${(0, builders_1.hyperlink)("png", member.user.displayAvatarURL({ dynamic: true, format: "jpeg" }))} | ${(0, builders_1.hyperlink)("png", member.user.displayAvatarURL({ dynamic: true, format: "webp" }))} | ${(0, builders_1.hyperlink)("png", member.user.displayAvatarURL({ dynamic: true, format: "gif" }))}\n**• Banner:** ${(0, builders_1.hyperlink)("Click here", (yield member.user.fetch(true)).bannerURL({ dynamic: true }) || `https://singlecolorimage.com/get/${(yield member.user.fetch(true)).accentColor.toString(16)}/600x200.png`)}\n**• Last Message:** )}`,
                                    inline: true
                                }
                            ]
                        });
                        if (member.presence) {
                            embed.addField("« Presence »", `**• Status:** ${member.presence.status.replace("online", "Online").replace("idle", "Idle").replace("dnd", "Do Not Disturb").replace("offline", "Offline").replace("invisible", "Invisible")}\n**• Platform:** ${platform}\n**• Custom Status:** ${member.presence.activities.find(activity => activity.type === "CUSTOM") ? member.presence.activities.find(activity => activity.id === "custom").state : status}\n**• Activities:** ${member.presence.activities.length}`, true);
                        }
                        else {
                            embed.addField("« Presence »", `**• Status:** Offline`, true);
                        }
                        ;
                        if (member.presence && member.presence.activities) {
                            member.presence.activities.filter(activity => activity.type !== "CUSTOM").forEach(activity => {
                                const details = [];
                                if (activity.details)
                                    details.push(`${activity.details}`);
                                if (activity.state) {
                                    //if (activity.party) details.push(`${activity.state} (${activity.party.size[0]} of ${activity.party.size[1]})`)
                                    /*else*/
                                    if (activity.name === "Spotify")
                                        details.push(`by ${activity.state}`);
                                    else
                                        details.push(activity.state);
                                }
                                ;
                                let activityStatus = `${client.util.capitalize(activity.type.toLowerCase())} ${activity.name}`;
                                if (activity.type === "LISTENING")
                                    activityStatus = `${client.util.capitalize(activity.type.toLowerCase())} to ${activity.name}`;
                                if (activity.type === "COMPETING")
                                    activityStatus = `${client.util.capitalize(activity.type.toLowerCase())} in ${activity.name}`;
                                if (!activity.details && !activity.state)
                                    details.push(activityStatus);
                                if (activity.timestamps) {
                                    if (activity.timestamps.end)
                                        details.push(`${client.util.getTimeDifference(activity.timestamps.start, activity.timestamps.end)} left`);
                                    else
                                        details.push(`${client.util.getTimeDifference(activity.timestamps.start, new Date())} elapsed`);
                                }
                                ;
                                embed.addField(activityStatus, details.join("\n"), true);
                            });
                        }
                        ;
                        return message.channel.send({
                            embeds: [
                                embed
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
