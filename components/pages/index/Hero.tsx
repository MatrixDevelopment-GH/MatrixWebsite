import { useState, useEffect } from "react";

import { PageSection } from "../../layout/sections/PageSection";
import { Link } from "../../layout/Next";

export const Hero = () => {
    const originalName = "Matrix.";
    const [name, setName] = useState("Matrix.");
    const letters =
        "AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWwXxYyZz'!-+.,<>";

    useEffect(() => {
        let iterations = 0;

        const interval = setInterval(() => {
            let tempName = name;
            tempName = tempName
                .split("")
                .map((letter, index) => {
                    if (index < iterations) {
                        return originalName[index];
                    }
                    return letters[Math.floor(Math.random() * letters.length)];
                })
                .join("");
            setName(tempName);

            if (iterations >= originalName.length) stop(interval);

            iterations += 1 / 5;
        }, 30);

        return () => {
            clearInterval(interval);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    function stop(interval: any) {
        console.log("stop");
        clearInterval(interval);
    }

    return (
        <PageSection id="header">
            <div
                className="container max-w-lg px-4 py-32 mx-auto my-auto md:max-w-none text-center"
                data-aos="fade-up"
                data-aos-duration="1000">
                <h1 className="dark:text-mtxWhite w-full text-5xl font-black leading-10 tracking-tight lg:tracking-tighter text-gray-900 sm:leading-none md:text-6xl lg:text-7xl flex flex-col gap-y-2 md:gap-y-0">
                    <span className="inline md:block">
                        Enter the reality of the{" "}
                        <span
                            className="hover:brightness-50 transition duration-50"
                            style={{
                                backgroundImage:
                                    "linear-gradient(90deg, rgba(154,19,112,1) 0%, rgba(182,87,169,1) 43%, rgba(24,175,242,1) 100%)",
                                backgroundClip: "text",
                                color: "transparent",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent"
                            }}>
                            {name}
                        </span>
                    </span>
                </h1>
                <div className="mx-auto mt-5 dark:text-mtxWhite md:mt-12 md:max-w-xl md:text-center lg:text-lg text-gray-700">
                    Welcome to the homepage of the aspiring organisation with
                    big ideas. A passionate, engaging community. The next
                    generation of developers.
                </div>
                <div className="flex flex-row justify-center items-center content-center gap-x-5 gap-y-5 mt-12 text-center">
                    <span className="relative inline-flex w-auto">
                        <a
                            onClick={(): void =>
                                window.scrollTo({
                                    top: document.getElementById("introduction")
                                        ? (
                                              document.getElementById(
                                                  "introduction"
                                              ) as HTMLElement
                                          ).offsetTop
                                        : 0,
                                    behavior: "smooth"
                                })
                            }
                            type="button"
                            className="drop-shadow-2xl inline-flex items-center justify-center w-auto px-8 py-4 text-sm md:text-base font-bold leading-6 text-white bg-indigo-600 border border-transparent rounded-lg md:w-auto hover:bg-indigo-500 transition duration-500 ease-in-out transform hover:-translate-y-1 cursor-pointer">
                            Learn More
                        </a>
                    </span>
                    <span className="relative inline-flex w-auto">
                        <Link href="/discord" passHref>
                            <a
                                type="button"
                                className="drop-shadow-2xl inline-flex items-center justify-center w-auto px-8 py-4 text-sm md:text-base font-bold leading-6 text-mtxGray bg-white border border-transparent rounded-lg md:w-auto hover:bg-gray-200 transition duration-500 ease-in-out transform hover:-translate-y-1 focus-none">
                                Join Us
                            </a>
                        </Link>
                    </span>
                </div>
            </div>
        </PageSection>
    );
};
