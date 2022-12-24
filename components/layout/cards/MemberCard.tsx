import type { APIGuildMember as GuildMember } from "discord-api-types/v10";
import { Link } from "../Next";
import type { NextComponent } from "../../../types/main";

interface MemberCardProps {
    className?: string;
    member: GuildMember;
    nickname?: boolean;
    linkToProfile?: boolean;
}

export const MemberCard: NextComponent<MemberCardProps> = ({
    member,
    nickname,
    className,
    linkToProfile
}: MemberCardProps): JSX.Element => {
    return linkToProfile ? (
        <Link href={`/members/${member.user?.id}`}>
            <div
                className={
                    className +
                    " " +
                    "flex flex-col gap-y-5 w-full md:w-1/2 lg:w-1/4 ease-in-out pr-12 justify-start text-center hover:scale-110 transform duration-700"
                }>
                <div className="h-full w-full">
                    <div
                        className="h-24 w-24 rounded-full mx-auto"
                        style={{
                            backgroundImage: `url(https://cdn.discordapp.com/avatars/${member.user?.id}/${member.user?.avatar}.png?size=4096)`,
                            backgroundRepeat: "no-repeat",
                            backgroundSize: "cover",
                            backgroundPosition: "center"
                        }}
                    />
                </div>

                <div className="h-full w-full flex flex-col justify-center">
                    <h2 className="font-black tracking-tighter text-xl text-gray-800 dark:text-mtxWhite">
                        {member.user?.username}#{member.user?.discriminator}
                    </h2>
                    {nickname && (
                        <p className="dark:text-mtxWhite">{member.nick}</p>
                    )}
                </div>
            </div>
        </Link>
    ) : (
        <div
            className={
                className +
                " " +
                "flex flex-col gap-y-5 w-full md:w-1/2 lg:w-1/4 ease-in-out pr-12 justify-start text-center"
            }>
            <div className="h-full w-full">
                <div
                    className="h-24 w-24 rounded-full mx-auto"
                    style={{
                        backgroundImage: `url(https://cdn.discordapp.com/avatars/${member.user?.id}/${member.user?.avatar}.png?size=4096)`,
                        backgroundRepeat: "no-repeat",
                        backgroundSize: "cover",
                        backgroundPosition: "center"
                    }}
                />
            </div>

            <div className="h-full w-full flex flex-col justify-center">
                <h2 className="font-black tracking-tighter text-xl text-gray-800 dark:text-mtxWhite">
                    {member.user?.username}#{member.user?.discriminator}
                </h2>
                {nickname && (
                    <p className="dark:text-mtxWhite">{member.nick}</p>
                )}
            </div>
        </div>
    );
};
