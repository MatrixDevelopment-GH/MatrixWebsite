import type { NextComponent, TailwindValues } from "../../types/main";

interface PageBreakProps {
    height: TailwindValues;
}

export const PageBreak: NextComponent<PageBreakProps> = ({
    height
}: PageBreakProps): JSX.Element => {
    return <div className={"w-full h-" + height}></div>;
};
