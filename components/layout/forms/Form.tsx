import { Consent } from "./Consent";
import { Dispatch, FormEvent, ReactNode, SetStateAction, useEffect, useState } from "react";
import { FormHandler } from "../../../lib/util/formhandler";
import type { NextComponent } from "../../../types/main";
import { Starter } from "./Starter";

import { useSession } from "next-auth/react";

type FormProps = {
    type: "developer" | "manager" | "marketing agent" | "moderator" | "public relations" | "support agent";
    description: string;
    children: ReactNode;
};

export const Form: NextComponent<FormProps> = ({ type, description, children }: FormProps): JSX.Element => {
    const { data: session } = useSession();
    const [questions, initQuestions]: [{ id: string; value: string; }[], Dispatch<SetStateAction<{ id: string; value: string; }[]>>] = useState([] as { id: string; value: string; }[]);

    useEffect((): void => {
        const initialQuestions: { id: string; value: string; }[] = [
            { id: (document.getElementById("email") as HTMLElement).id, value: (document.getElementById("email") as HTMLInputElement).value || "N/A" },
            { id: (document.getElementById("dsc") as HTMLElement).id, value: (document.getElementById("dsc") as HTMLInputElement).value || "N/A" },
            { id: (document.getElementById("id") as HTMLElement).id, value: (document.getElementById("id") as HTMLInputElement).value || "N/A" },
            { id: (document.getElementById("timezone") as HTMLElement).id, value: (document.getElementById("timezone") as HTMLInputElement).value || "N/A" },
            { id: (document.getElementById("active") as HTMLElement).id, value: (document.getElementById("active") as HTMLInputElement).value || "N/A" },
            { id: (document.getElementById("grammar") as HTMLElement).id, value: (document.getElementById("grammar") as HTMLInputElement).value || "N/A" },
            { id: (document.getElementById("co-operation") as HTMLElement).id, value: (document.getElementById("co-operation") as HTMLInputElement).value || "N/A" }
        ];

        const finalQuestions: { id: string; value: string; }[] = [
            { id: (document.getElementById("hold-application") as HTMLElement).id, value: (document.getElementById("hold-application") as HTMLInputElement).value || "N/A" },
            { id: (document.getElementById("questions") as HTMLElement).id, value: (document.getElementById("questions") as HTMLInputElement).value || "N/A" }
        ];

        switch (type) {
            case "developer": initQuestions(initialQuestions.concat([
                { id: (document.getElementById("reliability") as HTMLElement).id, value: (document.getElementById("reliability") as HTMLInputElement).value || "N/A" },
                { id: (document.getElementById("member-duration") as HTMLElement).id, value: (document.getElementById("member-duration") as HTMLInputElement).value || "N/A" },
                { id: (document.getElementById("motives") as HTMLElement).id, value: (document.getElementById("motives") as HTMLInputElement).value || "N/A" },
                { id: (document.getElementById("experience") as HTMLElement).id, value: (document.getElementById("experience") as HTMLInputElement).value || "N/A" },
                { id: (document.getElementById("skillset") as HTMLElement).id, value: (document.getElementById("skillset") as HTMLInputElement).value || "N/A" },
                { id: (document.getElementById("preferences") as HTMLElement).id, value: (document.getElementById("preferences") as HTMLInputElement).value || "N/A" },
                { id: (document.getElementById("maintenance") as HTMLElement).id, value: (document.getElementById("maintenance") as HTMLInputElement).value || "N/A" },
                { id: (document.getElementById("previous-work") as HTMLElement).id, value: (document.getElementById("previous-work") as HTMLInputElement).value || "N/A" },
                { id: (document.getElementById("github") as HTMLElement).id, value: (document.getElementById("github") as HTMLInputElement).value || "N/A" },
            ]).concat(finalQuestions)); break;
        }
    }, [type]);

    return (
        <div className="flex items-center justify-center min-h-screen py-28">
            <div className="w-full md:w-4/5 mx-42 px-12 pb-8 pt-16 bg-white dark:bg-mtxDarkGray rounded-xl md:shadow-2xl">
                <div className="space-y-6">
                    <form action="submit" onSubmit={(e: FormEvent<HTMLFormElement>): void => {
                        e.preventDefault();

                        switch (type) {
                            case "developer":
                                new FormHandler().postApplication("developer", questions, session?.user);
                                break;
                            case "manager":
                                new FormHandler().postApplication("manager", questions, session?.user);
                                break;
                            case "marketing agent":
                                new FormHandler().postApplication("marketing", questions, session?.user);
                                break;
                            case "moderator":
                                new FormHandler().postApplication("moderator", questions, session?.user);
                                break;
                            case "public relations":
                                new FormHandler().postApplication("public", questions, session?.user);
                                break;
                            case "support agent":
                                new FormHandler().postApplication("support", questions, session?.user);
                                break;
                        }

                        window.alert("Successs");
                    }}>
                        <h2 className="text-2xl font-black tracking-tighter dark:text-mtxWhite">Submit your {type} application</h2>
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