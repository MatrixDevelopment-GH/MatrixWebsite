import { CallToAction } from "../components/layout/CallToAction";
import { Discord } from "../components/icons/Discord";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Icon, Link } from "../lib/next/components";
import type { NextPage } from "next";
import { PageBreak } from "../components/layout/PageBreak";
import { PageContainer } from "../components/layout/PageContainer";
import { PageSection } from "../components/layout/PageSection";
import type { Response as APIResponse } from "../types/api";

import { faRocket, faSmile, faStarHalfStroke, faUserFriends, faWrench } from "@fortawesome/free-solid-svg-icons";

import illustrations from "../components/illustrations/exports";
import metadata from "../lib/data/meta.json";

const Home: NextPage = () => {
    const [data, setData]: [any | null, Dispatch<SetStateAction<null | any>>] = useState(null) as [any | null, Dispatch<SetStateAction<null | any>>];

    useEffect((): void => {
        fetch("api/oauth/callback")
            .then((response): Promise<APIResponse<any>> => response.json())
            .then((value: APIResponse<any>): void => console.log(value.data))
            .catch((): void => console.log(undefined));

        fetch("api/v1/get/guild", {
            headers: {
                authorization: "jkm1p4A8C0o0apcwVw80"
            }
        })
            .then((res: Response): Promise<APIResponse<any>> => res.json())
            .then((res: APIResponse<any>): void => setData(res.data))
            .catch((): void => setData(null));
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
                    background: "url(/assets/img/EEkxT1z8FT3TkWgusOlMJFJU810UlX2c.gif)",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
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

            <PageSection className="flex flex-col bg-gray-100 dark:bg-mtxGray" id="features" padding>
                <div className="flex flex-col justify-start gap-y-5 w-full px-0 lg:px-20 pt-20" data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <h2 className="lg:px-0 text-6xl font-black leading-10 tracking-tighter leading-extratight text-gray-900 dark:text-mtxWhite">Features</h2>
                    <p className="dark:text-mtxWhite">Enjoy the following perks of being part of our awesome Discord community, and much more!</p>
                </div>

                <div className="flex flex-row flex-wrap justify-start gap-y-20 w-full px-0 lg:px-20 pb-20" data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <div className="flex flex-col gap-y-1 w-full md:w-1/2 lg:w-1/3 hover:-translate-y-2 transition duration-1000 ease-in-out pr-12">
                        <span className="mb-4 inline-block p-2 rounded-lg bg-orange-100 w-10 h-10 flex justify-center items-center">
                             <svg className="w-max h-max text-orange-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <Icon icon={faUserFriends} />
                            </svg>
                        </span>
                        <h1 className="font-black tracking-tighter text-xl text-gray-800 dark:text-mtxWhite">{data ? data["approximate_member_count"] : 2000} Members</h1>
                        <p className="text-gray-500 dark:text-mtxWhite">A welcoming, interactive and engaging community environment with giveaways, events, self roles and much more.</p>
                    </div>
                    <div className="flex flex-col gap-y-1 w-full md:w-1/2 lg:w-1/3 hover:-translate-y-2 transition duration-1000 ease-in-out pr-12">
                        <span className="mb-4 inline-block p-2 rounded-lg bg-green-100 w-10 h-10 flex justify-center items-center">
                            <svg className="w-max h-max text-green-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <Icon icon={faSmile} />
                            </svg>
                        </span>
                        <h1 className="font-black tracking-tighter text-xl text-gray-800 dark:text-mtxWhite">{data ? data["emojis"].length : 141} Emojis</h1>
                        <p className=" text-gray-500 dark:text-mtxWhite">Stand out among the crowd with the wide variety of awesome, shiny emojis for you to use to express yourself!</p>
                    </div>
                    <div className="flex flex-col gap-y-1 w-full md:w-1/2 lg:w-1/3 hover:-translate-y-2 transition duration-1000 ease-in-out pr-12">
                        <span className="mb-4 inline-block p-2 rounded-lg bg-blue-100 w-10 h-10 flex justify-center items-center">
                            <svg className="w-max h-max text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <Icon icon={faStarHalfStroke} />
                            </svg>
                        </span>
                        <h1 className="font-black tracking-tighter text-xl text-gray-800 dark:text-mtxWhite">{data ? data.roles.length : 87} Roles</h1>
                        <p className="text-gray-500 dark:text-mtxWhite">Assign yourself some shiny new roles to let us know who you are, or simply assign yourself notification roles to be notified when important updates are announced.</p>
                    </div>
                    <div className="flex flex-col gap-y-1 w-full md:w-1/2 lg:w-1/3 hover:-translate-y-2 transition duration-1000 ease-in-out pr-12">
                        <span className="mb-4 inline-block p-2 rounded-lg bg-purple-100 w-10 h-10 flex justify-center items-center">
                            <svg className="w-10 h-10 text-purple-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                            </svg>
                        </span>
                        <h1 className="font-black tracking-tighter text-xl text-gray-800 dark:text-mtxWhite">Extensive Products</h1>
                        <p className="text-gray-500 dark:text-mtxWhite">We&apos;ve created several Discord bots for our members to use for free ranging from music to server management.</p>
                    </div>
                    <div className="flex flex-col gap-y-1 w-full md:w-1/2 lg:w-1/3 hover:-translate-y-2 transition duration-1000 ease-in-out pr-12">
                        <span className="mb-4 inline-block p-2 rounded-lg bg-indigo-100 w-10 h-10 flex justify-center items-center">
                        <svg className="w-max h-max text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <Icon icon={faWrench} />
                            </svg>
                        </span>
                        <h1 className="font-black tracking-tighter text-xl text-gray-800 dark:text-mtxWhite">Various Services</h1>
                        <p className="text-gray-500 dark:text-mtxWhite">We offer services regarding front/backend, API&apos;s (web development) and Discord bot development.</p>
                    </div>
                    <div className="flex flex-col gap-y-1 w-full md:w-1/2 lg:w-1/3 hover:-translate-y-2 transition duration-1000 ease-in-out pr-12">
                        <span className="mb-4 inline-block p-2 rounded-lg bg-pink-100 w-10 h-10 flex justify-center items-center">
                            <svg className="w-max h-max text-pink-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <Icon icon={faRocket} />
                            </svg>
                        </span>
                        <h1 className="font-black tracking-tighter text-xl text-gray-800 dark:text-mtxWhite">Level {data ? data["premium_tier"] : "2"} Boosted</h1>
                        <p className="text-gray-500 dark:text-mtxWhite">Enjoy the Nitro perks of a level {data ? data["premium_tier"] : "2"} boosted Discord server, including a wider range of emojis, better audio quality and enhanced streaming quality.</p>
                    </div>
                </div>

                <PageBreak height="44" />
            </PageSection>

            <CallToAction className="px-40" id="join">
                <h1 className="text-5xl md:text-6xl font-black leading-10 tracking-tight leading-extratight text-gray-900 dark:text-white" data-aos="fade-up" data-aos-duration="1000">Ready to join the crew?</h1>
                <button className="flex flex-row gap-x-3 items-center inline-block px-8 py-4 text-xs md:text-base font-medium leading-6 text-center text-white transition bg-blue-700 rounded shadow ripple hover:shadow-lg hover:bg-blue-800 focus:outline-none font-segoe" data-aos="fade-up" data-aos-duration="1000">
                    <Discord className="h-4 md:h-8" style={{ fill: "white" }} />
                    Join us on Discord
                </button>
            </CallToAction>
        </PageContainer>
    );
};

export default Home;