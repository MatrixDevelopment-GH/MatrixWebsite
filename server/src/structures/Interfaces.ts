import { Command } from "discord-akairo";
import { Message } from "discord.js";
import MatrixClient from "../client/Client";

export interface ConfigurationOptions {
    apiKey: string;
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

export interface APIUser {
    id: string;
    username: string;
    discriminator: string;
    avatar: string;
    guilds: APIGuildMin[];
    admin: boolean;
}
  
  export interface APIGuildMin {
    id: string;
    name: string;
    icon: string;
    admin: boolean;
    invited: boolean;
}