import { AkairoClient, CommandHandler, ListenerHandler } from "discord-akairo";
import { Message } from "discord.js";
import { join } from "path";
import { configOptions } from "./Config";
import Configuration from "../structures/Configuration";
import MatrixUtil from "../structures/Utilities";

declare module "discord-akairo" {
    interface AkairoClient {
        commandHandler: CommandHandler;
        config: Configuration;
        listenerHandler: ListenerHandler;
    }
};

export default class MatrixClient extends AkairoClient {
    public config: Configuration;
    public commandHandler: CommandHandler;
    public listenerHandler: ListenerHandler;
    public util: MatrixUtil;

    public constructor() {
        super({
            ownerID: configOptions.owners,
        }, {
            intents: ["GUILDS", "GUILD_MEMBERS", "GUILD_BANS", "GUILD_EMOJIS_AND_STICKERS", "GUILD_INTEGRATIONS", "GUILD_WEBHOOKS", "GUILD_INVITES", "GUILD_VOICE_STATES", "GUILD_MESSAGES", "GUILD_MESSAGE_REACTIONS", "GUILD_MESSAGE_TYPING", "DIRECT_MESSAGES", "DIRECT_MESSAGE_REACTIONS", "DIRECT_MESSAGE_TYPING"],
            partials: ["CHANNEL", "GUILD_MEMBER", "MESSAGE", "REACTION", "USER"],
        });

        this.config = new Configuration(this, {
            apiKey: configOptions.apiKey,
            clientSecret: configOptions.clientSecret,
            databaseName: configOptions.databaseName,
            defaultPrefix: configOptions.defaultPrefix,
            owners: configOptions.owners,
            token: configOptions.token,
            urls: {
                callbackURL: configOptions.urls.callbackURL,
                redirectURI: configOptions.urls.redirectURI
            },
            version: configOptions.version
        });

        this.commandHandler = new CommandHandler(this, {
            aliasReplacement: new RegExp(/-/g),
            allowMention: true,
            argumentDefaults: {
                prompt: {
                    cancelWord: "cancel" || "Cancel"
                }
            },
            commandUtil: true,
            defaultCooldown: 6e4,
            directory: join(__dirname, "..", "commands"),
            fetchMembers: true,
            handleEdits: true,
            ignoreCooldown: this.config.owners,
            ignorePermissions: this.config.owners,
            prefix: this.config.defaultPrefix,
            storeMessages: true
        });

        this.listenerHandler = new ListenerHandler(this, {
            directory: join(__dirname, "..", "listeners")
        });

        this.util = new MatrixUtil(this);
    };

    private init(): void {
        this.commandHandler.useListenerHandler(this.listenerHandler);
        this.listenerHandler.setEmitters({
            commandHandler: this.commandHandler,
            listenerHandler: this.listenerHandler,
            process: process
        });

        this.commandHandler.loadAll();
        this.listenerHandler.loadAll();
    };

    public start(): Promise<string> | void {
        try {
            this.init();
            return this.login(this.config.token);
        } catch (error) {
            return console.log(`${this.util.time()} | [ Matrix Client ]: ${error.stack}`);
        };
    };
};