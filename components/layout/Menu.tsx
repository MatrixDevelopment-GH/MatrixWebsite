import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Image, Link } from "../../lib/next/components";
import type { NextComponent } from "../../types/main";

import { meta } from "../../lib/constants";
import styles from "../../styles/menu.module.css";

export const Menu: NextComponent = () => {
    const [dark, toggleDark]: [boolean, Dispatch<SetStateAction<boolean>>] = useState(false) as [boolean, Dispatch<SetStateAction<boolean>>];
    const id: string = "_ATqzToarwp21s1QQTkfd25y08FNPhdxt2";

    useEffect((): void => {
        const container: HTMLBodyElement = document.querySelector("body") as HTMLBodyElement;
        const isDark: string | null = window.localStorage.getItem("mode");
        const modeSwitch: HTMLElement = document.getElementById(id) as HTMLElement;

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
        <div className={styles.menuToggle}>
            <input className={styles.input} type="checkbox" />

            <span className={styles.span + " " + "bg-mtxGray dark:bg-mtxWhite"} />
            <span className={styles.span + " " + "bg-mtxGray dark:bg-mtxWhite"} />
            <span className={styles.span + " " + "bg-mtxGray dark:bg-mtxWhite"} />

            <div className={styles.menu + " " + "dark:bg-mtxGray"}>
                <div className={styles.header + " " + "dark:text-mtxWhite font-segoe font-bold"}>
                    <Image src={meta.icon} height={40} width={40} alt="Matrix Development logo" />
                    <h1>Matrix Development</h1>
                </div>

                <ul className="mt-10 md:mt-0 dark:text-mtxWhite">
                    <li className=" hover:text-indigo-500">
                        <Link href="/" passHref>Home</Link>
                    </li>
                    <li>
                        <Link href="/about" passHref>About Us</Link>
                    </li>
                    <li>
                        <Link href="/affiliates" passHref>Affiliates</Link>
                    </li>
                    <li>
                        <Link href="/applications" passHref>Applications</Link>
                    </li>
                    <li>
                        <Link href="/resources" passHref>Resources</Link>
                    </li>
                </ul>

                <ul className="dark:text-mtxWhite">
                    <li>
                        <Link href="https://status.matrixdev.xyz/" passHref>Status</Link>
                    </li>
                    <li>
                        <Link href="https://docs.matrixdev.xyz/" passHref>Documentation</Link>
                    </li>
                    <li>
                        <Link href="https://support.matrixdev.xyz/" passHref>Support</Link>
                    </li>
                    <li>
                        <Link href="/invite/discord" passHref>Discord</Link>
                    </li>
                </ul>

                <div className="flex flex-row gap-x-5 items-center">
                    <Link href="/api/oauth/login">
                        <button className="font-segoe tracking-wide px-6 py-2 text-xs leading-6 text-center text-mtxGray font-extrabold transition bg-white rounded-full shadow ripple hover:shadow-lg hover:bg-white-800  hover:text-indigo-500 focus:outline-none">
                            Login
                        </button>
                    </Link>

                    <label className="switch">
                        <input type="checkbox" id={id} />
                        <span className="slider round" id="slider"></span>
                    </label>
                </div>
            </div>
        </div>
    );
};