import type { APIGuildMember as GuildMember } from "discord-api-types/v10";
import React, { Dispatch, SetStateAction, useEffect, useState } from "react";
import type { Response as APIResponse } from "../../../types/api";
import { Icon, Image, Link } from "../Next";
import { Menu } from "./Menu";
import type { NextComponent } from "../../../types/main";
import { NextRouter, useRouter } from "next/router";
import { ThemeButton } from "../../utils/ThemeButton";

import { faCog, faSignOut, faUser } from "@fortawesome/free-solid-svg-icons";
import { meta } from "../../../lib/constants";
import { useSession, signIn, signOut } from "next-auth/react";

export const Navigation: NextComponent = (): JSX.Element => {
    const [menuVisible, toggleMenu]: [
        boolean,
        Dispatch<SetStateAction<boolean>>
    ] = useState(false) as [boolean, Dispatch<SetStateAction<boolean>>];

    const [pageTop, setPageTop]: [boolean, Dispatch<SetStateAction<boolean>>] =
        useState(true) as [boolean, Dispatch<SetStateAction<boolean>>];

    const [member, setMember]: [
        GuildMember | null,
        Dispatch<SetStateAction<GuildMember | null>>
    ] = useState(null) as [
        GuildMember | null,
        Dispatch<SetStateAction<GuildMember | null>>
    ];

    const { data: session, status } = useSession();
    const router: NextRouter = useRouter();

    useEffect((): void => {
        const menuOptions: HTMLElement | null =
            document.getElementById("menu-options");
        if (menuOptions)
            menuVisible
                ? (menuOptions.style.display = "block")
                : (menuOptions.style.display = "none");

        document.body.onscroll = (): void => {
            if (
                document.body.scrollTop > 1 ||
                document.documentElement.scrollTop > 1
            ) {
                setPageTop(false);
            } else {
                setPageTop(true);
            }
        };

        session
            ? fetch(
                  `/api/v${process.env.API_VERSION}/get/members/` +
                      session.user.id,
                  {
                      headers: {
                          authorization: process.env.API_KEY
                      }
                  }
              )
                  .then(
                      (res: Response): Promise<APIResponse<GuildMember>> =>
                          res.json()
                  )
                  .then((res: APIResponse<GuildMember>): void => {
                      res.data ? setMember(res.data) : setMember(null);
                  })
                  .catch((): void => setMember(null))
            : setMember(null);
    }, [menuVisible, session]);

    const links = {
        about: [
            { url: "/about#who-we-are", title: "Who we are", id: 1 },
            { url: "/about#what-we-do", title: "What we do", id: 2 },
            { url: "/about#our-story", title: "Our story", id: 3 },
            { url: "/about#products", title: "Products", id: 4 },
            { url: "/about#staff", title: "Staff", id: 5 },
            { url: "/about#events", title: "Events", id: 6 }
        ],
        application: [
            { url: "/applications/development", title: "Development", id: 1 },
            { url: "/applications/moderation", title: "Moderation", id: 2 },
            { url: "/applications/support", title: "Support", id: 3 },
            { url: "/applications/marketing", title: "Marketing", id: 4 },
            { url: "/applications/public", title: "Public", id: 5 }
        ]
    };

    return (
        <nav
            className={
                pageTop
                    ? "transition duration-700 ease-in-out fixed top-0 w-full px-7 py-5 flex flex-row justify-between items-center bg-white dark:bg-mtxGray"
                    : "bg-white dark:bg-mtxGray transition duration-700 ease-in-out shadow-2xl fixed top-0 w-full px-7 py-5 flex flex-row justify-between items-center"
            }
            style={{ zIndex: 1002 }}
            id="ctx">
            <Link href="/">
                <div className="flex flex-row justify-start items-center hover:text-black/70 transition duration-100 font-bold tracking-tighter text-mtxGray dark:text-mtxWhite gap-x-2 text-xl cursor-pointer">
                    <Image
                        src={meta.icon}
                        height={40}
                        width={40}
                        className="fill-current h-8 w-8 mr-2"
                        alt="Matrix Development logo"
                    />
                    Matrix Development
                </div>
            </Link>

            <ul
                className="list-none text-mtxGray dark:text-white hidden lg:inline"
                id="nav">
                <Link href="/" passHref>
                    <li
                        className={`
                        ${router.pathname === "/" ? "text-indigo-500" : ""} 
                        inline-block mr-10 font-semibold cursor-pointer hover:text-indigo-500 transition duration-50`}>
                        Home
                    </li>
                </Link>
                <li className="inline-block mr-10 cursor-pointer">
                    <div className="group inline-block">
                        <button
                            className="outline-none focus:outline-none flex items-center"
                            onMouseEnter={(
                                e: React.MouseEvent<
                                    HTMLButtonElement,
                                    MouseEvent
                                >
                            ): void => {
                                if (router.pathname !== "/about") {
                                    const text: HTMLElement = e.currentTarget
                                        .children[0] as HTMLElement;
                                    const icon: SVGSVGElement | null = (
                                        e.currentTarget
                                            .children[1] as HTMLElement
                                    ).querySelector("svg");

                                    text.style.color = "#6366F1";
                                    icon && (icon.style.fill = "#6366F1");
                                }
                            }}
                            onMouseLeave={(
                                e: React.MouseEvent<
                                    HTMLButtonElement,
                                    MouseEvent
                                >
                            ): void => {
                                if (router.pathname !== "/about") {
                                    const text: HTMLElement = e.currentTarget
                                        .children[0] as HTMLElement;
                                    const icon: SVGSVGElement | null = (
                                        e.currentTarget
                                            .children[1] as HTMLElement
                                    ).querySelector("svg");

                                    text.style.color = "inherit";
                                    icon && (icon.style.fill = "currentColor");
                                }
                            }}>
                            <Link href="/about">
                                <span
                                    className={`
                                    ${
                                        router.pathname === "/about"
                                            ? "text-indigo-500"
                                            : ""
                                    } 
                                    pr-1 hover:text-indigo-500 font-semibold transition duration-50`}>
                                    About Us
                                </span>
                            </Link>
                            <span>
                                <svg
                                    className="h-4 w-4 transform group-click:-rotate-180 transition duration-150 ease-in-out"
                                    fill={
                                        router.pathname === "/about"
                                            ? "#6366F1"
                                            : "currentColor"
                                    }
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 20 20">
                                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                                </svg>
                            </span>
                        </button>
                        <ul className="bg-white rounded-lg shadow-2xl transform scale-0 group-click:scale-100 absolute transition duration-150 ease-in-out origin-top min-w-32">
                            {links!.about.map((link) => (
                                <Link href={link.url} key={link.id}>
                                    <li
                                        className={`rounded-t-lg px-4 py-3 hover:bg-gray-100 
                                    hover:text-indigo-500 dark:hover:text-indigo-500 dark:text-mtxGray`}>
                                        {link.title}
                                    </li>
                                </Link>
                            ))}
                        </ul>
                    </div>
                </li>
                <li className="inline-block mr-10 cursor-pointer">
                    <div className="group inline-block">
                        <button
                            className="outline-none focus:outline-none flex items-center"
                            onMouseEnter={(
                                e: React.MouseEvent<
                                    HTMLButtonElement,
                                    MouseEvent
                                >
                            ): void => {
                                if (router.pathname !== "/applications") {
                                    const text: HTMLElement = e.currentTarget
                                        .children[0] as HTMLElement;
                                    const icon: SVGSVGElement | null = (
                                        e.currentTarget
                                            .children[1] as HTMLElement
                                    ).querySelector("svg");

                                    text.style.color = "#6366F1";
                                    icon && (icon.style.fill = "#6366F1");
                                }
                            }}
                            onMouseLeave={(
                                e: React.MouseEvent<
                                    HTMLButtonElement,
                                    MouseEvent
                                >
                            ): void => {
                                if (router.pathname !== "/applications") {
                                    const text: HTMLElement = e.currentTarget
                                        .children[0] as HTMLElement;
                                    const icon: SVGSVGElement | null = (
                                        e.currentTarget
                                            .children[1] as HTMLElement
                                    ).querySelector("svg");

                                    text.style.color = "inherit";
                                    icon && (icon.style.fill = "currentColor");
                                }
                            }}>
                            <Link href="/applications">
                                <span
                                    className={`${
                                        router.pathname === "/applications"
                                            ? "text-indigo-500"
                                            : ""
                                    } pr-1 hover:text-indigo-500 font-semibold`}>
                                    Applications
                                </span>
                            </Link>
                            <span>
                                <svg
                                    className="h-4 w-4 transform group-click:-rotate-180 transition duration-150 ease-in-out"
                                    fill={
                                        router.pathname === "/applications"
                                            ? "#6366F1"
                                            : "currentColor"
                                    }
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 20 20">
                                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                                </svg>
                            </span>
                        </button>
                        <ul className="bg-white rounded-lg shadow-2xl transform scale-0 group-click:scale-100 absolute transition duration-150 ease-in-out origin-top min-w-32">
                            {links!.application.map((link) => (
                                <Link href={link.url} key={link.id}>
                                    <li
                                        className={`${
                                            router.pathname === link.url
                                                ? "text-indigo-500"
                                                : ""
                                        } hover:text-indigo-500 dark:hover:text-indigo-500 px-4 py-3 hover:bg-gray-100 dark:text-mtxGray`}>
                                        {link.title}
                                    </li>
                                </Link>
                            ))}
                        </ul>
                    </div>
                </li>
                <Link href="/affiliates" passHref>
                    <li
                        className={`${
                            router.pathname === "/affiliates"
                                ? "text-indigo-500"
                                : ""
                        } inline-block mr-10 cursor-pointer font-semibold hover:text-indigo-500`}>
                        Affiliates
                    </li>
                </Link>
            </ul>

            <div className="hidden lg:flex flex-row gap-x-5 items-center">
                <ThemeButton />

                {status === "unauthenticated" && (
                    <button
                        className="px-6 py-2 text-xs leading-6 text-center text-mtxWhite transition bg-indigo-500 rounded-full shadow ripple hover:shadow-lg hover:bg-indigo-400 focus:outline-none"
                        onClick={(): Promise<undefined> => signIn("discord")}>
                        Login
                    </button>
                )}

                {status === "authenticated" && (
                    <div className="flex flex-col">
                        <div
                            className="flex flex-row gap-x-2 items-center cursor-pointer dark:text-mtxWhite hover:text-indigo-500 dark:hover:text-indigo-500"
                            onClick={(): void => toggleMenu(!menuVisible)}>
                            <Image
                                src={
                                    member && member.user
                                        ? `https://cdn.discordapp.com/avatars/${member.user.id}/${member.user.avatar}.png?size=4096`
                                        : "/avatars/placeholder.png"
                                }
                                alt="Profile picture"
                                height={30}
                                width={30}
                                className="rounded-full"
                            />
                            {session.user?.name}
                        </div>

                        <ul
                            className="-mt-4 hidden absolute top-20 right-[1.5rem] bg-white rounded-lg shadow-2xl transition duration-500 ease-in-out"
                            id="menu-options">
                            {member && (
                                <>
                                    <Link href={`/members/${session.user?.id}`}>
                                        <li
                                            className="rounded-t-lg cursor-pointer hover:bg-gray-100 px-5 py-4 flex flex-row items-center gap-x-1.5 hover:text-indigo-500 dark:hover:text-indigo-500"
                                            onMouseEnter={(
                                                e: React.MouseEvent<
                                                    HTMLLIElement,
                                                    MouseEvent
                                                >
                                            ): boolean =>
                                                e.currentTarget.children[0].classList.replace(
                                                    "text-gray-800",
                                                    "text-indigo-500"
                                                )
                                            }
                                            onMouseLeave={(
                                                e: React.MouseEvent<
                                                    HTMLLIElement,
                                                    MouseEvent
                                                >
                                            ): boolean =>
                                                e.currentTarget.children[0].classList.replace(
                                                    "text-indigo-500",
                                                    "text-gray-800"
                                                )
                                            }>
                                            <Icon
                                                icon={faUser}
                                                className="h-4 text-gray-800"
                                            />
                                            Profile
                                        </li>
                                    </Link>
                                </>
                            )}
                            <li
                                className={`${
                                    member ? "rounded-b-lg" : "rounded-lg"
                                } cursor-pointer hover:bg-gray-100 px-5 py-4 flex flex-row items-center gap-x-1.5 hover:text-indigo-500 dark:hover:text-indigo-500`}
                                onClick={(): Promise<undefined> => signOut()}
                                onMouseEnter={(
                                    e: React.MouseEvent<
                                        HTMLLIElement,
                                        MouseEvent
                                    >
                                ): boolean =>
                                    e.currentTarget.children[0].classList.replace(
                                        "text-gray-800",
                                        "text-indigo-500"
                                    )
                                }
                                onMouseLeave={(
                                    e: React.MouseEvent<
                                        HTMLLIElement,
                                        MouseEvent
                                    >
                                ): boolean =>
                                    e.currentTarget.children[0].classList.replace(
                                        "text-indigo-500",
                                        "text-gray-800"
                                    )
                                }>
                                <Icon
                                    icon={faSignOut}
                                    className="h-4 text-gray-800"
                                />
                                Logout
                            </li>
                        </ul>
                    </div>
                )}
            </div>

            <Menu />
        </nav>
    );
};
