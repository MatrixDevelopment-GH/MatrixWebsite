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
const Listener_1 = __importDefault(require("../structures/Listener"));
const builders_1 = require("@discordjs/builders");
class MessageEditListener extends Listener_1.default {
    constructor() {
        super("messageUpdate", {
            categoryID: "client",
            emitter: "client",
            name: "messageUpdate"
        });
    }
    ;
    exec(client, oldMessage, newMessage) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!client.editSnipes.get(oldMessage.channel.id))
                    client.editSnipes.set(oldMessage.channel.id, []);
                const editSnipes = client.editSnipes.get(oldMessage.channel.id);
                editSnipes.push({
                    content: {
                        before: oldMessage.embeds[0] ? `${oldMessage.embeds[0].description} (embed)` : oldMessage.content || "No text content was found in the deleted message.",
                        after: newMessage.embeds[0] ? `${newMessage.embeds[0].description} (embed)` : newMessage.content || "No text content was found in the deleted message.",
                    },
                    author: oldMessage.author,
                    channel: oldMessage.channel,
                    image: {
                        before: oldMessage.attachments.first() ? oldMessage.attachments.first().proxyURL : null,
                        after: newMessage.attachments.first() ? newMessage.attachments.first().proxyURL : null,
                    },
                    time: {
                        before: (0, builders_1.time)(oldMessage.createdAt, "T"),
                        after: (0, builders_1.time)(oldMessage.editedAt, "T")
                    }
                });
                client.editSnipes.set(oldMessage.channel.id, editSnipes);
                setTimeout(() => {
                    delete client.editSnipes.get(oldMessage.channel.id)[0];
                }, 300000);
                const messageLoggingChannel = oldMessage.guild.channels.cache.get("762679420606742538");
                const embed = new discord_js_1.MessageEmbed({
                    color: client.util.defaultEmbedColour,
                    author: {
                        name: `Recently edited message by ${oldMessage.author.tag}`,
                        iconURL: oldMessage.author.displayAvatarURL({ dynamic: true })
                    },
                    description: `${oldMessage.author} recently edited a message in ${oldMessage.channel} at ${(0, builders_1.time)(oldMessage.editedAt, "T")}.\n\n**Before:** ${oldMessage.embeds[0] ? `${oldMessage.embeds[0].description} (embed)` : oldMessage.content || "No text content was found in the deleted message."}\n**After:** ${newMessage.embeds[0] ? `${newMessage.embeds[0].description} (embed)` : newMessage.content || "No text content was found in the deleted message."}`
                });
                if (oldMessage.attachments.first())
                    embed.setImage(oldMessage.attachments.first().proxyURL);
                if (newMessage.attachments.first())
                    embed.setImage(newMessage.attachments.first().proxyURL);
                messageLoggingChannel.send({
                    embeds: [
                        embed
                    ]
                });
            }
            catch (error) {
                return console.log(`${client.util.getTime()} | [ Matrix Client ]: ${error.stack}`);
            }
            ;
        });
    }
    ;
}
exports.default = MessageEditListener;
;
