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
const Argument_1 = __importDefault(require("../../structures/Argument"));
const Command_1 = __importDefault(require("../../structures/Command"));
const Config_1 = require("../../client/Config");
const builders_1 = require("@discordjs/builders");
class ReportCommand extends Command_1.default {
    constructor() {
        super("report", {
            categoryID: "Moderation",
            channel: "guild",
            cooldown: 10,
            description: "Report a provided user.",
            disabled: false,
            examples: [
                "report Trxppy Being toxic",
                "report @Ascendus Being toxic"
            ],
            exceptions: {
                ignoreCooldown: Config_1.configOptions.owners,
                ignorePermissions: Config_1.configOptions.owners
            },
            ownerOnly: false,
            permissions: {
                clientPermissions: [],
                userPermissions: []
            },
            usage: "report <user> <reason>"
        });
    }
    ;
    exec(client, message, args, Discord) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const reasonArguments = [];
                const commandArguments = args;
                delete commandArguments[0];
                delete commandArguments[1];
                commandArguments.forEach((argument) => {
                    reasonArguments.push(argument);
                });
                let member;
                let reason = commandArguments.join(" ");
                const reportChannel = message.guild.channels.cache.get("862529550495645766");
                const memberArgument = new Argument_1.default({
                    client: client,
                    command: this,
                    dispose: true,
                    errorMessage: `${message.author.tag}, please provide a server member to report.`,
                    filter: (msg) => msg.author.id === message.author.id,
                    message: message,
                    idle: 15000,
                    time: 15000,
                });
                const reasonArgument = new Argument_1.default({
                    client: client,
                    command: this,
                    dispose: true,
                    errorMessage: `${message.author.tag}, please provide a reason for warning this user.`,
                    filter: (msg) => msg.author.id === message.author.id,
                    message: message,
                    idle: 15000,
                    time: 15000,
                });
                reasonArgument.exec = (collected) => __awaiter(this, void 0, void 0, function* () {
                    reason = collected.content;
                    return this.sendReport(client, message, reportChannel, member, reason);
                });
                memberArgument.exec = (collected) => __awaiter(this, void 0, void 0, function* () {
                    let collectedMember = collected.mentions.members.first() || message.guild.members.cache.find(m => m.user.username.toLowerCase().includes(collected.content.toLowerCase())) || message.guild.members.cache.find(m => m.user.id === collected.content) || message.guild.members.cache.find(m => m.user.tag.toLowerCase().includes(collected.content.toLowerCase()));
                    member = collectedMember;
                    yield reasonArgument.start();
                });
                if (!args[1]) {
                    return memberArgument.start();
                }
                member = message.mentions.members.first() || message.guild.members.cache.find(m => m.user.username.toLowerCase().includes(args[1].toLowerCase())) || message.guild.members.cache.find(m => m.user.id === args[1]) || message.guild.members.cache.find(m => m.user.tag.toLowerCase().includes(args[1].toLowerCase()));
                if (!args[1]) {
                    yield memberArgument.start();
                }
                else if (!reason || !commandArguments[2]) {
                    yield reasonArgument.start();
                }
                else {
                    yield this.sendReport(client, message, reportChannel, member, reason);
                }
                ;
            }
            catch (error) {
                return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
            }
            ;
        });
    }
    ;
    sendReport(client, message, reportChannel, member, reason) {
        return __awaiter(this, void 0, void 0, function* () {
            yield reportChannel.send({
                embeds: [
                    {
                        color: "RED",
                        author: {
                            name: `New report for ${member.user.tag}`,
                            iconURL: member.user.displayAvatarURL({ dynamic: true })
                        },
                        description: `${member} was reported by ${message.author} at ${(0, builders_1.time)(new Date(), "T")}. [Click here](${message.url}) to jump to the message which was sent from ${message.channel}. The reason for the report was **${reason}**`,
                        fields: [
                            {
                                name: "User Information",
                                value: `**Username:** ${message.author.tag}\n**Joined:** ${(0, builders_1.time)(message.member.joinedAt, "R")}\n**Created:** ${(0, builders_1.time)(message.author.createdAt, "R")}`,
                                inline: true
                            },
                            {
                                name: "Reported User Information",
                                value: `**Username:** ${member.user.tag}\n**Joined:** ${(0, builders_1.time)(member.joinedAt, "R")}\n**Created:** ${(0, builders_1.time)(member.user.createdAt, "R")}`,
                                inline: true
                            }
                        ]
                    }
                ]
            }).then(() => {
                return message.channel.send({
                    embeds: [
                        {
                            color: client.util.defaultEmbedColour,
                            description: `**Successfully sent your report to the server moderators.**`
                        }
                    ]
                });
            });
        });
    }
}
exports.default = ReportCommand;
;
