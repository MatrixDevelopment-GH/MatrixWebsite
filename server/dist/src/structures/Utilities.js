"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const discord_akairo_1 = require("discord-akairo");
const ErrorEmbed_1 = __importDefault(require("./ErrorEmbed"));
class MatrixUtil extends discord_akairo_1.ClientUtil {
    constructor(client) {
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
    }
    ;
    errorEmbed(embedOptions) {
        const errorEmbed = new ErrorEmbed_1.default();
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
        }
        ;
    }
    ;
    day() {
        return this._date;
    }
    ;
    date() {
        return `${this._date.getUTCDay()} ${this._date.getUTCDay()}${this.getDateSuffix(this._date.getUTCDay())} of ${this._date.getUTCMonth()} ${this._date.getUTCFullYear()}`; // Returns the current date as a string
    }
    ;
    time() {
        return this._date.toLocaleTimeString("en");
    }
    ;
    capitalize(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }
    ;
    getDateSuffix(dayOfWeek) {
        if (dayOfWeek > 3 && dayOfWeek < 21)
            return "th";
        switch (dayOfWeek % 10) {
            case 1: return "st";
            case 2: return "nd";
            case 3: return "rd";
            default: return "th";
        }
        ;
    }
    ;
    pages(arr, itemsPerPage, page = 1) {
        const maxPages = Math.ceil(arr.length / itemsPerPage);
        if (page < 1 || page > maxPages)
            return;
        return arr.slice((page - 1) * itemsPerPage, page * itemsPerPage);
    }
    ;
}
exports.default = MatrixUtil;
;
