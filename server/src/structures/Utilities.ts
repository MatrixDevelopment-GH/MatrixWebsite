import { ClientUtil } from "discord-akairo";
import { ColorResolvable } from "discord.js";
import { ErrorEmbedOptions } from "./Interfaces";

import ErrorEmbed from "./ErrorEmbed";
import MatrixClient from "../client/Client";

export default class MatrixUtil extends ClientUtil {
    client: MatrixClient;
    emojis: { loadingEmoji: string };
    defaultEmbedColour: ColorResolvable;
    _date: Date;
    moduleDescriptions: { "Information": string, "Configuration": string }

    constructor(client: MatrixClient) {
        super(client);

        this.client = client;
        this.emojis = {
            loadingEmoji: "<a:discord_loading:796184140378144808>"
        };
        this.defaultEmbedColour = 0x2f3136;
        this._date = new Date();
        this.moduleDescriptions = {
            "Information": "The information module contains commands that contain certain information that users may need for help or usage of the bot.",
            "Configuration": "The configuration module contains commands used for setting/editing server preferences for the bot, and only users with the \`Manage Server\` permission have access to these commands."
        };
    };

    public errorEmbed(embedOptions: ErrorEmbedOptions): void {
        const errorEmbed = new ErrorEmbed();
        switch (embedOptions.type) {
            case "INVALID_ARGS":
                errorEmbed.invalidArguments(embedOptions.client, embedOptions.command, embedOptions.message, embedOptions.errorMessage);
                break;

            case "MISSING_ARGS":
                errorEmbed.missingAruments(embedOptions.client, embedOptions.command, embedOptions.message, embedOptions.errorMessage);
                break;

            case "CLIENT_PERMISSIONS_MISSING":
                errorEmbed.clientPermissionsMissing(embedOptions.client, embedOptions.errorMessage, embedOptions.message);
                break;

            case "USER_PERMISSIONS_MISSING":
                errorEmbed.userPermissionsMissing(embedOptions.client, embedOptions.errorMessage, embedOptions.message);
                break;

            case "OWNER_ONLY":
                errorEmbed.ownerOnly(embedOptions.client, embedOptions.errorMessage, embedOptions.message);
                break;
        };
    };

    public day(): Date {
        return this._date; 
    };

    public date(): string {
        return `${this._date.getUTCDay()} ${this._date.getUTCDay()}${this.getDateSuffix(this._date.getUTCDay())} of ${this._date.getUTCMonth()} ${this._date.getUTCFullYear()}`; // Returns the current date as a string
    };

    public time(): string {
        return this._date.toLocaleTimeString("en");
    };

    public capitalize(string: string): string {
        return string.charAt(0).toUpperCase() + string.slice(1); 
    };

    public getDateSuffix(dayOfWeek: number): "th" | "st" | "nd" | "rd" {
        if (dayOfWeek > 3 && dayOfWeek < 21) return "th"; 
        switch (dayOfWeek % 10) {
            case 1: return "st"; 
            case 2: return "nd"; 
            case 3: return "rd"; 
            default: return "th";
        };
    };

    public pages(arr: any[], itemsPerPage: number, page: number = 1): any[] {
        const maxPages = Math.ceil(arr.length / itemsPerPage);
        if (page < 1 || page > maxPages) return;
        return arr.slice((page - 1) * itemsPerPage, page * itemsPerPage);
    };
};