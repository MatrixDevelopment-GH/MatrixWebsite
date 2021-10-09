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
const discord_akairo_1 = require("discord-akairo");
const Configuration_1 = __importDefault(require("../structures/Configuration"));
const Database_1 = __importDefault(require("../structures/database/Database"));
const Utilities_1 = __importDefault(require("../structures/Utilities"));
const PrefixModel_1 = __importDefault(require("../structures/database/models/PrefixModel"));
const Config_1 = require("./Config");
const path_1 = require("path");
;
class MatrixClient extends discord_akairo_1.AkairoClient {
    constructor() {
        super({
            ownerID: Config_1.configOptions.owners,
        }, {
            intents: ["GUILDS", "GUILD_MEMBERS", "GUILD_BANS", "GUILD_EMOJIS_AND_STICKERS", "GUILD_INTEGRATIONS", "GUILD_WEBHOOKS", "GUILD_INVITES", "GUILD_VOICE_STATES", "GUILD_MESSAGES", "GUILD_MESSAGE_REACTIONS", "GUILD_MESSAGE_TYPING", "DIRECT_MESSAGES", "DIRECT_MESSAGE_REACTIONS", "DIRECT_MESSAGE_TYPING"],
            partials: ["CHANNEL", "GUILD_MEMBER", "MESSAGE", "REACTION", "USER"],
        });
        this.API = {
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
            version: Config_1.configOptions.version
        });
        this.db = Database_1.default.get(this.config.databaseName);
        this.commandHandler = new discord_akairo_1.CommandHandler(this, {
            aliasReplacement: new RegExp(/-/g),
            allowMention: true,
            argumentDefaults: {
                prompt: {
                    modifyRetry: (_, str) => `${str}\n\nType \`cancel\` to cancel the command.`,
                    timeout: "You took too long to respond. This command has now been cancelled.",
                    ended: "You exceeded the maximum amount of retries.",
                    cancel: "This command has been cancelled.",
                    cancelWord: "cancel" || "Cancel",
                    retries: 3,
                    time: 3e4
                },
                otherwise: ""
            },
            commandUtil: true,
            commandUtilLifetime: 3e5,
            defaultCooldown: 6e4,
            directory: (0, path_1.join)(__dirname, "..", "commands"),
            fetchMembers: true,
            handleEdits: true,
            ignoreCooldown: this.config.owners,
            ignorePermissions: this.config.owners,
            prefix: (message) => __awaiter(this, void 0, void 0, function* () {
                if (message.guild) {
                    const prefixManager = yield this.db.getRepository(PrefixModel_1.default);
                    if ((yield prefixManager.findOne({ guildID: message.guild.id }))) {
                        const prefixModel = yield prefixManager.findOne({ guildID: message.guild.id });
                        return prefixModel.prefix;
                    }
                    else
                        return this.config.defaultPrefix;
                }
                else {
                    return this.config.defaultPrefix;
                }
                ;
            }),
            storeMessages: true
        });
        this.inhibitorHandler = new discord_akairo_1.InhibitorHandler(this, {
            directory: (0, path_1.join)(__dirname, "..", "inhibitors")
        });
        this.listenerHandler = new discord_akairo_1.ListenerHandler(this, {
            directory: (0, path_1.join)(__dirname, "..", "listeners")
        });
        this.util = new Utilities_1.default(this);
    }
    ;
    init() {
        return __awaiter(this, void 0, void 0, function* () {
            this.commandHandler.useListenerHandler(this.listenerHandler);
            this.commandHandler.useInhibitorHandler(this.inhibitorHandler);
            this.listenerHandler.setEmitters({
                commandHandler: this.commandHandler,
                listenerHandler: this.listenerHandler,
                process: process
            });
            this.commandHandler.loadAll();
            this.listenerHandler.loadAll();
            this.inhibitorHandler.loadAll();
            yield this.db.connect();
            yield this.db.synchronize();
        });
    }
    ;
    start() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                yield this.init();
                return this.login(this.config.token);
            }
            catch (error) {
                return console.log(`${this.util.time()} | [ Matrix Client ]: ${error.stack}`);
            }
            ;
        });
    }
    ;
}
exports.default = MatrixClient;
;
