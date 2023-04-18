import { useState, useEffect } from "react";

import { AnimatedContainer } from "../components/layout/containers/AnimatedContainer";
import { AnimatedLink } from "../components/layout/components/AnimatedLink";
import type {
    APIGuild as Guild,
    APIGuildMember as GuildMember
} from "discord-api-types/v10";
import { CallToAction } from "../components/layout/sections/CallToAction";
import { Discord } from "../components/icons/Discord";
import type { Feature } from "../types/main";
import { FeatureCard } from "../components/layout/cards/FeatureCard";
import { FeatureContainer } from "../components/layout/containers/FeatureContainer";
import { IllustrationContainer } from "../components/layout/containers/IllustrationContainer";
import { Link } from "../components/layout/Next";
import { MemberCard } from "../components/layout/cards/MemberCard";
import type { NextPage } from "next";
import { PageBreak } from "../components/utils/PageBreak";
import { PageContainer } from "../components/layout/containers/PageContainer";
import { PageSection } from "../components/layout/sections/PageSection";
import { ReviewCard } from "../components/layout/cards/ReviewCard";
import { TextContainer } from "../components/layout/containers/TextContainer";
import { TextContent } from "../components/layout/components/TextContent";
import { TextHeader } from "../components/layout/components/TextHeader";

import illustrations from "../components/illustrations/exports";
import metadata from "../lib/data/meta.json";
import reviews from "../lib/data/reviews.json";

import { fetchData } from "../lib/util/api";
import { getFeatures } from "../lib/util/features";

interface HomeProps {
    boosters: GuildMember[] | null;
    guild: Guild | null;
}

