import type { ReactNode } from "react";

import type { NextComponent } from "typings";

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
			className={`${
				className || ""
			} flex flex-row flex-wrap justify-center md:justify-between lg:justify-start gap-y-20 w-auto pb-20`}
		>
			{children}
		</div>
	);
};
