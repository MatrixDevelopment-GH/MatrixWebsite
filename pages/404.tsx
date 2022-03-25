import { MetaData } from "../components/layout/MetaData";
import { Link } from "../lib/next/components";
import type { NextPage } from "next";

import metadata from "../lib/data/meta.json";


const NotFound: NextPage = () => {
    return (
        <div id="ctx">
            <MetaData title={metadata["404"].title} description={metadata["404"].description} />

            <main className="bg-mtxGray hover:cursor-default">
                <div className="w-full h-full fixed fade-in-long flex justify-center items-center">
                    <div className="flex flex-col gap-y-2 w-full justify-center items-center">
                        <div className="flex flex-row items-center gap-x-5">
                            <span className="text-white text-xl top-1/2 self-center">404</span>
                            <div className="h-full pt-5 border-2 bg-white border-white"></div>
                            <span className="text-white text-xl top-1/2 self-center">Page not found or is currently in development</span>
                        </div>

                        <span className="text-white text-sm top-1/2 self-center cursor-pointer"><Link href="/" passHref>Return to home</Link></span>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default NotFound;