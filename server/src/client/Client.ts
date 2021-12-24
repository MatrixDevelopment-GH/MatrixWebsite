import { API, ClientWebhooks, EditSnipe, Snipe } from "../structures/Interfaces";
import { Client, Collection, Message, Role, WebhookClient } from "discord.js";
import { Connection, Repository } from "typeorm";

import Changelogs from "../structures/Changelog";
import Command from "../structures/Command";
import CommandHandler from "../handlers/CommandHandler";
import Configuration from "../structures/Configuration";
import Database from "../structures/database/Database";
import ListenerHandler from "../handlers/ListenerHandler";
import PrefixModel from "../structures/database/models/PrefixModel";
import Utilities from "../structures/Utilities";

import { configOptions } from "./Config";
import { join } from "path";

export default class MatrixClient extends Client {
    public _api: API;
    public changeLogs: Changelogs;
    public commandHandler: CommandHandler;
    public config: Configuration;
    public db: Connection;
    public editSnipes: Collection<string, EditSnipe[]>;
    public listenerHandler: ListenerHandler;
    public savedRoles: Collection<string, Collection<string, Role>>;
    public snipes: Collection<string, Snipe[]>;
    public util: Utilities; 
    public webhooks: ClientWebhooks;

    public constructor() {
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
            version: configOptions.version,
            webhooks: {
                botStatus: "https://discord.com/api/webhooks/896602529356468304/KhnflDEduyXjy3NgM3jBeCDnYVaZj3ye8pJh27ohaPho_1bQObW3jx4noy71YUKhGhpI"
            }
        });

        this.changeLogs = new Changelogs();
        this.util = new Utilities(this);
        this.db = Database.get(this.config.databaseName);
        this.editSnipes = new Collection<string, EditSnipe[]>();
        this.savedRoles = new Collection<string, Collection<string, Role>>();
        this.snipes = new Collection<string, Snipe[]>();

        this.commandHandler = new CommandHandler(this, {
            allowDirectMessages: true,
            allowMention: true,
            blockBots: true,
            directory: join(__dirname, "..", "commands"),
            prefix: {
                fetch: async (message: Message): Promise<string> => {
                    if (message.guild) {
                        const repository: Repository<PrefixModel> = await this.db.getRepository(PrefixModel);
                        if (await repository.findOne({ guildID: message.guild.id })) {
                            const guildData: PrefixModel = await repository.findOne({ guildID: message.guild.id });
                            return guildData.prefix;
                        } else {
                            return this.config.defaultPrefix;
                        };
                    } else {
                        return this.config.defaultPrefix;
                    };
                }
            },
            warnings: {
                dmOnly: (message: Message): string => `${message.author}, you can only use this command in servers!`,
                guildOnly: (message: Message): string => `${message.author}, you can only use this command in direct message channels!`,
                ownerOnly: (message: Message): string => `${message.author}, only owners can use this command!`,

                clientMissingPermissions: (client: MatrixClient, message: Message, permissions: string, command: Command): string => `Hey there **${message.author.username}**. Unfortunately ${client.user.username} was unable to run the **${command.id}** command as it is missing the following permissions in this server: ${permissions}. If you do not have authorization to do change permissions, let a staff member know.`,
                missingSendPermissions: (message: Message): string => `${message.author}, I am missing the following permission(s): \`SEND_MESSAGES\``,
                userMissingPermissions: (client: MatrixClient, message: Message, permissions: string, command: Command): string => `Hey there **${message.author.username}**. Unfortunately ${client.user.username} was unable to run the **${command.id}** command as you are missing the following permissions in this server: ${permissions}. If you do not have authorization to do change permissions, let a staff member know.`,

                cooldownWarning: (message: Message, remaining: string, command: Command): string => `${message.author}, please wait **${remaining}** seconds before reusing the \`${command.id}\` command!`
            }
        });

        this.listenerHandler = new ListenerHandler(this, {
            directory: join(__dirname, "..", "listeners")
        });

        this.webhooks = {
            botStatus: new WebhookClient({ url: this.config.webhooks.botStatus })
        };
    };

    private async init() {
        try {
            await this.commandHandler.load();
            await this.listenerHandler.load();

            await this.db.connect();
            await this.db.synchronize();
        } catch (err) {
            return console.log(`${this.util.getTime()} | [ MatrixClient ] ${err.stack}`);
        };
    };

    public async start() {
        try {
            await this.init();
            return this.login(this.config.token);
        } catch (err) {
            return console.log(`${this.util.getTime()} | [ MatrixClient ] ${err.stack}`);
        };
    };
};