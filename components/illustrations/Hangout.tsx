import { Image } from "../../lib/next/components";
import type { GenericProps, NextComponent } from "../../types/main";

export const Hangout:  NextComponent<GenericProps> = ({ className, style }: GenericProps): JSX.Element => {
    const id: string = "_ya6WCyxrWIiG884naZ2ExNtDglHxwHFY";
    return (
        <div className={className} id={id} style={style}>
            <Image src="/assets/img/3mc0rfu8uf20fe9ruqfg240.svg" alt="Engage in our community environment with giveaways, events, self roles and much more." height={400} width={500} className="w-full transition duration-1000 ease-in-out"
                onMouseEnter={(): void => {
                    const parent: HTMLElement = document.getElementById(id) as HTMLElement;
                    parent.style.transform = "scale(1.05)";
                    parent.style.transition = "transform 1000ms ease-in-out";
                }}
                onMouseLeave={(): void => {
                    const parent: HTMLElement = document.getElementById(id) as HTMLElement;
                    parent.style.transform = "scale(1)";
                }} />
        </div>
    );
};