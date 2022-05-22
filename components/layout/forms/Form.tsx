import { Consent } from "./Consent";
import type { NextComponent } from "../../../types/main";
import type { ReactNode } from "react";
import { Starter } from "./Starter";

type FormProps = {
    type: "developer" | "manager" | "marketing agent" | "moderator" | "public relations" | "support agent";
    description: string;
    children: ReactNode;
};

export const Form: NextComponent<FormProps> = ({ type, description, children }: FormProps): JSX.Element => {
    return (
        <div className="flex items-center justify-center min-h-screen py-28">
            <div className="w-full md:w-4/5 mx-42 px-12 pb-8 pt-16 bg-white dark:bg-mtxDarkGray rounded-xl md:shadow-2xl">
                <div className="space-y-6">
                    <form action="" onSubmit={(e): void => {
                        e.preventDefault();
                        window.alert("Applications are currently not open.");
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