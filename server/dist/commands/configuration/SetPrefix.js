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
const PrefixModel_1 = __importDefault(require("../../structures/database/models/PrefixModel"));
const Config_1 = require("../../client/Config");
class SetPrefixCommand extends Command_1.default {
    constructor() {
        super("setprefix", {
            aliases: ["set-prefix", "prefix-set", "prefixset", "prefix"],
            categoryID: "Configuration",
            channel: "guild",
            cooldown: 8,
            description: `Change Matrix Bot's prefix for the current server for triggering commands.`,
            disabled: false,
            examples: ["setprefix ?", "prefix-set %"],
            exceptions: {
                ignoreCooldown: Config_1.configOptions.owners,
                ignorePermissions: Config_1.configOptions.owners
            },
            permissions: {
                clientPermissions: ["SEND_MESSAGES", "MANAGE_MESSAGES", "USE_EXTERNAL_EMOJIS"],
                userPermissions: ["SEND_MESSAGES", "MANAGE_GUILD"]
            },
            ownerOnly: false,
            usage: "setprefix <prefix>"
        });
    }
    ;
    exec(client, message, args, Discord) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let newPrefix;
                const repository = client.db.getRepository(PrefixModel_1.default);
                const serverPrefix = yield repository.findOne({ guildID: message.guild.id });
                const currentPrefix = yield client.commandHandler.prefix.fetch(message);
                const filter = (m) => m.author.id === message.author.id;
                if (!args[1]) {
                    message.reply({
                        embeds: [
                            new Discord.MessageEmbed()
                                .setColor(client.util.defaultEmbedColour)
                                .setAuthor(`${message.author.tag}, please provide a prefix to change to for the server.`, message.author.avatarURL({ dynamic: true }))
                                .setDescription(`**Command Description:** ${this.description}\n**Command Usage:** \`${currentPrefix}${this.usage}\`\n**Usage Examples:** ${this.examples.map(example => `\`${currentPrefix + example}\``).join(", ")}\n**Command Cancellation:** \`cancel\``)
                                .setFooter(`Warning: ending command prompt for the ${this.id} command in 20 seconds.`)
                        ]
                    })
                        .then((msg) => __awaiter(this, void 0, void 0, function* () {
                        const collector = msg.channel.createMessageCollector({ filter: filter, time: 20000, idle: 20000, dispose: true });
                        collector.on("collect", (m) => __awaiter(this, void 0, void 0, function* () {
                            if (m.content.toLowerCase() === "cancel") {
                                m.channel.send({
                                    embeds: [
                                        new Discord.MessageEmbed()
                                            .setColor(client.util.defaultEmbedColour)
                                            .setDescription(`:white_check_mark: **${message.author.username}, successfully cancelled the \`${this.id}\` command.**`)
                                    ]
                                });
                                return collector.stop();
                            }
                            else {
                                newPrefix = m.content.split("  ")[0];
                                if (!(yield repository.findOne({ guildID: m.guild.id }))) {
                                    repository.insert({ prefix: newPrefix, guildID: m.guild.id });
                                    m.reply({
                                        embeds: [
                                            new Discord.MessageEmbed()
                                                .setColor(client.util.defaultEmbedColour)
                                                .setDescription(`:white_check_mark: **${message.author.username}, successfully changed the prefix for ${m.guild.name} to \`${newPrefix}\`**`)
                                        ]
                                    });
                                    return collector.stop();
                                }
                                else {
                                    repository.update(serverPrefix, { prefix: newPrefix, guildID: m.guild.id });
                                    m.reply({
                                        embeds: [
                                            new Discord.MessageEmbed()
                                                .setColor(client.util.defaultEmbedColour)
                                                .setDescription(`:white_check_mark: **${message.author.username}, successfully changed the prefix for ${m.guild.name} to \`${newPrefix}\`**`)
                                        ]
                                    });
                                    return collector.stop();
                                }
                                ;
                            }
                            ;
                        }));
                        collector.on("end", (collected, reason) => __awaiter(this, void 0, void 0, function* () {
                            if (reason === "time") {
                                msg.channel.send({
                                    embeds: [
                                        new Discord.MessageEmbed()
                                            .setColor(client.util.defaultEmbedColour)
                                            .setDescription(`:stopwatch: **${message.author.username}, you took too long. This command has now been cancelled.**`)
                                    ]
                                });
                            }
                            ;
                        }));
                    }));
                }
                else {
                    newPrefix = args[1].toLowerCase();
                    if (!(yield repository.findOne({ guildID: message.guild.id }))) {
                        repository.insert({ prefix: newPrefix, guildID: message.guild.id });
                        return message.reply({
                            embeds: [
                                new Discord.MessageEmbed()
                                    .setColor(client.util.defaultEmbedColour)
                                    .setDescription(`:white_check_mark: **${message.author.username}, successfully changed the prefix for ${message.guild.name} to \`${newPrefix}\`**`)
                            ]
                        });
                    }
                    else {
                        repository.update(serverPrefix, { prefix: newPrefix, guildID: message.guild.id });
                        return message.reply({
                            embeds: [
                                new Discord.MessageEmbed()
                                    .setColor(client.util.defaultEmbedColour)
                                    .setDescription(`:white_check_mark: **${message.author.username}, successfully changed the prefix for ${message.guild.name} to \`${newPrefix}\`**`)
                            ]
                        });
                    }
                    ;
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
}
exports.default = SetPrefixCommand;
;
