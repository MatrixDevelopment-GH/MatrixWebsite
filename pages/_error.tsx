import { Link } from "../components/layout/Next";
import { MetaData } from "../components/utils/MetaData";
import type { NextPage, NextPageContext } from "next";

import metadata from "../lib/data/meta.json";

type ErrorProps = {
    statusCode?: number;
};

const Error: NextPage<ErrorProps> = ({
    statusCode
}: ErrorProps): JSX.Element => {
    return (
        <div id="ctx">
            <MetaData
                title={
                    metadata[statusCode?.toString() as keyof typeof metadata]
                        .title
                }
                description={
                    metadata[statusCode?.toString() as keyof typeof metadata]
                        .description
                }
            />

            <main className="bg-mtxGray hover:cursor-default">
                <div className="w-full h-full fixed fade-in-long flex justify-center items-center">
                    <div className="flex flex-col gap-y-2 w-full justify-center items-center">
                        <div className="flex flex-row items-center gap-x-5">
                            <span className="text-white text-xl top-1/2 self-center">
                                {statusCode}
                            </span>
                            <div className="h-full pt-5 border-2 bg-white border-white"></div>
                            <span className="text-white text-xl top-1/2 self-center">
                                {statusCode !== 404
                                    ? "An internal server error occurred"
                                    : "Page not found"}
                            </span>
                        </div>

                        <span className="text-white text-sm top-1/2 self-center cursor-pointer">
                            <Link href="/" passHref>
                                Return to home
                            </Link>
                        </span>
                    </div>
                </div>
            </main>
        </div>
    );
};

Error.getInitialProps = ({ res, err }: NextPageContext): ErrorProps => {
    const statusCode: number | undefined = res
        ? res.statusCode
        : err
        ? err.statusCode
        : 404;

    return {
        statusCode
    };
};

export default Error;
