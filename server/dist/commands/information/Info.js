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
                        const member = !args[2] ? message.member : message.mentions.members.first() || message.guild.members.cache.get(args[2]) || message.guild.members.cache.find(m => m.user.username.toLowerCase().includes(memberArgument.toLowerCase())) || message.guild.members.cache.find(m => m.user.tag.toLowerCase().includes(memberArgument.toLowerCase())) || message.guild.members.cache.find(m => m.nickname.toLowerCase().includes(memberArgument.toLowerCase()));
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
                        return message.channel.send({
                            embeds: [
                                {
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
                                            value: `**• Server Nickname:** ${member.nickname}\n**• Joined At:** ${(0, builders_1.time)(member.joinedAt)} (${(0, builders_1.time)(member.joinedAt, "R")})\n**• Server Warns:** ${moderationCases.length}`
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
