import { PageBreak } from "../../components/utils/PageBreak";
import { PageContainer } from "../../components/layout/containers/PageContainer";
import { PageSection } from "../../components/layout/sections/PageSection";
import type { NextPage } from "next";

import metadata from "../../lib/data/meta.json";

const ServiceGuidelines: NextPage = (): JSX.Element => {
    return (
        <PageContainer metadata={metadata["services"]} nav footer>
            <PageBreak height="10" />
            <PageSection id="header">
                <div
                    className="container max-w-lg px-8 py-32 mx-auto my-auto md:max-w-none text-center"
                    data-aos="fade-up"
                    data-aos-duration="1000">
                    <h1 className="dark:text-mtxWhite text-5xl font-black leading-10 tracking-tighter text-gray-900 sm:leading-none md:text-6xl lg:text-7xl flex flex-col gap-y-2 md:gap-y-0 w-full">
                        <span className="inline md:block">
                            Matrix&apos;s{" "}
                            <span
                                className="hover:brightness-50 w-full"
                                style={{
                                    backgroundImage:
                                        "linear-gradient(90deg, rgba(154,19,112,1) 0%, rgba(182,87,169,1) 43%, rgba(24,175,242,1) 100%)",
                                    backgroundClip: "text",
                                    color: "transparent",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent"
                                }}>
                                Service Guidelines
                            </span>
                        </span>
                    </h1>
                    <div className="mx-auto mt-5 dark:text-mtxWhite md:mt-12 md:max-w-5xl md:text-center lg:text-lg text-gray-700">
                        At Matrix Development we need to prioritize the safety
                        of the company and the people first. Therefore, we have
                        put guidelines in place to ensure that any data that is
                        being stored is kept safe and secure. These guidelines
                        need to be followed by the members of public and Matrix
                        Development Developers.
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
                    Lasted updated: Wednesday 18th January 2023
                    <br />
                    <br />
                    <br />
                    At Matrix Development we need to prioritize the safety of
                    the company and the people first. Therefore, we have put
                    guidelines in place to ensure that any data that is being
                    stored is kept safe and secure. These guidelines need to be
                    followed by the members of public and Matrix Development
                    Developers.
                    <br />
                    <br />
                    <br />
                    <strong>Bot Template Services</strong>
                    <br />
                    <br />
                    <p className="underline">
                        Please read and follow the following terms:
                    </p>
                    - We are not required to send you the source code of the bot
                    we make you.
                    <br />
                    - We will have control over the application made.
                    <br />
                    - We will have control over how we host it.
                    <br />
                    - You will be able to customize the name, profile picture,
                    and some of the bot&apos;s configuration.
                    <br />
                    - We reserve the right to terminate the application at any
                    time without warning.
                    <br />
                    - This is all free of charge.
                    <br />
                    <br />
                    <p className="underline">
                        Please read and follow the following guidelines:{" "}
                    </p>
                    - Do not use the bot services for anything else apart from
                    what it&apos;s meant to be used for.
                    <br />
                    - Do not use the bot with malicious intent.
                    <br />
                    - Do not claim that the bot was made by “your developers” or
                    yourself as it will be taking away credit to the original
                    developers that helped to develop your bot.
                    <br />
                    <br />
                    <br />
                    <br />
                    <strong>Custom Bot Services</strong>
                    <br />
                    <br />
                    <p className="underline">
                        Please read and follow the following terms:
                    </p>
                    - We will send you the source code of the bot we make after
                    its completion.
                    <br />
                    - We will not offer any hosting that is free of charge (we
                    can refer you to one of our partners to host your bot at a
                    discounted price).
                    <br />
                    - You are required to pay after the completion of the bot
                    however, we will only send the source code once we receive
                    payment.
                    <br />
                    - All products are paid services with a minimum pricing of
                    $15.
                    <br />
                    - We only accept payment via PayPal, or Cash App (any other
                    form of payment will need to be discussed with a director or
                    the owner)
                    <br />
                    <br />
                    <p className="underline">
                        Please read and follow the following guidelines:{" "}
                    </p>
                    - Do not use the bot services for anything else apart from
                    what it&apos;s meant to be used for.
                    <br />
                    - Do not use the bot with malicious intent.
                    <br />
                    - Do not claim that the bot was made by “your developers” or
                    yourself as it will be taking away credit to the original
                    developers that helped to develop your bot.
                    <br />
                    <br />
                    <br />
                    <strong>
                        The violation of these guidelines stated above for both
                        types of services will most likely prevent you from
                        obtaining these services or any of our other services in
                        the future. This is also applicable to people that
                        continuously violate our Discord server rules.
                    </strong>
                </p>
            </div>
        </PageContainer>
    );
};

export default ServiceGuidelines;
