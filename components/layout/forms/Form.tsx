import type { APIGuildMember as GuildMember } from "discord-api-types/v10";
import { Consent } from "./Consent";
import {
    Dispatch,
    FormEvent,
    ReactNode,
    SetStateAction,
    useEffect,
    useState
} from "react";
import {
    FormAnswer,
    FormHandler,
    FormType
} from "../../../lib/util/formhandler";
import { Response as APIResponse } from "../../../types/api";
import type { NextComponent } from "../../../types/main";
import { Starter } from "./Starter";

import { useSession } from "next-auth/react";

interface FormProps {
    type: FormType;
    description: string;
    children: ReactNode;
}

export const Form: NextComponent<FormProps> = ({
    type,
    description,
    children
}: FormProps): JSX.Element => {
    const { data: session } = useSession();
    const [member, setMember]: [
        GuildMember | null,
        Dispatch<SetStateAction<GuildMember | null>>
    ] = useState<GuildMember | null>(null);

    useEffect((): void => {
        session &&
            fetch(
                `/api/v${process.env.API_VERSION}/get/members/` +
                    session.user.id,
                {
                    headers: {
                        authorization: process.env.API_KEY
                    }
                }
            )
                .then(
                    (res: Response): Promise<APIResponse<GuildMember>> =>
                        res.json()
                )
                .then((res: APIResponse<GuildMember>): void => {
                    res.data ? setMember(res.data) : setMember(null);
                })
                .catch((): void => setMember(null));
    }, [session]);

    return (
        <div className="flex items-center justify-center min-h-screen py-28">
            <div className="w-full md:w-4/5 mx-42 px-12 pb-8 pt-16 bg-white dark:bg-mtxDarkGray rounded-xl md:shadow-2xl">
                <div className="space-y-6">
                    <form
                        action="submit"
                        onSubmit={(e: FormEvent<HTMLFormElement>): void => {
                            e.preventDefault();

                            const questions: string[] = [];

                            e.currentTarget
                                .querySelectorAll("label")
                                .forEach((label: HTMLLabelElement): void => {
                                    questions.push(`**${label.innerText}**`);
                                });

                            const answers: FormAnswer[] = [];

                            e.currentTarget
                                .querySelectorAll(
                                    "input[type=email], input[type=range], input[type=text], textarea, select"
                                )
                                .forEach(
                                    (element: Element, index: number): void => {
                                        answers.push({
                                            question: questions[index],
                                            answer:
                                                (
                                                    element as
                                                        | HTMLInputElement
                                                        | HTMLTextAreaElement
                                                ).value ?? "N/A"
                                        });
                                    }
                                );

                            new FormHandler().postApplication(
                                type,
                                answers,
                                member,
                                session?.user
                            );

                            window.alert(
                                "Thanks for submitting your application! You will be contacted once we review your application via our Discord server."
                            );
                        }}>
                        <h2 className="text-2xl font-black tracking-tighter dark:text-mtxWhite">
                            Submit your {type} application
                        </h2>
                        <p className="my-4 pb-10 dark:text-mtxWhite">
                            {description}
                        </p>

                        <Starter />
                        {children}
                        <Consent />
                    </form>
                </div>
            </div>
        </div>
    );
};
