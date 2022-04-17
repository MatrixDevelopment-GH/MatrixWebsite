import { AnimatedContainer } from "../components/layout/AnimatedContainer";
import { Icon, Link } from "../lib/next/components";
import type { NextPage } from "next";
import { PageBreak } from "../components/layout/PageBreak";
import { PageContainer } from "../components/layout/PageContainer";
import { PageSection } from "../components/layout/PageSection";

import illustrations from "../components/illustrations/exports";
import metadata from "../lib/data/meta.json";
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";

const Applications: NextPage = () => {
    return (
        <PageContainer nav footer metadata={metadata["applications"]}>
            <PageBreak height="10" />
            <PageSection className="py-20 md:py-0 px-10 md:px-20" id="header">
                <AnimatedContainer fadeDirection="right">
                    <div className="flex flex-row flex-wrap dark:text-mtxWhite items-center">
                        <div className="lg:w-1/2 pr-10">
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-10 tracking-tight lg:tracking-tighter">The <span className="hover:brightness-50" style={{
                                backgroundImage: "linear-gradient(90deg, rgba(154,19,112,1) 0%, rgba(182,87,169,1) 43%, rgba(24,175,242,1) 100%)",
                                backgroundClip: "text",
                                color: "transparent",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent"
                            }}>staff</span> powering the <span className="hover:brightness-50" style={{
                                backgroundImage: "linear-gradient(90deg, rgba(154,19,112,1) 0%, rgba(182,87,169,1) 43%, rgba(24,175,242,1) 100%)",
                                backgroundClip: "text",
                                color: "transparent",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent"
                            }}>community.</span></h1>
                            <p className="pt-5">{metadata["applications"].description}</p>

                            <div className="flex flex-col lg:flex-row gap-y-3 gap-x-5 text-mtxGray text-base pt-10 md:pt-5 w-max">
                                <button className="inline-block px-6 py-2 text-xs leading-6 text-center text-mtxGray transition bg-white rounded-full shadow ripple hover:shadow-lg hover:bg-white-800 hover:text-mtxBlue focus:outline-none"
                                    onClick={(): void => window.scrollTo({ top: document.getElementById("intro") ? (document.getElementById("intro") as HTMLElement).offsetTop : 0, behavior: "smooth" })}
                                >
                                    Learn more
                                </button>
                            </div>
                        </div>

                        <illustrations.Applications className="w-0 lg:w-1/2 h-full" />
                    </div>
                </AnimatedContainer>
            </PageSection>

            <div className="flex flex-col gap-y-5 dark:text-mtxWhite h-max text-center py-40 px-10 md:px-20 bg-gray-100 dark:bg-mtxDarkGray" id="intro" data-aos="fade-up" data-aos-duration="1000">
                <h1 className="text-4xl md:text-5xl font-black tracking-tighter w-full">The ultimate workspace experience.</h1>
                <p className="w-full">Being part of our awesome staff team here at Matrix Development doesn&apos;t just mean you gain higher roles. Staff here at Matrix also learn essential communications skills with both other staff members and server members, while establishing strong relationships with others creating memories they will cherish, learn to participate in a teamwork environment with other staff members of the same department, and much more.</p>
                <span className="flex flex-row gap-x-1 justify-center items-center mx-auto text-indigo-500 cursor-pointer hover:text-indigo-600" onClick={(): void => window.scrollTo({ top: document.getElementById("departments") ? (document.getElementById("departments") as HTMLElement).offsetTop : 0, behavior: "smooth" })}>View departments <Icon icon={faArrowDown} className="h-4" /></span>
            </div>

            <div className="flex flex-col md:flex-row justify-center items-center h-max gap-x-5 gap-y-5 py-20" id="departments" data-aos="fade-up" data-aos-duration="1000">
                <div className="px-5 md:px-0 md:w-1/3 flex flex-col gap-y-5">
                    <div className="flex flex-col justify-center items-center rounded-xl bg-gray-100 transition duration-1000 ease-in-out transform hover:-translate-y-4 cursor-pointer">
                        <div className="flex flex-col py-10 gap-y-3 justify-center items-center">
                            <h1 className="font-bold text-2xl tracking-tight hover:underline">Management</h1>
                            <Link href="/applications/management">
                                <button className="w-max px-6 py-2 text-xs text-mtxWhite leading-6 text-center text-mtxGray transition bg-gray-800 rounded-full shadow ripple hover:shadow-lg hover:bg-gray-700 focus:outline-none">
                                    Apply Now
                                </button>
                            </Link>
                        </div>
                        <p className="px-10 pb-10">{metadata["management"].description}</p>
                    </div>

                    <div className="flex flex-col justify-center items-center rounded-xl bg-gray-100 transition duration-1000 ease-in-out transform hover:-translate-y-4 cursor-pointer">
                        <div className="flex flex-col py-10 gap-y-3 justify-center items-center">
                            <h1 className="font-bold text-2xl tracking-tight hover:underline">Moderation</h1>
                            <Link href="/applications/moderation">
                                <button className="w-max px-6 py-2 text-xs text-mtxWhite leading-6 text-center text-mtxGray transition bg-gray-800 rounded-full shadow ripple hover:shadow-lg hover:bg-gray-700 focus:outline-none">
                                    Apply Now
                                </button>
                            </Link>
                        </div>
                        <p className="px-10 pb-10">{metadata["moderation"].description}</p>
                    </div>

                    <div className="flex flex-col justify-center items-center rounded-xl bg-gray-100 transition duration-1000 ease-in-out transform hover:-translate-y-4 cursor-pointer">
                        <div className="flex flex-col py-10 gap-y-3 justify-center items-center">
                            <h1 className="font-bold text-2xl tracking-tight hover:underline">Marketing</h1>
                            <Link href="/applications/marketing">
                                <button className="w-max px-6 py-2 text-xs text-mtxWhite leading-6 text-center text-mtxGray transition bg-gray-800 rounded-full shadow ripple hover:shadow-lg hover:bg-gray-700 focus:outline-none">
                                    Apply Now
                                </button>
                            </Link>
                        </div>
                        <p className="px-10 pb-10">{metadata["marketing"].description}</p>
                    </div>
                </div>

                <div className="px-5 md:px-0 md:w-1/3 flex flex-col gap-y-5 md:pt-48">
                    <div className="flex flex-col justify-center items-center rounded-xl bg-gray-100 transition duration-1000 ease-in-out transform hover:-translate-y-4 cursor-pointer">
                        <div className="flex flex-col py-10 gap-y-3 justify-center items-center">
                            <h1 className="font-bold text-2xl tracking-tight hover:underline">Development</h1>
                            <Link href="/applications/development">
                                <button className="w-max px-6 py-2 text-xs text-mtxWhite leading-6 text-center text-mtxGray transition bg-gray-800 rounded-full shadow ripple hover:shadow-lg hover:bg-gray-700 focus:outline-none">
                                    Apply Now
                                </button>
                            </Link>
                        </div>
                        <p className="px-10 pb-10">{metadata["development"].description}</p>
                    </div>

                    <div className="flex flex-col justify-center items-center rounded-xl bg-gray-100 transition duration-1000 ease-in-out transform hover:-translate-y-4 cursor-pointer">
                        <div className="flex flex-col py-10 gap-y-3 justify-center items-center">
                            <h1 className="font-bold text-2xl tracking-tight hover:underline">Support</h1>
                            <Link href="/applications/support">
                                <button className="w-max px-6 py-2 text-xs text-mtxWhite leading-6 text-center text-mtxGray transition bg-gray-800 rounded-full shadow ripple hover:shadow-lg hover:bg-gray-700 focus:outline-none">
                                    Apply Now
                                </button>
                            </Link>
                        </div>
                        <p className="px-10 pb-10">{metadata["support"].description}</p>
                    </div>

                    <div className="flex flex-col justify-center items-center rounded-xl bg-gray-100 transition duration-1000 ease-in-out transform hover:-translate-y-4 cursor-pointer">
                        <div className="flex flex-col py-10 gap-y-3 justify-center items-center">
                            <h1 className="font-bold text-2xl tracking-tight hover:underline">Public</h1>
                            <Link href="/applications/public">
                                <button className="w-max px-6 py-2 text-xs text-mtxWhite leading-6 text-center text-mtxGray transition bg-gray-800 rounded-full shadow ripple hover:shadow-lg hover:bg-gray-700 focus:outline-none">
                                    Apply Now
                                </button>
                            </Link>
                        </div>
                        <p className="px-10 pb-10">{metadata["public"].description}</p>
                    </div>
                </div>
            </div>
        </PageContainer>
    );
};

export default Applications;