import { CommandChannel, ListenerType } from "./Types";
import { Message, MessageAttachment, PermissionString, TextBasedChannels, User, WebhookClient } from "discord.js";

import Command from "../structures/Command";
import MatrixClient from "../client/Client";

export interface API {
    apiKey: string;
    errorCodes: APIErrorCodes;
    urls: ConfigURLs;
};

export interface APIErrorCodes {
    memberNotFound: string;
    userNotFound: string;
    guildNotFound: string;
    dataNotReceived: string;
};

export interface ClientWebhooks {
    botStatus: WebhookClient;
};

export interface CommandHandlerOptions {
    allowDirectMessages: boolean;
    allowMention: boolean;
    blockBots: boolean;
    directory: string;
    prefix: { 
        fetch(message: Message): Promise<string> 
    };
    warnings: CommandHandlerWarnings;
};

export interface CommandHandlerWarnings {
    dmOnly(message: Message): string;
    guildOnly(message: Message): string;
    ownerOnly(message: Message): string;

    clientMissingPermissions(client: MatrixClient, message: Message, permissions: string, command: Command): string;
    missingSendPermissions(message: Message): string
    userMissingPermissions(client: MatrixClient, message: Message, permissions: string, command: Command): string;

    cooldownWarning(message: Message, remaining: string, command: Command): string;
};

export interface CommandExceptions {
    ignoreCooldown: string[];
    ignorePermissions: string[];
};

export interface CommandOptions {
    aliases?: string[];
    categoryID: string;
    channel: CommandChannel;
    cooldown: number;
    description: string;
    disabled: boolean;
    examples: string[];
    exceptions: CommandExceptions;
    permissions: CommandPermissions;
    ownerOnly: boolean;
    usage: string;
}

export interface CommandPermissions {
    clientPermissions: PermissionString[];
    userPermissions: PermissionString[];
};

export interface ConfigURLs {
    callbackURL: string;
    redirectURI: string;
};

export interface ConfigurationOptions {
    clientSecret: string;
    databaseName: string;
    defaultPrefix: string;
    owners: string[];
    token: string;
    version: string;
    webhooks: {
        botStatus: string;
    };
};

export interface ErrorEmbedOptions {
    type: "INVALID_ARGS" | "MISSING_ARGS" | "USER_PERMISSIONS_MISSING" | "CLIENT_PERMISSIONS_MISSING" | "OWNER_ONLY";
    client: MatrixClient;
    command?: Command;
    message: Message;
    errorMessage: string;
};

export interface ListenerOptions {
    categoryID: string;
    emitter: string;
    name: ListenerType;
};

export interface Snipe {
    content: string;
    author: User;
    channel: TextBasedChannels
    image: string | null;
    time: string;
};

export interface EditSnipe {
    content: EditSnipeContent;
    author: User;
    channel: TextBasedChannels;
    image: EditSnipeImage;
    time: EditSnipeTime;
};

export interface EditSnipeContent {
    before: string;
    after: string;
};

export interface EditSnipeImage {
    before: string;
    after: string;
};

export interface EditSnipeTime {
    before: string;
    after: string;
}

export interface Update {
    name: string;
    description: string;
}