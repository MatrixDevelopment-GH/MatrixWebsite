import { Message, MessageCollector } from "discord.js";
import { Repository } from "typeorm";

import Command from "../../structures/Command";
import MatrixClient from "../../client/Client";
import PrefixModel from "../../structures/database/models/PrefixModel";

import { configOptions } from "../../client/Config";

export default class SetPrefixCommand extends Command {
    public constructor() {
        super("setprefix", {
            aliases: ["set-prefix", "prefix-set", "prefixset", "prefix"],
            categoryID: "Configuration",
            channel: "guild",
            cooldown: 8,
            description: `Change Matrix Bot's prefix for the current server for triggering commands.`,
            disabled: false,
            examples: ["setprefix ?", "prefix-set %"],
            exceptions: {
                ignoreCooldown: configOptions.owners,
                ignorePermissions: configOptions.owners
            },
            permissions: {
                clientPermissions: ["SEND_MESSAGES", "MANAGE_MESSAGES", "USE_EXTERNAL_EMOJIS"],
                userPermissions: ["SEND_MESSAGES", "MANAGE_GUILD"]
            },
            ownerOnly: false,
            usage: "setprefix <prefix>"
        });
    };

    public async exec(client: MatrixClient, message: Message, args: string[], Discord: typeof import("discord.js")): Promise<Message | void> {
        try {
            let newPrefix: string;

            const repository: Repository<PrefixModel> = client.db.getRepository(PrefixModel);
            const serverPrefix = await repository.findOne({ guildID: message.guild.id });
            const currentPrefix = await client.commandHandler.prefix.fetch(message);
            const filter = (m: Message) => m.author.id === message.author.id;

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
                    .then(async (msg: Message) => {
                        const collector: MessageCollector = msg.channel.createMessageCollector({ filter: filter, time: 20000, idle: 20000, dispose: true });

                        collector.on("collect", async (m: Message) => {
                            if (m.content.toLowerCase() === "cancel") {
                                m.channel.send({
                                    embeds: [
                                        new Discord.MessageEmbed()
                                            .setColor(client.util.defaultEmbedColour)
                                            .setDescription(`:white_check_mark: **${message.author.username}, successfully cancelled the \`${this.id}\` command.**`)
                                    ]
                                });

                                return collector.stop();
                            } else {
                                newPrefix = m.content.split("  ")[0];
                                if (!await repository.findOne({ guildID: m.guild.id })) {
                                    repository.insert({ prefix: newPrefix, guildID: m.guild.id });
                                    m.reply({
                                        embeds: [
                                            new Discord.MessageEmbed()
                                                .setColor(client.util.defaultEmbedColour)
                                                .setDescription(`:white_check_mark: **${message.author.username}, successfully changed the prefix for ${m.guild.name} to \`${newPrefix}\`**`)
                                        ]
                                    });

                                    return collector.stop();
                                } else {
                                    repository.update(serverPrefix, { prefix: newPrefix, guildID: m.guild.id });
                                    m.reply({
                                        embeds: [
                                            new Discord.MessageEmbed()
                                                .setColor(client.util.defaultEmbedColour)
                                                .setDescription(`:white_check_mark: **${message.author.username}, successfully changed the prefix for ${m.guild.name} to \`${newPrefix}\`**`)
                                        ]
                                    });

                                    return collector.stop();
                                };
                            };
                        });

                        collector.on("end", async (collected, reason) => {
                            if (reason === "time") {
                                msg.channel.send({
                                    embeds: [
                                        new Discord.MessageEmbed()
                                            .setColor(client.util.defaultEmbedColour)
                                            .setDescription(`:stopwatch: **${message.author.username}, you took too long. This command has now been cancelled.**`)
                                    ]
                                });
                            };
                        });
                    });
            } else {
                newPrefix = args[1].toLowerCase();

                if (!await repository.findOne({ guildID: message.guild.id })) {
                    repository.insert({ prefix: newPrefix, guildID: message.guild.id });
                    return message.reply({
                        embeds: [
                            new Discord.MessageEmbed()
                                .setColor(client.util.defaultEmbedColour)
                                .setDescription(`:white_check_mark: **${message.author.username}, successfully changed the prefix for ${message.guild.name} to \`${newPrefix}\`**`)
                        ]
                    });
                } else {
                    repository.update(serverPrefix, { prefix: newPrefix, guildID: message.guild.id });
                    return message.reply({
                        embeds: [
                            new Discord.MessageEmbed()
                                .setColor(client.util.defaultEmbedColour)
                                .setDescription(`:white_check_mark: **${message.author.username}, successfully changed the prefix for ${message.guild.name} to \`${newPrefix}\`**`)
                        ]
                    });
                };
            };
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
        };
    };
};