import type { APIGuild as Guild } from "discord-api-types/v10";

import { PageSection } from "../../layout/sections/PageSection";
import { FeatureContainer } from "../../layout/containers/FeatureContainer";
import { AnimatedContainer } from "../../layout/containers/AnimatedContainer";
import { FeatureCard } from "../../layout/cards/FeatureCard";
import { PageBreak } from "../../utils/PageBreak";

import type { NextPage } from "next";
import type { Feature } from "../../../types/main";

import { getFeatures } from "../../../lib/util/features";

interface FeatureProps {
    guild: Guild | null;
}

const Features: NextPage<FeatureProps> = ({ guild }: FeatureProps) => (
    <PageSection
        className="flex flex-col bg-gray-100 dark:bg-mtxDarkGray"
        id="features"
        padding>
        <div className="flex flex-col gap-y-20">
            <div className="flex flex-col justify-start gap-y-5 w-full px-0 lg:px-20 pt-20">
                <h2 className="lg:px-0 text-6xl font-black leading-10 tracking-tighter leading-extratight text-gray-900 dark:text-mtxWhite 2xl:text-7xl">
                    Features
                </h2>
                <p className="dark:text-mtxWhite 2xl:text-xl">
                    Enjoy the following perks of being part of our awesome
                    Discord community, and much more!
                </p>
            </div>
            <AnimatedContainer animated="up">
                <FeatureContainer>
                    {getFeatures(guild).map(
                        (feature: Feature): JSX.Element =>
                            feature.icon ? (
                                <FeatureCard
                                    key={feature.title}
                                    icon={feature.icon}
                                    title={feature.title}
                                    description={feature.description}
                                    color={feature.color}
                                />
                            ) : (
                                <FeatureCard
                                    key={feature.title}
                                    title={feature.title}
                                    description={feature.description}
                                    color={feature.color}>
                                    <span
                                        className={`mb-4 p-2 rounded-lg bg-purple-100 w-10 h-10 flex justify-center items-center`}>
                                        <svg
                                            className={`w-10 h-10 text-purple-600`}
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 20 20"
                                            fill="currentColor">
                                            <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                                        </svg>
                                    </span>
                                </FeatureCard>
                            )
                    )}
                </FeatureContainer>
            </AnimatedContainer>
        </div>
        <PageBreak height="44" />
    </PageSection>
);

export default Features;
