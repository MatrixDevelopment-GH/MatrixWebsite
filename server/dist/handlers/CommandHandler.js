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
const collection_1 = require("@discordjs/collection");
const discord_js_1 = __importDefault(require("discord.js"));
const Category_1 = __importDefault(require("../structures/Category"));
const fs_1 = require("fs");
class CommandHandler {
    constructor(client, { allowDirectMessages, allowMention, blockBots, directory, prefix, warnings }) {
        this.client = client;
        this.aliases = new collection_1.Collection();
        this.categories = new collection_1.Collection();
        this.commands = new collection_1.Collection();
        this.cooldowns = new collection_1.Collection();
        this.allowDirectMessages = allowDirectMessages;
        this.allowMention = allowMention;
        this.blockBots = blockBots;
        this.directory = directory;
        this.prefix = prefix;
        this.warnings = warnings;
        this.cooldownChecksPassed = false;
        this.permissionChecksPassed = false;
    }
    ;
    runPermissionChecks(command, message) {
        if (message.channel.type === "DM" && !this.allowDirectMessages === false && command.channel === "guild") {
            return message.channel.send(this.warnings.dmOnly(message));
        }
        else if (message.channel.type === "GUILD_TEXT" && command.channel === "dm") {
            return message.channel.send(this.warnings.guildOnly(message));
        }
        else if (command.ownerOnly && !this.client.config.owners.includes(message.author.id)) {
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
        }
        else if (message.guild && !message.channel.permissionsFor(message.guild.me).toArray().includes("SEND_MESSAGES")) {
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
        }
        else if (message.guild && command.permissions.clientPermissions && !message.guild.me.permissions.has(command.permissions.clientPermissions)) {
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
        }
        else if (message.guild && command.permissions.userPermissions && !message.member.permissions.has(command.permissions.userPermissions) && !command.exceptions.ignorePermissions.includes(message.author.id)) {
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
        }
        else {
            this.permissionChecksPassed = true;
            return true;
        }
    }
    ;
    runCooldownChecks(command, message) {
        if (message.guild) {
            if (!this.cooldowns.has(command.id))
                this.cooldowns.set(command.id, new collection_1.Collection());
            const now = Date.now();
            const timestamps = this.cooldowns.get(command.id);
            const cooldownAmount = (command.cooldown || 3) * 1000;
            const expirationTime = timestamps.get(message.author.id) + cooldownAmount;
            const timeLeft = (expirationTime - now) / 1000;
            if (timestamps.has(message.author.id) && !this.client.config.owners.includes(message.author.id) && (now < expirationTime) && !command.exceptions.ignoreCooldown.includes(message.author.id)) {
                return message.channel.send(this.warnings.cooldownWarning(message, timeLeft.toFixed(1), command));
            }
            ;
            timestamps.set(message.author.id, now);
            setTimeout(() => {
                timestamps.delete(message.author.id);
            }, cooldownAmount);
            this.cooldownChecksPassed = true;
            return true;
        }
        ;
    }
    ;
    load() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const categories = [];
                for (const category of (0, fs_1.readdirSync)(this.directory)) {
                    categories.push(category.toLowerCase());
                }
                ;
                categories.forEach((category) => __awaiter(this, void 0, void 0, function* () {
                    this.categories.set(this.client.util.capitalize(category), new Category_1.default(this.client.util.capitalize(category), null, false));
                }));
                for (const category of categories.values()) {
                    for (const commandFileName of (0, fs_1.readdirSync)(`${this.directory}/${category}`).filter(fileName => fileName.endsWith(".js"))) {
                        const commandFile = require(`${this.directory}/${category}/${commandFileName}`).default;
                        const command = new commandFile();
                        this.commands.set(command.id, command);
                        if (command.aliases)
                            for (const alias of command.aliases) {
                                this.aliases.set(alias, command);
                            }
                        ;
                    }
                    ;
                    this.categories.set(this.client.util.capitalize(category), new Category_1.default(this.client.util.capitalize(category), this.commands.filter(cmd => cmd.categoryID.toLowerCase() === category.toLowerCase()), false));
                    console.log(`${this.client.util.getTime()} | [ ${this.client.util.capitalize(category)} Module ] Loaded ${(0, fs_1.readdirSync)(`${this.directory}/${category}`).length} command(s)`);
                }
                ;
                console.log(`${this.client.util.getTime()} | [ Command Handler ] Loaded ${this.commands.size} command(s)`);
                this.client.on("messageCreate", (message) => __awaiter(this, void 0, void 0, function* () {
                    if (message.author.bot && this.blockBots.valueOf() === true)
                        return;
                    if (message.channelId === "846855991433756713") {
                        yield message.react("👍");
                        yield message.react("👎");
                    }
                    ;
                    const escapeRegex = str => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                    const prefixRegex = this.allowMention.valueOf() === true ? new RegExp(`^(<@!?${this.client.user.id}>|${escapeRegex((yield this.prefix.fetch(message)).toLowerCase())})\\s*`) : new RegExp(`^(<@!?${this.client.user.id}>`);
                    if (!prefixRegex.test(message.content))
                        return;
                    const [, matchedPrefix] = message.content.match(prefixRegex);
                    const args = message.content.slice(matchedPrefix.length).trim().split(/ +/g);
                    const commandName = args.shift().toLowerCase();
                    const command = this.commands.get(commandName) || this.aliases.get(commandName);
                    if (!command)
                        return;
                    this.runPermissionChecks(command, message);
                    this.runCooldownChecks(command, message);
                    if (this.permissionChecksPassed && this.permissionChecksPassed.valueOf() && this.cooldownChecksPassed && this.cooldownChecksPassed.valueOf())
                        return command.exec(this.client, message, message.content.split(/ +/g), discord_js_1.default);
                }));
                this.client.on("messageUpdate", (oldMessage, newMessage) => __awaiter(this, void 0, void 0, function* () {
                    if (oldMessage.author.bot && this.blockBots.valueOf() === true)
                        return;
                    const escapeRegex = str => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                    const prefixRegex = this.allowMention.valueOf() === true ? new RegExp(`^(<@!?${this.client.user.id}>|${escapeRegex((yield this.prefix.fetch(newMessage)).toLowerCase())})\\s*`) : new RegExp(`^(<@!?${this.client.user.id}>`);
                    if (!prefixRegex.test(newMessage.content))
                        return;
                    const [, matchedPrefix] = newMessage.content.match(prefixRegex);
                    const args = newMessage.content.slice(matchedPrefix.length).trim().split(/ +/g);
                    const commandName = args.shift().toLowerCase();
                    const command = this.commands.get(commandName) || this.aliases.get(commandName);
                    if (!command)
                        return;
                    this.runPermissionChecks(command, newMessage);
                    this.runCooldownChecks(command, newMessage);
                    if (this.permissionChecksPassed && this.permissionChecksPassed.valueOf() && this.cooldownChecksPassed && this.cooldownChecksPassed.valueOf())
                        return command.exec(this.client, newMessage, newMessage.content.split(/ +/g), discord_js_1.default);
                }));
                this.client.on("error", (err) => __awaiter(this, void 0, void 0, function* () {
                    console.log(`${this.client.util.getTime()} | [ MatrixClient ] ${err.stack}`);
                }));
                process.on("unhandledRejection", (err) => __awaiter(this, void 0, void 0, function* () {
                    console.log(`${this.client.util.getTime()} | [ MatrixClient ] Unhandled Rejection: ${err.stack}`);
                }));
            }
            catch (err) {
                return console.log(`${this.client.util.getTime()} | [ MatrixClient ] ${err.stack}`);
            }
            ;
        });
    }
    ;
    reloadCommand(commandName) {
        const cmd = this.commands.get(commandName) || this.aliases.get(commandName);
        if (!cmd)
            throw new Error(`${this.client.util.getTime()} | [ MatrixClient ] Error: Command not found`);
        const commandFile = require(`${this.directory}/${cmd.categoryID}/${cmd.id}`).default;
        const command = new commandFile();
        this.commands.set(command.id, command);
        if (command.aliases)
            for (const alias of command.aliases) {
                this.aliases.set(alias, command);
            }
        ;
    }
    ;
    reloadCategory(categoryName) {
        const category = this.categories.get(categoryName.toLowerCase());
        if (!category)
            throw new Error(`${this.client.util.getTime()} | [ MatrixClient ] Error: Category not found`);
        for (const cmd of (0, fs_1.readdirSync)(`${this.directory}/${category.id}`)) {
            const commandFile = require(`${this.directory}/${category.id}/${cmd}`).default;
            const command = new commandFile();
            this.commands.set(command.id, command);
            if (command.aliases)
                for (const alias of command.aliases) {
                    this.aliases.set(alias, command);
                }
            ;
        }
        ;
        return this.categories.set(category.id, new Category_1.default(category.id, this.commands.filter(cmd => cmd.categoryID.toLowerCase() === category.id.toLowerCase()), false));
    }
    ;
    reloadCommands() {
        for (const category of this.categories.values()) {
            for (const cmd of category.commands.values()) {
                const commandFile = require(`${this.directory}/${cmd.categoryID}/${cmd}`).default;
                const command = new commandFile();
                this.commands.set(command.id, command);
                if (command.aliases)
                    for (const alias of command.aliases) {
                        this.aliases.set(alias, command);
                    }
                ;
            }
            ;
        }
        ;
    }
    ;
    fetchCommand(searchQuery) {
        const command = this.commands.get(searchQuery.toLowerCase()) || this.aliases.get(searchQuery.toLowerCase());
        if (!command)
            throw new Error(`${this.client.util.getTime()} | [ MatrixClient ] Error: Command not found`);
        return command;
    }
    ;
    hasCommand(searchQuery) {
        const command = this.commands.get(searchQuery.toLowerCase()) || this.aliases.get(searchQuery.toLowerCase());
        return command ? true : false;
    }
    ;
    fetchCategory(searchQuery) {
        const category = this.categories.get(searchQuery.toLowerCase());
        if (!category)
            throw new Error(`${this.client.util.getTime()} | [ MatrixClient ] Error: Command not found`);
        return category;
    }
    ;
    hasCategory(searchQuery) {
        const category = this.categories.get(searchQuery.toLowerCase());
        return category ? true : false;
    }
    ;
}
exports.default = CommandHandler;
;