const Home: NextPage<HomeProps> = ({
    boosters,
    guild
}: HomeProps): JSX.Element => {
    const originalName = "Matrix."
    const [name, setName] = useState("Matrix.")
    const letters = "AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWwXxYyZz'!-+.,<>"

    useEffect(() => {
        let iterations = 0;

        const interval = setInterval(() => {
            let tempName = name
            tempName = tempName.split("")
            .map((letter, index) => {
                if (index < iterations) {
                    return originalName[index];
                }
                return letters[Math.floor(Math.random() * letters.length)]
            })
            .join("")
            setName(tempName)
      
            if (iterations >= originalName.length) stop(interval)
      
            iterations += 1 / 5;
        }, 30);
        
        return () => {
            clearInterval(interval);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    function stop(interval: any) {
        console.log('stop')
        clearInterval(interval)
    }

    return (
        <PageContainer metadata={metadata["home"]} nav footer>
            <PageSection id="header">
                <div
                    className="container max-w-lg px-4 py-32 mx-auto my-auto md:max-w-none text-center"
                    data-aos="fade-up"
                    data-aos-duration="1000">
                    <h1 className="dark:text-mtxWhite w-full text-5xl font-black leading-10 tracking-tight lg:tracking-tighter text-gray-900 sm:leading-none md:text-6xl lg:text-7xl flex flex-col gap-y-2 md:gap-y-0">
                        <span className="inline md:block">
                            Enter the reality of the{" "}
                            <span
                                className="hover:brightness-50 transition duration-50"
                                style={{
                                    backgroundImage:
                                        "linear-gradient(90deg, rgba(154,19,112,1) 0%, rgba(182,87,169,1) 43%, rgba(24,175,242,1) 100%)",
                                    backgroundClip: "text",
                                    color: "transparent",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent"
                                }}
                                
                                >
                                {name}
                            </span>
                        </span>
                    </h1>
                    <div className="mx-auto mt-5 dark:text-mtxWhite md:mt-12 md:max-w-xl md:text-center lg:text-lg text-gray-700">
                        Welcome to the homepage of the aspiring organisation
                        with big ideas. A passionate, engaging community. The
                        next generation of developers.
                    </div>
                    <div className="flex flex-row justify-center items-center content-center gap-x-5 gap-y-5 mt-12 text-center">
                        <span className="relative inline-flex w-auto">
                            <a
                                onClick={(): void =>
                                    window.scrollTo({
                                        top: document.getElementById(
                                            "introduction"
                                        )
                                            ? (
                                                  document.getElementById(
                                                      "introduction"
                                                  ) as HTMLElement
                                              ).offsetTop
                                            : 0,
                                        behavior: "smooth"
                                    })
                                }
                                type="button"
                                className="drop-shadow-2xl inline-flex items-center justify-center w-auto px-8 py-4 text-sm md:text-base font-bold leading-6 text-white bg-indigo-600 border border-transparent rounded-lg md:w-auto hover:bg-indigo-500 transition duration-500 ease-in-out transform hover:-translate-y-1 cursor-pointer">
                                Learn More
                            </a>
                        </span>
                        <span className="relative inline-flex w-auto">
                            <Link href="/discord" passHref>
                                <a
                                    type="button"
                                    className="drop-shadow-2xl inline-flex items-center justify-center w-auto px-8 py-4 text-sm md:text-base font-bold leading-6 text-mtxGray bg-white border border-transparent rounded-lg md:w-auto hover:bg-gray-200 transition duration-500 ease-in-out transform hover:-translate-y-1 focus-none">
                                    Join Us
                                </a>
                            </Link>
                        </span>
                    </div>
                </div>
            </PageSection>

            <PageSection
                className="bg-gray-100 dark:bg-mtxDarkGray py-20  md:py-0 md:px-0"
                id="introduction">
                <div
                    className="w-full lg:w-1/2 h-full flex flex-col justify-center justify-items-center gap-y-8 px-10 md:px-20"
                    data-aos="fade-right"
                    data-aos-duration="1000"
                    data-aos-offset="200"
                    data-aos-easing="ease-in-sine">
                    <span className="bg-gray-300 text-gray-700 font-bold rounded-full px-2 py-1 uppercase w-max text-xs hover:text-mtxBlue">
                        Welcome to Matrix Development
                    </span>
                    <h1 className="text-5xl md:text-7xl font-black leading-10 tracking-tight leading-tightest lg:tracking-tighter text-gray-900 dark:text-mtxWhite 2xl:text-7xl">
                        Powering the developers.
                    </h1>
                    <p className="dark:text-mtxWhite 2xl:text-xl">
                        We&apos;re a small collective of imaginative developers
                        aiming high, inspired by our love for programming. We
                        believe in assisting the growth and developers of
                        developers all kind, new or experienced and pride
                        ourselves on the things we can do in order to make a
                        difference to people across the world.
                    </p>

                    <span className="relative inline-flex w-auto">
                        <Link href="/discord" passHref>
                            <a
                                type="button"
                                className="drop-shadow-2xl inline-flex items-center justify-center w-auto px-8 py-4 text-base font-bold leading-6 text-white dark:text-gray-900 bg-black dark:bg-mtxWhite border border-transparent rounded-lg md:w-auto hover:bg-gray-900 transition duration-500 ease-in-out transform hover:-translate-y-1">
                                Get Started
                            </a>
                        </Link>
                    </span>
                </div>

                <div
                    className="w-0 lg:w-1/2 min-h-screen"
                    style={{
                        background:
                            "url(/assets/img/EEkxT1z8FT3TkWgusOlMJFJU810UlX2c.gif)",
                        backgroundRepeat: "no-repeat",
                        backgroundSize: "cover",
                        backgroundPosition: "center"
                    }}></div>
            </PageSection>

            <PageSection id="hangout" padding>
                <IllustrationContainer position="left" animated="up">
                    <illustrations.Hangout className="hidden md:block h-full w-full" />
                </IllustrationContainer>

                <TextContainer position="right" animated="up">
                    <TextHeader>
                        Your <span className="text-indigo-500">ultimate</span>{" "}
                        Discord chillzone.
                    </TextHeader>
                    <TextContent>
                        We believe that inclusion of all people is a must.
                        That&apos;s why Matrix Development has decided to become
                        not just an organisation specific to developers, but to
                        any ordinary Discord user. We&apos;ve created a
                        welcoming, interactive and engaging community
                        environment with giveaways, events, self roles and much
                        more. So what are you waiting for? Come on in!
                        <br />
                        <br />
                        <AnimatedLink
                            href="/discord"
                            id="link-bar-three"
                            text="Join the community"
                        />
                    </TextContent>
                </TextContainer>
            </PageSection>

            <PageSection
                className="bg-gray-100 dark:bg-mtxDarkGray"
                id="developers"
                padding>
                <TextContainer position="left" animated="up">
                    <TextHeader>
                        Providing{" "}
                        <span className="text-indigo-500">support</span> for
                        developers.
                    </TextHeader>
                    <TextContent>
                        Are you a developer needing help with those ambitious
                        projects, school assignments or simply want to learn
                        more? We&apos;ve got you covered with dedicated
                        programming support channel consisting of several text
                        channels covering an extensive variation of
                        programming/scripting languages.
                        <br />
                        <br />
                        <AnimatedLink
                            href="/discord"
                            id="link-bar-four"
                            text="Get started"
                        />
                    </TextContent>
                </TextContainer>

                <IllustrationContainer position="right" animated="up">
                    <illustrations.Programming className="hidden md:block w-full h-full lg:scale-110" />
                </IllustrationContainer>
            </PageSection>

            <PageSection id="updates" padding>
                <IllustrationContainer position="left" animated="up">
                    <illustrations.Announcements className="w-full h-full hidden md:block lg:scale-110" />
                </IllustrationContainer>

                <TextContainer position="right" animated="up">
                    <TextHeader>
                        Keeping you{" "}
                        <span className="text-indigo-500">connected.</span>
                    </TextHeader>
                    <TextContent>
                        Server members can often feel overwhelmed by servers
                        with several announcement/update-purposed channels
                        scattered all over the place. That&apos;s why we&apos;ve
                        decided to create a dedicated channel category and
                        in-website blog to neatly organize the important updates
                        in once place.
                        <br />
                        <br />
                        <AnimatedLink
                            href="/about#events"
                            id="link-bar-five"
                            text="View the latest updates"
                        />
                    </TextContent>
                </TextContainer>
            </PageSection>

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
                            Enjoy the following perks of being part of our
                            awesome Discord community, and much more!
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

            <PageSection className="flex flex-col" id="boosters" padding>
                <div className="flex flex-col gap-y-20">
                    <div className="flex flex-col justify-start gap-y-5 w-full px-0 lg:px-20 pt-20">
                        <h2 className="lg:px-0 text-6xl font-black leading-10 tracking-tighter leading-extratight text-gray-900 dark:text-mtxWhite 2xl:text-7xl">
                            Boosters
                        </h2>
                        <p className="dark:text-mtxWhite 2xl:text-xl">
                            A special thanks to the awesome people powering an
                            awesome community.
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
                            Here&apos;s what members and customers have to say
                            about us.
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

            <CallToAction id="join">
                <h1
                    className="text-4xl md:text-6xl font-black leading-10 tracking-tight leading-extratight text-gray-900 dark:text-white"
                    data-aos="fade-up"
                    data-aos-duration="1000">
                    Ready to join the crew?
                </h1>
                <button
                    className="w-max flex flex-row gap-x-3 items-center px-8 py-4 text-xs md:text-base font-medium leading-6 text-center text-white transition bg-blue-700 rounded shadow ripple hover:shadow-lg hover:bg-blue-800 focus:outline-none"
                    data-aos="fade-up"
                    data-aos-duration="1000">
                    <Discord className="h-6 md:h-8" style={{ fill: "white" }} />
                    Join us on Discord
                </button>
            </CallToAction>
        </PageContainer>
    );
};

export async function getServerSideProps(): Promise<{
    props: HomeProps;
}> {
    const guild: Guild | undefined = await fetchData<Guild>(
        `https://discord.com/api/v${process.env.DISCORD_API_VERSION}/guilds/${process.env.SERVER_ID}?with_counts=true`
    );

    const boosters: GuildMember[] = [];
    let highestId: string | undefined = undefined;

    if (guild && guild.approximate_member_count) {
        const members: number = guild.approximate_member_count;
        const threshold: number = parseInt(
            (parseInt(members.toString()[0]) + 1).toString() + "000"
        );

        for (let i: number = 1000; i <= threshold; i += 1000) {
            if (!highestId) {
                const data: GuildMember[] | undefined = await fetchData<
                    GuildMember[]
                >(
                    `https://discord.com/api/v${process.env.DISCORD_API_VERSION}/guilds/${process.env.SERVER_ID}/members?limit=1000`
                );

                if (data) {
                    highestId = data[data.length - 1].user?.id;

                    data.filter(
                        (member: GuildMember): boolean =>
                            member.roles.includes(
                                "764581469108043788"
                            ) as boolean
                    ).forEach((member: GuildMember): number =>
                        boosters.push(member)
                    );
                }
            } else if (highestId) {
                const data: GuildMember[] | undefined = await fetchData<
                    GuildMember[]
                >(
                    `https://discord.com/api/v${process.env.DISCORD_API_VERSION}/guilds/${process.env.SERVER_ID}/members?limit=1000&after=${highestId}`
                );

                if (data) {
                    highestId = data[data.length - 1].user?.id;

                    data.filter(
                        (member: GuildMember): boolean =>
                            member.roles.includes(
                                "764581469108043788"
                            ) as boolean
                    ).forEach((member: GuildMember): number =>
                        boosters.push(member)
                    );
                }
            }
        }
    }

    return {
        props: {
            boosters: boosters.length > 0 ? boosters : null,
            guild: guild || null
        }
    };
}

export default Home;
