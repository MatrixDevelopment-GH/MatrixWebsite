import { Collection } from "@discordjs/collection"
import { CommandHandlerOptions, CommandHandlerWarnings } from "../structures/Interfaces";
import Discord, { Message, TextChannel } from "discord.js";
import { Repository } from "typeorm";

import Category from "../structures/Category";
import Command from "../structures/Command";
import LevelModel from "../structures/database/models/LevelModel";
import MatrixClient from "../client/Client";

import { readdirSync } from "fs";

export default class CommandHandler {
    public aliases: Collection<string, Command>;
    private allowDirectMessages: boolean;
    private allowMention: boolean;
    private blockBots: boolean;
    public categories: Collection<string, Category>;
    public cooldownChecksPassed: boolean;
    public client: MatrixClient;
    public commands: Collection<string, Command>
    private cooldowns: Collection<string, Collection<string, number>>;
    private directory: string;
    public permissionChecksPassed: boolean;
    public prefix: {
        fetch(message: Message): Promise<string>
    };
    private warnings: CommandHandlerWarnings;

    public constructor(client: MatrixClient, { allowDirectMessages, allowMention, blockBots, directory, prefix, warnings }: CommandHandlerOptions) {
        this.client = client;
        this.aliases = new Collection();
        this.categories = new Collection();
        this.commands = new Collection();
        this.cooldowns = new Collection();

        this.allowDirectMessages = allowDirectMessages;
        this.allowMention = allowMention;
        this.blockBots = blockBots;
        this.directory = directory;
        this.prefix = prefix;
        this.warnings = warnings;

        this.cooldownChecksPassed = false;
        this.permissionChecksPassed = false;
    };

    private runPermissionChecks(command: Command, message: Message): Promise<Message> | boolean {
        if (message.channel.type === "DM" && !this.allowDirectMessages === false && command.channel === "guild") {
            return message.channel.send(this.warnings.dmOnly(message));
        } else if (message.channel.type === "GUILD_TEXT" && command.channel === "dm") {
            return message.channel.send(this.warnings.guildOnly(message));
        } else if (command.ownerOnly && !this.client.config.owners.includes(message.author.id)) {
            const missingPermissionsMessage = this.warnings.ownerOnly(message);

            return message.channel.send({
                embeds: [
                    this.client.util.errorEmbed({
                        type: "OWNER_ONLY",
                        client: this.client,
                        message: message,
                        errorMessage: missingPermissionsMessage
                    })
                ]
            });
        } else if (message.guild && !(message.channel as TextChannel).permissionsFor(message.guild.me).toArray().includes("SEND_MESSAGES")) {
            return message.author.send({
                embeds: [
                    this.client.util.errorEmbed({
                        type: "CLIENT_PERMISSIONS_MISSING",
                        client: this.client,
                        message: message,
                        errorMessage: this.warnings.clientMissingPermissions(this.client, message, "`SEND_MESSAGES`", command)
                    })
                ]
            });
        } else if (message.guild && command.permissions.clientPermissions && !message.guild.me.permissions.has(command.permissions.clientPermissions)) {
            const missingPermissionsMessage = this.warnings.clientMissingPermissions(this.client, message, message.guild.me.permissions.missing(command.permissions.clientPermissions).length > 1 ?
                `${message.guild.me.permissions.missing(command.permissions.clientPermissions).slice(0, -1).map(perm => `\`${perm}\``).join(', ')} and \`${message.guild.me.permissions.missing(command.permissions.clientPermissions).slice(-1)[0]}\`` :
                `\`${message.guild.me.permissions.missing(command.permissions.clientPermissions)[0]}\``, command);

