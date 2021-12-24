"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const ErrorEmbed_1 = __importDefault(require("./ErrorEmbed"));
class MatrixUtil {
    constructor(client) {
        this.client = client;
        this.date = new Date();
        this.defaultEmbedColour = 0x2f3136;
        this.emojis = {
            loading: "<a:discord_loading:796184140378144808>",
            online: "<:online_circle:896604994827059211>",
            verifiedBotDeveloper: "<:blurple_verified_bot_developer:922382677439553546>",
            partner: "<:blurple_partner:923748538867908619>",
            hypesquadEvents: "<:blurple_hypsquad_event:922381303544971284>",
            bravery: "<:bravery:923747349283631124>",
            brilliance: "<:brilliance:923747101865828382>",
            balance: "<:balance:923747298180231228>",
            classicNitro: "<a:nitro_classic:923748097975259176>",
            earlySupporter: "<:discord_earlysupporter:923748687459528724>"
        };
        this.moduleDescriptions = {
            "Information": "The information module contains commands that contain certain information that users may need for help or usage of the bot.",
            "Configuration": "The configuration module contains commands used for setting/editing server preferences for the bot, and only users with the \`Manage Server\` permission have access to these commands.",
            "Image": "The image module allows you to spice things up, equipped with various fun image tools that allow you to create memes and edit profile pictures.",
            "Moderation": "The moderation module contains moderator-exclusive commands for enforcing the rules within the server.",
            "Utility": "The utility module contains commands equipped with several useful features to make things easier for users.",
            "Private": "The private module contains command exclusive to the developers, granting them access to developer features to improve development."
        };
    }
    ;
    embed(embedOptions) {
        return new discord_js_1.MessageEmbed(embedOptions);
    }
    ;
    errorEmbed(embedOptions) {
        const errorEmbed = new ErrorEmbed_1.default();
        switch (embedOptions.type) {
            case "INVALID_ARGS": return errorEmbed.invalidArguments(embedOptions.client, embedOptions.command, embedOptions.message, embedOptions.errorMessage);
            case "MISSING_ARGS": return errorEmbed.missingAruments(embedOptions.client, embedOptions.command, embedOptions.message, embedOptions.errorMessage);
            case "CLIENT_PERMISSIONS_MISSING": return errorEmbed.clientPermissionsMissing(embedOptions.client, embedOptions.errorMessage, embedOptions.message);
            case "USER_PERMISSIONS_MISSING": return errorEmbed.userPermissionsMissing(embedOptions.client, embedOptions.errorMessage, embedOptions.message);
            case "OWNER_ONLY": return errorEmbed.ownerOnly(embedOptions.client, embedOptions.errorMessage, embedOptions.message);
        }
        ;
    }
    ;
    generateString(length) {
        let result = "";
        const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        for (let i = 0; i < length; i++) {
            result += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        ;
        return result;
    }
    ;
    getDay() {
        return this.date;
    }
    ;
    getDate() {
        return `${this.date.getUTCDay()} ${this.date.getUTCDay()}${this.getDateSuffix(this.date.getUTCDay())} of ${this.date.getUTCMonth()} ${this.date.getUTCFullYear()}`;
    }
    ;
    getTime() {
        return this.date.toLocaleTimeString("en");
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
    getTimeDifference(a, b) {
        const timestampDifferences = b.getTime() - a.getTime();
        return this.convertFromMs(timestampDifferences);
    }
    ;
    convertFromMs(ms) {
        const seconds = Math.floor((ms / 1000) % 60).toString();
        const minutes = Math.floor((ms / (1000 * 60)) % 60).toString();
        const hours = Math.floor((ms / (1000 * 60 * 60)) % 60).toString();
        const days = Math.floor((ms / (1000 * 60 * 60 * 24)) % 60).toString();
        if (hours === "0") {
            return `${minutes.padStart(2, '0')}:${seconds.padStart(2, '0')}`;
        }
        else if (days === "0") {
            return `${hours.padStart(2, '0')}:${minutes.padStart(2, '0')}:${seconds.padStart(2, '0')}`;
        }
        else if (days.length < 2) {
            return `${days.padStart(1, '0')}:${hours.padStart(2, '0')}:${minutes.padStart(2, '0')}`;
        }
        else if (days.length >= 2) {
            return `${days.padStart(2, '0')}:${hours.padStart(2, '0')}:${minutes.padStart(2, '0')}`;
        }
    }
    ;
    getMember(args, query, message) {
        return __awaiter(this, void 0, void 0, function* () {
            return !args[2] ? message.member : message.mentions.members.first() || (yield (yield message.guild.members.fetch({ query: query, limit: 1, withPresences: true })).sort((a, b) => b.roles.highest.position - a.roles.highest.position).first()) || (yield message.guild.members.fetch().then(members => members.sort((a, b) => b.roles.highest.position - a.roles.highest.position).find(member => member.user.tag.toLowerCase().includes(query.toLowerCase())))) || (yield message.guild.members.fetch(args[2])) || (yield message.guild.members.fetch().then(members => members.sort((a, b) => b.roles.highest.position - a.roles.highest.position).find(member => member.nickname.toLowerCase().includes(query.toLowerCase()))));
        });
    }
    ;
    pages(arr, itemsPerPage, page = 1) {
        const maxPages = Math.ceil(arr.length / itemsPerPage);
        if (page < 1 || page > maxPages)
            return;
        return arr.slice((page - 1) * itemsPerPage, page * itemsPerPage);
    }
    ;
    permission(permission) {
        const permissionString = permission.replace(/_/g, " ").toLowerCase().replace(/guild/g, "server").split(" ").map(word => word.charAt(0).toUpperCase() + word.substring(1)).join(" ");
        return permissionString;
    }
    ;
}
exports.default = MatrixUtil;
;
