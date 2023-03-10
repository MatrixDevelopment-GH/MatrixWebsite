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
import { NextRouter, useRouter } from "next/router";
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
    const router: NextRouter = useRouter();
    const [cooldown, setCooldown]: [
        boolean,
        Dispatch<SetStateAction<boolean>>
    ] = useState<boolean>(false);
    const [member, setMember]: [
        GuildMember | null,
        Dispatch<SetStateAction<GuildMember | null>>
    ] = useState<GuildMember | null>(null);

    useEffect((): void => {
        const storedCooldown: string | null = localStorage.getItem(
            "application-cooldown"
        );
        if (!storedCooldown)
            localStorage.setItem("application-cooldown", "false");

        const onCooldown: boolean = JSON.parse(storedCooldown!);
        setCooldown(onCooldown);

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

                            if (cooldown)
                                return window.alert(
                                    "Please wait a week after you last submitted an application form before reapplying."
                                );

                            const questions: string[] = Array.from(
                                e.currentTarget.querySelectorAll("label")
                            ).map(
                                (label: HTMLLabelElement): string =>
                                    `**${label.innerText}**`
                            );

                            const answers: FormAnswer[] = Array.from(
                                e.currentTarget.querySelectorAll(
                                    "input[type=email], input[type=range], input[type=text], textarea, select"
                                )
                            ).map(
                                (
                                    element: Element,
                                    index: number
                                ): FormAnswer => {
                                    return {
                                        question: questions[index],
                                        answer:
                                            (
                                                element as
                                                    | HTMLInputElement
                                                    | HTMLTextAreaElement
                                            ).value ?? "N/A"
                                    };
                                }
                            );

                            try {
                                new FormHandler().postApplication(
                                    type,
                                    answers,
                                    member,
                                    session?.user
                                );

                                window.alert(
                                    "Thanks for submitting your application! You will be contacted once we review your application via our Discord server."
                                );

                                localStorage.setItem(
                                    "application-cooldown",
                                    "true"
                                );
                                setTimeout(
                                    (): void =>
                                        localStorage.setItem(
                                            "application-cooldown",
                                            "false"
                                        ),
                                    1000 * 60 * 60 * 24 * 7
                                );

                                if (e.currentTarget) e.currentTarget.reset();

                                router.push("/");
                            } catch (err) {
                                window.alert(
                                    "Something went wrong. Please try again later, and if this issue persists, contact a staff member in the Discord server."
                                );
                            }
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
