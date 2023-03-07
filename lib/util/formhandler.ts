import type {
    APIEmbed as Embed,
    APIGuildMember as GuildMember
} from "discord-api-types/v10";

import { applicationWebhooks } from "../constants";
import { capitalise } from "./capitalise";

export interface FormAnswer {
    question: string;
    answer: string;
}

export type FormType = keyof typeof applicationWebhooks;

export class FormHandler {
    public webhooks: typeof applicationWebhooks;

    public constructor() {
        this.webhooks = applicationWebhooks;
    }

    public async postApplication(
        type: FormType,
        form: FormAnswer[],
        member: GuildMember | null,
        user:
            | ({
                  id?: string | null | undefined;
              } & {
                  name?: string | null | undefined;
                  email?: string | null | undefined;
                  image?: string | null | undefined;
              })
            | undefined
    ): Promise<void> {
        console.log(user);
        const message: { embeds?: Embed[] } = {
            embeds: [
                {
                    author: {
                        name: `${capitalise(type)} Application submitted by ${
                            member?.user?.username
                        }#${member?.user?.discriminator}`,
                        icon_url: `https://cdn.discordapp.com/avatars/${member?.user?.id}/${member?.user?.avatar}.png?size=4096`
                    },
                    color: 0x2f3136,
                    thumbnail: {
                        url: `https://cdn.discordapp.com/avatars/${member?.user?.id}/${member?.user?.avatar}.png?size=4096`
                    },
                    description:
                        `**__Applicant Information__**\n**Username:** ${member?.user?.username}#${member?.user?.discriminator}\n**Email:** ${user?.email}\n**ID:** ${user?.id}\n\n**__Applicant Answers__**\n` +
                        form
                            .map(
                                (question: FormAnswer): string =>
                                    `${question.question} ${question.answer}`
                            )
                            .join("\n"),
                    timestamp: new Date().toISOString()
                }
            ]
        };

        fetch(this.webhooks[type], {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(message)
        });
    }
}
