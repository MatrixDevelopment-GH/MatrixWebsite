import type {
    APIGuild as Guild,
    APIGuildMember as GuildMember
} from "discord-api-types/v10";
import type { NextPage } from "next";

import { PageContainer } from "../components/layout/containers/PageContainer";
import metadata from "../lib/data/meta.json";
import { fetchData } from "../lib/util/api";

import { Hero } from "../components/pages/index/Hero";
import { Power } from "../components/pages/index/Power";
import { Chillzone } from "../components/pages/index/Chillzone";
import { Connect } from "../components/pages/index/Connection";
import Features from "../components/pages/index/Feature";
import Boosters from "../components/pages/index/Boosters";
import { Reviews } from "../components/pages/index/Reviews";
import { CallToActions } from "../components/pages/index/CallToAction";

interface HomeProps {
    boosters: GuildMember[] | null;
    guild: Guild | null;
}

const Home: NextPage<HomeProps> = ({
    boosters,
    guild
}: HomeProps): JSX.Element => {
    return (
        <PageContainer metadata={metadata["home"]} nav footer>
            <Hero />
            <Power />
            <Chillzone />
            <Connect />
            <Features guild={guild} />
            <Boosters boosters={boosters} />
            <Reviews />
            <CallToActions />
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
