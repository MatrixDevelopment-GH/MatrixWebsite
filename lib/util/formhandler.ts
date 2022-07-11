import { applicationForms, applicationWebhooks } from "../constants";
import { capitalise } from "./capitalise";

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

    public postApplication(type: FormType, questions: { id: string; value: string; }[], user: {
        id?: string | null | undefined;
    } & {
        name?: string | null | undefined;
        email?: string | null | undefined;
        image?: string | null | undefined;
    } | undefined): void {
        questions.forEach((question: { id: string; value: string; }): void => {
            // @ts-ignore
            applicationForms[type] = applicationForms[type].replaceAll(`{${question.id}}`, question.value);
            // applicationForms.developer = applicationForms.developer.replaceAll(`{${question.id}}`, question.value);
        });

        const message: { embeds?: object[]; } = {
            embeds: [
                {
                    author: {
                        name: `${capitalise(type)} Application submitted by ${questions.find((question: { id: string; value: string; }): boolean => question.id === "dsc")?.value}`,
                        "icon_url": user?.image
                    },
                    color: 0x2f3136,
                    // @ts-ignore
                    description: applicationForms.developer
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