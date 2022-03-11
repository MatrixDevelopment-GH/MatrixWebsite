import { MetaData } from "../components/MetaData";
import { Image, Link } from "../lib/next/components";
import { Pattern } from "../components/Pattern";
import type { NextPage } from "next";

import metadata from "../lib/data/meta.json";
import { meta } from "../lib/constants";

const Home: NextPage = () => {
    return (
        <div>
            <MetaData title={metadata["home"].title} description={metadata["home"].description} />

            <div id="loading-bar-container" className="h-3 absolute w-full overflow-hidden">
                    <div className="w-full h-full bg-mtxGray absolute"></div>
                    <div id="loading-bar" className="transition-all ease-out duration-1000 h-full relative w-0" style={{
                        background: "radial-gradient(circle, rgba(63,94,251,1) 0%, rgba(252,70,107,1) 100%)",
                        zIndex: 1
                    }}></div>
            </div>

            <div id="loading-screen" className="w-full h-full fixed bg-mtxGray">
                <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-row gap-x-5">
                    <Image src={meta.icon} alt="Matrix Development Logo" height={70} width={80} />
                    <div className="h-27 border-2 bg-white border-white"></div>
                    <span className="text-white text-xl top-1/2 self-center">Loading website...</span>
                </div>

                <Pattern />
            </div>

            <main className="bg-mtxGray hover:cursor-default" id="content" style={{
                opacity: 0
            }}>
                <div className="min-h-screen flex flex-col">
                    <div className="absolute top-1/2 -translate-y-1/2 ml-10">
                        <div className="flex flex-row items-center gap-x-5">
                            <Image src={meta.icon} alt="Matrix Development Logo" height={100} width={110} />
                            <div className="flex flex-col gap-y-2">
                                <h1 className="text-mtxWhite text-4xl">Matrix Development</h1>
                                <span className="text-mtxWhite text-xl">We don&apos;t shape reality, we create it.</span>
                            </div>
                        </div>

                        <div className="text-mtxWhite text-xs ml-5 mt-5 flex flex-row">
                            <div className="w-28"></div>
                            <div className="flex flex-row gap-x-10">
                                <span className="hover:brightness-75">» Create your reality</span>
                                <Link href="/discord" passHref={true}>
                                    <span className="hover:brightness-75">» Join Our Community</span>
                                </Link>
                            </div>
                        </div>
                    </div>

                    <Pattern />

                    <div>
                        <h1 className="text-white">Sup bois</h1>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Home;