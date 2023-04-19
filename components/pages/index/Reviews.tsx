import { PageSection } from "../../layout/sections/PageSection";
import { ReviewCard } from "../../layout/cards/ReviewCard";
import { AnimatedContainer } from "../../layout/containers/AnimatedContainer";

import reviews from "../../../lib/data/reviews.json";

export const Reviews = () => (
    <PageSection
        className="flex flex-col bg-gray-100 dark:bg-mtxDarkGray"
        id="boosters"
        padding>
        <div className="flex flex-col gap-y-20">
            <div className="flex flex-col justify-start items-center text-center gap-y-5 w-full px-0 lg:px-20 pt-20">
                <h2 className="lg:px-0 text-6xl font-black leading-10 tracking-tighter leading-extratight text-gray-900 dark:text-mtxWhite 2xl:text-7xl">
                    Reviews
                </h2>
                <p className="dark:text-mtxWhite 2xl:text-xl">
                    Here&apos;s what members and customers have to say about us.
                </p>
            </div>

            <AnimatedContainer animated="up">
                <div className="w-screen h-full px-20 flex flex-row justify-center items-start gap-10 flex-wrap pb-10">
                    {reviews.data.map(
                        (
                            data: {
                                text: string;
                                name: string;
                                iconURL: string;
                                role: string;
                            },
                            index: number
                        ): JSX.Element => (
                            <ReviewCard
                                key={index}
                                text={data.text}
                                name={data.name}
                                role={data.role}
                                iconURL={data.iconURL}
                            />
                        )
                    )}
                </div>
            </AnimatedContainer>
        </div>
    </PageSection>
);
