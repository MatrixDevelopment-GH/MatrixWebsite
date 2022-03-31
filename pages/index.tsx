import { Discord } from "../components/icons/Discord";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Icon, Link } from "../lib/next/components";
import type { NextPage } from "next";
import { PageContainer } from "../components/layout/PageContainer";
import type { Response as APIResponse } from "../types/api";

import illustrations from "../components/illustrations/exports";
import metadata from "../lib/data/meta.json";
import { faSmile, faUserFriends, faWrench } from "@fortawesome/free-solid-svg-icons";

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
            <div className="min-h-screen w-full flex flex-col justify-center items-center content-center" id="header">
                <div className="h-10"></div>
                <div className="container max-w-lg px-4 py-32 mx-auto my-auto text-left md:max-w-none md:text-center" data-aos="fade-up" data-aos-duration="1000">
                    <h1 className="w-full text-5xl font-black leading-10 tracking-tight lg:tracking-tighter text-left text-gray-900 md:text-center sm:leading-none md:text-6xl lg:text-7xl flex flex-col gap-y-2 md:gap-y-0">
                        <span className="inline md:block">Enter the reality of the <span style={{
                            backgroundImage: "linear-gradient(90deg, rgba(154,19,112,1) 0%, rgba(182,87,169,1) 43%, rgba(24,175,242,1) 100%)",
                            backgroundClip: "text",
                            color: "transparent",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent"
                        }}>Matrix.</span></span>{" "}
                    </h1>
                    <div className="mx-auto mt-5 text-white md:mt-12 md:max-w-xl md:text-center lg:text-lg text-gray-700">
                        Welcome to the homepage of the aspiring organization with big ideas. A passionate, engaging community. The next generation of developers.
                    </div>
                    <div className="flex flex-col md:flex-row justify-center items-center content-center gap-x-5 gap-y-5 mt-12 text-center">
                        <span className="relative inline-flex w-full md:w-auto">
                            <Link href="/invite/discord" passHref>
                                <a
                                    href="#_"
                                    type="button"
                                    className="drop-shadow-2xl inline-flex items-center justify-center w-full px-8 py-4 text-base font-bold leading-6 text-white bg-indigo-600 border border-transparent rounded-lg md:w-auto hover:bg-indigo-500 transition duration-500 ease-in-out transform hover:-translate-y-1"
                                >
                                    Join Us
                                </a>
                            </Link>
                        </span>
                        <span className="relative inline-flex w-full md:w-auto">
                            <a
                                href="#_"
                                type="button"
                                className="drop-shadow-2xl inline-flex items-center justify-center w-full px-8 py-4 text-base font-bold leading-6 text-mtxGray bg-white border border-transparent rounded-lg md:w-auto hover:bg-gray-200 transition duration-500 ease-in-out transform hover:-translate-y-1"
                            >
                                Learn More
                            </a>
                        </span>
                    </div>
                </div>
            </div>

            <div className="min-h-screen w-full flex flex-row justify-center items-center content-center" id="introduction">
                <div className="w-1/2 h-full flex flex-col justify-start justify-items-start gap-y-8" data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <span className="bg-gray-300 text-gray-700 font-bold rounded-full px-2 py-1 ml-20 uppercase w-max text-xs hover:text-mtxBlue">Welcome to Matrix Development</span>
                    <h1 className="px-20 text-7xl font-black leading-10 tracking-tight leading-tightest lg:tracking-tighter text-left text-gray-900">
                        Powering the developers.
                    </h1>
                    <p className="px-20 text-xl text-left font-medium tracking-tight">We&apos;re a small collective of imaginative developers aiming high, inspired by our love for programming. We believe in assisting the growth and developers of developers all kind, new or experienced and pride ourselves on the things we can do in order to make a difference to people across the world.</p>

                    <span className="relative inline-flex w-full md:w-auto px-20">
                        <a
                            href="#_"
                            type="button"
                            className="drop-shadow-2xl inline-flex items-center justify-center w-full px-8 py-4 text-base font-bold leading-6 text-white bg-black border border-transparent rounded-lg md:w-auto hover:bg-gray-900 transition duration-500 ease-in-out transform hover:-translate-y-1"
                        >
                            Learn More
                        </a>
                    </span>
                </div>

                <div className="w-1/2 min-h-screen" style={{
                    background: "url(https://wallpaperaccess.com/full/5506731.jpg) no-repeat center fixed",
                    backgroundSize: "cover"
                }}></div>
            </div>

            <div className="min-h-screen w-full bg-gray-100 dark:bg-mtxGray py-20 lg:py-10 font-segoe" id="introduction">
                <div className="py-24 container mx-auto px-4" data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <div className="flex flex-wrap items-center">
                        <div className="w-full lg:w-1/2 mb-12 lg:mb-0">
                            <div className="max-w-md lg:mx-auto">
                                <h2 className="text-mtxGray dark:text-white text-5xl font-semibold">The <span className="text-mtxBlue dark:text-header">organization</span> creating reality as we know it.</h2>
                                <br />
                                <p className="mb-6 font-semibold text-mtxGray dark:text-white">We&apos;re a small collective of imaginative developers aiming high, inspired by our love for programming. We believe in assisting the growth and developers of developers all kind, new or experienced and pride ourselves on the things we can do in order to make a difference to people across the world.</p>
                                <ul className="text-mtxGray dark:text-mtxWhite font-bold">
                                    <li className="flex mb-4">
                                        <svg className="mr-2 w-6 h-6 text-green-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <span>A community with user-interactive features</span>
                                    </li>
                                    <li className="flex mb-4">
                                        <svg className="mr-2 w-6 h-6 text-green-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <span>Trusted, experienced server staff</span>
                                    </li>
                                    <li className="flex mb-4">
                                        <svg className="mr-2 w-6 h-6 text-green-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <span>Cheap and flexible services</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="w-full lg:w-1/2 flex flex-wrap -mx-4 font-semibold">
                            <div className="mb-8 lg:mb-0 w-full md:w-1/2 px-4">
                                <div className="mb-8 py-6 pl-6 pr-4 shadow-xl rounded-lg bg-white dark:bg-gray transition duration-500 ease-in-out transform hover:-translate-y-3">
                                    <span className="mb-4 inline-block p-3 rounded-lg bg-blue-100">
                                        <svg className="w-10 h-10 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <Icon icon={faUserFriends} />
                                        </svg>
                                    </span>
                                    <h4 className="mb-2 text-2xl font-bold font-heading">{res && res.data ? res.data["approximate_member_count"] : 2000} Members</h4>
                                    <p className="text-gray-500">A welcoming, interactive and engaging community environment with giveaways, events, self roles and much more.</p>
                                </div>

                                <div className="py-6 pl-6 pr-4 shadow-xl rounded bg-white transition duration-500 ease-in-out transform hover:-translate-y-3">
                                    <span className="mb-4 inline-block p-3 rounded-lg bg-blue-100">
                                        <svg className="w-10 h-10 text-blue-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                            <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                                        </svg>
                                    </span>
                                    <h4 className="mb-2 text-2xl font-bold font-heading">Extensive Products</h4>
                                    <p className="text-gray-500">We&apos;ve created several Discord bots for our members to use for free ranging from music to server management.</p>
                                </div>
                            </div>

                            <div className="w-full md:w-1/2 lg:mt-20 px-4">
                                <div className="mb-8 py-6 pl-6 pr-4 shadow-xl rounded-lg bg-white transition duration-500 ease-in-out transform hover:-translate-y-3">
                                    <span className="mb-4 inline-block p-3 rounded bg-blue-100">
                                        <svg className="w-10 h-10 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <Icon icon={faWrench} />
                                        </svg>
                                    </span>
                                    <h4 className="mb-2 text-2xl font-bold font-heading">Various Services</h4>
                                    <p className="text-gray-500">We offer services regarding front/backend, API&apos;s (web development) and Discord bot development.</p>
                                </div>

                                <div className="py-6 pl-6 pr-4 shadow-xl rounded-lg bg-white transition duration-500 ease-in-out transform hover:-translate-y-3">
                                    <span className="mb-4 inline-block p-3 rounded bg-blue-100">
                                        <svg className="w-10 h-10 text-blue-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                            <Icon icon={faSmile} />
                                        </svg>
                                    </span>
                                    <h4 className="mb-2 text-2xl font-bold font-heading">{res && res.data ? res.data["emojis"].length : 141} Emojis</h4>
                                    <p className="text-gray-500">Stand out among the crowd with the wide variety of awesome, shiny emojis for you to use to express yourself!</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="min-h-screen w-full bg-mtxWhite dark:bg-mtxGray flex flex-row justify-center items-center content-center px-8 py-20 lg:py-10 md:px-10 gap-y-16 flex-wrap font-segoe" id="hangout">
                <div className="w-1/2 flex flex-row justify-center content-center items-center" data-aos="fade-left" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <illustrations.Hangout className="hidden md:block bg-transparent w-full h-full" />
                </div>

                <div className="flex flex-col gap-y-4 lg:w-2/5 font-segoe" data-aos="fade-left" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <h2 className="text-mtxGray dark:text-white text-5xl font-semibold">Your <span className="text-mtxBlue dark:text-header">ultimate</span> Discord chillzone.</h2>
                    <p className="font-extrabold dark:text-white">We believe that inclusion of all people is a must. That&apos;s why Matrix Development has decided to become not just an organization specific to developers, but to any ordinary Discord user. We&apos;ve created a welcoming, interactive and engaging community environment with giveaways, events, self roles and much more. So what are you waiting for? Come on in!
                        <br />
                        <br />
                        <Link href="/invite/discord" passHref={true}>
                            <span className="hover:brightness-75 text-mtxBlue dark:text-mtxWhite text-sm flex flex-row items-center gap-x-2 w-44"
                                onMouseOver={(): void => {
                                    const bar: HTMLElement = document.getElementById("link-bar-three") as HTMLElement;
                                    if (bar) bar.style.width = "1.75rem";
                                }}

                                onMouseLeave={(): void => {
                                    const bar: HTMLElement = document.getElementById("link-bar-three") as HTMLElement;
                                    if (bar) bar.style.width = "1.25rem";
                                }}>
                                <div className="bg-mtxBlue dark:bg-mtxWhite w-5 h-0.5" id="link-bar-three" style={{
                                    transition: "width 1s"
                                }}></div>Join the community
                            </span>
                        </Link>
                    </p>
                </div>
            </div>

            <div className="min-h-screen w-full bg-gray-100 dark:bg-mtxGray flex flex-row justify-center items-center content-center px-8 py-20 lg:py-10 md:px-10 gap-x-16 gap-y-16 flex-wrap font-segoe" id="developers">
                <div className="flex flex-col gap-y-4 lg:w-2/5 font-segoe justify-center items-center content-center" data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <h2 className="text-mtxGray dark:text-white text-5xl font-semibold">Providing the <span className="text-mtxBlue dark:text-header">support</span> developers need.</h2>
                    <p className="font-extrabold dark:text-white">Are you a developer needing help with those ambitious projects, school assignments or simply want to learn more? We&apos;ve got you covered with dedicated programming support channel consisting of several text channels covering an extensive variation of programming/scripting languages.
                        <br />
                        <br />
                        <Link href="/invite/discord" passHref={true}>
                            <span className="hover:brightness-75 text-mtxBlue dark:text-white text-sm flex flex-row items-center gap-x-2 w-44"
                                onMouseOver={(): void => {
                                    const bar: HTMLElement = document.getElementById("link-bar-four") as HTMLElement;
                                    if (bar) bar.style.width = "1.75rem";
                                }}

                                onMouseLeave={(): void => {
                                    const bar: HTMLElement = document.getElementById("link-bar-four") as HTMLElement;
                                    if (bar) bar.style.width = "1.25rem";
                                }}>
                                <div className="bg-mtxBlue dark:bg-mtxWhite w-5 h-0.5" id="link-bar-four" style={{
                                    transition: "width 1s"
                                }}></div>Get started
                            </span>
                        </Link></p>
                </div>

                <div className="w-full lg:w-1/2" data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <illustrations.Programming className="hidden md:block transition duration-1000 ease-in-out transform hover:scale-105 w-full h-full" />
                </div>
            </div>

            <div className="min-h-screen w-full bg-mtxWhite dark:bg-mtxGray flex flex-row justify-center items-center content-center px-8 py-20 lg:py-10 md:px-10 gap-x-16 gap-y-16 flex-wrap font-segoe" id="updates">
                <div className="w-1/2 flex flex-row justify-center content-center items-center" data-aos="fade-left" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <illustrations.Announcements className="hidden md:block bg-transparent w-full h-full transition duration-1000 ease-in-out transform hover:scale-105 " />
                </div>

                <div className="flex flex-col gap-y-4 lg:w-2/5 font-segoe" data-aos="fade-left" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <h2 className="text-mtxGray dark:text-white text-5xl font-semibold">Keeping you up to date all in <span className="text-mtxBlue dark:text-header">one</span> place.</h2>
                    <p className="font-extrabold dark:text-white">Server members can often feel overwhelmed by servers with several announcement/update-purposed channels scattered all over the place. That&apos;s why we&apos;ve decided to create a dedicated channel category and in-website blog to neatly organize the important updates in once place.
                        <br />
                        <br />
                        <Link href="/invite/discord" passHref={true}>
                            <span className="hover:brightness-75 text-mtxBlue dark:text-white text-sm flex flex-row items-center gap-x-2 w-48"
                                onMouseOver={(): void => {
                                    const bar: HTMLElement = document.getElementById("link-bar-five") as HTMLElement;
                                    if (bar) bar.style.width = "1.75rem";
                                }}

                                onMouseLeave={(): void => {
                                    const bar: HTMLElement = document.getElementById("link-bar-five") as HTMLElement;
                                    if (bar) bar.style.width = "1.25rem";
                                }}>
                                <div className="bg-mtxBlue dark:bg-white w-5 h-0.5" id="link-bar-five" style={{
                                    transition: "width 1s"
                                }}></div>View the latest updates
                            </span>
                        </Link>
                    </p>
                </div>
            </div>

            <div className="text-center h-96 w-full bg-mtxWhite dark:bg-mtxGray flex flex-col gap-y-8 justify-center items-center content-center flex-wrap font-segoe" id="join" data-aos="fade-up" data-aos-duration="1000">
                <h1 className="text-3xl lg:text-5xl font-semibold px-5 dark:text-white">Ready to join the crew?</h1>
                <button className="flex flex-row gap-x-3 items-center inline-block px-8 py-4 text-base font-medium leading-6 text-center text-white transition bg-blue-700 rounded shadow ripple hover:shadow-lg hover:bg-blue-800 focus:outline-none font-segoe">
                    <Discord className="h-8" style={{ fill: "white" }} />
                    Join us on Discord
                </button>
            </div>
        </PageContainer>
    );
};

export default Home;