import type { NextComponent } from "../../../types/main";
import { Questions } from "./Questions";
import { Submit } from "./Submit";
import { Terms } from "./Terms";

export const Consent: NextComponent = (): JSX.Element => {
    return (
        <>
            <label className="text-base dark:text-mtxWhite">
                Once your application is received and reviewed, we will contact
                you via a private channel in our server. It can take up to two
                weeks for us to process your application. Messaging our staff
                members won&apos;t make it go any faster. When you submit your
                application, all of our available positions might be filled. In
                the event that this occurs, would you like us to hold your
                application until one of our positions become available?*
            </label>
            <textarea
                className="w-full p-3 mt-2 mb-4 bg-slate-200 rounded border-2 border-slate-200 focus:border-slate-600 focus:outline-none text-sm"
                required
                id="hold-application"
            />
            <label className="text-base dark:text-mtxWhite">
                You will undergo a trial phase if your application is accepted.
                You will be required to meet a weekly quota of 100 messages in
                the main server and check in daily. If you cannot manage this,
                being a staff member may not be suitable for you. Are you
                willing to accept these terms?*
            </label>
            <textarea
                className="w-full p-3 mt-2 mb-4 bg-slate-200 rounded border-2 border-slate-200 focus:border-slate-600 focus:outline-none text-sm"
                required
                id="accept-terms"
            />
            <Questions />
            <Terms />
            <Submit />
        </>
    );
};
