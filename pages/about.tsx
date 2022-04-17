import { AnimatedContainer } from "../components/layout/AnimatedContainer";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { EventCard } from "../components/layout/features/EventCard";
import type { Feature } from "../types/main";
import { FeatureCard } from "../components/layout/features/FeatureCard";
import { FeatureContainer } from "../components/layout/features/FeatureContainer";
import type { Guild, GuildMember, GuildScheduledEvent, Response as APIResponse, Role } from "../types/api";
import { Link } from "../lib/next/components";
import { MemberCard } from "../components/layout/features/MemberCard";
import type { NextPage } from "next";
import { PageContainer } from "../components/layout/PageContainer";
import { PageBreak } from "../components/layout/PageBreak";
import { PageSection } from "../components/layout/PageSection";

import illustrations from "../components/illustrations/exports";
import products from "../lib/data/products.json";
import metadata from "../lib/data/meta.json";
import { links } from "../lib/constants";

const About: NextPage = () => {
    const [events, setEvents]: [GuildScheduledEvent[] | null, Dispatch<SetStateAction<GuildScheduledEvent[] | null>>] = useState(null) as [GuildScheduledEvent[] | null, Dispatch<SetStateAction<GuildScheduledEvent[] | null>>];
    const [guild, setGuild]: [Guild | null, Dispatch<SetStateAction<null | any>>] = useState(null) as [Guild | null, Dispatch<SetStateAction<null | any>>];
    const [staff, setStaff]: [GuildMember[] | null, Dispatch<SetStateAction<null | GuildMember[]>>] = useState(null) as [GuildMember[] | null, Dispatch<SetStateAction<null | GuildMember[]>>];

    useEffect((): void => {
        fetch("/api/v1/get/events", {
            headers: {
                authorization: process.env.API_KEY
            }
        })
            .then((res: Response): Promise<APIResponse<GuildScheduledEvent[]>> => res.json())
            .then((res: APIResponse<GuildScheduledEvent[]>): void => res.data ? setEvents(res.data) : setEvents(null))
            .catch((): void => setEvents(null));

        fetch("/api/v1/get/members?staff=true", {
            headers: {
                authorization: process.env.API_KEY
            }
        })
            .then((res: Response): Promise<APIResponse<GuildMember[]>> => res.json())
            .then((res: APIResponse<GuildMember[]>): void => {
                fetch("api/v1/get/staff/guild", {
                    headers: {
                        authorization: process.env.API_KEY
                    }
                })
                    .then((response: Response): Promise<APIResponse<Guild>> => response.json())
                    .then((response: APIResponse<Guild>): void => {
                        setGuild(response.data);
                        if (res.data) {
                            const staff: GuildMember[] = [];

                            res.data.filter((member: GuildMember): boolean => !member.roles?.includes("933960562461782116")).forEach((member: GuildMember): void => {
                                if (member.roles) {
                                    member.roles = member.roles?.sort((a: string, b: string): number => (response.data?.roles?.find((role: Role): boolean => role.id === b)?.position as number) - (response.data?.roles?.find((role: Role): boolean => role.id === a)?.position as number));
                                }

                                staff.push(member);
                            });

                            setStaff(staff);
                        }
                    })
                    .catch((): void => setGuild(null));
            })
            .catch((): void => setStaff(null));
    }, []);

    return (
        <PageContainer metadata={metadata["about"]} nav footer>
            <PageBreak height="10" />
            <PageSection className="py-20 md:py-0 px-10 md:px-20" id="header">
                <AnimatedContainer fadeDirection="right">
                    <div className="flex flex-row dark:text-mtxWhite items-center">
                        <div className="lg:w-1/2 h-full pr-10">
                            <h1 className="text-5xl md:text-6xl lg:text-6xl font-black leading-10 tracking-tight lg:tracking-tighter">The <span className="hover:brightness-50" style={{
                            backgroundImage: "linear-gradient(90deg, rgba(154,19,112,1) 0%, rgba(182,87,169,1) 43%, rgba(24,175,242,1) 100%)",
                            backgroundClip: "text",
                            color: "transparent",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent"
                        }}>organisation</span> and <span className="hover:brightness-50" style={{
                            backgroundImage: "linear-gradient(90deg, rgba(154,19,112,1) 0%, rgba(182,87,169,1) 43%, rgba(24,175,242,1) 100%)",
                            backgroundClip: "text",
                            color: "transparent",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent"
                        }}>community.</span></h1>
                            <p className="pt-5">{metadata["about"].description}</p>

                            <div className="flex flex-col lg:flex-row gap-y-3 gap-x-5 text-mtxGray text-base pt-10 md:pt-5 w-max">
                                <button className="inline-block px-6 py-2 text-xs leading-6 text-center text-mtxGray transition bg-white rounded-full shadow ripple hover:shadow-lg hover:bg-white-800 hover:text-mtxBlue focus:outline-none"
                                    onClick={(): void => window.scrollTo({ top: document.getElementById("who-we-are") ? (document.getElementById("who-we-are") as HTMLElement).offsetTop : 0, behavior: "smooth" })}
                                >
                                    Learn more
                                </button>
                            </div>
                        </div>

                        <illustrations.About className="w-0 lg:w-1/2 h-full" />
                    </div>
                </AnimatedContainer>
            </PageSection>

            <PageSection className="py-20 md:py-0 px-10 md:px-20 bg-gray-100 dark:bg-mtxDarkGray" id="who-we-are">
                <AnimatedContainer fadeDirection="left">
                    <div className="flex flex-col md:flex-row justify-start xl:gap-x-10 gap-y-5">
                        <h2 className="text-mtxGray dark:text-white text-5xl font-black tracking-tighter md:w-1/2 2xl:text-7xl">Matrix Development - as a community and <span className="text-indigo-500">organization</span></h2>
                        <div className="flex flex-col flex-wrap gap-y-10 md:w-1/2 2xl:text-xl">
                            <p className="dark:text-white">
                                Matrix Development is a development group. We&apos;re a group that develops things. These things can range from Discord bots to video games on different platforms. We&apos;re a development group striving to become one of the best development groups to ever exist. We are currently developing products on several platforms.
                            </p>

                            <p className="dark:text-white">
                                Our only motive is reputation. That&apos;s practically the only thing we strive for. We were founded by a group of individuals influenced by their love for programming. We chose the name Matrix Development, because it&apos;s a combination of Cryptography and Software development which is what we do and what we aim to become better at to benefit others across the globe.
                            </p>
                        </div>
                    </div>
                </AnimatedContainer>
            </PageSection>

            <PageSection className="py-20 md:py-0 px-10 md:px-20" id="what-we-do">
                <AnimatedContainer fadeDirection="right">
                    <div className="flex flex-col md:flex-row justify-start xl:gap-x-10 gap-y-5">
                        <h2 className="text-mtxGray dark:text-white text-5xl font-black tracking-tighter md:w-1/2 2xl:text-7xl">What we do as a community and <span className="text-indigo-500">organization</span></h2>
                        <div className="flex flex-col flex-wrap gap-y-10 md:w-1/2 2xl:text-xl">
                            <p className="dark:text-white">
                                As a development group, we&apos;re only developing a couple Discord bots and a utility API for other Discord-based-developers to use. We plan on doing something with RPCs after our API is setup. We may expand to a completely different platform or develop something else developers can use in their programming journey. However, we&apos;re not only a development group.
                            </p>

                            <p className="dark:text-white">
                                We&apos;re also a community and as a community, we do events, we do giveaways, and we have a bunch of perks and rewards for those that participate and are active members within our discord community. We also have a bunch of features for people within our community to use.
                            </p>
                        </div>
                    </div>
                </AnimatedContainer>
            </PageSection>

            <PageSection className="py-20 md:py-0 px-10 md:px-20 bg-gray-100 dark:bg-mtxDarkGray" id="our-story">
                <AnimatedContainer fadeDirection="left">
                    <div className="flex flex-col md:flex-row justify-start xl:gap-x-10 gap-y-5">
                        <h2 className="text-mtxGray dark:text-white text-5xl font-black tracking-tighter md:w-1/2 2xl:text-7xl">The story behind the development of our <span className="text-indigo-500">organization</span></h2>
                        <div className="flex flex-col flex-wrap gap-y-10 md:w-1/2 2xl:text-xl">
                            <p className="dark:text-white">
                                We started out as a small development group. We didn&apos;t have any products at the time, just a bunch of promises. Only a few people believed in us at the time but overtime, we grew. We continued to fight and we eventually saw some progress. Fast forward to the present, we&apos;ve had some amazing achievements and we&apos;ve got a decent reputation at the moment.
                            </p>
                        </div>
                    </div>
                </AnimatedContainer>
            </PageSection>

            <PageSection className="flex flex-col" id="products" padding>
                <AnimatedContainer className="flex flex-col gap-y-20" fadeDirection="right">
                    <div className="flex flex-col justify-start gap-y-5 w-full px-0 lg:px-20 pt-20">
                        <h2 className="lg:px-0 text-6xl font-black leading-10 tracking-tighter leading-extratight text-gray-900 dark:text-mtxWhite 2xl:text-7xl">Products</h2>
                        <p className="dark:text-mtxWhite 2xl:text-xl">The following are the Discord bots we&apos;ve been working on for quite a while now. To view more information about each bot, visit our <span className="text-blue-400 underline"><Link href={links["docs"]}>documentation site.</Link></span></p>
                    </div>
                    <FeatureContainer>
                        {(products.bots as Feature[]).map((feature: Feature, index: number): JSX.Element =>
                            <FeatureCard key={feature.title} title={feature.title} description={feature.description} color={feature.color} barName={feature.title === "Adix" || feature.title === "Lynx" ? `product-bar-${index}` : undefined}>
                                <div className="h-12 w-12 rounded-full" style={{
                                    backgroundImage: `url(${feature.iconURL})`,
                                    backgroundRepeat: "no-repeat",
                                    backgroundSize: "cover",
                                    backgroundPosition: "center"
                                }} />
                                <PageBreak height="4" />
                            </FeatureCard>
                        )}
                    </FeatureContainer>
                </AnimatedContainer>
            </PageSection>

            <PageSection className="flex flex-col bg-gray-100 dark:bg-mtxDarkGray" id="staff" padding>
                <AnimatedContainer className="flex flex-col gap-y-20" fadeDirection="right">
                    <div className="flex flex-col justify-start gap-y-5 w-full px-0 lg:px-20 pt-20">
                        <h2 className="lg:px-0 text-6xl font-black leading-10 tracking-tighter leading-extratight text-gray-900 dark:text-mtxWhite 2xl:text-7xl">Staff</h2>
                        <p className="dark:text-mtxWhite 2xl:text-xl">Meet the diligent, hard-working staff who dedicate their full commitment to Matrix Development.</p>
                    </div>

                    <FeatureContainer>
                        {!staff || staff.length === 0 ? <p className="dark:text-mtxWhite">
                            No staff to show here.
                        </p> : staff?.sort((a: GuildMember, b: GuildMember) => (guild?.roles?.find((role: Role): boolean => role.id === (b.roles as string[])[0])?.position as number) - (guild?.roles?.find((role: Role): boolean => role.id === (a.roles as string[])[0])?.position as number)).map((member: GuildMember): JSX.Element => <MemberCard key={member.user.id} member={member} nickname className="cursor-pointer" linkToProfile />)}
                    </FeatureContainer>
                </AnimatedContainer>
            </PageSection>

            <PageSection className="flex flex-col" id="events" padding>
                <AnimatedContainer className="flex flex-col gap-y-20" fadeDirection="left">
                    <div className="flex flex-col justify-start gap-y-5 w-full px-0 lg:px-20 pt-20">
                        <h2 className="lg:px-0 text-6xl font-black leading-10 tracking-tighter leading-extratight text-gray-900 dark:text-mtxWhite 2xl:text-7xl">Events</h2>
                        <p className="dark:text-mtxWhite 2xl:text-xl">View the latest events going on at Matrix Development.</p>
                    </div>

                    <FeatureContainer>
                        {!events || events?.length === 0 ? <p className="dark:text-mtxWhite">
                            No events to show here.
                        </p> : events && events.map && events.map((event: GuildScheduledEvent) => <EventCard event={event} key={event.id} />
                        )}
                    </FeatureContainer>
                </AnimatedContainer>
            </PageSection>
        </PageContainer>
    );
};

export default About;