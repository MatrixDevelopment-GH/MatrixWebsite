import type { ReactNode } from "react";

import type { NextComponent } from "typings";

interface TextContainerProps {
	animated?: "left" | "right" | "up" | "down";
	position?: "left" | "right" | "center";
	children: ReactNode;
}

export const TextContainer: NextComponent<TextContainerProps> = ({
	position,
	children,
	animated
}: TextContainerProps): JSX.Element => {
	return (
		<div
			className={`flex flex-col gap-y-4 w-full justify-center ${
				position === "center" ? "pt-20" : "md:px-10 lg:w-1/2"
			} ${
				position === "left"
					? "lg:justify-end"
					: position === "center"
					? "lg:justify-center"
					: "lg:justify-start"
			}`}
			data-aos={animated ? `fade-${animated}` : ""}
			data-aos-duration="1000"
			data-aos-offset="200"
			data-aos-easing="ease-in-sine"
		>
			{children}
		</div>
	);
};
