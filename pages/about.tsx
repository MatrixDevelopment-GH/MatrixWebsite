import { PageContainer } from "../components/layout/PageContainer";
import { PageBreak } from "../components/layout/PageBreak";
import { PageSection } from "../components/layout/PageSection";
import type { NextPage } from "next";

import metadata from "../lib/data/meta.json";

const About: NextPage = () => {
    return (
        <PageContainer metadata={metadata["about"]} nav footer>
            <PageBreak height="10" />
            <PageSection id="header">
                <div className="flex flex-col lg:flex-row justify-start items-center gap-x-20 gap-y-16 pb-10 lg:pb-0 z-10 dark:text-mtxWhite" data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <div className="w-1/2">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight pr-24 md:pr-0">The organization powering developers.</h1>
                        <p className="pt-5 pr-24 md:pr-0">{metadata["about"].description}</p>

                        <div className="flex flex-col lg:flex-row gap-y-3 gap-x-5 text-mtxGray text-base pt-10 md:pt-5 w-max">
                            <button className="tracking-tight inline-block tracking-wide px-6 py-2 text-xs leading-6 text-center text-mtxGray transition bg-white rounded-full shadow ripple hover:shadow-lg hover:bg-white-800 hover:text-mtxBlue focus:outline-none"
                                onClick={(): void => window.scrollTo({ top: document.getElementById("who-we-are") ? (document.getElementById("who-we-are") as HTMLElement).offsetTop : 0, behavior: "smooth" })}
                            >
                                Learn more
                            </button>
                        </div>
                    </div>
                </div>
            </PageSection>

            <PageSection className="px-10 bg-gray-100 dark:bg-mtxGray" id="who-we-are">
                <div className="flex flex-col md:flex-row justify-start px-20 gap-y-5" data-aos="fade-left" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <h2 className="text-mtxGray dark:text-white text-5xl font-black tracking-tighter md:w-1/2">Matrix Development - as a community and <span className="text-indigo-500">organization</span></h2>
                    <div className="flex flex-col flex-wrap gap-y-10 md:w-1/2">
                        <p className="dark:text-white">
                            Matrix Development is a development group. We&apos;re a group that develops things. These things can range from Discord bots to video games on different platforms. We&apos;re a development group striving to become one of the best development groups to ever exist. We are currently developing products on several platforms.
                        </p>

                        <p className="dark:text-white">
                            Our only motive is reputation. That&apos;s practically the only thing we strive for. We were founded by a group of individuals influenced by their love for programming. We chose the name Matrix Development, because it&apos;s a combination of Cryptography and Software development which is what we do and what we aim to become better at to benefit others across the globe.
                        </p>
                    </div>
                </div>
            </PageSection>
            
            <PageSection className="px-10" id="what-we-do">
                <div className="flex flex-col md:flex-row justify-start px-20 gap-y-5" data-aos="fade-left" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <h2 className="text-mtxGray dark:text-white text-5xl font-black tracking-tighter md:w-1/2">What we do as a community and <span className="text-indigo-500">organization</span></h2>
                    <div className="flex flex-col flex-wrap gap-y-10 md:w-1/2">
                        <p className="dark:text-white">
                        As a development group, we&apos;re only developing a couple Discord bots and a utility API for other Discord-based-developers to use. We plan on doing something with RPCs after our API is setup. We may expand to a completely different platform or develop something else developers can use in their programming journey. However, we&apos;re not only a development group.
                        </p>

                        <p className="dark:text-white">
                        We&apos;re also a community and as a community, we do events, we do giveaways, and we have a bunch of perks and rewards for those that participate and are active members within our discord community. We also have a bunch of features for people within our community to use.
                        </p>
                    </div>
                </div>
            </PageSection>
        </PageContainer>
    );
};

export default About;