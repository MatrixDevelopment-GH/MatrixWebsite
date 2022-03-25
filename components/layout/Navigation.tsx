import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Image, Link } from "../../lib/next/components";
import type { NextComponent } from "../../types/main";

import { meta } from "../../lib/constants";
import { Menu } from "./Menu";

export const Navigation: NextComponent = (): JSX.Element => {
    const [dark, toggleDark]: [boolean, Dispatch<SetStateAction<boolean>>] = useState(false) as [boolean, Dispatch<SetStateAction<boolean>>];
    const [pageTop, setPageTop]: [boolean, Dispatch<SetStateAction<boolean>>] = useState(true) as [boolean, Dispatch<SetStateAction<boolean>>];
    const id: string = "_ATqzToarwp21s1QQTkfd25y08FNPhdxt";

    useEffect((): void => {
        const container: HTMLBodyElement = document.querySelector("body") as HTMLBodyElement;
        const isDark: string | null = window.localStorage.getItem("mode");
        const modeSwitch: HTMLElement = document.getElementById(id) as HTMLElement; 

        document.body.onscroll = (): void => {
            if (document.body.scrollTop > 1 || document.documentElement.scrollTop > 1) {
                setPageTop(false);
            } else {
                setPageTop(true);
            }
        }

        if (!isDark) {
            window.localStorage.setItem("mode", dark.toString());
        }

        if (dark) {
            container.classList.add("dark");
        } else if (!dark) {
            if (container.classList.contains("dark")) container.classList.remove("dark");
        }

        modeSwitch.addEventListener("click", (): void => {
            toggleDark(!dark);
            window.localStorage.setItem("mode", (!dark).toString());
        });
    }, [dark]);

    return (
        <nav className={pageTop ?
            "transition duration-700 ease-in-out fixed top-0 w-full px-7 py-5 flex flex-row justify-between items-center font-segoe" :
            "bg-white dark:bg-mtxGray transition duration-700 ease-in-out shadow-2xl fixed top-0 w-full px-7 py-5 flex flex-row justify-between items-center font-segoe"} style={{ zIndex: 1002 }} id="ctx">
            <div className="flex flex-row justify-start items-center font-semibold text-mtxGray dark:text-mtxWhite gap-x-3 text-xl">
                <Image src={meta.icon} height={40} width={40} className="fill-current h-8 w-8 mr-2" alt="Matrix Development logo" />
                Matrix Development
            </div>

            <ul className="list-none text-mtxGray dark:text-white hidden lg:inline">
                <Link href="/" passHref>
                    <li className="inline-block mr-10 cursor-pointer">Home</li>
                </Link>
                <Link href="/" passHref>
                    <li className="inline-block mr-10 cursor-pointer">About</li>
                </Link>
                <Link href="/" passHref>
                    <li className="inline-block mr-10 cursor-pointer">Partners</li>
                </Link>
                <li className="inline-block mr-10 cursor-pointer">Applications</li>
                <Link href="/" passHref>
                    <li className="inline-block mr-10 cursor-pointer">Resources</li>
                </Link>
            </ul>

            <div className="hidden lg:flex flex-row gap-x-5 items-center">
                <label className="switch">
                    <input type="checkbox" id={id} />
                    <span className="slider round" id="slider"></span>
                </label>

                <Link href="/api/oauth/login">
                    <button className="tracking-wide px-6 py-2 text-xs leading-6 text-center text-mtxGray font-extrabold transition bg-white rounded-full shadow ripple hover:shadow-lg hover:bg-white-800 hover:text-mtxBlue focus:outline-none">
                        Login
                    </button>
                </Link>
            </div>

            <Menu />
        </nav>
    );
};