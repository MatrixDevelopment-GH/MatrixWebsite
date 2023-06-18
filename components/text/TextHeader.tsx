import type { ReactNode } from "react";

import type { NextComponent } from "typings";

interface TextHeaderProps {
	children: ReactNode;
}

export const TextHeader: NextComponent<TextHeaderProps> = ({
	children
}: TextHeaderProps): JSX.Element => {
	return (
		<div className="text-gray-900 dark:text-mtxWhite font-black text-5xl md:text-6xl tracking-tighter lg:tracking-tighter">
			{children}
		</div>
	);
};
