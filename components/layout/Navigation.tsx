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
        };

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

            <ul className="list-none text-mtxGray dark:text-white hidden lg:inline font-semibold" id="nav">
                <Link href="/" passHref>
                    <li className="inline-block mr-10 cursor-pointer hover:text-mtxBlue">Home</li>
                </Link>
                <li className="inline-block mr-10 cursor-pointer">
                    <div className="group inline-block">
                        <button className="outline-none focus:outline-none flex items-center">
                            <Link href="/about">
                                <span className="pr-1 font-semibold hover:text-mtxBlue">About Us</span>
                            </Link>
                            <span>
                                <svg className="dark:stroke-mtxWhite h-4 w-4 transform group-click:-rotate-180 transition duration-150 ease-in-out" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                                </svg>
                            </span>
                        </button>
                        <ul className="bg-white border rounded-lg shadow-2xl transform scale-0 group-click:scale-100 absolute transition duration-150 ease-in-out origin-top min-w-32 mt-3">
                            <Link href="/about#who-we-are">
                                <li className="rounded-sm px-4 py-3 hover:bg-gray-100 dark:text-mtxGray">Who we are</li>
                            </Link>
                            <Link href="/about#what-we-do">
                                <li className="rounded-sm px-4 py-3 hover:bg-gray-100 dark:text-mtxGray">What we do</li>
                            </Link>
                            <Link href="/about#products">
                                <li className="rounded-sm px-4 py-3 hover:bg-gray-100 dark:text-mtxGray">Products</li>
                            </Link>
                            <Link href="/about#events">
                                <li className="rounded-sm px-4 py-3 hover:bg-gray-100 dark:text-mtxGray">Events</li>
                            </Link>
                            <Link href="/about#staff">
                                <li className="rounded-sm px-4 py-3 hover:bg-gray-100 dark:text-mtxGray">Staff</li>
                            </Link>
                        </ul>
                    </div>

                </li>
                <li className="inline-block mr-10 cursor-pointer">
                    <div className="group inline-block">
                        <button className="outline-none focus:outline-none flex items-center">
                            <Link href="/applications">
                                <span className="pr-1 font-semibold hover:text-mtxBlue">Applications</span>
                            </Link>
                            <span>
                                <svg className="dark:stroke-mtxWhite h-4 w-4 transform group-click:-rotate-180 transition duration-150 ease-in-out" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                                </svg>
                            </span>
                        </button>
                        <ul className="bg-white border rounded-lg shadow-2xl transform scale-0 group-click:scale-100 absolute transition duration-150 ease-in-out origin-top min-w-32 mt-3">
                            <Link href="/applications/management">
                                <li className="rounded-sm px-4 py-3 hover:bg-gray-100 dark:text-mtxGray">Management</li>
                            </Link>
                            <Link href="/applications/development">
                                <li className="rounded-sm px-4 py-3 hover:bg-gray-100 dark:text-mtxGray">Development</li>
                            </Link>
                            <Link href="/applications/moderation">
                                <li className="rounded-sm px-4 py-3 hover:bg-gray-100 dark:text-mtxGray">Moderation</li>
                            </Link>
                            <Link href="/applications/support">
                                <li className="rounded-sm px-4 py-3 hover:bg-gray-100 dark:text-mtxGray">Support</li>
                            </Link>
                            <Link href="/applications/marketing">
                                <li className="rounded-sm px-4 py-3 hover:bg-gray-100 dark:text-mtxGray">Marketing</li>
                            </Link>
                            <Link href="/applications/public">
                                <li className="rounded-sm px-4 py-3 hover:bg-gray-100 dark:text-mtxGray">Public</li>
                            </Link>
                        </ul>
                    </div>

                </li>
                <Link href="/" passHref>
                    <li className="inline-block mr-10 cursor-pointer hover:text-mtxBlue">Partners</li>
                </Link>
                <Link href="/" passHref>
                    <li className="inline-block mr-10 cursor-pointer hover:text-mtxBlue">Resources</li>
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