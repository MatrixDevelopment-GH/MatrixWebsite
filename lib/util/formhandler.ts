import { GuildMember } from "../../types/api";

import { applicationWebhooks } from "../constants";
import { capitalise } from "./capitalise";

export type FormAnswer = {
    question: string;
    answer: string;
};

export type FormType =
    | "developer"
    | "support"
    | "manager"
    | "moderator"
    | "marketing"
    | "public"
    | "support";

export class FormHandler {
    public webhooks: typeof applicationWebhooks;

    public constructor() {
        this.webhooks = applicationWebhooks;
    }

    public async postApplication(type: FormType, form: FormAnswer[], user: {
        id?: string | null | undefined;
    } & {
        name?: string | null | undefined;
        email?: string | null | undefined;
        image?: string | null | undefined;
    } | undefined): Promise<void> {
        // const member: GuildMember = await (await fetch(`https://discord.com/api/v10/guilds/755687537753718815/members/${user?.id}`, {
        //     headers: {
        //         "Authorization": `Bot ${process.env.TOKEN}`
        //     }
        // })).json() as GuildMember;

        const message: { embeds?: object[]; } = {
            embeds: [
                {
                    author: {
                        name: `${capitalise(type)} Application submitted by ${user?.name}`
                        // name: `${capitalise(type)} Application submitted by ${member.user.username}#${member.user.discriminator}`,
                        // "icon_url": `https://cdn.discordapp.com/avatars/${member?.user.id}/${member?.user.avatar}.png?size=4096`
                    },
                    color: 0x2f3136,
                    // @ts-ignore
                    description: `**__Applicant Information__**\n**Username:** ${user?.name}\n**Email:** ${user?.email}\n**ID:** ${user.id}\n\n**__Applicant Answers__**\n` + form.map((question: FormAnswer): string => `${question.question} ${question.answer}`).join("\n"),
                }
            ]
        };

        // @ts-ignore
        fetch(this.webhooks[type], {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(message)
        });
    }
}