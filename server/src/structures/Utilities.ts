import { ColorResolvable, GuildMember, Message, MessageEmbed, MessageEmbedOptions } from "discord.js";
import { ErrorEmbedOptions } from "./Interfaces";

import ErrorEmbed from "./ErrorEmbed";
import MatrixClient from "../client/Client";

export default class MatrixUtil {
    public client: MatrixClient;
    public date: Date;
    public defaultEmbedColour: ColorResolvable;
    public emojis: { loading: string, online: string, verifiedBotDeveloper: string, partner: string, hypesquadEvents: string, brilliance: string, balance: string, bravery: string, classicNitro: string, earlySupporter: string };
    public moduleDescriptions: { "Information": string, "Configuration": string, "Image": string, "Moderation": string, "Utility": string, "Private": string };

    constructor(client: MatrixClient) {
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
    };

    public abbrev(num: number) {
        if (!num || isNaN(num)) return "0";
        if (typeof num === "string") num = parseInt(num);
        let decPlaces = Math.pow(10, 1);
        var abbrev = ["K", "M", "B", "T"];
        let number = num.toString();
        for (var i = abbrev.length - 1; i >= 0; i--) {
            var size = Math.pow(10, (i + 1) * 3);
            if (size <= num) {
                num = Math.round((num * decPlaces) / size) / decPlaces;
                if (num == 1000 && i < abbrev.length - 1) {
                    num = 1;
                    i++;
                };
                
                number += abbrev[i];
                break;
            };
        };
        return number;
    };

    public embed(embedOptions: MessageEmbedOptions): MessageEmbed {
        return new MessageEmbed(embedOptions);
    };

    public errorEmbed(embedOptions: ErrorEmbedOptions): MessageEmbed {
        const errorEmbed: ErrorEmbed = new ErrorEmbed();

        switch (embedOptions.type) {
            case "INVALID_ARGS": return errorEmbed.invalidArguments(embedOptions.client, embedOptions.command, embedOptions.message, embedOptions.errorMessage);
            case "MISSING_ARGS": return errorEmbed.missingAruments(embedOptions.client, embedOptions.command, embedOptions.message, embedOptions.errorMessage);
            case "CLIENT_PERMISSIONS_MISSING": return errorEmbed.clientPermissionsMissing(embedOptions.client, embedOptions.errorMessage, embedOptions.message);
            case "USER_PERMISSIONS_MISSING": return errorEmbed.userPermissionsMissing(embedOptions.client, embedOptions.errorMessage, embedOptions.message);
            case "OWNER_ONLY": return errorEmbed.ownerOnly(embedOptions.client, embedOptions.errorMessage, embedOptions.message);
        };
    };

    public generateString(length: number): string {
        let result: string = "";
        const characters: string = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        for (let i: number = 0; i < length; i++) {
            result += characters.charAt(Math.floor(Math.random() * characters.length));
        };

        return result;
    };

    public getDay(): Date {
        return this.date;
    };

    public getDate(): string {
        return `${this.date.getUTCDay()} ${this.date.getUTCDay()}${this.getDateSuffix(this.date.getUTCDay())} of ${this.date.getUTCMonth()} ${this.date.getUTCFullYear()}`;
    };

    public getTime(): string {
        return this.date.toLocaleTimeString("en");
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

    public getTimeDifference(a: Date, b: Date): string {
        const timestampDifferences: number = b.getTime() - a.getTime();
        return this.convertFromMs(timestampDifferences);
    };

    public convertFromMs(ms: number): string | undefined {
        const seconds: string = Math.floor((ms / 1000) % 60).toString();
        const minutes: string = Math.floor((ms / (1000 * 60)) % 60).toString();
        const hours: string = Math.floor((ms / (1000 * 60 * 60)) % 60).toString();
        const days: string = Math.floor((ms / (1000 * 60 * 60 * 24)) % 60).toString();

        if (hours === "0") {
            return `${minutes.padStart(2, '0')}:${seconds.padStart(2, '0')}`;
        } else if (days === "0") {
            return `${hours.padStart(2, '0')}:${minutes.padStart(2, '0')}:${seconds.padStart(2, '0')}`;
        } else if (days.length < 2) {
            return `${days.padStart(1, '0')}:${hours.padStart(2, '0')}:${minutes.padStart(2, '0')}`;
        } else if (days.length >= 2) {
            return `${days.padStart(2, '0')}:${hours.padStart(2, '0')}:${minutes.padStart(2, '0')}`;
        }
    };

    public async getMember(args: string[], query: string, message: Message): Promise <GuildMember> {
    return !args[2] ? message.member : message.mentions.members.first() || await (await message.guild.members.fetch({ query: query, limit: 1, withPresences: true })).sort((a, b) => b.roles.highest.position - a.roles.highest.position).first() || await message.guild.members.fetch().then(members => members.sort((a, b) => b.roles.highest.position - a.roles.highest.position).find(member => member.user.tag.toLowerCase().includes(query.toLowerCase()))) || await message.guild.members.fetch(args[2]) || await message.guild.members.fetch().then(members => members.sort((a, b) => b.roles.highest.position - a.roles.highest.position).find(member => member.nickname.toLowerCase().includes(query.toLowerCase())))
};

    public pages(arr: any[], itemsPerPage: number, page: number = 1): any[] {
    const maxPages = Math.ceil(arr.length / itemsPerPage);
    if (page < 1 || page > maxPages) return;
    return arr.slice((page - 1) * itemsPerPage, page * itemsPerPage);
};

    public permission(permission: string) {
    const permissionString: string = permission.replace(/_/g, " ").toLowerCase().replace(/guild/g, "server").split(" ").map(word => word.charAt(0).toUpperCase() + word.substring(1)).join(" ");
    return permissionString;
};
};