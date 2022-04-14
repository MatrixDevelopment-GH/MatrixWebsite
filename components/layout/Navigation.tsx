import { Dispatch, SetStateAction, useEffect, useState } from "react";
import type { GuildMember, Response as APIResponse } from "../../types/api";
import { Icon, Image, Link } from "../../lib/next/components";
import { Menu } from "./Menu";
import type { NextComponent } from "../../types/main";
import { ThemeButton } from "./ThemeButton";

import { faCog, faSignOut, faUser } from "@fortawesome/free-solid-svg-icons";
import { meta } from "../../lib/constants";
import { useSession, signIn, signOut } from "next-auth/react";

export const Navigation: NextComponent = (): JSX.Element => {
    const [menuVisible, toggleMenu]: [boolean, Dispatch<SetStateAction<boolean>>] = useState(false) as [boolean, Dispatch<SetStateAction<boolean>>];
    const [pageTop, setPageTop]: [boolean, Dispatch<SetStateAction<boolean>>] = useState(true) as [boolean, Dispatch<SetStateAction<boolean>>];
    const [member, setMember]: [GuildMember | null, Dispatch<SetStateAction<GuildMember | null>>] = useState(null) as [GuildMember | null, Dispatch<SetStateAction<GuildMember | null>>];
    const { data: session, status } = useSession();

    useEffect((): void => {
        const menuOptions: HTMLElement | null = document.getElementById("menu-options");
        if (menuOptions) menuVisible ? menuOptions.style.display = "block" : menuOptions.style.display = "none";

        document.body.onscroll = (): void => {
            if (document.body.scrollTop > 1 || document.documentElement.scrollTop > 1) {
                setPageTop(false);
            } else {
                setPageTop(true);
            }
        };

        session && fetch("/api/v1/get/members/" + session.user.id, {
            headers: {
                authorization: process.env.API_KEY
            }
        })
            .then((res: Response): Promise<APIResponse<GuildMember>> => res.json())
            .then((res: APIResponse<GuildMember>): void => {
                res.data ? setMember(res.data) : setMember(null);
            })
            .catch((): void => setMember(null));
    }, [menuVisible, session]);

    return (
        <nav className={pageTop ?
            "transition duration-700 ease-in-out fixed top-0 w-full px-7 py-5 flex flex-row justify-between items-center bg-white dark:bg-mtxGray" :
            "bg-white dark:bg-mtxGray transition duration-700 ease-in-out shadow-2xl fixed top-0 w-full px-7 py-5 flex flex-row justify-between items-center"} style={{ zIndex: 1002 }} id="ctx">
            <Link href="/">
                <div className="flex flex-row justify-start items-center font-bold tracking-tighter text-mtxGray dark:text-mtxWhite gap-x-3 text-xl cursor-pointer">
                    <Image src={meta.icon} height={40} width={40} className="fill-current h-8 w-8 mr-2" alt="Matrix Development logo" />
                    Matrix Development
                </div>
            </Link>

            <ul className="list-none text-mtxGray dark:text-white hidden lg:inline" id="nav">
                <Link href="/" passHref>
                    <li className={`${typeof window !== "undefined" && window.location.pathname === "/" ? "text-indigo-500" : ""} inline-block mr-10 cursor-pointer hover:text-indigo-500`}>Home</li>
                </Link>
                <li className="inline-block mr-10 cursor-pointer">
                    <div className="group inline-block">
                        <button className="outline-none focus:outline-none flex items-center">
                            <Link href="/about">
                                <span className={`${typeof window !== "undefined" && window.location.pathname === "/about" ? "text-indigo-500" : ""} pr-1 hover:text-indigo-500`}>About Us</span>
                            </Link>
                            <span>
                                <svg className="dark:stroke-mtxWhite h-4 w-4 transform group-click:-rotate-180 transition duration-150 ease-in-out" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                                </svg>
                            </span>
                        </button>
                        <ul className="bg-white rounded-lg shadow-2xl transform scale-0 group-click:scale-100 absolute transition duration-150 ease-in-out origin-top min-w-32">
                            <Link href="/about#who-we-are">
                                <li className={`${typeof document !== "undefined" && (document.getElementById("who-we-are") as HTMLElement) && (document.getElementById("who-we-are") as HTMLElement).getBoundingClientRect().top < window.innerHeight && (document.getElementById("who-we-are") as HTMLElement).getBoundingClientRect().bottom >= 0 ? "text-indigo-500" : ""} rounded-t-lg px-4 py-3 hover:bg-gray-100 dark:text-mtxGray`}>Who we are</li>
                            </Link>
                            <Link href="/about#what-we-do">
                                <li className={`${typeof document !== "undefined" && (document.getElementById("what-we-do") as HTMLElement) && (document.getElementById("what-we-do") as HTMLElement).getBoundingClientRect().top < window.innerHeight && (document.getElementById("what-we-do") as HTMLElement).getBoundingClientRect().bottom >= 0 ? "text-indigo-500" : ""} px-4 py-3 hover:bg-gray-100 dark:text-mtxGray`}>What we do</li>
                            </Link>
                            <Link href="/about#our-story">
                                <li className={`${typeof document !== "undefined" && (document.getElementById("our-story") as HTMLElement) && (document.getElementById("our-story") as HTMLElement).getBoundingClientRect().top < window.innerHeight && (document.getElementById("our-story") as HTMLElement).getBoundingClientRect().bottom >= 0 ? "text-indigo-500" : ""} px-4 py-3 hover:bg-gray-100 dark:text-mtxGray`}>Our story</li>
                            </Link>
                            <Link href="/about#products">
                                <li className={`${typeof document !== "undefined" && (document.getElementById("products") as HTMLElement) && (document.getElementById("products") as HTMLElement).getBoundingClientRect().top < window.innerHeight && (document.getElementById("products") as HTMLElement).getBoundingClientRect().bottom >= 0 ? "text-indigo-500" : ""} px-4 py-3 hover:bg-gray-100 dark:text-mtxGray`}>Products</li>
                            </Link>
                            <Link href="/about#staff">
                                <li className={`${typeof document !== "undefined" && (document.getElementById("staff") as HTMLElement) && (document.getElementById("staff") as HTMLElement).getBoundingClientRect().top < window.innerHeight && (document.getElementById("staff") as HTMLElement).getBoundingClientRect().bottom >= 0 ? "text-indigo-500" : ""} px-4 py-3 hover:bg-gray-100 dark:text-mtxGray`}>Staff</li>
                            </Link>
                            <Link href="/about#events">
                                <li className={`${typeof document !== "undefined" && (document.getElementById("events") as HTMLElement) && (document.getElementById("events") as HTMLElement).getBoundingClientRect().top < window.innerHeight && (document.getElementById("events") as HTMLElement).getBoundingClientRect().bottom >= 0 ? "text-indigo-500" : ""} px-4 py-3 hover:bg-gray-100 dark:text-mtxGray`}>Events</li>
                            </Link>
                        </ul>
                    </div>

                </li>
                <li className="inline-block mr-10 cursor-pointer">
                    <div className="group inline-block">
                        <button className="outline-none focus:outline-none flex items-center">
                            <Link href="/applications">
                                <span className={`${typeof window !== "undefined" && window.location.pathname === "/applications" ? "text-indigo-500" : ""} pr-1 hover:text-indigo-500`}>Applications</span>
                            </Link>
                            <span>
                                <svg className="dark:stroke-mtxWhite h-4 w-4 transform group-click:-rotate-180 transition duration-150 ease-in-out" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                                </svg>
                            </span>
                        </button>
                        <ul className="bg-white rounded-lg shadow-2xl transform scale-0 group-click:scale-100 absolute transition duration-150 ease-in-out origin-top min-w-32">
                            <Link href="/applications/management">
                                <li className={`${typeof window !== "undefined" && window.location.pathname === "/applications/management" ? "text-indigo-500" : ""} rounded-t-lg px-4 py-3 hover:bg-gray-100 dark:text-mtxGray`}>Management</li>
                            </Link>
                            <Link href="/applications/development">
                                <li className={`${typeof window !== "undefined" && window.location.pathname === "/applications/development" ? "text-indigo-500" : ""} px-4 py-3 hover:bg-gray-100 dark:text-mtxGray`}>Development</li>
                            </Link>
                            <Link href="/applications/moderation">
                                <li className={`${typeof window !== "undefined" && window.location.pathname === "/applications/moderation" ? "text-indigo-500" : ""} px-4 py-3 hover:bg-gray-100 dark:text-mtxGray`}>Moderation</li>
                            </Link>
                            <Link href="/applications/support">
                                <li className={`${typeof window !== "undefined" && window.location.pathname === "/applications/support" ? "text-indigo-500" : ""} px-4 py-3 hover:bg-gray-100 dark:text-mtxGray`}>Support</li>
                            </Link>
                            <Link href="/applications/marketing">
                                <li className={`${typeof window !== "undefined" && window.location.pathname === "/applications/marketing" ? "text-indigo-500" : ""} px-4 py-3 hover:bg-gray-100 dark:text-mtxGray`}>Marketing</li>
                            </Link>
                            <Link href="/applications/public">
                                <li className={`${typeof window !== "undefined" && window.location.pathname === "/applications/public" ? "text-indigo-500" : ""} rounded-b-lg px-4 py-3 hover:bg-gray-100 dark:text-mtxGray`}>Public</li>
                            </Link>
                        </ul>
                    </div>

                </li>
                <Link href="/affiliates" passHref>
                    <li className={`${typeof window !== "undefined" && window.location.pathname === "/affiliates" ? "text-indigo-500" : ""} inline-block mr-10 cursor-pointer hover:text-indigo-500`}>Affiliates</li>
                </Link>
                <Link href="/resources" passHref>
                    <li className={`${typeof window !== "undefined" && window.location.pathname === "/resources" ? "text-indigo-500" : ""} inline-block mr-10 cursor-pointer hover:text-indigo-500`}>Resources</li>
                </Link>
            </ul>

            <div className="hidden lg:flex flex-row gap-x-5 items-center">
                <ThemeButton />

                {status === "unauthenticated" && <button className="px-6 py-2 text-xs text-mtxWhite leading-6 text-center text-mtxGray transition bg-indigo-500 rounded-full shadow ripple hover:shadow-lg hover:bg-indigo-400 focus:outline-none" onClick={(): Promise<undefined> => signIn("discord")}>
                    Login
                </button>}

                {status === "authenticated" && <div className="flex flex-col">
                    <div className="flex flex-row gap-x-2 items-center cursor-pointer dark:text-mtxWhite"
                        onClick={(): void => toggleMenu(!menuVisible)}
                    >
                        <Image src={session.user?.image as string} alt="Profile picture" height={30} width={30} className="rounded-full" />
                        {`${session.user?.name}`}
                    </div>

                    <ul className="-mt-4 hidden absolute top-20 bg-white rounded-lg shadow-2xl transition duration-500 ease-in-out" id="menu-options">
                        {member && <>
                            <li className="rounded-t-lg cursor-pointer hover:bg-gray-100 px-5 py-4 flex flex-row items-center gap-x-1.5">
                                <Icon icon={faCog} className="h-4 text-gray-800" />
                                Settings
                            </li>
                            <Link href={`/members/${session.user?.id}`}>
                                <li className="cursor-pointer hover:bg-gray-100 px-5 py-4 flex flex-row items-center gap-x-1.5">
                                    <Icon icon={faUser} className="h-4 text-gray-800" />
                                    Profile
                                </li>
                            </Link>
                        </>}
                        <li className={`${member ? "rounded-b-lg" : "rounded-lg"} cursor-pointer hover:bg-gray-100 px-5 py-4 flex flex-row items-center gap-x-1.5`} onClick={(): Promise<undefined> => signOut()}>
                            <Icon icon={faSignOut} className="h-4 text-gray-800" />
                            Logout
                        </li>
                    </ul>
                </div>}
            </div>

            <Menu />
        </nav>
    );
};