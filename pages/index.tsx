import { CallToAction } from "../components/layout/CallToAction";
import { Discord } from "../components/icons/Discord";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Link } from "../lib/next/components";
import type { NextPage } from "next";
import { PageContainer } from "../components/layout/PageContainer";
import { PageSection } from "../components/layout/PageSection";
import type { Response as APIResponse } from "../types/api";

import illustrations from "../components/illustrations/exports";
import metadata from "../lib/data/meta.json";

const Home: NextPage = () => {
    const [res, setResponse]: [APIResponse<any> | null, Dispatch<SetStateAction<null | APIResponse<any>>>] = useState(null) as [APIResponse<any> | null, Dispatch<SetStateAction<null | APIResponse<any>>>];

    useEffect((): void => {
        fetch("api/oauth/callback")
            .then((response): Promise<APIResponse<any>> => response.json())
            .then((value: APIResponse<any>): void => console.log(value))
            .catch((): void => console.log(undefined));

        fetch("api/v1/get/guild", {
            headers: {
                authorization: "jkm1p4A8C0o0apcwVw80"           
            }
        })
            .then((res: Response): Promise<APIResponse<any>> => res.json())
            .then((data: APIResponse<any>): void => setResponse(data))
            .catch((): void => setResponse(null));
    }, []);

    return (
        <PageContainer metadata={metadata["home"]} nav footer>
            <PageSection id="header">
                <div className="container max-w-lg px-4 py-32 mx-auto my-auto md:max-w-none text-center" data-aos="fade-up" data-aos-duration="1000">
                    <h1 className="dark:text-mtxWhite w-full text-5xl font-black leading-10 tracking-tight lg:tracking-tighter text-gray-900 sm:leading-none md:text-6xl lg:text-7xl flex flex-col gap-y-2 md:gap-y-0">
                        <span className="inline md:block">Enter the reality of the <span style={{
                            backgroundImage: "linear-gradient(90deg, rgba(154,19,112,1) 0%, rgba(182,87,169,1) 43%, rgba(24,175,242,1) 100%)",
                            backgroundClip: "text",
                            color: "transparent",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent"
                        }}>Matrix.</span></span>
                    </h1>
                    <div className="mx-auto mt-5 dark:text-mtxWhite md:mt-12 md:max-w-xl md:text-center lg:text-lg text-gray-700">
                        Welcome to the homepage of the aspiring organization with big ideas. A passionate, engaging community. The next generation of developers.
                    </div>
                    <div className="flex flex-row justify-center items-center content-center gap-x-5 gap-y-5 mt-12 text-center">
                        <span className="relative inline-flex w-auto">
                            <Link href="/invite/discord" passHref>
                                <a
                                    type="button"
                                    className="drop-shadow-2xl inline-flex items-center justify-center w-auto px-8 py-4 text-base font-bold leading-6 text-white bg-indigo-600 border border-transparent rounded-lg md:w-auto hover:bg-indigo-500 transition duration-500 ease-in-out transform hover:-translate-y-1"
                                >
                                    Join Us
                                </a>
                            </Link>
                        </span>
                        <span className="relative inline-flex w-auto">
                            <a
                                onClick={(): void => window.scrollTo({ top: document.getElementById("introduction") ? (document.getElementById("introduction") as HTMLElement).offsetTop : 0, behavior: "smooth" })}
                                type="button"
                                className="drop-shadow-2xl inline-flex items-center justify-center w-auto px-8 py-4 text-base font-bold leading-6 text-mtxGray bg-white border border-transparent rounded-lg md:w-auto hover:bg-gray-200 transition duration-500 ease-in-out transform hover:-translate-y-1"
                            >
                                Learn More
                            </a>
                        </span>
                    </div>
                </div>
            </PageSection>

            <PageSection id="introduction" className="bg-gray-100 dark:bg-mtxGray">
                <div className="w-full lg:w-1/2 h-full flex flex-col justify-center justify-items-center gap-y-8 px-10 md:px-20" data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <span className="bg-gray-300 text-gray-700 font-bold rounded-full px-2 py-1 uppercase w-max text-xs hover:text-mtxBlue">Welcome to Matrix Development</span>
                    <h1 className="text-6xl md:text-7xl font-black leading-10 tracking-tight leading-tightest lg:tracking-tighter text-gray-900 dark:text-mtxWhite">
                        Powering the developers.
                    </h1>
                    <p className="dark:text-mtxWhite">We&apos;re a small collective of imaginative developers aiming high, inspired by our love for programming. We believe in assisting the growth and developers of developers all kind, new or experienced and pride ourselves on the things we can do in order to make a difference to people across the world.</p>

                    <span className="relative inline-flex w-auto">
                        <Link href="/invite/discord" passHref>
                            <a
                                type="button"
                                className="drop-shadow-2xl inline-flex items-center justify-center w-auto px-8 py-4 text-base font-bold leading-6 text-white dark:text-gray-900 bg-black dark:bg-mtxWhite border border-transparent rounded-lg md:w-auto hover:bg-gray-900 transition duration-500 ease-in-out transform hover:-translate-y-1"
                            >
                                Get Started
                            </a>
                        </Link>
                    </span>
                </div>

                <div className="w-1/2 min-h-screen hidden lg:block" style={{
                    background: "url(https://wallpaperaccess.com/full/5506731.jpg) no-repeat center fixed",
                    backgroundSize: "cover"
                }}></div>
            </PageSection>

            <PageSection id="hangout" padding>
                <div className="w-1/2 flex flex-row justify-center content-center items-center" data-aos="fade-left" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <illustrations.Hangout className="hidden md:block bg-transparent w-full h-full" />
                </div>

                <div className="flex flex-col gap-y-4 lg:w-2/5" data-aos="fade-left" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <h2 className="md:px-24 lg:px-0 text-6xl font-black leading-10 tracking-tight leading-tightest lg:tracking-tighter text-gray-900 dark:text-mtxWhite">Your <span className="text-indigo-500">ultimate</span> Discord chillzone.</h2>
                    <p className="md:px-24 lg:px-0 dark:text-white">We believe that inclusion of all people is a must. That&apos;s why Matrix Development has decided to become not just an organization specific to developers, but to any ordinary Discord user. We&apos;ve created a welcoming, interactive and engaging community environment with giveaways, events, self roles and much more. So what are you waiting for? Come on in!
                        <br />
                        <br />
                        <Link href="/invite/discord" passHref={true}>
                            <span className="hover:brightness-75 text-indigo-500 text-sm flex flex-row items-center gap-x-2 w-44"
                                onMouseOver={(): void => {
                                    const bar: HTMLElement = document.getElementById("link-bar-three") as HTMLElement;
                                    if (bar) bar.style.width = "1.75rem";
                                }}

                                onMouseLeave={(): void => {
                                    const bar: HTMLElement = document.getElementById("link-bar-three") as HTMLElement;
                                    if (bar) bar.style.width = "1.25rem";
                                }}>
                                <div className="bg-indigo-500 w-5 h-0.5" id="link-bar-three" style={{
                                    transition: "width 1s"
                                }}></div>Join the community
                            </span>
                        </Link>
                    </p>
                </div>
            </PageSection>

            <PageSection className="gap-x-10 bg-gray-100 dark:bg-mtxGray" id="developers" padding>
                <div className="flex flex-col gap-y-4 lg:w-2/5 justify-center items-center content-center" data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <h2 className="md:px-24 lg:px-0 text-6xl font-black leading-10 tracking-tighter leading-extratight text-gray-900 dark:text-mtxWhite">Providing the <span className="text-indigo-500">support</span> developers need.</h2>
                    <p className="md:px-24 lg:px-0 dark:text-white">Are you a developer needing help with those ambitious projects, school assignments or simply want to learn more? We&apos;ve got you covered with dedicated programming support channel consisting of several text channels covering an extensive variation of programming/scripting languages.
                        <br />
                        <br />
                        <Link href="/invite/discord" passHref={true}>
                            <span className="hover:brightness-75 text-indigo-500 text-sm flex flex-row items-center gap-x-2 w-44"
                                onMouseOver={(): void => {
                                    const bar: HTMLElement = document.getElementById("link-bar-four") as HTMLElement;
                                    if (bar) bar.style.width = "1.75rem";
                                }}

                                onMouseLeave={(): void => {
                                    const bar: HTMLElement = document.getElementById("link-bar-four") as HTMLElement;
                                    if (bar) bar.style.width = "1.25rem";
                                }}>
                                <div className="bg-indigo-500 w-5 h-0.5" id="link-bar-four" style={{
                                    transition: "width 1s"
                                }}></div>Get started
                            </span>
                        </Link></p>
                </div>

                <div className="w-full lg:w-1/2" data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <illustrations.Programming className="hidden md:block transition duration-1000 ease-in-out transform hover:scale-105 w-full h-full" />
                </div>
            </PageSection>

            <PageSection className="gap-x-10" id="updates" padding>
                <div className="w-1/2 flex flex-row justify-center content-center items-center" data-aos="fade-left" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <illustrations.Announcements className="hidden md:block bg-transparent w-full h-full transition duration-1000 ease-in-out transform hover:scale-105 " />
                </div>

                <div className="flex flex-col gap-y-4 lg:w-2/5" data-aos="fade-left" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <h2 className="md:px-24 lg:px-0 text-6xl font-black leading-10 tracking-tighter leading-extratight text-gray-900 dark:text-mtxWhite">Keeping you up to date all in <span className="text-indigo-500">one</span> place.</h2>
                    <p className="md:px-24 lg:px-0 dark:text-mtxWhite">Server members can often feel overwhelmed by servers with several announcement/update-purposed channels scattered all over the place. That&apos;s why we&apos;ve decided to create a dedicated channel category and in-website blog to neatly organize the important updates in once place.
                        <br />
                        <br />
                        <Link href="/invite/discord" passHref={true}>
                            <span className="hover:brightness-75 text-indigo-500 text-sm flex flex-row items-center gap-x-2 w-48"
                                onMouseOver={(): void => {
                                    const bar: HTMLElement = document.getElementById("link-bar-five") as HTMLElement;
                                    if (bar) bar.style.width = "1.75rem";
                                }}

                                onMouseLeave={(): void => {
                                    const bar: HTMLElement = document.getElementById("link-bar-five") as HTMLElement;
                                    if (bar) bar.style.width = "1.25rem";
                                }}>
                                <div className="bg-indigo-500 w-5 h-0.5" id="link-bar-five" style={{
                                    transition: "width 1s"
                                }}></div>View the latest updates
                            </span>
                        </Link>
                    </p>
                </div>
            </PageSection>

            <CallToAction className="px-40 bg-gray-100 dark:bg-mtxGray" id="join">
                <h1 className="text-5xl md:text-6xl font-black leading-10 tracking-tight leading-extratight text-gray-900 dark:text-white">Ready to join the crew?</h1>
                <button className="flex flex-row gap-x-3 items-center inline-block px-8 py-4 text-xs md:text-base font-medium leading-6 text-center text-white transition bg-blue-700 rounded shadow ripple hover:shadow-lg hover:bg-blue-800 focus:outline-none font-segoe">
                    <Discord className="h-4 md:h-8" style={{ fill: "white" }} />
                    Join us on Discord
                </button>
            </CallToAction>
        </PageContainer>
    );
};

export default Home;