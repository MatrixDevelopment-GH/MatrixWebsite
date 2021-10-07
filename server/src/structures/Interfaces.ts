import { Command } from "discord-akairo";
import { Message } from "discord.js";
import MatrixClient from "../client/client";

export interface ConfigurationOptions {
<<<<<<< HEAD
    apiKey: string;
=======
>>>>>>> 651c87f501122c95d81b9d309ecda4cd774836d5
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