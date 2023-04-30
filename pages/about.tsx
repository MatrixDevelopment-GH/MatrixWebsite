import { AnimatedContainer } from "../components/layout/containers/AnimatedContainer";
import type {
    APIGuild as Guild,
    APIGuildMember as GuildMember,
    APIGuildScheduledEvent as GuildScheduledEvent,
    APIRole as Role
} from "discord-api-types/v10";
import { EventCard } from "../components/layout/cards/EventCard";
import { FeatureContainer } from "../components/layout/containers/FeatureContainer";
import type { NextPage } from "next";
import { PageContainer } from "../components/layout/containers/PageContainer";
import { PageBreak } from "../components/utils/PageBreak";
import { PageSection } from "../components/layout/sections/PageSection";

import { excludedRoles} from "../lib/constants";
import { fetchData } from "../lib/util/api";

import metadata from "../lib/data/meta.json";

import { Hero } from "../components/pages/about/Hero";
import { Description } from "../components/pages/about/Description_1";
import { Description_2 } from "../components/pages/about/Description_2";
import { Description_3 } from "../components/pages/about/Description_3";
import { Products } from "../components/pages/about/Products";
import Staff from "../components/pages/about/Staff";
import Events from "../components/pages/about/Events";

interface AboutProps {
    events: GuildScheduledEvent[] | null;
    staff: GuildMember[] | null;
}

const About: NextPage<AboutProps> = ({
    events,
    staff
}: AboutProps): JSX.Element => {
    return (
        <PageContainer metadata={metadata["about"]} nav footer>
            <PageBreak height="10" />

            <Hero />

            <Description />
            <Description_2 />
            <Description_3 />

            <Products />

            <Staff staff={staff} />
            <Events events={events} />
            
        </PageContainer>
    );
};

export async function getServerSideProps(): Promise<{
    props: AboutProps;
}> {
    const events: GuildScheduledEvent[] | undefined = await fetchData<
        GuildScheduledEvent[]
    >(
        `https://discord.com/api/v${process.env.DISCORD_API_VERSION}/guilds/${process.env.SERVER_ID}/scheduled-events?with_user_count=true`
    );
    const staff: GuildMember[] = [];
    const guild: Guild | undefined = await fetchData<Guild>(
        `https://discord.com/api/v${process.env.DISCORD_API_VERSION}/guilds/${process.env.STAFF_SERVER_ID}?with_counts=true`
    );
    const staffMembers: GuildMember[] | undefined = await fetchData<
        GuildMember[]
    >(
        `https://discord.com/api/v${process.env.DISCORD_API_VERSION}/guilds/${process.env.STAFF_SERVER_ID}/members?limit=1000`
    );

    console.log(staffMembers?.length);
    // todo: fix this really weird bug, because I don't have the ENV file.
    if (staffMembers?.length != undefined && guild) {
        staffMembers!
            .filter(
                (member: GuildMember): boolean =>
                    !member.roles.includes("933960562461782116") &&
                    !member.roles.includes("934972624449192006")
            )
            .forEach((member: GuildMember): void => {
                if (member.roles) {
                    member.roles = member.roles
                        .filter(
                            (role: string): boolean =>
                                !excludedRoles.includes(role)
                        )
                        .sort(
                            (a: string, b: string): number =>
                                (guild.roles.find(
                                    (role: Role): boolean => role.id === b
                                )?.position as number) -
                                (guild.roles.find(
                                    (role: Role): boolean => role.id === a
                                )?.position as number)
                        );
                }

                staff.push(member);
            });
    }

    return {
        props: {
            events: events || null,
            staff:
                staff.length > 0 && guild
                    ? staff.sort(
                          (a: GuildMember, b: GuildMember): number =>
                              (guild.roles.find(
                                  (role: Role): boolean =>
                                      role.id === (b.roles as string[])[0]
                              )?.position as number) -
                              (guild.roles.find(
                                  (role: Role): boolean =>
                                      role.id === (a.roles as string[])[0]
                              )?.position as number)
                      )
                    : null
        }
    };
}

export default About;
