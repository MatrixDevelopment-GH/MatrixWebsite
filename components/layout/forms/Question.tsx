import type { NextComponent } from "../../../types/main";

interface QuestionProps {
    id?: string;
    question: string;
    required?: boolean;
}

export const Question: NextComponent<QuestionProps> = ({
    id,
    question,
    required
}: QuestionProps): JSX.Element => {
    return (
        <>
            <label className="text-base dark:text-mtxWhite">{question}</label>
            <textarea
                className="w-full p-3 mt-2 mb-4 rounded border-2 border-slate-200 focus:border-slate-600 focus:outline-none text-sm "
                required={required}
                id={id}
            />
        </>
    );
};
