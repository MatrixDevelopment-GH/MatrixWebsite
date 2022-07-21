import { Balance } from "../../components/icons/Balance";
import type { Bits, GuildMember, Role } from "../../types/api";
import { Booster } from "../../components/icons/Booster";
import { Bravery } from "../../components/icons/Bravery";
import { Brilliance } from "../../components/icons/Brilliance";
import type { GetServerSidePropsContext, NextPage } from "next";
import type { Guild } from "../../types/api";
import { Head, Image } from "../../lib/next/components";
import { PageContainer } from "../../components/layout/PageContainer";
import { PageSection } from "../../components/layout/PageSection";
import { ParsedUrlQuery } from "querystring";
import { ReactTooltip } from "../../lib/next/components";

import { flags, meta } from "../../lib/constants";
import { formatDate, formatFullDate } from "../../lib/util/format";
import { prisma } from "../../lib/client";

type PageProps = {
    guild: Guild | null;
    member: GuildMember | null;
    about: string | null;
};

const Profile: NextPage<PageProps> = ({ guild, member, about }: PageProps) => {
    const title: string = member && member.user ? `${member.user.username}#${member.user.discriminator} | Matrix Development` : "Member not found | Matrix Development";
    const description: string = member && member.user ? `View ${member.user.username}'s Matrix Development server member profile on the Matrix Development website, one of the many awesome server members of the community powering developers.` : "Mmeber not found.";
    let timestamp: HTMLSpanElement | null

    return (
        <PageContainer nav footer>
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <meta name="title" content={title} />
                <meta name="description" content={description} />

                <meta name="theme-color" content={meta["theme-color"]} />
                <meta name="apple-mobile-web-app-status-bar-style" content={meta["theme-color"]} />
                <meta name="msapplication-navbutton-color" content={meta["theme-color"]} />

                <meta property="og:type" content="website" />
                <meta property="og:url" content={meta.url} />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:image" content={`https://cdn.discordapp.com/avatars/${member?.user.id}/${member?.user.avatar}.png?size=4096`} />
                <meta property="og:site_name" content="Matrix Development" />

                <title>{title}</title>
                <link rel="icon" type={meta.iconType} href={meta.icon} />
                <link rel="shortcut icon" type={meta.iconType} href={meta.icon} />
                <link rel="apple-touch-icon" type={meta.iconType} href={meta.icon} />
            </Head>
            {member && member.user ? <PageSection className="bg-mtxWhite dark:bg-mtxGray py-20 mt-10">
                <div className="flex flex-col bg-mtxWhite dark:bg-mtxGray rounded-lg w-5/6 gap-y-10">
                    <div className="w-full flex flex-row justify-between">
                        <div className="flex flex-row gap-x-5 items-center dark:text-mtxWhite">
                            <Image src={`https://cdn.discordapp.com/avatars/${member?.user.id}/${member?.user.avatar}.png?size=4096`} alt="Profile picture" height={130} width={130} className="rounded-full" />
                            <div className="flex flex-col gap-y-1">
                                <p className="text-2xl md:text-4xl font-extrabold tracking-tighter w-full flex flex-row items-center 2xl:text-6xl">{member?.user.username}<span className="text-gray-600 font-black tracking-tighter">#{member?.user.discriminator}</span>{member.premium_since && <Booster className="text-pink-500 ml-2" tooltip />}</p>
                                {member.nick && <p className="text-sm 2xl:text-lg"><strong>AKA</strong> {member.nick}</p>}
                            </div>
                        </div>

                        <div className="flex flex-row gap-x-3">
                            {   // @ts-ignore
                                flags[member?.user.public_flags as Bits] === "HYPESQUAD_ONLINE_HOUSE_1" && <Bravery tooltip />
                            }
                            {   // @ts-ignore
                                flags[member?.user.public_flags as Bits] === "HYPESQUAD_ONLINE_HOUSE_2" && <Brilliance tooltip />
                            }
                            {   // @ts-ignore
                                flags[member?.user.public_flags as Bits] === "HYPESQUAD_ONLINE_HOUSE_3" && <Balance tooltip />
                            }
                        </div>
                    </div>

                    <div className="flex flex-col gap-y-3">
                        <div className="flex flex-col gap-y-5">
                            <p className="dark:text-mtxWhite">Joined at <span ref={(ref: HTMLSpanElement | null): HTMLSpanElement | null => timestamp = ref} className="bg-gray-300 rounded-sm px-1 dark:text-mtxGray"
                                data-tip={formatFullDate(new Date(Date.parse(member.joined_at)))} onMouseEnter={(): {} => ReactTooltip.show(timestamp as HTMLSpanElement)}
                                onMouseLeave={(): {} => ReactTooltip.hide(timestamp as HTMLSpanElement)}
                            >{formatDate(new Date(Date.parse(member.joined_at)))}</span></p>
                            <ReactTooltip class="tooltip" effect="solid" />
                            <hr />
                        </div>
                        {about && <>
                            <h1 className="text-xl font-black tracking-tighter dark:text-mtxWhite">About</h1>
                            <p>{about}</p>
                        </>}
                        <h1 className="text-xl font-black tracking-tighter dark:text-mtxWhite">Roles</h1>
                        <div className="w-full flex flex-row flex-wrap gap-x-1 gap-y-1">
                            {member.roles?.map((r: string): JSX.Element => {
                                const role: Role | undefined = guild?.roles.find((role: Role): boolean => role.id === r);
                                return <div key={r} className="flex flex-row gap-x-1 text-xs items-center text-mtxWhite" style={{
                                    backgroundColor: "#292b2f",
                                    paddingRight: "1rem",
                                    paddingLeft: "1rem",
                                    paddingTop: "0.5rem",
                                    paddingBottom: "0.5rem",
                                    width: "max-content",
                                    borderRadius: "0.25rem"
                                }}>
                                    <div className="rounded-full h-2 w-2" style={{
                                        backgroundColor: role?.color ? "#" + role?.color.toString(16).padStart(6, "0") : "rgb(185, 187, 190)"
                                    }} />
                                    {role && role.icon && <Image src={`https://cdn.discordapp.com/role-icons/${role.id}/${role.icon}.webp?size=4096&quality=lossless`} alt={role.name} height={12} width={12} />}
                                    <p>{role ? role.name : ""}</p>
                                </div>;
                            })}
                        </div>
                    </div>
                </div>
            </PageSection> : <PageSection className="dark:bg-mtxGray" padding>
                <h1 className="text-2xl dark:text-mtxWhite">Member not found.</h1>
            </PageSection>}
        </PageContainer>
    );
};

