import { Image, Link } from "../../lib/next/components";
import type { NextComponent } from "../../types/main";
import { NextRouter, useRouter } from "next/router";
import { ThemeButton } from "./ThemeButton";

import { links, meta } from "../../lib/constants";
import styles from "../../styles/menu.module.css";

export const Menu: NextComponent = () => {
    const router: NextRouter = useRouter();

    return (
        <div className={styles.menuToggle}>
            <input className={styles.input} type="checkbox" />

            <span className={styles.span + " " + "bg-mtxGray dark:bg-mtxWhite"} />
            <span className={styles.span + " " + "bg-mtxGray dark:bg-mtxWhite"} />
            <span className={styles.span + " " + "bg-mtxGray dark:bg-mtxWhite"} />

            <div className={styles.menu + " " + "dark:bg-mtxGray"}>
                <div className={styles.header + " " + "dark:text-mtxWhite font-black tracking-tighter text-xl"}>
                    <Image src={meta.icon} height={40} width={40} alt="Matrix Development logo" />
                    <h1>Matrix Development</h1>
                </div>

                <ul className="mt-10 md:mt-0 text-mtxGray dark:text-mtxWhite">
                    <Link href="/" passHref>
                        <li className={`${typeof window !== "undefined" && router.pathname === "/" ? "text-indigo-500" : ""} cursor-pointer hover:text-indigo-500`}>Home</li>
                    </Link>
                    <Link href="/about" passHref>
                        <li className={`${typeof window !== "undefined" && router.pathname === "/about" ? "text-indigo-500" : ""} cursor-pointer hover:text-indigo-500`}>About</li>
                    </Link>
                    <Link href="/applications" passHref>
                        <li className={`${typeof window !== "undefined" && router.pathname === "/applications" ? "text-indigo-500" : ""} cursor-pointer hover:text-indigo-500`}>Applications</li>
                    </Link>
                    <Link href="/affiliates" passHref>
                        <li className={`${typeof window !== "undefined" && router.pathname === "/affiliates" ? "text-indigo-500" : ""} cursor-pointer hover:text-indigo-500`}>Affiliates</li>
                    </Link>
                    <Link href="/resources" passHref>
                        <li className={`${typeof window !== "undefined" && router.pathname === "/resources" ? "text-indigo-500" : ""} cursor-pointer hover:text-indigo-500`}>Resources</li>
                    </Link>
                </ul>

                <ul className="dark:text-mtxWhite">
                    <li>
                        <Link href={links.status} passHref>Status</Link>
                    </li>
                    <li>
                        <Link href={links.docs} passHref>Documentation</Link>
                    </li>
                    <li>
                        <Link href={links.support} passHref>Support</Link>
                    </li>
                    <li>
                        <Link href={links.discord} passHref>Discord</Link>
                    </li>
                </ul>

                <div className="flex flex-row gap-x-5 items-center md:mb-5">
                    <Link href="/oauth/signin">
                        <button className="px-6 py-2 text-xs leading-6 text-center text-mtxGray transition bg-white rounded-full shadow ripple hover:shadow-lg hover:bg-white-800  hover:text-indigo-500 focus:outline-none">
                            Login
                        </button>
                    </Link>

                    <ThemeButton />
                </div>
            </div>
        </div>
    );
};