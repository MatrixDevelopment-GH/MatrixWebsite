import { GuildMember, Message, MessageAttachment } from "discord.js";
import { Repository } from "typeorm";

import Command from "../../structures/Command";
import LevelModel from "../../structures/database/models/LevelModel";
import MatrixClient from "../../client/Client";

import canvacord from "canvacord";
import { configOptions } from "../../client/Config";

export default class PingCommand extends Command {
    data: {
        width: number; height: number; background: {
            type: string;
            image: string;
        }; progressBar: { rounded: boolean; x: number; y: number; height: number; width: number; track: { color: string; }; bar: { type: string; color: string; }; }; overlay: { display: boolean; level: number; color: string; }; avatar: { source: string; x: number; y: number; height: number; width: number; }; status: { width: number; type: any; color: string; circle: boolean; }; rank: { display: boolean; data: any; textColor: string; color: string; displayText: string; }; level: { display: boolean; data: number; textColor: string; color: string; displayText: string; }; currentXP: { data: number; color: string; }; requiredXP: { data: any; color: string; }; discriminator: { discrim: string; color: string; }; username: { name: string; color: string; }; renderEmojis: boolean;
    };

    constructor() {
        super("rank", {
            aliases: ["level", "r"],
            categoryID: "Information",
            channel: "guild",   
            cooldown: 5,
            description: "Views the level and xp of a provided server member.",
            disabled: false,
            examples: ["rank", "rank @Ascendus"],
            exceptions: {
                ignoreCooldown: configOptions.owners,
                ignorePermissions: configOptions.owners
            },
            permissions: {
                clientPermissions: [],
                userPermissions: []
            },
            ownerOnly: false,
            usage: "rank [user]"
        });
    };

    public async exec(client: MatrixClient, message: Message, args: string[], Discord: typeof import("discord.js")): Promise<void> {
        try {
            /*
            const _arguments = [];
            const commandArguments = args;
            delete args[0];

            commandArguments.forEach(argument => {
                _arguments.push(argument);
            });

            const member: GuildMember = await client.util.getMember(args, _arguments.join(" "), message);
            const repository: Repository<LevelModel> = client.db.getRepository(LevelModel);
            const rank = await (await repository.find()).sort((a, b) => parseInt(b.level) - parseInt(a.level) && parseInt(b.xp) - parseInt(a.xp)).map(x => x.id).indexOf()
            const userData: LevelModel = await repository.findOne({
                userID: member.user.id
            });

            const level: number = parseInt(userData.level);
            const exp: number = parseInt(userData.xp);
            const neededExp: number = Math.floor(Math.pow(level / 0.1, 2));

            const card: canvacord.Rank = new canvacord.Rank()
                .setUsername(member.user.username)
                .setDiscriminator(member.user.discriminator)
                .setRank(rank)
                .setLevel(level)
                .setCurrentXP(exp)
                .setRequiredXP(neededExp)
                .setStatus(member.presence.status as any, false, 7)
                .setAvatar(member.user.displayAvatarURL({ format: "png", size: 1024 }))
                .renderEmojis(true)
            */
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
        };
    };
};