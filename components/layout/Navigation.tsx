import { Dispatch, SetStateAction, useContext, useEffect, useState } from "react";
import { Image, Link } from "../../lib/next/components";
import { Menu } from "./Menu";
import type { NextComponent } from "../../types/main";
import { ThemeContext } from "../contexts/ThemeContext";

import { meta } from "../../lib/constants";
import { useSession, signIn, signOut } from "next-auth/react";

export const Navigation: NextComponent = (): JSX.Element => {
    const [pageTop, setPageTop]: [boolean, Dispatch<SetStateAction<boolean>>] = useState(true) as [boolean, Dispatch<SetStateAction<boolean>>];
    const { theme, toggleTheme }: {
        theme: "light" | "dark";
        toggleTheme: () => void;
    } = useContext(ThemeContext);
    const { data: session } = useSession();
    let i: boolean = false;

    useEffect((): void => {
        document.body.onscroll = (): void => {
            if (document.body.scrollTop > 1 || document.documentElement.scrollTop > 1) {
                setPageTop(false);
            } else {
                setPageTop(true);
            }
        };

        if (theme === "dark") {
            (document.getElementById("_330d9j2d90fj") as HTMLInputElement).checked = true;
        }
    });

    return (
        <nav className={pageTop ?
            "transition duration-700 ease-in-out fixed top-0 w-full px-7 py-5 flex flex-row justify-between items-center" :
            "bg-white dark:bg-mtxGray transition duration-700 ease-in-out shadow-2xl fixed top-0 w-full px-7 py-5 flex flex-row justify-between items-center"} style={{ zIndex: 1002 }} id="ctx">
            <div className="flex flex-row justify-start items-center font-semibold font-black tracking-tighter text-mtxGray dark:text-mtxWhite gap-x-3 text-xl">
                <Image src={meta.icon} height={40} width={40} className="fill-current h-8 w-8 mr-2" alt="Matrix Development logo" />
                Matrix Development
            </div>

            <ul className="list-none text-mtxGray dark:text-white hidden lg:inline" id="nav">
                <Link href="/" passHref>
                    <li className="inline-block mr-10 cursor-pointer hover:text-indigo-500">Home</li>
                </Link>
                <li className="inline-block mr-10 cursor-pointer">
                    <div className="group inline-block">
                        <button className="outline-none focus:outline-none flex items-center">
                            <Link href="/about">
                                <span className="pr-1  hover:text-indigo-500">About Us</span>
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
                                <span className="pr-1  hover:text-indigo-500">Applications</span>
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
                    <li className="inline-block mr-10 cursor-pointer  hover:text-indigo-500">Affiliates</li>
                </Link>
                <Link href="/" passHref>
                    <li className="inline-block mr-10 cursor-pointer  hover:text-indigo-500">Resources</li>
                </Link>
            </ul>

            <div className="hidden lg:flex flex-row gap-x-5 items-center">
                <label className="switch">
                    <input type="checkbox" id="_330d9j2d90fj" onClick={toggleTheme} />
                    <span className="slider round" id="slider"></span>
                </label>

                {!session ? <button className="px-6 py-2 text-xs text-mtxWhite leading-6 text-center text-mtxGray transition bg-indigo-500 rounded-full shadow ripple hover:shadow-lg hover:bg-indigo-400 focus:outline-none" onClick={(): Promise<undefined> => signIn()}>
                    Login
                </button> : <div className="flex flex-col gap-y-2">
                    <div className="flex flex-row gap-x-2 items-center cursor-pointer dark:text-mtxWhite" onClick={(): void => {
                        i = !i;
            
                        i ? (document.getElementById("menu-options") as HTMLElement).style.display = "block" : (document.getElementById("menu-options") as HTMLElement).style.display = "none";
                    }}>
                        <Image src={session.user?.image as string} alt="Profile picture" height={30} width={30} className="rounded-full" />
                        {`${session.user?.name}`}
                    </div>

                    <ul className="hidden absolute top-20 bg-white border rounded-lg shadow-2xl transition duration-500 ease-in-out" id="menu-options">
                        <li className="cursor-pointer hover:bg-gray-100 px-6 py-3">Settings</li>
                        <li className="cursor-pointer hover:bg-gray-100 px-6 py-3">Profile</li>
                        <li className="cursor-pointer hover:bg-gray-100 px-6 py-3" onClick={(): Promise<undefined> => signOut()}>Logout</li>
                    </ul>
                </div>}
            </div>

            <Menu />
        </nav>
    );
};