import { Discord } from "../../icons/Discord";
import { Github } from "../../icons/Github";
import { Image, Link } from "../Next";
import { Instagram } from "../../icons/Instagram";
import { NextComponent } from "../../../types/main";
import { Reddit } from "../../icons/Reddit";
import { Twitter } from "../../icons/Twitter";

import { links, meta } from "../../../lib/constants";

export const Footer: NextComponent = (): JSX.Element => {
    return (
        <footer
            className="relative w-full h-full"
            style={{ zIndex: 1000 }}
            id="ctx">
            <div className="w-full px-4 pt-10 py-5 bg-gray-100 dark:bg-mtxDarkGray">
                <div className="flex flex-wrap flex-row text-left w-full">
                    <div className="px-4">
                        <h5 className="text-3xl mt-2 font-black w-3/5 dark:text-white tracking-tighter">
                            We don&apos;t shape reality, we create it.
                        </h5>
                        <p className="pt-4 text-xs dark:text-white">
                            Designed and developed by{" "}
                            <Link href="/members/921906726817644594">
                                <span className="hover:underline cursor-pointer">
                                    tncz
                                </span>
                            </Link>
                        </p>

                        <div className="mt-6 lg:mb-0 mb-6 flex flex-row">
                            <a
                                href={links.twitter}
                                target="_blank"
                                rel="noreferrer">
                                <button
                                    className="transition duration-500 ease-in-out transform hover:-translate-y-3 bg-white text-lightBlue-400 shadow-lg font-normal h-10 w-10 flex items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2 hover:brightness-50"
                                    type="button">
                                    <Twitter
                                        className="h-5 w-5"
                                        style={{ fill: "#1DA1F2" }}
                                    />
                                </button>
                            </a>
                            <a
                                href={links.reddit}
                                target="_blank"
                                rel="noreferrer">
                                <button
                                    className="transition duration-500 ease-in-out transform hover:-translate-y-3 bg-white text-lightBlue-600 shadow-lg font-normal h-10 w-10 flex items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2 hover:brightness-50"
                                    type="button">
                                    <Reddit
                                        className="h-5 w-5"
                                        style={{ fill: "#FF4500" }}
                                    />
                                </button>
                            </a>
                            <a
                                href={links.instagram}
                                target="_blank"
                                rel="noreferrer">
                                <button
                                    className="transition duration-500 ease-in-out transform hover:-translate-y-3 bg-white text-pink-400 shadow-lg font-normal h-10 w-10 flex items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2 hover:brightness-50"
                                    type="button">
                                    <Instagram
                                        className="h-5 w-5"
                                        style={{ fill: "#E4405F" }}
                                    />
                                </button>
                            </a>
                            <a
                                href={links.github}
                                target="_blank"
                                rel="noreferrer">
                                <button
                                    className="transition duration-500 ease-in-out transform hover:-translate-y-3 bg-white text-blueGray-800 shadow-lg font-normal h-10 w-10 flex items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2 hover:brightness-50"
                                    type="button">
                                    <Github
                                        className="h-5 w-5"
                                        style={{ fill: "#181717" }}
                                    />
                                </button>
                            </a>
                            <a
                                href={links.discord}
                                target="_blank"
                                rel="noreferrer">
                                <button
                                    className="transition duration-500 ease-in-out transform hover:-translate-y-3 bg-white text-blueGray-800 shadow-lg font-normal h-10 w-10 flex items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2 hover:brightness-50"
                                    type="button">
                                    <Discord
                                        className="h-5 w-5"
                                        style={{ fill: "#7289da" }}
                                    />
                                </button>
                            </a>
                        </div>
                    </div>

                    <div className="flex flex-row flex-wrap lg:flex-nowrap items-top mb-6 gap-y-5 gap-x-4 lg:ml-auto mr-5 mt-5 lg:mt-0">
                        <div className="px-4">
                            <span className="block text-indigo-500 text-sm font-bold mb-2">
                                Pages
                            </span>
                            <ul className="list-unstyled font-thin">
                                <li>
                                    <Link href="/" passHref>
                                        <p className="dark:text-white font-normal block pb-2 text-sm cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-500">
                                            Home
                                        </p>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/about" passHref>
                                        <p className="hover:text-lightBlue dark:text-white font-normal block pb-2 text-sm cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-500">
                                            About Us
                                        </p>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/applications" passHref>
                                        <p className="dark:text-white font-normal block pb-2 text-sm cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-500">
                                            Applications
                                        </p>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/affiliates" passHref>
                                        <p className="dark:text-white font-normal block pb-2 text-sm cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-500">
                                            Affiliates
                                        </p>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/resources" passHref>
                                        <p className="dark:text-white font-normal block pb-2 text-sm cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-500">
                                            Resources
                                        </p>
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div className="px-4">
                            <span className="block text-indigo-500 text-sm font-bold mb-2">
                                Products
                            </span>
                            <ul className="list-unstyled">
                                <li>
                                    <p className="text-blueGray-600 dark:text-white font-normal block pb-2 text-sm hover:text-indigo-500 dark:hover:text-indigo-500">
                                        Matrix Bot
                                    </p>
                                </li>
                                <li>
                                    <Link href="/products/lynx" passHref>
                                        <p className="text-blueGray-600 dark:text-white font-normal block pb-2 text-sm cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-500">
                                            Lynx
                                        </p>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/products/adix" passHref>
                                        <p className="text-blueGray-600 dark:text-white font-normal block pb-2 text-sm cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-500">
                                            Adix
                                        </p>
                                    </Link>
                                </li>
                                <li>
                                    <p className="text-blueGray-600 dark:text-white font-normal block pb-2 text-sm hover:text-indigo-500 dark:hover:text-indigo-500">
                                        Michibot
                                    </p>
                                </li>
                                <li>
                                    <p className="text-blueGray-600 dark:text-white font-normal block pb-2 text-sm hover:text-indigo-500 dark:hover:text-indigo-500">
                                        Atriox
                                    </p>
                                </li>
                            </ul>
                        </div>

                        <div className="px-4">
                            <Link href="/applications">
                                <span className="block text-indigo-500 text-sm font-bold mb-2">
                                    Applications
                                </span>
                            </Link>
                            <ul className="list-unstyled">
                                <li>
                                    <Link
                                        href="/applications/development"
                                        passHref>
                                        <p className="text-blueGray-600 dark:text-white font-normal block pb-2 text-sm cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-500">
                                            Development
                                        </p>
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/applications/moderation"
                                        passHref>
                                        <p className="text-blueGray-600 dark:text-white font-normal block pb-2 text-sm cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-500">
                                            Moderation
                                        </p>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/applications/support" passHref>
                                        <p className="text-blueGray-600 dark:text-white font-normal block pb-2 text-sm cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-500">
                                            Support
                                        </p>
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/applications/marketing"
                                        passHref>
                                        <p className="text-blueGray-600 dark:text-white font-normal block pb-2 text-sm cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-500">
                                            Marketing
                                        </p>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/applications/public" passHref>
                                        <p className="text-blueGray-600 dark:text-white font-normal block pb-2 text-sm cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-500">
                                            Public
                                        </p>
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div className="px-4">
                            <span className="block text-indigo-500 text-sm font-bold mb-2">
                                Legal
                            </span>
                            <ul className="list-unstyled">
                                <li>
                                    <Link href="/legal/cookies" passHref>
                                        <p className="text-blueGray-600 dark:text-white font-normal block pb-2 text-sm cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-500">
                                            Cookie Policy
                                        </p>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/legal/terms" passHref>
                                        <p className="text-blueGray-600 dark:text-white font-normal block pb-2 text-sm cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-500">
                                            Terms Of Service
                                        </p>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/legal/privacy" passHref>
                                        <p className="text-blueGray-600 dark:text-white font-normal block pb-2 text-sm cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-500">
                                            Privacy Policy
                                        </p>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/legal/disclaimer" passHref>
                                        <p className="text-blueGray-600 dark:text-white font-normal block pb-2 text-sm cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-500">
                                            Disclaimer
                                        </p>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/legal/services" passHref>
                                        <p className="text-blueGray-600 dark:text-white font-normal block pb-2 text-sm cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-500">
                                            Service Guidelines
                                        </p>
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div className="px-4">
                            <span className="block text-indigo-500 text-sm font-bold mb-2">
                                Extra
                            </span>
                            <ul className="list-unstyled">
                                <li>
                                    <Link href={links.status} passHref>
                                        <p className="text-blueGray-600 dark:text-white font-normal block pb-2 text-sm cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-500">
                                            Status Page
                                        </p>
                                    </Link>
                                </li>
                                <li>
                                    <Link href={links.docs} passHref>
                                        <p className="text-blueGray-600 dark:text-white font-normal block pb-2 text-sm cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-500">
                                            Documentation
                                        </p>
                                    </Link>
                                </li>
                                <li>
                                    <Link href={links.support} passHref>
                                        <p className="text-blueGray-600 dark:text-white font-normal block pb-2 text-sm cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-500">
                                            Support
                                        </p>
                                    </Link>
                                </li>
                                <li>
                                    <Link href={links.discord} passHref>
                                        <p className="text-blueGray-600 dark:text-white font-normal block pb-2 text-sm cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-500">
                                            Discord
                                        </p>
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <hr className="my-6 border-blueGray-900" />

                <div className="flex flex-wrap flex-column items-center md:justify-between justify-center w-full dark:text-white">
                    <div className="w-full px-4 mx-auto text-center">
                        <div className="text-sm font-black tracking-tighter py-1 flex flex-row items-center justify-center gap-x-2 gap-y-2 w-full flex-wrap">
                            <Image
                                src={meta.icon}
                                height={30}
                                width={30}
                                className="fill-current h-8 w-8 mr-2 text-black"
                                alt="Matrix Development logo"
                            />
                            Copyright © {new Date().getFullYear()} Matrix
                            Development
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};
