import { AnimatedContainer } from "../components/layout/containers/AnimatedContainer";
import { Icon, Link } from "../components/layout/Next";
import type { NextPage } from "next";
import { PageBreak } from "../components/utils/PageBreak";
import { PageContainer } from "../components/layout/containers/PageContainer";
import { PageSection } from "../components/layout/sections/PageSection";

import illustrations from "../components/illustrations/exports";
import metadata from "../lib/data/meta.json";
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";

const Applications: NextPage = (): JSX.Element => {
    return (
        <PageContainer nav footer metadata={metadata["applications"]}>
            <PageBreak height="10" />
            <PageSection className="py-20 md:py-0 px-10 md:px-20" id="header">
                <div
                    className="flex flex-row flex-wrap dark:text-mtxWhite items-center overflow-hidden"
                    data-aos="fade-up"
                    data-aos-duration="1000">
                    <div className="lg:w-1/2 pr-10">
                        <div className="text-4xl md:text-6xl lg:text-6xl font-black leading-10 tracking-tighter lg:tracking-tighter">
                            The <span className="text-indigo-500">staff</span>{" "}
                            powering the community.
                        </div>
                        <p className="py-5">
                            {metadata["applications"].description}
                        </p>

                        <div className="flex flex-col lg:flex-row gap-y-3 gap-x-5 text-base w-max">
                            <a
                                onClick={(): void =>
                                    window.scrollTo({
                                        top: document.getElementById("intro")
                                            ? (
                                                  document.getElementById(
                                                      "intro"
                                                  ) as HTMLElement
                                              ).offsetTop
                                            : 0,
                                        behavior: "smooth"
                                    })
                                }
                                type="button"
                                className="cursor-pointer inline-flex items-center justify-center w-auto px-8 py-4 text-sm font-bold leading-6 text-white bg-indigo-600 border border-transparent rounded-lg md:w-auto hover:bg-indigo-500 transition duration-500 ease-in-out transform hover:-translate-y-1 focus-none">
                                Learn More
                            </a>
                        </div>
                    </div>

                    <illustrations.Applications className="w-0 lg:w-1/2 h-full" />
                </div>
            </PageSection>

            <div
                className="flex flex-col gap-y-5 dark:text-mtxWhite h-max text-center py-40 px-10 md:px-20 bg-gray-100 dark:bg-mtxDarkGray"
                id="intro"
                data-aos="fade-up"
                data-aos-duration="1000">
                <h1 className="text-4xl md:text-5xl font-black tracking-tighter w-full">
                    The ultimate workspace experience.
                </h1>
                <p className="w-full">
                    Being part of our awesome staff team here at Matrix
                    Development doesn&apos;t just mean you gain higher roles.
                    Staff here at Matrix also learn essential communications
                    skills with both other staff members and server members,
                    while establishing strong relationships with others creating
                    memories they will cherish, learn to participate in a
                    teamwork environment with other staff members of the same
                    department, and much more.
                </p>
                <span
                    className="flex flex-row gap-x-1 justify-center items-center mx-auto text-indigo-500 cursor-pointer hover:text-indigo-600"
                    onClick={(): void =>
                        window.scrollTo({
                            top: document.getElementById("departments")
                                ? (
                                      document.getElementById(
                                          "departments"
                                      ) as HTMLElement
                                  ).offsetTop
                                : 0,
                            behavior: "smooth"
                        })
                    }>
                    View departments <Icon icon={faArrowDown} className="h-4" />
                </span>
            </div>

            <div
                className="flex flex-col md:flex-row justify-center items-center h-max gap-x-5 gap-y-5 pb-20"
                id="departments"
                data-aos="fade-up"
                data-aos-duration="1000">
                <div className="px-5 md:px-0 md:w-1/3 flex flex-col gap-y-5">
                    <div className="flex flex-col justify-center items-center rounded-xl bg-gray-100 transition duration-1000 ease-in-out transform hover:-translate-y-4 cursor-pointer">
                        <div className="flex flex-col py-10 gap-y-3 justify-center items-center">
                            <h1 className="font-bold text-2xl tracking-tight hover:underline">
                                Moderation
                            </h1>
                            <Link href="/applications/moderation">
                                <button className="w-max px-6 py-2 text-xs text-mtxWhite leading-6 text-center transition bg-gray-800 rounded-full shadow ripple hover:shadow-lg hover:bg-gray-700 focus:outline-none">
                                    Apply Now
                                </button>
                            </Link>
                        </div>
                        <p className="px-10 pb-10">
                            {metadata["moderation"].description}
                        </p>
                    </div>

                    <div className="flex flex-col justify-center items-center rounded-xl bg-gray-100 transition duration-1000 ease-in-out transform hover:-translate-y-4 cursor-pointer">
                        <div className="flex flex-col py-10 gap-y-3 justify-center items-center">
                            <h1 className="font-bold text-2xl tracking-tight hover:underline">
                                Marketing
                            </h1>
                            <Link href="/applications/marketing">
                                <button className="w-max px-6 py-2 text-xs text-mtxWhite leading-6 text-center transition bg-gray-800 rounded-full shadow ripple hover:shadow-lg hover:bg-gray-700 focus:outline-none">
                                    Apply Now
                                </button>
                            </Link>
                        </div>
                        <p className="px-10 pb-10">
                            {metadata["marketing"].description}
                        </p>
                    </div>
                </div>

                <div className="px-5 md:px-0 md:w-1/3 flex flex-col gap-y-5 md:pt-48">
                    <div className="flex flex-col justify-center items-center rounded-xl bg-gray-100 transition duration-1000 ease-in-out transform hover:-translate-y-4 cursor-pointer">
                        <div className="flex flex-col py-10 gap-y-3 justify-center items-center">
                            <h1 className="font-bold text-2xl tracking-tight hover:underline">
                                Development
                            </h1>
                            <Link href="/applications/development">
                                <button className="w-max px-6 py-2 text-xs text-mtxWhite leading-6 text-center transition bg-gray-800 rounded-full shadow ripple hover:shadow-lg hover:bg-gray-700 focus:outline-none">
                                    Apply Now
                                </button>
                            </Link>
                        </div>
                        <p className="px-10 pb-10">
                            {metadata["development"].description}
                        </p>
                    </div>

                    <div className="flex flex-col justify-center items-center rounded-xl bg-gray-100 transition duration-1000 ease-in-out transform hover:-translate-y-4 cursor-pointer">
                        <div className="flex flex-col py-10 gap-y-3 justify-center items-center">
                            <h1 className="font-bold text-2xl tracking-tight hover:underline">
                                Support
                            </h1>
                            <Link href="/applications/support">
                                <button className="w-max px-6 py-2 text-xs text-mtxWhite leading-6 text-center transition bg-gray-800 rounded-full shadow ripple hover:shadow-lg hover:bg-gray-700 focus:outline-none">
                                    Apply Now
                                </button>
                            </Link>
                        </div>
                        <p className="px-10 pb-10">
                            {metadata["support"].description}
                        </p>
                    </div>

                    <div className="flex flex-col justify-center items-center rounded-xl bg-gray-100 transition duration-1000 ease-in-out transform hover:-translate-y-4 cursor-pointer">
                        <div className="flex flex-col py-10 gap-y-3 justify-center items-center">
                            <h1 className="font-bold text-2xl tracking-tight hover:underline">
                                Public
                            </h1>
                            <Link href="/applications/public">
                                <button className="w-max px-6 py-2 text-xs text-mtxWhite leading-6 text-center transition bg-gray-800 rounded-full shadow ripple hover:shadow-lg hover:bg-gray-700 focus:outline-none">
                                    Apply Now
                                </button>
                            </Link>
                        </div>
                        <p className="px-10 pb-10">
                            {metadata["public"].description}
                        </p>
                    </div>
                </div>
            </div>
        </PageContainer>
    );
};

export default Applications;
