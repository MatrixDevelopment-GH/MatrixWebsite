import { AnimatedContainer } from "../components/layout/AnimatedContainer";
import { CallToAction } from "../components/layout/CallToAction";
import type { NextPage } from "next";
import { PageBreak } from "../components/layout/PageBreak";
import { PageContainer } from "../components/layout/PageContainer";
import { PageSection } from "../components/layout/PageSection";

import metadata from "../lib/data/meta.json";

const Applications: NextPage = () => {
    return (
        <PageContainer nav footer metadata={metadata["applications"]}>
            <PageBreak height="10" />
            <PageSection className="py-20 md:py-0 px-20" id="header">
                <AnimatedContainer fadeDirection="right">
                    <div className="flex flex-row flex-wrap dark:text-mtxWhite">
                        <div className="lg:w-1/2">
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-10 tracking-tight lg:tracking-tighter">The staff powering the community.</h1>
                            <p className="pt-5">{metadata["applications"].description}</p>

                            <div className="flex flex-col lg:flex-row gap-y-3 gap-x-5 text-mtxGray text-base pt-10 md:pt-5 w-max">
                                <button className="inline-block px-6 py-2 text-xs leading-6 text-center text-mtxGray transition bg-white rounded-full shadow ripple hover:shadow-lg hover:bg-white-800 hover:text-mtxBlue focus:outline-none"
                                    onClick={(): void => window.scrollTo({ top: document.getElementById("intro") ? (document.getElementById("intro") as HTMLElement).offsetTop : 0, behavior: "smooth" })}
                                >
                                    Learn more
                                </button>
                            </div>
                        </div>
                    </div>
                </AnimatedContainer>
            </PageSection>

            <div className="flex flex-col gap-y-5 dark:text-mtxWhite h-96 text-center py-20 px-10 md:px-20" id="intro">
                <h1 className="text-4xl md:text-5xl font-black tracking-tighter w-full">The ultimate workspace experience.</h1>
                <p className="w-full">Being part of our awesome staff team here at Matrix Development doesn&apos;t just mean you gain higher roles. Staff here at Matrix also learn essential communications skills with both other staff members and server members, while establishing strong relationships with others creating memories they will cherish, learn to participate in a teamwork environment with other staff members of the same department, and much more.</p>
            </div>
        </PageContainer>
    );
};

export default Applications;