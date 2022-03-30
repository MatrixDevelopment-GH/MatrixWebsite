import type { NextPage } from "next";
import { PageContainer } from "../../components/layout/PageContainer";

import illustrations from "../../components/illustrations/exports";
import metadata from "../../lib/data/meta.json";

const Disclaimer: NextPage = () => {
    return (
        <PageContainer metadata={metadata["disclaimer"]} nav footer>
            <div className="min-h-screen w-full font-segoe flex justify-center items-center" id="header">
                <div className="flex flex-col lg:flex-row justify-center items-center gap-x-20 gap-y-10 pb-10 lg:pb-0 z-10" data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    <div className="px-5 md:px-16 lg:px-20 text-mtxGray dark:text-white w-full pt-40 lg:pt-0">
                        <h1 className="text-4xl md:text-5xl font-semibold">Disclaimer</h1>
                        <p className="pt-5 font-semibold">The information provided by Matrix Development on https://matrixdev.xyz is for general informational purposes only. All information on the Site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability or completeness of any information on the Site.</p>

                        <div className="flex flex-col lg:flex-row gap-y-3 gap-x-5 text-mtxGray text-base pt-10 md:pt-5 w-max">
                            <button className="inline-block tracking-wide px-6 py-2 text-xs leading-6 text-center text-mtxGray font-extrabold transition bg-white rounded-full shadow ripple hover:shadow-lg hover:bg-white-800 hover:text-mtxBlue focus:outline-none"
                                onClick={(): void => window.scrollTo({ top: document.getElementById("policy") ? (document.getElementById("policy") as HTMLElement).offsetTop : 0, behavior: "smooth" })}
                            >
                                View disclaimer
                            </button>
                        </div>
                    </div>
                </div>

                <illustrations.Header className="absolute left-0 top-0 flex justify-center items-center overflow-hidden w-full h-full z-9" />
            </div>

            <div className="min-h-screen w-full font-segoe" id="policy">
                <p className="font-semibold px-14 py-32 dark:text-mtxWhite" data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200" data-aos-easing="ease-in-sine">
                    Lasted updated: Friday 25th March 2022
                    <br />
                    <br />
                    <br />
                    The information provided by Matrix Development on https://matrixdev.xyz is for general informational purposes only. All information on the Site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability or completeness of any information on the Site. UNDER NO CIRCUMSTANCE SHALL WE HAVE ANY LIABILITY TO YOU FOR ANY LOSS OR DAMAGE OF ANY KIND INCURRED AS A RESULT OF THE USE OF THE SITE OR RELIANCE ON ANY INFORMATION PROVIDED ON THE SITE. YOUR USE OF THE SITE AND YOUR RELIANCE ON ANY INFORMATION ON THE SITE IS SOLELY AT YOUR OWN RISK.
                    <br />
                    <br />
                    EXTERNAL LINKS DISCLAIMER
                    <br />
                    <br />
                    The Site may contain (or you may be sent through the Site) links to other websites or content belonging to or originating from third parties or links to websites and features in banners or other advertising. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability or completeness by us. WE DO NOT WARRANT, ENDORSE, GUARANTEE, OR ASSUME RESPONSIBILITY FOR THE ACCURACY OR RELIABILITY OF ANY INFORMATION OFFERED BY THIRD-PARTY WEBSITES LINKED THROUGH THE SITE OR ANY WEBSITE OR FEATURE LINKED IN ANY BANNER OR OTHER ADVERTISING. WE WILL NOT BE A PARTY TO OR IN ANY WAY BE RESPONSIBLE FOR MONITORING ANY TRANSACTION BETWEEN YOU AND THIRD-PARTY PROVIDERS OF PRODUCTS OR SERVICES.
                    <br />
                    <br />
                    TESTIMONIALS DISCLAIMER
                    <br />
                    <br />
                    The Site may contain testimonials by users of our products and/or services. These testimonials reflect the real-life experiences and opinions of such users. However, the experiences are personal to those particular users, and may not necessarily be representative of all users of our products and/or services. We do not claim, and you should not assume, that all users will have the same experiences. YOUR INDIVIDUAL RESULTS MAY VARY.
                    <br />
                    <br />
                    The testimonials on the Site are submitted in various forms such as text, audio and/or video, and are reviewed by us before being posted. They appear on the Site verbatim as given by the users, except for the correction of grammar or typing errors. Some testimonials may have been shortened for the sake of brevity where the full testimonial contained extraneous information not relevant to the general public.
                    <br />
                    <br />
                    The views and opinions contained in the testimonials belong solely to the individual user and do not reflect our views and opinions. We are not affiliated with users who provide testimonials, and users are not paid or otherwise compensated for their testimonials.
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