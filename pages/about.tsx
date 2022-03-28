import { Image, Link } from "../lib/next/components";
import { PageContainer } from "../components/layout/PageContainer";
import type { NextPage } from "next";

import { meta } from "../lib/constants";
import illustrations from "../components/illustrations/exports";
import metadata from "../lib/data/meta.json";

const About: NextPage = () => {
    return (
        <PageContainer metadata={metadata["about"]} nav footer>
            <div className="min-h-screen w-full font-segoe flex justify-center items-center" id="header">
                <div className="flex flex-col lg:flex-row justify-center items-center gap-x-20 gap-y-10 pb-10 lg:pb-0 z-10" data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <div className="px-5 md:px-16 lg:px-20 text-mtxGray dark:text-white w-full pt-40 lg:pt-0">
                        <h1 className="text-4xl md:text-5xl font-semibold">The organization powering developers.</h1>
                        <p className="pt-5 font-semibold">{metadata["about"].description}</p>

                        <div className="flex flex-col lg:flex-row gap-y-3 gap-x-5 text-mtxGray text-base pt-10 md:pt-5 w-max">
                            <button className="inline-block tracking-wide px-6 py-2 text-xs leading-6 text-center text-mtxGray font-extrabold transition bg-white rounded-full shadow ripple hover:shadow-lg hover:bg-white-800 hover:text-mtxBlue focus:outline-none"
                                onClick={(): void => window.scrollTo({ top: document.getElementById("who-we-are") ? (document.getElementById("who-we-are") as HTMLElement).offsetTop : 0, behavior: "smooth" })}
                            >
                                Learn more
                            </button>
                        </div>
                    </div>
                </div>

                <illustrations.Header className="absolute flex justify-center items-center overflow-hidden w-full h-full z-9" />
            </div>

            <div className="min-h-screen w-full bg-mtxWhite dark:bg-mtxGray flex flex-row justify-center items-center content-center px-8 py-20 lg:py-10 md:px-10 gap-y-16 font-segoe gap-x-10" id="who-we-are">
                <div className="flex justify-center items-center ml-10" data-aos="fade-left" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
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
        </PageContainer>
    );
};

export default About;