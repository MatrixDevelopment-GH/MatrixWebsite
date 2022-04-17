import { Balance } from "../../components/icons/Balance";
import type { Bits, GuildMember, Role } from "../../types/api";
import { Booster } from "../../components/icons/Booster";
import { Bravery } from "../../components/icons/Bravery";
import { Brilliance } from "../../components/icons/Brilliance";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import type { Guild } from "../../types/api";
import { Image } from "../../lib/next/components";
import type { NextPage } from "next";
import { NextRouter, useRouter } from "next/router";
import { PageContainer } from "../../components/layout/PageContainer";
import { PageSection } from "../../components/layout/PageSection";
import type { ParsedUrlQuery } from "querystring";
import { ReactTooltip } from "../../lib/next/components";
import type { Response as APIResponse } from "../../types/api";

import { flags } from "../../lib/constants";
import { formatDate, formatFullDate } from "../../lib/util/format";

const Profile: NextPage = () => {
    const [guild, setGuild]: [Guild | null, Dispatch<SetStateAction<null | any>>] = useState(null) as [Guild | null, Dispatch<SetStateAction<null | any>>];
    const [member, setMember]: [GuildMember | null, Dispatch<SetStateAction<GuildMember | null>>] = useState(null) as [GuildMember | null, Dispatch<SetStateAction<GuildMember | null>>];
    const router: NextRouter = useRouter();
    const { id }: ParsedUrlQuery = router.query;
    let timestamp: HTMLSpanElement | null;

    useEffect((): void => {
        fetch("/api/v1/get/members/" + id, {
            headers: {
                authorization: process.env.API_KEY
            }
        })
            .then((res: Response): Promise<APIResponse<GuildMember>> => res.json())
            .then((res: APIResponse<GuildMember>): void => {
                fetch("/api/v1/get/guild", {
                    headers: {
                        authorization: process.env.API_KEY
                    }
                })
                    .then((response: Response): Promise<APIResponse<Guild>> => response.json())
                    .then((response: APIResponse<Guild>): void => {
                        setGuild(response.data);

                        if (res.data) {
                            if (res.data.roles) {
                                res.data.roles = res.data.roles.sort((a: string, b: string): number => (response.data?.roles?.find((role: Role): boolean => role.id === b)?.position as number) - (response.data?.roles?.find((role: Role): boolean => role.id === a)?.position as number));
                                setMember(res.data);
                            } else setMember(res.data);
                        } else setMember(null);
                    })
                    .catch((): void => setGuild(null));
            })
            .catch((): void => setMember(null));
    }, [id]);

    return member ? (
        <PageContainer nav footer metadata={{
            title: `${member.user.username}#${member.user.discriminator} | Matrix Development`,
            description: `View ${member.user.username}'s Matrix Development server member profile on the Matrix Development website, one of the many awesome server members of the community powering developers.`
        }}>
            <PageSection className="bg-mtxWhite dark:bg-mtxGray py-20 mt-10">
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
            </PageSection>
        </PageContainer>
    ) : (
        <PageContainer nav footer metadata={{
            title: "Member not found",
            description: `Member not found.`,
        }}>
            <PageSection className="dark:bg-mtxGray" padding>
                <h1 className="text-2xl dark:text-mtxWhite">Member not found.</h1>
            </PageSection>
        </PageContainer>
    );
};

export default Profile;