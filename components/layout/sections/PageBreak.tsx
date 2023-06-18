import type { NextComponent, TailwindValues } from "typings";

interface PageBreakProps {
	height: TailwindValues;
}

export const PageBreak: NextComponent<PageBreakProps> = ({
	height
}: PageBreakProps): JSX.Element => {
	return <div className={"w-full h-" + height}></div>;
};
