import { MetaData } from "../components/utils/MetaData";
import { Navigation } from "../components/layout/navigation/Navigation";
import type { NextPage } from "next";

import metadata from "../lib/data/meta.json";

const NotFound: NextPage = (): JSX.Element => {
    return (
        <>
            <MetaData
                title={metadata["404"].title}
                description={metadata["404"].description}
            />
            <Navigation />

            <main className="bg-mtxWhite hover:cursor-default">
                <div className="w-full h-full fixed flex justify-center items-center bg-mtxWhite dark:bg-mtxGray">
                    <div className="flex flex-col gap-y-5 w-full justify-center items-center">
                        <span
                            className="hover:brightness-50 text-white text-9xl font-black self-center"
                            style={{
                                backgroundImage:
                                    "linear-gradient(90deg, rgba(154,19,112,1) 0%, rgba(182,87,169,1) 43%, rgba(24,175,242,1) 100%)",
                                backgroundClip: "text",
                                color: "transparent",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent"
                            }}>
                            404
                        </span>

                        <span
                            style={{
                                backgroundImage:
                                    "linear-gradient(90deg, rgba(154,19,112,1) 0%, rgba(182,87,169,1) 43%, rgba(24,175,242,1) 100%)",
                                backgroundClip: "text",
                                color: "transparent",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent"
                            }}>
                            Page not found.
                        </span>
                    </div>
                </div>
            </main>
        </>
    );
};

export default NotFound;
