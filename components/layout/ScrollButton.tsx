import { Icon } from "../../lib/next/components";
import type { NextComponent } from "../../types/main";

import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";

export const ScrollButton: NextComponent = (): JSX.Element => {
    const [visible, toggleVisbility] = useState(false);

    useEffect((): void => {
        document.addEventListener("scroll", (e: Event) => {
            if (window.pageYOffset > 300) {
                toggleVisbility(true);
            } else {
                toggleVisbility(false);
            };
        });
    });

    return (
        <>
            {visible && (
                <div className="right-4 bottom-24 lg:right-5 fixed flex items-center cursor-pointer rounded-full bg-widgetBlue w-14 h-14 transition duration-700 ease-in-out hover:brightness-50" style={{ zIndex: 998 }} onClick={(): void => window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                })}>
                    <Icon icon={faArrowUp} className="m-auto p-auto h-4 text-white" />
                </div>
            )}
        </>
    );
};