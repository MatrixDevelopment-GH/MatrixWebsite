import type { ReactNode } from "react";
import type { NextComponent } from "../../../types/main";

interface TextContainerProps {
    animated?: "left" | "right" | "up" | "down";
    position?: "left" | "right";
    children: ReactNode;
}

export const TextContainer: NextComponent<TextContainerProps> = ({
    position,
    children,
    animated
}: TextContainerProps): JSX.Element => {
    return (
        <div
            className={`flex flex-col gap-y-4 w-full lg:w-1/2 md:px-24 lg:px-10 justify-center ${
                position === "left" ? "lg:justify-end" : "lg:justify-start"
            }`}
            data-aos={animated ? `fade-${animated}` : ""}
            data-aos-duration="1000"
            data-aos-offset="200"
            data-aos-easing="ease-in-sine">
            {children}
        </div>
    );
};
