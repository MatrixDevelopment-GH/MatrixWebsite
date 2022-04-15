import type { ReactNode } from "react";
import type { NextComponent } from "../../types/main";

type TextContentProps = {
    children: ReactNode;
};

export const TextContent: NextComponent<TextContentProps> = ({ children }: TextContentProps): JSX.Element => {
    return <div className="dark:text-white 2xl:text-xl">
        {children}
    </div>;
};