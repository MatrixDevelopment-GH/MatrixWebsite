import { MetaData } from "../components/MetaData";
import { Image, Link } from "../lib/next/components";
import { Pattern } from "../components/Pattern";
import type { NextPage } from "next";

import metadata from "../lib/data/meta.json";

const NotFound: NextPage = () => {
    return (
        <div>
            <MetaData title={metadata["404"].title} description={metadata["404"].description} />

            <main className="bg-mtxGray hover:cursor-default">
                <div className="w-full h-full fixed fade-in-long">
                    <div className="absolute top-1/2 -translate-y-1/2 flex flex-col ml-10 gap-y-6 w-1/2">
                        <span className="text-white text-4xl">You&apos;re looking in the wrong place...</span>
                        <span className="text-white">It seems you&apos;ve ended up in the middle of nowhere? What you&apos;re looking for is nowhere in sight. Don&apos;t worry, we&apos;ve got your back. Check out some of the links below to help you get back on track.</span>

                        <div className="flex flex-row gap-x-10">
                            <span className="text-mtxWhite text-xl"><Link href="/" passHref={true}>» Home</Link></span>
                            <span className="text-mtxWhite text-xl"><Link href="/" passHref={true}>» Status Page</Link></span>
                            <span className="text-mtxWhite text-xl"><Link href="/" passHref={true}>» Support</Link></span>
                        </div>
                    </div>

                    <Pattern />
                </div>
            </main>
        </div>
    );
};

export default NotFound;