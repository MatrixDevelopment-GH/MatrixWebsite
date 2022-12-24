import type { ReactNode } from "react";
import type { NextComponent } from "../../../types/main";

export const FeatureContainer: NextComponent<{
    children: ReactNode;
    className?: string;
}> = ({
    children,
    className
}: {
    children: ReactNode;
    className?: string;
}): JSX.Element => {
    return (
        <div
            className={
                className +
                " " +
                "flex flex-row flex-wrap justify-center md:justify-start gap-y-20 w-screen px-0 lg:px-20 pb-20"
            }>
            {children}
        </div>
    );
};
