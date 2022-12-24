import { Link } from "../Next";
import type { NextComponent } from "../../../types/main";

interface AnimatedLinkProps {
    href: string;
    id: string;
    text: string;
}

export const AnimatedLink: NextComponent<AnimatedLinkProps> = ({
    href,
    id,
    text
}: AnimatedLinkProps): JSX.Element => {
    return (
        <Link href={href}>
            <span
                className="cursor-pointer hover:brightness-75 text-indigo-500 text-sm flex flex-row items-center gap-x-2 w-max 2xl:text-xl"
                onMouseOver={(): void => {
                    const bar: HTMLElement | null = document.getElementById(id);
                    if (bar) bar.style.width = "1.75rem";
                }}
                onMouseLeave={(): void => {
                    const bar: HTMLElement | null = document.getElementById(id);
                    if (bar) bar.style.width = "1.25rem";
                }}>
                <span
                    className="bg-indigo-500 w-5 h-0.5 mt-[2px]"
                    id={id}
                    style={{
                        transition: "width 1s"
                    }}></span>
                {text}
            </span>
        </Link>
    );
};
