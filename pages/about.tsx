import { Icon, Image, Link } from "../lib/next/components";
import { PageContainer } from "../components/layout/PageContainer";
import type { NextPage } from "next";

import { meta } from "../lib/constants";
import illustrations from "../components/illustrations/exports";
import metadata from "../lib/data/meta.json";
import { faArrowRight, faClipboardCheck, faCode, faHammer, faQuestionCircle } from "@fortawesome/free-solid-svg-icons";

const About: NextPage = () => {
    return (
        <PageContainer metadata={metadata["about"]} nav footer>
            <div className="min-h-screen w-full font-segoe flex justify-center items-center" id="header">
                <div className="flex flex-col lg:flex-row justify-center items-center gap-x-20 gap-y-10 pb-10 lg:pb-0 z-10" data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <div className="px-5 md:px-16 lg:px-20 text-mtxGray dark:text-white w-full pt-40 lg:pt-0">
                        <h1 className="text-4xl md:text-5xl font-semibold pr-24 md:pr-0">The organization powering developers.</h1>
                        <p className="pt-5 font-semibold pr-24 md:pr-0">{metadata["about"].description}</p>

                        <div className="flex flex-col lg:flex-row gap-y-3 gap-x-5 text-mtxGray text-base pt-10 md:pt-5 w-max">
                            <button className="inline-block tracking-wide px-6 py-2 text-xs leading-6 text-center text-mtxGray font-extrabold transition bg-white rounded-full shadow ripple hover:shadow-lg hover:bg-white-800 hover:text-mtxBlue focus:outline-none"
                                onClick={(): void => window.scrollTo({ top: document.getElementById("who-we-are") ? (document.getElementById("who-we-are") as HTMLElement).offsetTop : 0, behavior: "smooth" })}
                            >
                                Learn more
                            </button>
                        </div>
                    </div>
                </div>

                <illustrations.Header className="absolute left-0 top-0 flex justify-center items-center overflow-hidden w-full h-full z-9" />
            </div>

            <div className="min-h-screen w-full bg-mtxWhite dark:bg-mtxGray flex flex-row justify-center items-center content-center px-8 py-20 lg:py-10 md:px-10 gap-y-16 font-segoe gap-x-10" id="who-we-are">
                <div className="hidden lg:block flex justify-center items-center ml-10" data-aos="fade-left" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <Image src={meta.icon} alt="Matrix Development logo" height={300} width={300} />
                </div>

                <div className="flex flex-col w-4/5 gap-y-4 font-segoe mr-10" data-aos="fade-left" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <h2 className="text-mtxGray dark:text-white text-5xl font-semibold">Who we are as an <span className="text-mtxBlue dark:text-header">organization</span>.</h2>
                    <p className="font-extrabold dark:text-white">Matrix Development is a development group. We&apos;re a group that develops things. These things can range from Discord bots to video games on different platforms. We&apos;re a development group striving to become one of the best development groups to ever exist. We are currently developing products on several platforms. Our only motive is reputation. That&apos;s practically the only thing we strive for. We were founded by a group of individuals influenced by their love for programming. We chose the name Matrix Development, because it&apos;s a combination of Cryptography and Software development which is what we do and what we aim to become better at to benefit others across the globe.
                        <br />
                        <br />
                        <Link href="/invite/discord" passHref={true}>
                            <span className="hover:brightness-75 text-mtxBlue dark:text-mtxWhite text-sm flex flex-row items-center gap-x-2 w-44"
                                onMouseOver={(): void => {
                                    const bar: HTMLElement = document.getElementById("link-bar-six") as HTMLElement;
                                    if (bar) bar.style.width = "1.75rem";
                                }}

                                onMouseLeave={(): void => {
                                    const bar: HTMLElement = document.getElementById("link-bar-six") as HTMLElement;
                                    if (bar) bar.style.width = "1.25rem";
                                }}>
                                <div className="bg-mtxBlue dark:bg-mtxWhite w-5 h-0.5" id="link-bar-six" style={{
                                    transition: "width 1s"
                                }}></div>Join the community
                            </span>
                        </Link>
                    </p>
                </div>
            </div>

            <div className="min-h-screen w-full bg-mtxWhite dark:bg-mtxGray flex flex-col justify-center items-center font-segoe" id="what-we-do">
                <div className="py-20 radius-for-skewed">
                    <div className="container mx-auto px-4" data-aos="fade-top" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                        <div className="mb-16 md:mx-20 lg:mx-20 xl:mx-20 2xl:mx-20 text-center">
                            <h2 className="dark:text-mtxWhite px-8 md:px-10 text-center text-5xl font-bold mt-5 md:mt-0 lg:mt-0 xl:mt-0 2xl:mt-0">What we do as an  <span className="text-mtxBlue dark:text-header">organization</span>.</h2>
                        </div>

                        <div className="flex flex-col lg:flex-row mx-10 gap-x-5 gap-y-7 justify-center lg:justify-evenly">
                            <div className="bg-mtxWhite mb-12 lg:mb-0 w-full md:w-1/2 lg:w-1/4 px-6 py-8 transition duration-500 ease-in-out transform hover:-translate-y-3 shadow-2xl rounded-xl">
                                <span className="mb-4 md:mb-6 inline-block bg-blue-100 p-3 text-blue-600 rounded">
                                    <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                        <Icon icon={faCode} />
                                    </svg>
                                </span>
                                <h4 className="mb-4 text-2xl font-bold font-heading">Development</h4>
                                <p className="text-gray-500 font-semibold">Join our diverse team of experienced bot, app, website and game developers from across the world and learn new skills and languages along the way.</p>
                            </div>

                            <div className="bg-mtxWhite mb-12 lg:mb-0 w-full md:w-1/2 lg:w-1/4 px-6 py-8 transition duration-500 ease-in-out transform hover:-translate-y-3 shadow-2xl rounded-xl">
                                <span className="mb-4 md:mb-6 inline-block bg-blue-100 p-3 text-blue-600 rounded">
                                    <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                        <Icon icon={faClipboardCheck} />
                                    </svg>
                                </span>
                                <h4 className="mb-4 text-2xl font-bold font-heading">Supervision</h4>
                                <p className="text-gray-500 font-semibold">Join our experienced and global management team and become a manager for the group. We&apos;ll definitely make it worth the time and effort you put in.</p>
                            </div>

                            <div className="bg-mtxWhite mb-12 lg:mb-0 w-full md:w-1/2 lg:w-1/4 px-6 py-8 transition duration-500 ease-in-out transform hover:-translate-y-3 shadow-2xl rounded-xl">
                                <span className="mb-4 md:mb-6 inline-block bg-blue-100 p-3 text-blue-600 rounded">
                                    <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <Icon icon={faQuestionCircle} />
                                    </svg>
                                </span>
                                <h4 className="mb-4 text-2xl font-bold font-heading">Support</h4>
                                <p className="text-gray-500 font-semibold">Join our esteemed and kind support team, full of experienced individuals with training in helping people with any background.</p>
                            </div>
                            <div className="bg-mtxWhite mb-12 lg:mb-0 w-full md:w-1/2 lg:w-1/4 px-6 py-8 transition duration-500 ease-in-out transform hover:-translate-y-3 shadow-2xl rounded-xl">
                                <span className="mb-4 md:mb-6 inline-block bg-blue-100 p-3 text-blue-600 rounded">
                                    <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                        <Icon icon={faHammer} />
                                    </svg>
                                </span>
                                <h4 className="mb-4 text-2xl font-bold font-heading">Moderation</h4>
                                <p className="text-gray-500 font-semibold">Rules are rules, and people need to follow them. If you&apos;re interested in enforcing our rules, then check out our moderation department.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PageContainer>
    );
};

export default About;