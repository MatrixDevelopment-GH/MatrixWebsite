import { PageBreak } from "../../components/utils/PageBreak";
import { PageContainer } from "../../components/layout/containers/PageContainer";
import { PageSection } from "../../components/layout/sections/PageSection";
import type { NextPage } from "next";

import metadata from "../../lib/data/meta.json";

const Disclaimer: NextPage = (): JSX.Element => {
    return (
        <PageContainer metadata={metadata["disclaimer"]} nav footer>
            <PageBreak height="10" />
            <PageSection id="header">
                <div
                    className="container max-w-lg px-8 py-32 mx-auto my-auto md:max-w-none text-center"
                    data-aos="fade-up"
                    data-aos-duration="1000">
                    <h1 className="dark:text-mtxWhite w-full text-5xl font-black leading-10 tracking-tighter text-gray-900 sm:leading-none md:text-6xl lg:text-7xl flex flex-col gap-y-2 md:gap-y-0">
                        <span className="inline md:block">
                            Matrix&apos;s{" "}
                            <span
                                className="hover:brightness-50"
                                style={{
                                    backgroundImage:
                                        "linear-gradient(90deg, rgba(154,19,112,1) 0%, rgba(182,87,169,1) 43%, rgba(24,175,242,1) 100%)",
                                    backgroundClip: "text",
                                    color: "transparent",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent"
                                }}>
                                Disclaimer
                            </span>
                        </span>
                    </h1>
                    <div className="mx-auto mt-5 dark:text-mtxWhite md:mt-12 md:max-w-5xl md:text-center lg:text-lg text-gray-700">
                        The information provided by Matrix Development on
                        https://matrixdev.xyz is for general informational
                        purposes only. All information on the Site is provided
                        in good faith, however we make no representation or
                        warranty of any kind, express or implied, regarding the
                        accuracy, adequacy, validity, reliability, availability
                        or completeness of any information on the Site.
                    </div>
                    <div className="flex flex-row justify-center items-center content-center gap-x-5 gap-y-5 mt-12 text-center">
                        <span className="relative inline-flex w-auto">
                            <a
                                onClick={(): void =>
                                    window.scrollTo({
                                        top: document.getElementById("policy")
                                            ? (
                                                  document.getElementById(
                                                      "policy"
                                                  ) as HTMLElement
                                              ).offsetTop
                                            : 0,
                                        behavior: "smooth"
                                    })
                                }
                                type="button"
                                className="cursor-pointer drop-shadow-2xl inline-flex items-center justify-center w-auto px-8 py-4 text-base font-bold leading-6 text-mtxGray bg-white border border-transparent rounded-lg md:w-auto hover:bg-gray-200 transition duration-500 ease-in-out transform hover:-translate-y-1">
                                Learn More
                            </a>
                        </span>
                    </div>
                </div>
            </PageSection>

            <div className="min-h-screen w-full" id="policy">
                <p
                    className="px-14 py-32 dark:text-mtxWhite"
                    data-aos="fade-right"
                    data-aos-duration="1000"
                    data-aos-offset="200"
                    data-aos-easing="ease-in-sine">
                    Lasted updated: Friday 25th March 2022
                    <br />
                    <br />
                    <br />
                    The information provided by Matrix Development on
                    https://matrixdev.xyz is for general informational purposes
                    only. All information on the Site is provided in good faith,
                    however we make no representation or warranty of any kind,
                    express or implied, regarding the accuracy, adequacy,
                    validity, reliability, availability or completeness of any
                    information on the Site. UNDER NO CIRCUMSTANCE SHALL WE HAVE
                    ANY LIABILITY TO YOU FOR ANY LOSS OR DAMAGE OF ANY KIND
                    INCURRED AS A RESULT OF THE USE OF THE SITE OR RELIANCE ON
                    ANY INFORMATION PROVIDED ON THE SITE. YOUR USE OF THE SITE
                    AND YOUR RELIANCE ON ANY INFORMATION ON THE SITE IS SOLELY
                    AT YOUR OWN RISK.
                    <br />
                    <br />
                    EXTERNAL LINKS DISCLAIMER
                    <br />
                    <br />
                    The Site may contain (or you may be sent through the Site)
                    links to other websites or content belonging to or
                    originating from third parties or links to websites and
                    features in banners or other advertising. Such external
                    links are not investigated, monitored, or checked for
                    accuracy, adequacy, validity, reliability, availability or
                    completeness by us. WE DO NOT WARRANT, ENDORSE, GUARANTEE,
                    OR ASSUME RESPONSIBILITY FOR THE ACCURACY OR RELIABILITY OF
                    ANY INFORMATION OFFERED BY THIRD-PARTY WEBSITES LINKED
                    THROUGH THE SITE OR ANY WEBSITE OR FEATURE LINKED IN ANY
                    BANNER OR OTHER ADVERTISING. WE WILL NOT BE A PARTY TO OR IN
                    ANY WAY BE RESPONSIBLE FOR MONITORING ANY TRANSACTION
                    BETWEEN YOU AND THIRD-PARTY PROVIDERS OF PRODUCTS OR
                    SERVICES.
                    <br />
                    <br />
                    TESTIMONIALS DISCLAIMER
                    <br />
                    <br />
                    The Site may contain testimonials by users of our products
                    and/or services. These testimonials reflect the real-life
                    experiences and opinions of such users. However, the
                    experiences are personal to those particular users, and may
                    not necessarily be representative of all users of our
                    products and/or services. We do not claim, and you should
                    not assume, that all users will have the same experiences.
                    YOUR INDIVIDUAL RESULTS MAY VARY.
                    <br />
                    <br />
                    The testimonials on the Site are submitted in various forms
                    such as text, audio and/or video, and are reviewed by us
                    before being posted. They appear on the Site verbatim as
                    given by the users, except for the correction of grammar or
                    typing errors. Some testimonials may have been shortened for
                    the sake of brevity where the full testimonial contained
                    extraneous information not relevant to the general public.
                    <br />
                    <br />
                    The views and opinions contained in the testimonials belong
                    solely to the individual user and do not reflect our views
                    and opinions. We are not affiliated with users who provide
                    testimonials, and users are not paid or otherwise
                    compensated for their testimonials.
                    <br />
                    <br />
                    <br />
                    <br />
                    <br />
                </p>
            </div>
        </PageContainer>
    );
};

export default Disclaimer;
