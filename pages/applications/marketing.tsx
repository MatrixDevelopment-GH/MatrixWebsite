import { Link } from "../../lib/next/components";
import type { NextPage } from "next";
import { PageContainer } from "../../components/layout/PageContainer";

import metadata from "../../lib/data/meta.json";

const Marketing: NextPage = () => {
    return (
        <PageContainer metadata={metadata["marketing"]} nav footer>
            <div className="flex items-center justify-center min-h-screen py-28 font-segoe">
                <div className="w-full md:w-4/5 mx-42 px-12 pb-8 pt-16 bg-white rounded-3xl md:shadow-2xl">
                    <div className="space-y-6">
                        <form action="">
                            <h2 className="text-2xl font-bold">Marketing applications are currently closed.</h2>
                            <p className="my-4 font-semibold opacity-70 pb-10">
                                Keep an eye out in the announcements channels on Discord or this page for when marketing agent applications open!
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </PageContainer>
    );
};

export default Marketing;