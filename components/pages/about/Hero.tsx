import { PageSection } from "../../layout/sections/PageSection";
import illustrations from "../../illustrations/exports";

import metadata from "../../../lib/data/meta.json";

export const Hero = () => (
    <PageSection
        className="py-20 md:py-0 px-10 md:px-20 overflow-hidden"
        id="header">
        <div
            className="flex flex-row dark:text-mtxWhite items-center overflow-hidden"
            data-aos="fade-up"
            data-aos-duration="1000">
            <div className="w-max lg:w-1/2 h-full pr-10">
                <div className="text-4xl md:text-6xl lg:text-6xl font-black leading-10 tracking-tighter lg:tracking-tighter">
                    The <span className="text-indigo-500">organization</span>{" "}
                    and community.
                </div>
                <div className="py-5 leading-6">
                    {metadata["about"].description}
                </div>

                <div className="flex flex-col lg:flex-row gap-y-3 gap-x-5 text-base w-max">
                    <a
                        onClick={(): void =>
                            window.scrollTo({
                                top: document.getElementById("who-we-are")
                                    ? (
                                          document.getElementById(
                                              "who-we-are"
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

            <illustrations.About className="w-0 lg:w-1/2 h-full" />
        </div>
    </PageSection>
);
