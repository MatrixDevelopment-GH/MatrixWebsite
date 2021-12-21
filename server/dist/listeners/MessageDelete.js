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
class MessageDeleteListener extends Listener_1.default {
    constructor() {
        super("messageDelete", {
            categoryID: "client",
            emitter: "client",
            name: "messageDelete"
        });
    }
    ;
    exec(client, message) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!client.snipes.get(message.channel.id))
                    client.snipes.set(message.channel.id, []);
                const snipes = client.snipes.get(message.channel.id);
                snipes.push({
                    content: message.embeds[0] ? `${message.embeds[0].description} (embed)` : message.content || "No text content was found in the deleted message.",
                    author: message.author,
                    channel: message.channel,
                    image: message.attachments.first() ? message.attachments.first().proxyURL : null,
                    time: (0, builders_1.time)(message.createdAt, "T")
                });
                client.snipes.set(message.channel.id, snipes);
                setTimeout(() => {
                    delete client.snipes.get(message.channel.id)[0];
                }, 300000);
                const messageLoggingChannel = message.guild.channels.cache.get("762679420606742538");
                const embed = new discord_js_1.MessageEmbed({
                    color: client.util.defaultEmbedColour,
                    author: {
                        name: `Recently deleted message by ${message.author.tag}`,
                        iconURL: message.author.displayAvatarURL({ dynamic: true })
                    },
                    description: `${message.author} recently deleted a message in ${message.channel} at ${(0, builders_1.time)(new Date(), "T")}.\n\n${message.embeds[0] ? `${message.embeds[0].description} (embed)` : message.content || "No text content was found in the deleted message."}`
                });
                if (message.attachments.first())
                    embed.setImage(message.attachments.first().proxyURL);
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
exports.default = MessageDeleteListener;
;
