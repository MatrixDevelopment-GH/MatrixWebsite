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
const Changelog_1 = __importDefault(require("../structures/Changelog"));
const CommandHandler_1 = __importDefault(require("../handlers/CommandHandler"));
const Configuration_1 = __importDefault(require("../structures/Configuration"));
const Database_1 = __importDefault(require("../structures/database/Database"));
const ListenerHandler_1 = __importDefault(require("../handlers/ListenerHandler"));
const PrefixModel_1 = __importDefault(require("../structures/database/models/PrefixModel"));
const Utilities_1 = __importDefault(require("../structures/Utilities"));
const Config_1 = require("./Config");
const path_1 = require("path");
class MatrixClient extends discord_js_1.Client {
    constructor() {
        super({
            intents: ["GUILDS", "GUILD_MEMBERS", "GUILD_BANS", "GUILD_EMOJIS_AND_STICKERS", "GUILD_INTEGRATIONS", "GUILD_WEBHOOKS", "GUILD_INVITES", "GUILD_VOICE_STATES", "GUILD_MESSAGES", "GUILD_MESSAGE_REACTIONS", "GUILD_MESSAGE_TYPING", "DIRECT_MESSAGES", "DIRECT_MESSAGE_REACTIONS", "DIRECT_MESSAGE_TYPING", "GUILD_PRESENCES"],
            partials: ["CHANNEL", "GUILD_MEMBER", "MESSAGE", "REACTION", "USER"],
            ws: {
                properties: {
                    $browser: "discord.js"
                }
            }
        });
        this._api = {
            apiKey: Config_1.configOptions.apiKey,
            errorCodes: {
                memberNotFound: "MEMBER_NOT_FOUND",
                userNotFound: "USER_NOT_FOUND",
                guildNotFound: "GUILD_NOT_FOUND",
                dataNotReceived: "DATA_NOT_RECEIVED"
            },
            urls: {
                callbackURL: Config_1.configOptions.urls.callbackURL,
                redirectURI: Config_1.configOptions.urls.redirectURI
            }
        };
        this.config = new Configuration_1.default(this, {
            clientSecret: Config_1.configOptions.clientSecret,
            databaseName: Config_1.configOptions.databaseName,
            defaultPrefix: Config_1.configOptions.defaultPrefix,
            owners: Config_1.configOptions.owners,
            token: Config_1.configOptions.token,
            version: Config_1.configOptions.version,
            webhooks: {
                botStatus: "https://discord.com/api/webhooks/896602529356468304/KhnflDEduyXjy3NgM3jBeCDnYVaZj3ye8pJh27ohaPho_1bQObW3jx4noy71YUKhGhpI"
            }
        });
        this.changeLogs = new Changelog_1.default();
        this.util = new Utilities_1.default(this);
        this.db = Database_1.default.get(this.config.databaseName);
        this.editSnipes = new discord_js_1.Collection();
        this.savedRoles = new discord_js_1.Collection();
        this.snipes = new discord_js_1.Collection();
        this.commandHandler = new CommandHandler_1.default(this, {
            allowDirectMessages: true,
            allowMention: true,
            blockBots: true,
            directory: (0, path_1.join)(__dirname, "..", "commands"),
            prefix: {
                fetch: (message) => __awaiter(this, void 0, void 0, function* () {
                    if (message.guild) {
                        const repository = yield this.db.getRepository(PrefixModel_1.default);
                        if (yield repository.findOne({ guildID: message.guild.id })) {
                            const guildData = yield repository.findOne({ guildID: message.guild.id });
                            return guildData.prefix;
                        }
                        else {
                            return this.config.defaultPrefix;
                        }
                        ;
                    }
                    else {
                        return this.config.defaultPrefix;
                    }
                    ;
                })
            },
            warnings: {
                dmOnly: (message) => `${message.author}, you can only use this command in servers!`,
                guildOnly: (message) => `${message.author}, you can only use this command in direct message channels!`,
                ownerOnly: (message) => `${message.author}, only owners can use this command!`,
                clientMissingPermissions: (client, message, permissions, command) => `Hey there **${message.author.username}**. Unfortunately ${client.user.username} was unable to run the **${command.id}** command as it is missing the following permissions in this server: ${permissions}. If you do not have authorization to do change permissions, let a staff member know.`,
                missingSendPermissions: (message) => `${message.author}, I am missing the following permission(s): \`SEND_MESSAGES\``,
                userMissingPermissions: (client, message, permissions, command) => `Hey there **${message.author.username}**. Unfortunately ${client.user.username} was unable to run the **${command.id}** command as you are missing the following permissions in this server: ${permissions}. If you do not have authorization to do change permissions, let a staff member know.`,
                cooldownWarning: (message, remaining, command) => `${message.author}, please wait **${remaining}** seconds before reusing the \`${command.id}\` command!`
            }
        });
        this.listenerHandler = new ListenerHandler_1.default(this, {
            directory: (0, path_1.join)(__dirname, "..", "listeners")
        });
        this.webhooks = {
            botStatus: new discord_js_1.WebhookClient({ url: this.config.webhooks.botStatus })
        };
    }
    ;
    init() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                yield this.commandHandler.load();
                yield this.listenerHandler.load();
                yield this.db.connect();
                yield this.db.synchronize();
            }
            catch (err) {
                return console.log(`${this.util.getTime()} | [ MatrixClient ] ${err.stack}`);
            }
            ;
        });
    }
    ;
    start() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                yield this.init();
                return this.login(this.config.token);
            }
            catch (err) {
                return console.log(`${this.util.getTime()} | [ MatrixClient ] ${err.stack}`);
            }
            ;
        });
    }
    ;
}
exports.default = MatrixClient;
;
