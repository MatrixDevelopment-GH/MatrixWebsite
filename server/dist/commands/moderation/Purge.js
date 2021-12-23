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
const Command_1 = __importDefault(require("../../structures/Command"));
const Config_1 = require("../../client/Config");
const builders_1 = require("@discordjs/builders");
class PurgeCommand extends Command_1.default {
    constructor() {
        super("purge", {
            aliases: ["clear"],
            categoryID: "Moderation",
            channel: "guild",
            cooldown: 5,
            description: "Purges a provided number of messages in a channel.",
            disabled: false,
            examples: [
                "purge 10",
                "clear 10"
            ],
            exceptions: {
                ignoreCooldown: Config_1.configOptions.owners,
                ignorePermissions: Config_1.configOptions.owners
            },
            ownerOnly: false,
            permissions: {
                clientPermissions: ["MANAGE_MESSAGES"],
                userPermissions: ["MANAGE_MESSAGES"]
            },
            usage: "purge <number>"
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
                                description: "Please add a number of messages to delete in this channel."
                            }
                        ]
                    });
                else if (!parseInt(args[1]))
                    return message.reply({
                        embeds: [
                            {
                                color: client.util.defaultEmbedColour,
                                description: "Please provide a valid number of messages to delete in this channel."
                            }
                        ]
                    });
                else if (parseInt(args[1]) < 1)
                    return message.reply({
                        embeds: [
                            {
                                color: client.util.defaultEmbedColour,
                                description: "Please provide a number of messages higher than one."
                            }
                        ]
                    });
                else if (parseInt(args[1]) > 100)
                    return message.reply({
                        embeds: [
                            {
                                color: client.util.defaultEmbedColour,
                                description: "Please provide a number of messages lower than 100."
                            }
                        ]
                    });
                else {
                    yield message.channel.bulkDelete(parseInt(args[1]))
                        .then((messages) => {
                        const loggingChannel = message.guild.channels.cache.get("762679420606742538");
                        loggingChannel.send({
                            embeds: [
                                {
                                    author: {
                                        name: `Recent bulkdelete in #${message.guild.channels.cache.get(message.channelId).name} by ${message.author.tag}`,
                                        iconURL: message.author.displayAvatarURL({ dynamic: true })
                                    },
                                    description: `${message.author} recently bulkdeleted ${messages.size} messages in ${message.channel} at ${(0, builders_1.time)(new Date(), "T")}`
                                }
                            ]
                        });
                        return message.channel.send({
                            embeds: [
                                {
                                    color: client.util.defaultEmbedColour,
                                    description: `Successfully deleted ${messages.size} messages in ${message.channel}.`
                                }
                            ]
                        });
                    })
                        .catch(() => {
                        return message.channel.send({
                            embeds: [
                                {
                                    color: client.util.defaultEmbedColour,
                                    description: `An unexpected error occurred and I was unable to delete messages.`
                                }
                            ]
                        });
                    });
                }
                ;
            }
            catch (error) {
                return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
            }
        });
    }
    ;
}
exports.default = PurgeCommand;
;
