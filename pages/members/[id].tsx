import { Dispatch, SetStateAction, useEffect, useState } from "react";
import type { GuildMember } from "../../types/api";
import type { NextPage } from "next";
import { NextRouter, useRouter } from "next/router";
import type { ParsedUrlQuery } from "querystring";
import type { Response as APIResponse } from "../../types/api";

const Profile: NextPage = () => {
    const [member, setMember]: [GuildMember | null, Dispatch<SetStateAction<GuildMember | null>>] = useState(null) as [GuildMember | null, Dispatch<SetStateAction<GuildMember | null>>];
    const router: NextRouter = useRouter();
    const { id }: ParsedUrlQuery = router.query;

    useEffect((): void => {
        fetch("/api/v1/get/members/" + id, {
            headers: {
                authorization: process.env.API_KEY
            }
        })
            .then((res: Response): Promise<APIResponse<GuildMember>> => res.json())
            .then((res: APIResponse<GuildMember>): void => res.data ? setMember(res.data) : setMember(null))
            .catch((): void => setMember(null));
    }, [id]);

    return (
        <div>
            <h1 className="text-mtxWhite">Hi {member && member.user ? member.user.username : ""}</h1>
        </div>
    );
};

export default Profile;