import type { ReactNode } from "react";
import type { NextComponent } from "../../../types/main";

interface AnimatedContainerProps {
    className?: string;
    children: ReactNode;
    animated: "right" | "left" | "up" | "down";
}

export const AnimatedContainer: NextComponent<AnimatedContainerProps> = ({
    className,
    children,
    animated
}: AnimatedContainerProps): JSX.Element => {
    return (
        <div
            className={className + " " + "h-full w-full"}
            data-aos={"fade-" + animated}
            data-aos-duration="1000"
            data-aos-offset="200"
            data-aos-easing="ease-in-sine">
            {children}
        </div>
    );
};
