import type { NextComponent } from "../../../types/main";
import { Question } from "./Question";
import { Slider } from "./Slider";

export const Starter: NextComponent = (): JSX.Element => {
    return (
        <>
            <label className="text-base dark:text-mtxWhite">
                Timezone (UTC)*
            </label>
            <input
                type="text"
                className="p-3 mt-2 mb-4 w-full bg-slate-200 rounded border-2 border-slate-200 focus:border-slate-600 focus:outline-none"
                placeholder="E.g. UTC+13"
                pattern="^[A-Z]{3}[+,-]\d{1,2}$"
                required
                id="timezone"
            />

            <Slider
                question="On a scale of 1-10, how active are you on Discord?"
                required
                id="active"
            />
            <Slider
                question="On a scale of 1-10, how good is your grammar?*"
                required
                id="grammar"
            />
            <Slider
                question="On a scale of 1-10, how good are you at working in a team environment?*"
                required
                id="co-operation"
            />
            <Question
                question="How reliable are you? Please be specific.*"
                required
                id="reliability"
            />
            <Question
                question="How long have you been in the server? We will check to confirm your answer is true.*"
                required
                id="member-duration"
            />
            <Question
                question="Why do you want to apply for this position at Matrix Development?*"
                required
                id="application-reason"
            />
            <Question
                question="Do you have any experience in such a position? If no, enter N/A.*"
                required
                id="experience"
            />
        </>
    );
};