            return message.channel.send({
                embeds: [
                    this.client.util.errorEmbed({
                        type: "CLIENT_PERMISSIONS_MISSING",
                        client: this.client,
                        message: message,
                        errorMessage: missingPermissionsMessage
                    })
                ]
            });
        } else if (message.guild && command.permissions.userPermissions && !message.member.permissions.has(command.permissions.userPermissions) && !command.exceptions.ignorePermissions.includes(message.author.id)) {
            const missingPermissionsMessage = this.warnings.userMissingPermissions(this.client, message, message.member.permissions.missing(command.permissions.userPermissions).length > 1 ?
                `${message.member.permissions.missing(command.permissions.userPermissions).slice(0, -1).map(perm => `\`${perm}\``).join(', ')} and \`${message.member.permissions.missing(command.permissions.userPermissions).slice(-1)[0]}\`` :
                `\`${message.member.permissions.missing(command.permissions.userPermissions)[0]}\``, command);

            return message.channel.send({
                embeds: [
                    this.client.util.errorEmbed({
                        type: "USER_PERMISSIONS_MISSING",
                        client: this.client,
                        message: message,
                        errorMessage: missingPermissionsMessage
                    })
                ]
            });
        } else {
            this.permissionChecksPassed = true;
            return true;
        }
    };

    private runCooldownChecks(command: Command, message: Message): void | Promise<Message> | boolean {
        if (this.runPermissionChecks(command, message)) {
            if (message.guild) {
                if (!this.cooldowns.has(command.id)) this.cooldowns.set(command.id, new Collection());

                const now: number = Date.now();
                const timestamps: Collection<string, number> = this.cooldowns.get(command.id);
                const cooldownAmount: number = (command.cooldown || 3) * 1000;
                const expirationTime: number = timestamps.get(message.author.id) + cooldownAmount;
                const timeLeft: number = (expirationTime - now) / 1000;

                if (timestamps.has(message.author.id) && !this.client.config.owners.includes(message.author.id) && (now < expirationTime) && !command.exceptions.ignoreCooldown.includes(message.author.id)) {
                    return message.channel.send(this.warnings.cooldownWarning(message, timeLeft.toFixed(1), command));
                } else {
                    timestamps.set(message.author.id, now);

                    setTimeout((): void => {
                        timestamps.delete(message.author.id);
                    }, cooldownAmount);

                    this.cooldownChecksPassed = true;
                    if (this.permissionChecksPassed && this.permissionChecksPassed.valueOf() && this.cooldownChecksPassed && this.cooldownChecksPassed.valueOf()) return command.exec(this.client, message, message.content.split(/ +/g), Discord)
                        .catch(error => {
                            return console.log(`${this.client.util.getTime()} | [ Matrix Client ] ${error.stack}`);
                        });
                };
            };
        };
    };

    public async load(): Promise<void> {
        try {
            const categories: string[] = [];

            for (const category of readdirSync(this.directory)) {
                categories.push(category.toLowerCase());
            };

            categories.forEach(async category => {
                this.categories.set(this.client.util.capitalize(category), new Category(this.client.util.capitalize(category), null, false));
            });

            for (const category of categories.values()) {
                for (const commandFileName of readdirSync(`${this.directory}/${category}`).filter(fileName => fileName.endsWith(".js"))) {
                    const commandFile = require(`${this.directory}/${category}/${commandFileName}`).default;
                    const command: Command = new commandFile();

                    this.commands.set(command.id, command);

                    if (command.aliases) for (const alias of command.aliases) {
                        this.aliases.set(alias, command);
                    };
                };

                this.categories.set(this.client.util.capitalize(category), new Category(this.client.util.capitalize(category), this.commands.filter(cmd => cmd.categoryID.toLowerCase() === category.toLowerCase()), false));
                console.log(`${this.client.util.getTime()} | [ ${this.client.util.capitalize(category)} Module ] Loaded ${readdirSync(`${this.directory}/${category}`).length} command(s)`);
            };

            console.log(`${this.client.util.getTime()} | [ Command Handler ] Loaded ${this.commands.size} command(s)`);

            this.client.on("messageCreate", async (message) => {
                if (message.author.bot && this.blockBots.valueOf() === true) return;
                /*
                const repository: Repository<LevelModel> = this.client.db.getRepository(LevelModel);
                
                if (!this.client.db.getRepository(LevelModel).findOne({ userID: message.author.id })) repository.insert({
                    userID: message.author.id,
                    xp: "0",
                    level: "1"
                });
                */
                if (message.channelId === "846855991433756713") {
                    await message.react("👍");
                    await message.react("👎");
                };

                const escapeRegex = str => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                const prefixRegex = this.allowMention.valueOf() === true ? new RegExp(`^(<@!?${this.client.user.id}>|${escapeRegex((await this.prefix.fetch(message)).toLowerCase())})\\s*`) : new RegExp(`^(<@!?${this.client.user.id}>`);
                if (!prefixRegex.test(message.content)) return;

                const [, matchedPrefix] = message.content.match(prefixRegex);
                const args = message.content.slice(matchedPrefix.length).trim().split(/ +/g);
                const commandName = args.shift().toLowerCase();
                const command = this.commands.get(commandName) || this.aliases.get(commandName);
                if (!command) return;

                this.runCooldownChecks(command, message);
                /*
                const timestamps: Collection<string, number> = this.cooldowns.get(command.id);

                if (!timestamps.has(message.author.id) || !(Date.now() - timestamps.get(message.author.id) > command.cooldown)) {
                    const user: LevelModel = await repository.findOne({
                        userID: message.author.id
                    });

                    const xpAmounts: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25];
                    const xp: string = xpAmounts[Math.floor(Math.random() * xpAmounts.length)].toString();

                    repository.update(user, {
                        xp: xp
                    });

                    const level: string = Math.floor(0.3 * Math.sqrt(parseInt(xp))).toString();
                    const lvl: string = user.level;

                    if (level > lvl) {
                        repository.update(user, {
                            level: level
                        });

                        message.channel.send({
                            embeds: [
                                {
                                    color: this.client.util.defaultEmbedColour,
                                    description: `:tada: **Congratulations!** ${message.author.username}, you have just advanced to **level ${level}!**`
                                }
                            ]
                        })
                    };

                    timestamps.set(message.author.id, Date.now());
                };
                */
            });

            this.client.on("messageUpdate", async (oldMessage: Message, newMessage: Message) => {
                if (oldMessage.author.bot && this.blockBots.valueOf() === true) return;

                const escapeRegex = str => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                const prefixRegex = this.allowMention.valueOf() === true ? new RegExp(`^(<@!?${this.client.user.id}>|${escapeRegex((await this.prefix.fetch(newMessage)).toLowerCase())})\\s*`) : new RegExp(`^(<@!?${this.client.user.id}>`);
                if (!prefixRegex.test(newMessage.content)) return;

                const [, matchedPrefix] = newMessage.content.match(prefixRegex);
                const args = newMessage.content.slice(matchedPrefix.length).trim().split(/ +/g);
                const commandName = args.shift().toLowerCase();
                const command = this.commands.get(commandName) || this.aliases.get(commandName);
                if (!command) return;

                this.runPermissionChecks(command, newMessage);
                this.runCooldownChecks(command, newMessage);

                if (this.permissionChecksPassed && this.permissionChecksPassed.valueOf() && this.cooldownChecksPassed && this.cooldownChecksPassed.valueOf()) return command.exec(this.client, newMessage, newMessage.content.split(/ +/g), Discord);
            });

            this.client.on("error", async (err) => {
                console.log(`${this.client.util.getTime()} | [ MatrixClient ] ${err.stack}`);
            });

            process.on("unhandledRejection", async (err) => {
                console.log(`${this.client.util.getTime()} | [ MatrixClient ] Unhandled Rejection: ${(err as Error).stack}`);
            });
        } catch (err) {
            return console.log(`${this.client.util.getTime()} | [ MatrixClient ] ${err.stack}`);
        };
    };

    public reloadCommand(commandName: string): void {
        const cmd: Command = this.commands.get(commandName) || this.aliases.get(commandName);
        if (!cmd) throw new Error(`${this.client.util.getTime()} | [ MatrixClient ] Error: Command not found`);
        const commandFile = require(`${this.directory}/${cmd.categoryID}/${cmd.id}`).default;
        const command: Command = new commandFile();

        this.commands.set(command.id, command);

        if (command.aliases) for (const alias of command.aliases) {
            this.aliases.set(alias, command);
        };
    };

    public reloadCategory(categoryName: string): Collection<string, Category> {
        const category: Category = this.categories.get(categoryName.toLowerCase());
        if (!category) throw new Error(`${this.client.util.getTime()} | [ MatrixClient ] Error: Category not found`);

        for (const cmd of readdirSync(`${this.directory}/${category.id}`)) {
            const commandFile = require(`${this.directory}/${category.id}/${cmd}`).default;
            const command: Command = new commandFile();

            this.commands.set(command.id, command);

            if (command.aliases) for (const alias of command.aliases) {
                this.aliases.set(alias, command);
            };
        };

        return this.categories.set(category.id, new Category(category.id, this.commands.filter(cmd => cmd.categoryID.toLowerCase() === category.id.toLowerCase()), false));
    };

    public reloadCommands(): void {
        for (const category of this.categories.values()) {
            for (const cmd of category.commands.values()) {
                const commandFile = require(`${this.directory}/${cmd.categoryID}/${cmd}`).default;
                const command: Command = new commandFile();

                this.commands.set(command.id, command);

                if (command.aliases) for (const alias of command.aliases) {
                    this.aliases.set(alias, command);
                };
            };
        };
    };

    public fetchCommand(searchQuery: string): Command {
        const command: Command = this.commands.get(searchQuery.toLowerCase()) || this.aliases.get(searchQuery.toLowerCase());
        if (!command) throw new Error(`${this.client.util.getTime()} | [ MatrixClient ] Error: Command not found`);
        return command;
    };

    public hasCommand(searchQuery: string): boolean {
        const command: Command = this.commands.get(searchQuery.toLowerCase()) || this.aliases.get(searchQuery.toLowerCase());
        return command ? true : false;
    };

    public fetchCategory(searchQuery: string): Category {
        const category: Category = this.categories.get(searchQuery.toLowerCase());
        if (!category) throw new Error(`${this.client.util.getTime()} | [ MatrixClient ] Error: Command not found`);
        return category;
    };

    public hasCategory(searchQuery: string): boolean {
        const category: Category = this.categories.get(searchQuery.toLowerCase());
        return category ? true : false;
    };
};
