import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Icon } from "../layout/Next";
import type { NextComponent } from "../../types/main";

import { faArrowUp } from "@fortawesome/free-solid-svg-icons";

export const ScrollButton: NextComponent = (): JSX.Element => {
    const [visible, toggleVisbility]: [
        boolean,
        Dispatch<SetStateAction<boolean>>
    ] = useState(false) as [boolean, Dispatch<SetStateAction<boolean>>];
    const id: string = "_23rf4dqoE0PM";

    useEffect((): void => {
        const mobileMenu: HTMLElement = document.getElementById(
            "mobile-menu"
        ) as HTMLElement;
        const button: HTMLElement = document.getElementById(id) as HTMLElement;

        if (button && button.style.opacity === "0")
            button.style.display = "none";
        if (button && button.style.opacity === "1")
            button.style.display = "block";

        document.addEventListener("scroll", (_e: Event): void => {
            if (
                (mobileMenu.querySelector("input") as HTMLInputElement).checked
            ) {
                return;
            } else if (window.pageYOffset > 300) {
                toggleVisbility(true);
            } else {
                toggleVisbility(false);
            }
        });
    });

    return (
        <div
            className={`${
                visible ? "fade-in" : "fade-out"
            } right-4 bottom-24 lg:right-5 fixed flex items-center cursor-pointer rounded-full bg-widgetBlue w-14 h-14 transition duration-700 ease-in-out transform hover:brightness-50`}
            style={{ zIndex: 1005 }}
            onClick={(): void =>
                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                })
            }
            id={id}>
            <Icon icon={faArrowUp} className="m-auto p-auto h-4 text-white" />
        </div>
    );
};
