import type { NextComponent } from "../../../types/main";

export const Submit: NextComponent = (): JSX.Element => {
    return (
        <>
            <input
                type="submit"
                className="py-3 px-6 my-2 bg-emerald-500 text-white font-medium rounded bg-indigo-500 cursor-pointer ease-in-out duration-300 hover:brightness-75   "
                defaultValue="Send"
            />
        </>
    );
};