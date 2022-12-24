import type { ReactNode } from "react";
import type { NextComponent } from "../../../types/main";

interface IllustrationContainerProps {
    animated?: "left" | "right" | "up" | "down";
    position: "left" | "right";
    children: ReactNode;
}

export const IllustrationContainer: NextComponent<
    IllustrationContainerProps
> = ({
    position,
    children,
    animated
}: IllustrationContainerProps): JSX.Element => {
    return (
        <div
            className={`flex flex-row justify-center ${
                position === "left" ? "lg:justify-end" : "lg:justify-start"
            } items-center h-full w-full lg:w-1/2 px-10`}
            data-aos={animated ? `fade-${animated}` : ""}
            data-aos-duration="1000"
            data-aos-offset="200"
            data-aos-easing="ease-in-sine">
            {children}
        </div>
    );
};
