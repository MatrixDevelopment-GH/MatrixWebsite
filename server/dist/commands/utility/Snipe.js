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
const Command_1 = __importDefault(require("../../structures/Command"));
const Config_1 = require("../../client/Config");
class SnipeCommand extends Command_1.default {
    constructor() {
        super("snipe", {
            categoryID: "Utility",
            channel: "guild",
            cooldown: 3,
            description: "Views recently deleted messages in a channel.",
            disabled: false,
            examples: [
                "snipe",
                "snipe 2"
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
            usage: "snipe [index]"
        });
    }
    ;
    exec(client, message, args, Discord) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const snipes = client.snipes.get(message.channelId);
                if (!snipes) {
                    return message.channel.send({
                        embeds: [
                            {
                                color: client.util.defaultEmbedColour,
                                description: `**No messages were found to have been recently deleted in ${message.channel}.**`
                            }
                        ]
                    });
                }
                else {
                    let index = 1;
                    if (args[1]) {
                        if (!parseInt(args[1]))
                            return message.reply({
                                embeds: [
                                    {
                                        color: client.util.defaultEmbedColour,
                                        description: "Please provide a valid number to index this channel's snipes with."
                                    }
                                ]
                            });
                        index = parseInt(args[1]);
                        if (snipes.length < index)
                            return message.reply({
                                embeds: [
                                    {
                                        color: client.util.defaultEmbedColour,
                                        description: "No snipes exist for the provided number. Please provide a smaller number."
                                    }
                                ]
                            });
                    }
                    ;
                    const snipe = index === 1 ? snipes.at(-1) : snipes.at(-1 + (index - 1));
                    const embed = new discord_js_1.MessageEmbed({
                        color: client.util.defaultEmbedColour,
                        author: {
                            name: `Recently deleted message by ${snipe.author.tag}`,
                            iconURL: snipe.author.displayAvatarURL({ dynamic: true })
                        },
                        description: `${snipe.author} recently deleted a message in ${snipe.channel} at ${snipe.time}.\n\n${snipe.content.embeds ? snipe.content.embeds[0].description : snipe.content.content || "No text content was found in the deleted message."}`
                    });
                    if (snipe.image)
                        embed.setImage(snipe.image);
                    return message.channel.send({
                        embeds: [embed]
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
exports.default = SnipeCommand;
;
