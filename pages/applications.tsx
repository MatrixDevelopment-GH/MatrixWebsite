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
    const applyLinks = [
        {
            title: "Moderation",
            url: "/applications/moderation",
            description: metadata["moderation"].description,
            id: 1
        },
        {
            title: "Marketing",
            url: "/applications/marketing",
            description: metadata["marketing"].description,
            id: 2
        },
        {
            title: "Development",
            url: "/applications/development",
            description: metadata["development"].description,
            id: 3
        },
        {
            title: "Support",
            url: "/applications/support",
            description: metadata["support"].description,
            id: 4
        },
        {
            title: "Public",
            url: "/applications/public",
            description: metadata["public"].description,
            id: 5
        }
    ];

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
                className="max-w-7xl my-10 sm:px-10 mx-auto px-8 2xl:px-0 justify-center items-center"
                id="departments"
                data-aos="fade-up"
                data-aos-duration="1000">
                <div className="flex flex-wrap gap-7 ">
                    {applyLinks.map((links) => (
                        <div
                            className="grow justify-center p-8 sm:w-[360px] 
                        items-center rounded-xl bg-gray-100 transition 
                        duration-300 ease-in-out transform md:hover:-translate-y-4 
                        cursor-pointer"
                            key={links.id}>
                            <div className="mx-auto text-center">
                                <h1 className="w-fit font-bold text-2xl tracking-tight hover:underline">
                                    {links.title}
                                </h1>
                                <Link href={links.url}>
                                    <button className="w-fit px-6 py-2 my-3 text-xs text-mtxWhite leading-6 text-center transition bg-gray-800 rounded-full shadow ripple hover:shadow-lg hover:bg-gray-700 focus:outline-none">
                                        Apply Now
                                    </button>
                                </Link>
                            </div>
                            <p className="pb-10">{links.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </PageContainer>
    );
};

export default Applications;
