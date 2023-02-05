import type { NextComponent } from "../../../types/main";

export const Questions: NextComponent = (): JSX.Element => {
    return (
        <>
            <label className="text-base dark:text-mtxWhite">
                Any other questions?
            </label>
            <textarea
                className="w-full p-3 mt-2 mb-4 bg-slate-200 rounded border-2 border-slate-200 focus:border-slate-600 focus:outline-none text-sm"
                id="questions"
            />
        </>
    );
};
