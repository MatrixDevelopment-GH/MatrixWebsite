import { AkairoClient, CommandHandler, InhibitorHandler, ListenerHandler } from "discord-akairo";
import { Connection } from "typeorm";
import { MatrixAPI } from "../structures/Interfaces";
import { Message, MessageEmbed } from "discord.js";
import { Repository } from "typeorm";

import Configuration from "../structures/Configuration";
import Database from "../structures/database/Database";
import MatrixUtil from "../structures/Utilities";
import PrefixModel from "../structures/database/models/PrefixModel";

import { configOptions } from "./Config";
import { join } from "path";

declare module "discord-akairo" {
    interface AkairoClient {
        commandHandler: CommandHandler;
        config: Configuration;
        db: Connection;
        inhibitorHandler: InhibitorHandler;
        listenerHandler: ListenerHandler;
    }
};

export default class MatrixClient extends AkairoClient {
    public API: MatrixAPI;
    public config: Configuration;
    public commandHandler: CommandHandler;
    public db: Connection;
    public inhibitorHandler: InhibitorHandler;
    public listenerHandler: ListenerHandler;
    public util: MatrixUtil;

    public constructor() {
        super({
            ownerID: configOptions.owners,
        }, {
            intents: ["GUILDS", "GUILD_MEMBERS", "GUILD_BANS", "GUILD_EMOJIS_AND_STICKERS", "GUILD_INTEGRATIONS", "GUILD_WEBHOOKS", "GUILD_INVITES", "GUILD_VOICE_STATES", "GUILD_MESSAGES", "GUILD_MESSAGE_REACTIONS", "GUILD_MESSAGE_TYPING", "DIRECT_MESSAGES", "DIRECT_MESSAGE_REACTIONS", "DIRECT_MESSAGE_TYPING"],
            partials: ["CHANNEL", "GUILD_MEMBER", "MESSAGE", "REACTION", "USER"],
        });

        this.API = {
            apiKey: configOptions.apiKey,
            errorCodes: {
                memberNotFound: "MEMBER_NOT_FOUND",
                userNotFound: "USER_NOT_FOUND",
                guildNotFound: "GUILD_NOT_FOUND",
                dataNotReceived: "DATA_NOT_RECEIVED"
            },
            urls: { 
                callbackURL: configOptions.urls.callbackURL,
                redirectURI: configOptions.urls.redirectURI    
            }
        };

        this.config = new Configuration(this, {
            clientSecret: configOptions.clientSecret,
            databaseName: configOptions.databaseName,
            defaultPrefix: configOptions.defaultPrefix,
            owners: configOptions.owners,
            token: configOptions.token,
            version: configOptions.version
        });

        this.db =  Database.get(this.config.databaseName);

        this.commandHandler = new CommandHandler(this, {
            aliasReplacement: new RegExp(/-/g),
            allowMention: true,
            argumentDefaults: {
                prompt: {
                    modifyRetry: (_: Message, str: string): string => `${str}\n\nType \`cancel\` to cancel the command.`,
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
            directory: join(__dirname, "..", "commands"),
            fetchMembers: true,
            handleEdits: true,
            ignoreCooldown: this.config.owners,
            ignorePermissions: this.config.owners,
            prefix: async (message: Message) => {
                if (message.guild) {
                    const prefixManager: Repository<PrefixModel> = await this.db.getRepository(PrefixModel);
                    if ((await prefixManager.findOne({ guildID: message.guild.id }))) {
                        const prefixModel: PrefixModel = await prefixManager.findOne({ guildID: message.guild.id });
                        return prefixModel.prefix;
                    } else return this.config.defaultPrefix;
                } else {
                    return this.config.defaultPrefix;
                };
            },
            storeMessages: true
        });

        this.inhibitorHandler = new InhibitorHandler(this, {
            directory: join(__dirname, "..", "inhibitors")
        });

        this.listenerHandler = new ListenerHandler(this, {
            directory: join(__dirname, "..", "listeners")
        });

        this.util = new MatrixUtil(this);
    };

    private async init(): Promise<void> {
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

        await this.db.connect();
        await this.db.synchronize();
    };

    public async start(): Promise<string | void> {
        try {
            await this.init();
            return this.login(this.config.token);
        } catch (error) {
            return console.log(`${this.util.time()} | [ Matrix Client ]: ${error.stack}`);
        };
    };
};