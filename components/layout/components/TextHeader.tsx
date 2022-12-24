import type { ReactNode } from "react";
import type { NextComponent } from "../../../types/main";

interface TextHeaderProps {
    children: ReactNode;
}

export const TextHeader: NextComponent<TextHeaderProps> = ({
    children
}: TextHeaderProps): JSX.Element => {
    return (
        <div className="text-5xl md:text-6xl font-black tracking-tight leading-tighter lg:tracking-tighter text-gray-900 dark:text-mtxWhite 2xl:text-7xl">
            {children}
        </div>
    );
};
