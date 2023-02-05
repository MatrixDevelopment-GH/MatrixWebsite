import type { APIGuildMember as GuildMember } from "discord-api-types/v10";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Icon, Image, Link } from "../Next";
import type { NextComponent } from "../../../types/main";
import { NextRouter, useRouter } from "next/router";
import type { Response as APIResponse } from "../../../types/api";
import { ThemeButton } from "../../utils/ThemeButton";

import { faSignOut } from "@fortawesome/free-solid-svg-icons";
import { links, meta } from "../../../lib/constants";
import { signIn, signOut, useSession } from "next-auth/react";
import styles from "../../../styles/menu.module.css";

export const Menu: NextComponent = () => {
    const router: NextRouter = useRouter();
    const { data: session, status } = useSession();

    const [member, setMember]: [
        GuildMember | null,
        Dispatch<SetStateAction<GuildMember | null>>
    ] = useState(null) as [
        GuildMember | null,
        Dispatch<SetStateAction<GuildMember | null>>
    ];

    useEffect((): void => {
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
    }, [session]);

    return (
        <div className={styles.menuToggle} id="mobile-menu">
            <input className={styles.input} type="checkbox" />

            <span
                className={
                    styles.span +
                    " " +
                    "bg-mtxGray dark:bg-mtxWhite hover:bg-indigo-500"
                }
            />
            <span
                className={
                    styles.span +
                    " " +
                    "bg-mtxGray dark:bg-mtxWhite hover:bg-indigo-500"
                }
            />
            <span
                className={
                    styles.span +
                    " " +
                    "bg-mtxGray dark:bg-mtxWhite hover:bg-indigo-500"
                }
            />

            <div className={styles.menu + " " + "dark:bg-mtxGray"}>
                <div
                    className={
                        styles.header +
                        " " +
                        "dark:text-mtxWhite font-extrabold tracking-tighter text-xl"
                    }>
                    <Image
                        src={meta.icon}
                        height={40}
                        width={40}
                        alt="Matrix Development logo"
                    />
                    <h1>Matrix Development</h1>
                </div>

                <ul className="mt-20 md:mt-0 text-mtxGray dark:text-mtxWhite">
                    <Link href="/" passHref>
                        <li
                            className={`${
                                router.pathname === "/" ? "text-indigo-500" : ""
                            } cursor-pointer hover:text-indigo-500`}>
                            Home
                        </li>
                    </Link>
                    <Link href="/about" passHref>
                        <li
                            className={`${
                                router.pathname === "/about"
                                    ? "text-indigo-500"
                                    : ""
                            } cursor-pointer hover:text-indigo-500`}>
                            About
                        </li>
                    </Link>
                    <Link href="/applications" passHref>
                        <li
                            className={`${
                                router.pathname === "/applications"
                                    ? "text-indigo-500"
                                    : ""
                            } cursor-pointer hover:text-indigo-500`}>
                            Applications
                        </li>
                    </Link>
                    <Link href="/affiliates" passHref>
                        <li
                            className={`${
                                router.pathname === "/affiliates"
                                    ? "text-indigo-500"
                                    : ""
                            } cursor-pointer hover:text-indigo-500`}>
                            Affiliates
                        </li>
                    </Link>
                </ul>

                <ul className="dark:text-mtxWhite">
                    <li>
                        <Link href={links.status} passHref>
                            Status
                        </Link>
                    </li>
                    <li>
                        <Link href={links.docs} passHref>
                            Documentation
                        </Link>
                    </li>
                    <li>
                        <Link href={links.support} passHref>
                            Support
                        </Link>
                    </li>
                    <li>
                        <Link href={links.discord} passHref>
                            Discord
                        </Link>
                    </li>
                </ul>

                <div className="flex flex-row gap-x-5 items-center mb-10">
                    {status === "unauthenticated" && (
                        <button
                            className="px-6 py-2 text-xs leading-6 text-center text-mtxGray transition bg-white rounded-full shadow ripple hover:shadow-lg hover:bg-white-800  hover:text-indigo-500 focus:outline-none"
                            onClick={(): Promise<undefined> =>
                                signIn("discord")
                            }>
                            Login
                        </button>
                    )}

                    {status === "authenticated" && (
                        <div className="flex flex-row items-center justify-between w-1/2">
                            <div className="flex flex-row gap-x-2 items-center cursor-pointer dark:text-mtxWhite hover:text-indigo-500 dark:hover:text-indigo-500">
                                <Image
                                    src={`https://cdn.discordapp.com/avatars/${member?.user?.id}/${member?.user?.avatar}.png?size=4096`}
                                    alt="Profile picture"
                                    height={30}
                                    width={30}
                                    className="rounded-full"
                                />
                                {session.user?.name}
                            </div>

                            <Icon
                                className="h-4 text-gray-800"
                                icon={faSignOut}
                                onClick={(): Promise<undefined> => signOut()}
                            />
                        </div>
                    )}

                    <ThemeButton />
                </div>
            </div>
        </div>
    );
};
