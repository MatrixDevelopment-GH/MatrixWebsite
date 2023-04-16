import { AnimatedContainer } from "../components/layout/containers/AnimatedContainer";
import type {
    APIGuild as Guild,
    APIGuildMember as GuildMember,
    APIGuildScheduledEvent as GuildScheduledEvent,
    APIRole as Role
} from "discord-api-types/v10";
import { EventCard } from "../components/layout/cards/EventCard";
import type { Feature } from "../types/main";
import { FeatureCard } from "../components/layout/cards/FeatureCard";
import { FeatureContainer } from "../components/layout/containers/FeatureContainer";
import { Link } from "../components/layout/Next";
import { MemberCard } from "../components/layout/cards/MemberCard";
import type { NextPage } from "next";
import { PageContainer } from "../components/layout/containers/PageContainer";
import { PageBreak } from "../components/utils/PageBreak";
import { PageSection } from "../components/layout/sections/PageSection";

import { excludedRoles, links } from "../lib/constants";
import { fetchData } from "../lib/util/api";

import illustrations from "../components/illustrations/exports";
import products from "../lib/data/products.json";
import metadata from "../lib/data/meta.json";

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
            <PageSection
                className="py-20 md:py-0 px-10 md:px-20 overflow-hidden"
                id="header">
                <div
                    className="flex flex-row dark:text-mtxWhite items-center overflow-hidden"
                    data-aos="fade-up"
                    data-aos-duration="1000">
                    <div className="w-max lg:w-1/2 h-full pr-10">
                        <div className="text-4xl md:text-6xl lg:text-6xl font-black leading-10 tracking-tighter lg:tracking-tighter">
                            The{" "}
                            <span className="text-indigo-500">
                                organization
                            </span>{" "}
                            and community.
                        </div>
                        <div className="py-5 leading-6">
                            {metadata["about"].description}
                        </div>

                        <div className="flex flex-col lg:flex-row gap-y-3 gap-x-5 text-base w-max">
                            <a
                                onClick={(): void =>
                                    window.scrollTo({
                                        top: document.getElementById(
                                            "who-we-are"
                                        )
                                            ? (
                                                  document.getElementById(
                                                      "who-we-are"
                                                  ) as HTMLElement
                                              ).offsetTop
                                            : 0,
                                        behavior: "smooth"
                                    })
                                }
                                type="button"
                                className="cursor-pointer inline-flex items-center justify-center w-auto px-8 py-4 text-sm font-bold leading-6 text-white bg-indigo-600 border border-transparent rounded-lg md:w-auto hover:bg-indigo-500 transition duration-500 ease-in-out transform hover:-translate-y-1 focus-none">
                                Learn More
                            </a>
                        </div>
                    </div>

                    <illustrations.About className="w-0 lg:w-1/2 h-full" />
                </div>
            </PageSection>

            <PageSection
                className="py-20 md:py-0 px-10 md:px-20 bg-gray-100 dark:bg-mtxDarkGray"
                id="who-we-are">
                <AnimatedContainer animated="up">
                    <div className="flex flex-col md:flex-row justify-start xl:gap-x-10 gap-y-5">
                        <h2 className="text-mtxGray dark:text-white text-4xl md:text-5xl font-black tracking-tighter md:w-1/2 2xl:text-7xl">
                            We don&apos;t shape reality, we{" "}
                            <span className="text-indigo-500">create</span> it.
                        </h2>

                        <div className="flex flex-col flex-wrap gap-y-10 md:w-1/2 2xl:text-xl">
                            <p className="dark:text-white">
                                Matrix Development is a development group.
                                We&apos;re a group that develops things. These
                                things can range from Discord bots to video
                                games on different platforms. We&apos;re a
                                development group striving to become one of the
                                best development groups to ever exist. We are
                                currently developing products on several
                                platforms.
                            </p>

                            <p className="dark:text-white">
                                Our only motive is reputation. That&apos;s
                                practically the only thing we strive for. We
                                were founded by a group of individuals
                                influenced by their love for programming. We
                                chose the name Matrix Development, because
                                it&apos;s a combination of Cryptography and
                                Software development which is what we do and
                                what we aim to become better at to benefit
                                others across the globe.
                            </p>
                        </div>
                    </div>
                </AnimatedContainer>
            </PageSection>

            <PageSection
                className="py-20 md:py-0 px-10 md:px-20"
                id="what-we-do">
                <AnimatedContainer animated="up">
                    <div className="flex flex-col md:flex-row justify-start xl:gap-x-10 gap-y-5">
                        <h2 className="text-mtxGray dark:text-white text-4xl md:text-5xl font-black tracking-tighter md:w-1/2 2xl:text-7xl">
                            Matrix not just as an organisation, but a{" "}
                            <span className="text-indigo-500">community</span>.
                        </h2>
                        <div className="flex flex-col flex-wrap gap-y-10 md:w-1/2 2xl:text-xl">
                            <p className="dark:text-white">
                                As a development group, we&apos;re only
                                developing a couple Discord bots and a utility
                                API for other Discord-based-developers to use.
                                We plan on doing something with RPCs after our
                                API is setup. We may expand to a completely
                                different platform or develop something else
                                developers can use in their programming journey.
                                However, we&apos;re not only a development
                                group.
                            </p>

                            <p className="dark:text-white">
                                We&apos;re also a community and as a community,
                                we do events, we do giveaways, and we have a
                                bunch of perks and rewards for those that
                                participate and are active members within our
                                discord community. We also have a bunch of
                                features for people within our community to use.
                            </p>
                        </div>
                    </div>
                </AnimatedContainer>
            </PageSection>

            <PageSection
                className="py-20 md:py-0 px-10 md:px-20 bg-gray-100 dark:bg-mtxDarkGray"
                id="our-story">
                <AnimatedContainer animated="up">
                    <div className="flex flex-col md:flex-row justify-start xl:gap-x-10 gap-y-5">
                        <h2 className="text-mtxGray dark:text-white text-4xl md:text-5xl font-black tracking-tighter md:w-1/2 2xl:text-7xl">
                            Growth from{" "}
                            <span className="text-indigo-500">humble</span>{" "}
                            beginnings.
                        </h2>
                        <div className="flex flex-col flex-wrap gap-y-10 md:w-1/2 2xl:text-xl">
                            <p className="dark:text-white">
                                We started out as a small development group. We
                                didn&apos;t have any products at the time, just
                                a bunch of promises. Only a few people believed
                                in us at the time but overtime, we grew. We
                                continued to fight and we eventually saw some
                                progress. Fast forward to the present,
                                we&apos;ve had some amazing achievements and
                                we&apos;ve got a decent reputation at the
                                moment.
                            </p>
                        </div>
                    </div>
                </AnimatedContainer>
            </PageSection>

            <PageSection className="flex flex-col" id="products" padding>
                <div className="flex flex-col gap-y-20">
                    <div className="flex flex-col justify-start gap-y-5 w-full px-0 lg:px-20 pt-20">
                        <h2 className="lg:px-0 text-4xl md:text-6xl font-black leading-10 tracking-tighter leading-extratight text-gray-900 dark:text-mtxWhite 2xl:text-7xl">
                            Products
                        </h2>
                        <p className="dark:text-mtxWhite 2xl:text-xl">
                            The following are the Discord bots we&apos;ve been
                            working on for quite a while now. To view more
                            information about each bot, visit our{" "}
                            <span className="text-blue-400 underline hover:text-blue-500">
                                <Link href={links["docs"]}>
                                    documentation site.
                                </Link>
                            </span>
                        </p>
                    </div>

                    <AnimatedContainer animated="up">
                        <FeatureContainer>
                            {(products.bots as Feature[]).map(
                                (
                                    feature: Feature,
                                    index: number
                                ): JSX.Element => (
                                    <FeatureCard
                                        key={feature.title}
                                        title={feature.title}
                                        description={feature.description}
                                        color={feature.color}
                                        barName={
                                            feature.title === "Adix" ||
                                            feature.title === "Lynx"
                                                ? `product-bar-${index}`
                                                : undefined
                                        }>
                                        <div
                                            className="h-12 w-12 rounded-full"
                                            style={{
                                                backgroundImage: `url(${feature.iconURL})`,
                                                backgroundRepeat: "no-repeat",
                                                backgroundSize: "cover",
                                                backgroundPosition: "center"
                                            }}
                                        />
                                        <PageBreak height="4" />
                                    </FeatureCard>
                                )
                            )}
                        </FeatureContainer>
                    </AnimatedContainer>
                </div>
            </PageSection>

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

            <PageSection className="flex flex-col" id="events" padding>
                <div className="flex flex-col gap-y-20">
                    <div className="flex flex-col justify-start gap-y-5 w-full px-0 lg:px-20 pt-20">
                        <h2 className="lg:px-0 text-4xl md:text-6xl font-black leading-10 tracking-tighter leading-extratight text-gray-900 dark:text-mtxWhite 2xl:text-7xl">
                            Events
                        </h2>
                        <p className="dark:text-mtxWhite 2xl:text-xl">
                            View the latest events going on at Matrix
                            Development.
                        </p>
                    </div>

                    <AnimatedContainer animated="up">
                        <FeatureContainer>
                            {!events || events.length === 0 ? (
                                <p className="dark:text-mtxWhite">
                                    No events are currently scheduled.
                                </p>
                            ) : (
                                events &&
                                events.map &&
                                events.map((event: GuildScheduledEvent) => (
                                    <EventCard event={event} key={event.id} />
                                ))
                            )}
                        </FeatureContainer>
                    </AnimatedContainer>
                </div>
            </PageSection>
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

    console.log(staffMembers);

    if (staffMembers && staffMembers.code != 0 && guild) {
        staffMembers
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
