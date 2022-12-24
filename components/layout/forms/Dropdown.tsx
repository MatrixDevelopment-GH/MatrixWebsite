import type { NextComponent } from "../../../types/main";

interface DropdownProps {
    question: string;
    options: string[];
    required?: boolean;
    id?: string;
}

export const Dropdown: NextComponent<DropdownProps> = ({
    question,
    options,
    required,
    id
}: DropdownProps): JSX.Element => {
    return (
        <>
            <label className="text-base dark:text-mtxWhite">{question}</label>
            <select
                className="w-full p-3 mt-2 mb-4 bg-slate-200 rounded border-2 border-slate-200 focus:border-slate-600 focus:outline-none font-semibold text-sm "
                required={required}
                id={id}>
                <option value="">None</option>
                {options.map(
                    (option: string): JSX.Element => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    )
                )}
            </select>
        </>
    );
};
