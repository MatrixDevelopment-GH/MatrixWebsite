import { Command } from "discord-akairo";
import { Message, User } from "discord.js";
import MatrixClient from "../client/Client";

export interface APIUser {
    user: User
};

export interface ConfigURLs {
    callbackURL: string;
    redirectURI: string;
};

export interface ConfigurationOptions {
    apiKey: string;
    clientSecret: string;
    databaseName: string;
    defaultPrefix: string;
    owners: string[];
    token: string;
    urls: ConfigURLs;
    version: string;
};

export interface ErrorEmbedOptions {
    type: "INVALID_ARGS" | "MISSING_ARGS" | "USER_PERMISSIONS_MISSING" | "CLIENT_PERMISSIONS_MISSING" | "OWNER_ONLY";
    client: MatrixClient;
    command?: Command;
    message: Message;
    errorMessage: string;
};