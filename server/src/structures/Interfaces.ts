import { Command } from "discord-akairo";
import { GuildMember, Message, User } from "discord.js";

import MatrixClient from "../client/Client";

export interface APIErrorCodes {
    memberNotFound: string;
    userNotFound: string;
    guildNotFound: string;
    dataNotReceived: string;
};

export interface APIUser {
    user: User
};

export interface APIMember {
    user: GuildMember
}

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
};

export interface ErrorEmbedOptions {
    type: "INVALID_ARGS" | "MISSING_ARGS" | "USER_PERMISSIONS_MISSING" | "CLIENT_PERMISSIONS_MISSING" | "OWNER_ONLY";
    client: MatrixClient;
    command?: Command;
    message: Message;
    errorMessage: string;
};

export interface MatrixAPI {
    apiKey: string;
    errorCodes: APIErrorCodes;
    urls: ConfigURLs;
};
