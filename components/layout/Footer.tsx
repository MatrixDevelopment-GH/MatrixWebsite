import { Github } from "../icons/Github";
import { Image, Link } from "../../lib/next/components";
import { Instagram } from "../icons/Instagram";
import { NextComponent } from "../../types/main";
import { Reddit } from "../icons/Reddit";
import { Twitter } from "../icons/Twitter";

import { meta } from "../../lib/constants";

export const Footer: NextComponent = (): JSX.Element => {
    return (
        <footer className="relative w-full h-full font-segoe" style={{ zIndex: 1000 }} id="ctx">
            <div className="w-full px-4 pt-10 py-5 bg-gray-100 dark:bg-mtxGray">
                <div className="flex flex-wrap flex-row text-left w-full">
                    <div className="px-4">
                        <h5 className="text-3xl mt-2 font-black w-3/5 dark:text-white">We don&apos;t shape reality, we create it.</h5>

                        <div className="mt-6 lg:mb-0 mb-6 flex flex-row">
                            <a href="https://twitter.com/MatrixDevelopm3" target="_blank" rel="noreferrer">
                                <button className="transition duration-500 ease-in-out transform hover:-translate-y-3 bg-white text-lightBlue-400 shadow-lg font-normal h-10 w-10 flex items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2 hover:brightness-50" type="button">
                                    <Twitter className="h-5 w-5" style={{ fill: "#1DA1F2" }} />
                                </button>
                            </a>
                            <a href="https://reddit.com/" target="_blank" rel="noreferrer">
                                <button className="transition duration-500 ease-in-out transform hover:-translate-y-3 bg-white text-lightBlue-600 shadow-lg font-normal h-10 w-10 flex items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2 hover:brightness-50" type="button">
                                    <Reddit className="h-5 w-5" style={{ fill: "#FF4500" }} />
                                </button>
                            </a>
                            <a href="https://www.instagram.com/official_matrix_development/" target="_blank" rel="noreferrer">
                                <button className="transition duration-500 ease-in-out transform hover:-translate-y-3 bg-white text-pink-400 shadow-lg font-normal h-10 w-10 flex items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2 hover:brightness-50" type="button">
                                    <Instagram className="h-5 w-5" style={{ fill: "#E4405F" }} />
                                </button>
                            </a>
                            <a href="https://github.com/MatrixDevelopment-GH" target="_blank" rel="noreferrer">
                                <button className="transition duration-500 ease-in-out transform hover:-translate-y-3 bg-white text-blueGray-800 shadow-lg font-normal h-10 w-10 flex items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2 hover:brightness-50" type="button">
                                    <Github className="h-5 w-5" style={{ fill: "#181717" }} />
                                </button>
                            </a>
                        </div>
                    </div>

                    <div className="flex flex-row flex-wrap lg:flex-nowrap items-top mb-6 gap-y-5 gap-x-5 lg:ml-auto mr-5 mt-5 lg:mt-0">
                        <div className="px-4">
                            <span className="block text-mtxBlue dark:text-header text-sm font-bold mb-2">Pages</span>
                            <ul className="list-unstyled font-thin">
                                <li>
                                    <Link href="/" passHref><p className="hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Home</p></Link>
                                </li>
                                <li>
                                    <Link href="/about" passHref><p className="hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">About Us</p></Link>
                                </li>
                                <li>
                                    <Link href="/applications" passHref><p className="hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Applications</p></Link>
                                </li>
                                <li>
                                    <Link href="/partners" passHref><p className="hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Partners</p></Link>
                                </li>
                                <li>
                                    <Link href="/resources" passHref><p className="hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Resources</p></Link>
                                </li>
                            </ul>
                        </div>

                        <div className="px-4">
                            <span className="block text-mtxBlue dark:text-header text-sm font-bold mb-2">Products</span>
                            <ul className="list-unstyled">
                                <li>
                                    <Link href="/products/lynx" passHref><p className="text-blueGray-600 hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Lynx</p></Link>
                                </li>
                                <li>
                                    <Link href="/products/adix" passHref><p className="text-blueGray-600 hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Adix</p></Link>
                                </li>
                                <li>
                                    <Link href="/products/orion" passHref><p className="text-blueGray-600 hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Orion</p></Link>
                                </li>
                                <li>
                                    <Link href="/products/matrix-bot" passHref><p className="text-blueGray-600 hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Matrix Bot</p></Link>
                                </li>
                            </ul>
                        </div>

                        <div className="px-4">
                            <Link href="/applications">
                                <span className="block text-mtxBlue dark:text-header text-sm font-bold mb-2">Applications</span>
                            </Link>
                            <ul className="list-unstyled">
                                <li>
                                    <Link href="/applications/management" passHref><p className="text-blueGray-600 hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Management</p></Link>
                                </li>
                                <li>
                                    <Link href="/applications/development" passHref><p className="text-blueGray-600 hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Development</p></Link>
                                </li>
                                <li>
                                    <Link href="/applications/moderation" passHref><p className="text-blueGray-600 hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Moderation</p></Link>
                                </li>
                                <li>
                                    <Link href="/applications/support" passHref><p className="text-blueGray-600 hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Support</p></Link>
                                </li>
                                <li>
                                    <Link href="/applications/marketing" passHref><p className="text-blueGray-600 hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Marketing</p></Link>
                                </li>
                                <li>
                                    <Link href="/applications/public" passHref><p className="text-blueGray-600 hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Public</p></Link>
                                </li>
                            </ul>
                        </div>

                        <div className="px-4">
                            <span className="block text-mtxBlue dark:text-header text-sm font-bold mb-2">Legal</span>
                            <ul className="list-unstyled">
                                <li>
                                    <Link href="/legal/cookies" passHref><p className="text-blueGray-600hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Cookie Policy</p></Link>
                                </li>
                                <li>
                                    <Link href="/legal/terms" passHref><p className="text-blueGray-600hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Terms Of Service</p></Link>
                                </li>
                                <li>
                                    <Link href="/legal/privacy" passHref><p className="text-blueGray-600hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Privacy Policy</p></Link>
                                </li>
                                <li>
                                    <Link href="/legal/disclaimer" passHref><p className="text-blueGray-600hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Disclaimer</p></Link>
                                </li>
                            </ul>
                        </div>

                        <div className="px-4">
                            <span className="block text-mtxBlue dark:text-header text-sm font-bold mb-2">Extra</span>
                            <ul className="list-unstyled">
                                <li>
                                    <Link href="https://status.matrixdev.xyz/" passHref><p className="text-blueGray-600hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Status Page</p></Link>
                                </li>
                                <li>
                                    <Link href="https://docs.matrixdev.xyz/" passHref><p className="text-blueGray-600hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Documentation</p></Link>
                                </li>
                                <li>
                                    <Link href="https://support.matrixdev.xyz/" passHref><p className="text-blueGray-600hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Support</p></Link>
                                </li>
                                <li>
                                    <Link href="/discord" passHref><p className="text-blueGray-600hover:text-lightBlue dark:text-white font-semibold block pb-2 text-sm cursor-pointer">Discord</p></Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <hr className="my-6 border-blueGray-900" />

                <div className="flex flex-wrap flex-column items-center md:justify-between justify-center w-full dark:text-white">
                    <div className="w-full md:w-4/12 px-4 mx-auto text-center">
                        <div className="text-sm font-semibold py-1 flex flex-row items-center justify-center gap-x-2 gap-y-2 w-full flex-wrap">
                            <Image src={meta.icon} height={30} width={30} className="fill-current h-8 w-8 mr-2 text-black" alt="Matrix Development logo" />
                            Copyright © {new Date().getFullYear()} Matrix Development
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};