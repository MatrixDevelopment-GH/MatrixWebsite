import type { NextComponent } from "../../../types/main";
import { Slider } from "./Slider";

export const Starter: NextComponent = (): JSX.Element => {
    return (
        <>
            <label className="text-base font-bold opacity-70">Email*</label>
            <input
                type="email"
                className="p-3 mt-2 mb-4 w-full bg-slate-200 rounded border-2 border-slate-200 focus:border-slate-600 focus:outline-none"
                placeholder="E.g. admin@matrixdev.xyz"
                required
            />
            <label className="text-base font-bold opacity-70">Discord Username/Tag*</label>
            <input
                type="text"
                className="p-3 mt-2 mb-4 w-full bg-slate-200 rounded border-2 border-slate-200 focus:border-slate-600 focus:outline-none"
                placeholder="E.g. Trxppy#5537"
                required
                pattern="^.{3,32}#[0-9]{4}$"
            />
            <label className="text-base font-bold opacity-70">Discord User ID*</label>
            <input
                type="text"
                className="p-3 mt-2 mb-4 w-full bg-slate-200 rounded border-2 border-slate-200 focus:border-slate-600 focus:outline-none"
                placeholder="E.g. 599324888716804108"
                required
                minLength={18}
                maxLength={18}
            />
            <label className="text-base font-bold opacity-70">Timezone (UTC)*</label>
            <input
                type="text"
                className="p-3 mt-2 mb-4 w-full bg-slate-200 rounded border-2 border-slate-200 focus:border-slate-600 focus:outline-none"
                placeholder="E.g. UTC+13"
                required
            />

            <Slider question="On a scale of 1-10, how active are you on Discord?" required />
            <Slider question="On a scale of 1-10, how good is your grammar?*" required />
            <Slider question="On a scale of 1-10, how good are you at co-operating with others?*" required />
        </>
    );
};