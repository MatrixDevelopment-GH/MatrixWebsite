import type { NextComponent } from "../../../types/main";

type DropdownProps = {
    question: string;
    options: string[];
    required?: boolean;
};

export const Dropdown: NextComponent<DropdownProps> = ({ question, options, required }: DropdownProps): JSX.Element => {
    return (
        <>
            <label className="text-base font-bold dark:text-mtxWhite">
                {question}
            </label>
            <select className="w-full p-3 mt-2 mb-4 w-full bg-slate-200 rounded border-2 border-slate-200 focus:border-slate-600 focus:outline-none font-semibold text-sm " required={required}>
                <option value="">None</option>
                {options.map((option: string): JSX.Element => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </>
    );
};