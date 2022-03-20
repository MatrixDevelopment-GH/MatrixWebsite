import { MetaData } from "../components/MetaData";
import { Image, Link } from "../lib/next/components";
import { Pattern } from "../components/Pattern";
import type { NextPage } from "next";

import illustrations from "../components/illustrations/exports";
import metadata from "../lib/data/meta.json";
import { meta } from "../lib/constants";

const Home: NextPage = () => {
    return (
        <>
            <MetaData title={metadata["home"].title} description={metadata["home"].description} />

            <div id="loading-bar-container" className="h-3 absolute w-full overflow-hidden">
                <div className="w-full h-full bg-mtxGray absolute"></div>
                <div id="loading-bar" className="transition-all ease-out duration-1000 h-full relative w-0" style={{
                    background: "radial-gradient(circle, rgba(63,94,251,1) 0%, rgba(252,70,107,1) 100%)",
                    zIndex: 1
                }}></div>
            </div>

            <div id="loading-screen" className="w-full h-full fixed bg-mtxWhite">
                <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-row gap-x-5">
                    <Image src={meta.icon} alt="Matrix Development Logo" height={70} width={80} />
                    <div className="h-27 border-2 bg-white border-white"></div>
                    <span className="text-white text-xl top-1/2 self-center">Loading website...</span>
                </div>
            </div>

            <main className="bg-mtxWhite flex flex-col hover:cursor-default" id="content" style={{
                opacity: 0
            }}>
                <div className="min-h-screen" id="header">
                    <div className="absolute top-1/2 -translate-y-1/2 p-5 md:p-24 font-segoe w-1/2">
                        <h1 className="text-6xl md:text-7xl">Powering developers.</h1>
                        {/*<div className="flex flex-row items-center gap-x-5">
                            <div className="w-28 h-28" style={{ background: `url(${meta.icon}) no-repeat center`, backgroundSize: "110px 100px" }}></div>
                            <div className="flex flex-col gap-y-2">
                                <h1 className="text-mtxWhite text-4xl">Matrix Development</h1>
                                <span className="text-mtxWhite text-xl">We don&apos;t shape reality, we create it.</span>
                            </div>
                        </div>
                        </div> */}

                        <div className="flex flex-col lg:flex-row gap-y-3 text-mtxGray font-acquire text-xs pt-10 md:pt-5 w-max">
                            <div className="hover:brightness-75 flex flex-row items-center gap-x-1"
                                onClick={(): void => window.scrollTo({ top: document.getElementById("intro") ? (document.getElementById("intro") as HTMLElement).offsetTop : 0, behavior: "smooth" })}
                                onMouseOver={(): void => {
                                    const bar: HTMLElement = document.getElementById("link-bar-one") as HTMLElement;
                                    if (bar) bar.style.width = "1.25rem";
                                }}

                                onMouseLeave={(): void => {
                                    const bar: HTMLElement = document.getElementById("link-bar-one") as HTMLElement;
                                    if (bar) bar.style.width = "0.75rem";
                                }}
                            >
                                <div className="bg-mtxGray h-0.5 w-3" id="link-bar-one" style={{
                                    transition: "width 1s"
                                }}></div>Create your reality
                            </div>

                            <Link href="/discord" passHref={true}>
                                <div className="lg:absolute hover:brightness-75 lg:ml-48 flex flex-row items-center gap-x-1"
                                    onMouseOver={(): void => {
                                        const bar: HTMLElement = document.getElementById("link-bar-two") as HTMLElement;
                                        if (bar) bar.style.width = "1.25rem";
                                    }}

                                    onMouseLeave={(): void => {
                                        const bar: HTMLElement = document.getElementById("link-bar-two") as HTMLElement;
                                        if (bar) bar.style.width = "0.75rem";
                                    }}>
                                    <div className="bg-mtxGray w-3 h-0.5" id="link-bar-two" style={{
                                        transition: "width 1s"
                                    }}></div>Join Our Community
                                </div>
                            </Link>
                        </div>
                    </div>

                    <Pattern className="absolute top-1/2 -translate-y-1/2 right-24" style={{
                        height: "100%"
                    }} />
                </div>

                <div className="min-h-screen w-full bg-mtxWhite flex flex-row justify-center items-center content-center px-8 py-20 lg:py-10 md:px-10 gap-x-16 gap-y-16 flex-wrap" id="intro">
                    <div className="flex flex-col gap-y-4 lg:w-2/5 font-segoe justify-center items-center content-center" data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                        <h2 className="text-mtxGray text-5xl font-semibold">The <span className="text-mtxBlue">organization</span> creating reality as we know it.</h2>
                        <p className="font-extrabold">We&apos;re a small collective of imaginative developers aiming high, inspired by our love for programming. We believe in assisting the growth and developers of developers all kind, new or experienced and pride ourselves on the things we can do in order to make a difference to people across the world.</p>
                    </div>

                    <div className="w-full lg:w-1/2" data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                        <illustrations.Programming className="hidden md:block transition duration-1000 ease-in-out transform hover:scale-105 w-full h-full" />
                    </div>
                </div>

                <div className="min-h-screen w-full bg-mtxWhite flex flex-row justify-center items-center content-center px-8 py-20 lg:py-10 md:px-10 gap-y-16 flex-wrap" style={{ backgroundColor: "#f0efeb" }}>
                    <div className="w-1/2 flex flex-row justify-center content-center items-center" data-aos="fade-left" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                        <illustrations.Hangout className="hidden md:block bg-transparent w-full h-full" />
                    </div>

                    <div className="flex flex-col gap-y-4 lg:w-2/5 font-segoe" data-aos="fade-left" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                        <h2 className="text-mtxGray text-5xl font-semibold">Your <span className="text-mtxBlue">ultimate</span> Discord chillzone.</h2>
                        <p className="font-extrabold">We believe that inclusion of all people is a must. That&apos;s why Matrix Development has decided to become not just an organization specific to developers, but to any ordinary Discord user. We&apos;ve created a welcoming, interactive and engaging community environment with giveaways, events, self roles and much more. So what are you waiting for? Come on in!
                            <br />
                            <br />
                            <Link href="/discord" passHref={true}>
                                <span className="hover:brightness-75 text-mtxBlue text-sm flex flex-row items-center gap-x-2 w-44"
                                    onMouseOver={(): void => {
                                        const bar: HTMLElement = document.getElementById("link-bar-three") as HTMLElement;
                                        if (bar) bar.style.width = "1.75rem";
                                    }}

                                    onMouseLeave={(): void => {
                                        const bar: HTMLElement = document.getElementById("link-bar-three") as HTMLElement;
                                        if (bar) bar.style.width = "1.25rem";
                                    }}>
                                    <div className="bg-mtxBlue w-5 h-0.5" id="link-bar-three" style={{
                                        transition: "width 1s"
                                    }}></div>Join the community
                                </span>
                            </Link>
                        </p>
                    </div>
                </div>

                <div className="min-h-screen w-full bg-mtxWhite flex flex-row justify-center items-center content-center px-8 py-20 lg:py-10 md:px-10 gap-x-16 gap-y-16 flex-wrap" id="intro">
                    <div className="flex flex-col gap-y-4 lg:w-2/5 font-segoe justify-center items-center content-center" data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                        <h2 className="text-mtxGray text-5xl font-semibold">Providing the <span className="text-mtxBlue">support</span> developers need.</h2>
                        <p className="font-extrabold">Are you a developer needing help with those ambitious projects, school assignments or simply want to learn more? We&apos;ve got you covered with dedicated programming support channel consisting of several text channels covering an extensive variation of programming/scripting languages.
                        <br />
                            <br />
                            <Link href="/discord" passHref={true}>
                                <span className="hover:brightness-75 text-mtxBlue text-sm flex flex-row items-center gap-x-2 w-44"
                                    onMouseOver={(): void => {
                                        const bar: HTMLElement = document.getElementById("link-bar-four") as HTMLElement;
                                        if (bar) bar.style.width = "1.75rem";
                                    }}

                                    onMouseLeave={(): void => {
                                        const bar: HTMLElement = document.getElementById("link-bar-four") as HTMLElement;
                                        if (bar) bar.style.width = "1.25rem";
                                    }}>
                                    <div className="bg-mtxBlue w-5 h-0.5" id="link-bar-four" style={{
                                        transition: "width 1s"
                                    }}></div>Get started
                                </span>
                            </Link></p>
                    </div>

                    <div className="w-full lg:w-1/2" data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                        <illustrations.Programming className="hidden md:block transition duration-1000 ease-in-out transform hover:scale-105 w-full h-full" />
                    </div>
                </div>
            </main>
        </>
    );
};

export default Home;