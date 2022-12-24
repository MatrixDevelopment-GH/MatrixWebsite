import type { NextComponent } from "../../../types/main";

interface SliderProps {
    id?: string;
    question: string;
    required?: boolean;
    min?: number;
    max?: number;
}

export const Slider: NextComponent<SliderProps> = ({
    id,
    question,
    required,
    min,
    max
}: SliderProps): JSX.Element => {
    return (
        <>
            <label className="text-base dark:text-mtxWhite">{question}</label>
            <input
                type="range"
                min={min || 0}
                max={max || 10}
                required={required}
                id={id}
                className="w-full px-0 py-2 mt-2 mr-4 text-base transition duration-500 ease-in-out transform bg-gray-100 focus:none border-none"
            />
        </>
    );
};
