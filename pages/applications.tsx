import { Link } from "../components/layout/Next";
import type { NextPage } from "next";
import { PageBreak } from "../components/utils/PageBreak";
import { PageContainer } from "../components/layout/containers/PageContainer";

import metadata from "../lib/data/meta.json";

import { Hero } from "../components/pages/applications/Hero";
import { Description } from "../components/pages/applications/Description";
import { meta } from "../lib/constants";

const Applications: NextPage = (): JSX.Element => {
    const applyLinks = [
        {
            title: "Admin",
            url: "/applications/admin",
            description: metadata["administration"].description,
            id: 1
        },
        {
            title: "Moderation",
            url: "/applications/moderation",
            description: metadata["moderation"].description,
            id: 2
        },
        {
            title: "Development",
            url: "/applications/development",
            description: metadata["development"].description,
            id: 3
        },
        {
            title: "Marketing",
            url: "/applications/marketing",
            description: metadata["marketing"].description,
            id: 4
        },
        {
            title: "Public Relationships",
            url: "/applications/public",
            description: metadata["public"].description,
            id: 5
        },
        {
            title: "Event Coordinator",
            url: "/applications/coordinator",
            description: metadata["event-coordination"].description,
            id: 6
        },
    ];

    return (
        <PageContainer nav footer metadata={metadata["applications"]}>
            <PageBreak height="10" />

            <Hero />
            <Description />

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
