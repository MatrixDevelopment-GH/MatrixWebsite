import type {
    APIGuildMember as GuildMember,
} from "discord-api-types/v10";
import type { NextPage } from "next";

import { PageSection } from "../../layout/sections/PageSection";
import { FeatureContainer } from "../../layout/containers/FeatureContainer";
import { AnimatedContainer } from "../../layout/containers/AnimatedContainer";
import { MemberCard } from "../../layout/cards/MemberCard";

interface StaffProps {
    staff: GuildMember[] | null;
}

const Staff: NextPage<StaffProps> = ({staff}: StaffProps): JSX.Element => (
    <PageSection
        className="flex flex-col bg-gray-100 dark:bg-mtxDarkGray"
        id="staff"
        padding>
        <div className="flex flex-col gap-y-20">
            <div className="flex flex-col justify-start gap-y-5 w-full px-0 lg:px-20 pt-20">
                <h2 className="lg:px-0 text-4xl md:text-6xl font-black leading-10 tracking-tighter leading-extratight text-gray-900 dark:text-mtxWhite 2xl:text-7xl">
                    Staff
                </h2>
                <p className="dark:text-mtxWhite 2xl:text-xl">
                    Meet the diligent, hard-working staff who dedicate
                    their full commitment to Matrix Development.
                </p>
            </div>

            <AnimatedContainer animated="up">
                <FeatureContainer>
                    {!staff || staff.length === 0 ? (
                        <p className="dark:text-mtxWhite">
                            Unable to find staff members. Please try
                            again later.
                        </p>
                    ) : (
                        staff.map(
                            (member: GuildMember): JSX.Element => (
                                <MemberCard
                                    key={member.user?.id}
                                    member={member}
                                    nickname
                                    className="cursor-pointer"
                                    linkToProfile
                                />
                            )
                        )
                    )}
                </FeatureContainer>
            </AnimatedContainer>
        </div>
    </PageSection>
)

export default Staff;