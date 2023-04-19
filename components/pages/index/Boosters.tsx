import { PageSection } from "../../layout/sections/PageSection";
import { FeatureContainer } from "../../layout/containers/FeatureContainer";
import { AnimatedContainer } from "../../layout/containers/AnimatedContainer";
import { MemberCard } from "../../layout/cards/MemberCard";

import type { NextPage } from "next";
import type { APIGuildMember as GuildMember } from "discord-api-types/v10";

interface BoostersProp {
    boosters: GuildMember[] | null;
}

const Boosters: NextPage<BoostersProp> = ({ boosters }: BoostersProp) => (
    <PageSection className="flex flex-col" id="boosters" padding>
        <div className="flex flex-col gap-y-20">
            <div className="flex flex-col justify-start gap-y-5 w-full px-0 lg:px-20 pt-20">
                <h2 className="lg:px-0 text-6xl font-black leading-10 tracking-tighter leading-extratight text-gray-900 dark:text-mtxWhite 2xl:text-7xl">
                    Boosters
                </h2>
                <p className="dark:text-mtxWhite 2xl:text-xl">
                    A special thanks to the awesome people powering an awesome
                    community.
                </p>
            </div>
            <AnimatedContainer animated="up">
                <FeatureContainer>
                    {!boosters || boosters.length === 0 ? (
                        <p className="dark:text-mtxWhite">
                            No boosters to show here.
                        </p>
                    ) : (
                        boosters.map(
                            (member: GuildMember): JSX.Element => (
                                <MemberCard
                                    key={member.user?.id}
                                    member={member}
                                    linkToProfile
                                    className="cursor-pointer"
                                />
                            )
                        )
                    )}
                </FeatureContainer>
            </AnimatedContainer>
        </div>
    </PageSection>
);

export default Boosters;
