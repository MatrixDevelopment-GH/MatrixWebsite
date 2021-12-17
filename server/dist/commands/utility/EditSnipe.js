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
class EditSnipeCommand extends Command_1.default {
    constructor() {
        super("editsnipe", {
            categoryID: "Utility",
            channel: "guild",
            cooldown: 3,
            description: "Views recently edited messages in a channel.",
            disabled: false,
            examples: [
                "editsnipe",
                "editsnipe 2"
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
            usage: "editsnipe [index]"
        });
    }
    ;
    exec(client, message, args, Discord) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const editSnipes = client.editSnipes.get(message.channelId);
                if (!editSnipes) {
                    return message.channel.send({
                        embeds: [
                            {
                                color: client.util.defaultEmbedColour,
                                description: `**No messages were found to have been recently edited in ${message.channel}.**`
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
                        if (editSnipes.length < index)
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
                    const editSnipe = index === 1 ? editSnipes.at(-1) : editSnipes.at(-1 + (index - 1));
                    const embed = new discord_js_1.MessageEmbed({
                        color: client.util.defaultEmbedColour,
                        author: {
                            name: `Recently edited message by ${editSnipe.author.tag}`,
                            iconURL: editSnipe.author.displayAvatarURL({ dynamic: true })
                        },
                        description: `${editSnipe.author} recently edited a message in ${editSnipe.channel} at ${editSnipe.time.after}.\n\n**Before:** ${editSnipe.content.before}\n**After:** ${editSnipe.content.after}`
                    });
                    if (editSnipe.image.before)
                        embed.setImage(editSnipe.image.before);
                    if (editSnipe.image.after)
                        embed.setImage(editSnipe.image.after);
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
exports.default = EditSnipeCommand;
;
