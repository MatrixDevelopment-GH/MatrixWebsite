import type { ReactNode } from "react";
import type { NextComponent } from "../../types/main";

type AnimatedContainerProps = {
    className?: string;
    children: ReactNode;
    fadeDirection: "right" | "left";
};

export const AnimatedContainer: NextComponent<AnimatedContainerProps> = ({ className, children, fadeDirection }: AnimatedContainerProps): JSX.Element => {
    return <div className={className + " " + "h-full w-full"} data-aos={"fade-" + fadeDirection} data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
        {children}
    </div>;
};