export async function getServerSideProps(context: GetServerSidePropsContext): Promise<{
    redirect?: {
        permanent: boolean;
        destination: string;
    },
    props?: PageProps;
}> {
    const guildRes: Response = await fetch("https://discord.com/api/v9/guilds/755687537753718815?with_counts=true", {
        headers: {
            "Authorization": `Bot ${process.env.TOKEN}`
        }
    });

    let about: string | null;
    const guild: Guild = await guildRes.json();
    const { id } = context.params as ParsedUrlQuery;

    /*if (id) {
        if (await prisma.userProfile.findUnique({
            where: {
                userID: id as string
            }
        }) && (await prisma.userProfile.findUnique({
            where: {
                userID: id as string
            }
        }))?.description) {
            about = (await prisma.userProfile.findUnique({
                where: {
                    userID: id as string
                }
            }))?.description as string;
        } else about = null;
    } else*/ about = null;

    const res: Response = (await fetch(`https://discord.com/api/v9/guilds/755687537753718815/members/${id}`, {
        headers: {
            "Authorization": `Bot ${process.env.TOKEN}`
        }
    }));

    if (!res.ok) return {
        redirect: {
            permanent: false,
            destination: "/404",
        }
    }

    const member: GuildMember = await res.json() as GuildMember;

    member?.roles?.sort((a: string, b: string): number => (guild?.roles?.find((role: Role): boolean => role.id === b)?.position as number) - (guild?.roles?.find((role: Role): boolean => role.id === a)?.position as number));

    return {
        props: {
            member: member || null,
            guild: guild || null,
            about
        }
    };
}

export default Profile;