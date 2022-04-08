import type { NextComponent } from "../../../types/main";
import { Questions } from "./Questions";
import { Submit } from "./Submit";
import { Terms } from "./Terms";

export const Consent: NextComponent = (): JSX.Element => {
    return (
        <>
            <label className="text-base font-bold opacity-70">
            If your application is accepted, then you will receive an email/message (on Discord) from us. It can take up to two weeks for us to process your application. Messaging our staff members won&apos;t make it go any faster. You will also be given an interview (through Discord) at a time of your choosing. When you submit your application, all of our available positions might be filled. Would you like us to hold your application until one of our positions become available?*
            </label>
            <textarea className="w-full p-3 mt-2 mb-4 w-full bg-slate-200 rounded border-2 border-slate-200 focus:border-slate-600 focus:outline-none font-semibold text-sm opacity-70" required />
            <Questions />
            <Terms />
            <Submit />
        </>
    );
};