import type {
    APIGuildChannel as GuildChannel,
    APIGuildMember as GuildMember,
    APIGuildScheduledEvent as GuildScheduledEvent,
    GuildChannelType
} from "discord-api-types/v10";
import { Calendar } from "../../icons/Calendar";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import type { Response as APIResponse } from "../../../types/api";
import { Icon, Image, Link, ReactTooltip } from "../Next";
import { Location } from "../../icons/Location";
import type { NextComponent } from "../../../types/main";
import { TextChannel } from "../../icons/TextChanenl";
import { VoiceChannel } from "../../icons/VoiceChannel";

import { channel } from "../../../lib/constants";
import { faEye, faUser } from "@fortawesome/free-solid-svg-icons";
import { formatShortDate } from "../../../lib/util/format";

interface EventCardProps {
    event: GuildScheduledEvent;
}

export const EventCard: NextComponent<EventCardProps> = ({
    event
}: EventCardProps): JSX.Element => {
    let av: HTMLDivElement | null;
    let pill: HTMLDivElement | null;

    const [member, setMember]: [
        GuildMember | null,
        Dispatch<SetStateAction<GuildMember | null>>
    ] = useState(null) as [
        GuildMember | null,
        Dispatch<SetStateAction<GuildMember | null>>
    ];
    const [channels, setChannels]: [
        GuildChannel<GuildChannelType>[] | null,
        Dispatch<SetStateAction<GuildChannel<GuildChannelType>[] | null>>
    ] = useState(null) as [
        GuildChannel<GuildChannelType>[] | null,
        Dispatch<SetStateAction<GuildChannel<GuildChannelType>[] | null>>
    ];

    useEffect((): void => {
        fetch(
            `/api/v${process.env.API_VERSION}/get/members/` + event.creator_id,
            {
                headers: {
                    authorization: process.env.API_KEY
                }
            }
        )
            .then(
                (res: Response): Promise<APIResponse<GuildMember>> => res.json()
            )
            .then((res: APIResponse<GuildMember>): void =>
                res.data ? setMember(res.data) : setMember(null)
            )
            .catch((): void => setMember(null));

        fetch(`/api/v${process.env.API_VERSION}/get/channels`, {
            headers: {
                authorization: process.env.API_KEY
            }
        })
            .then(
                (
                    res: Response
                ): Promise<APIResponse<GuildChannel<GuildChannelType>[]>> =>
                    res.json()
            )
            .then((res: APIResponse<GuildChannel<GuildChannelType>[]>): void =>
                res.data ? setChannels(res.data) : setChannels(null)
            )
            .catch((): void => setChannels(null));
    }, [event.creator_id]);

    return (
        <div className="w-full md:w-1/2 lg:w-1/2 pr-5 min-h-full">
            <div className="flex flex-col gap-y-1 w-full h-full pt-5 pr-5 pl-5 pb-3 place-content-between rounded-lg cursor-pointer bg-mtxLightGray hover:bg-mtxGray -translate-y-10 transition duration-500 ease-in-out">
                <div className="pb-2">
                    <div className="flex flex-row items-center justify-between">
                        <div className="flex flex-row items-center gap-x-1 text-gray-400 font-bold text-xs">
                            <Calendar className="text-indigo-300" />
                            <span>
                                {formatShortDate(
                                    new Date(
                                        Date.parse(event.scheduled_start_time)
                                    )
                                )}
                            </span>
                        </div>

                        <div className="flex flex-row gap-x-1 items-center">
                            <div
                                className="flex items-center"
                                ref={(
                                    ref: HTMLDivElement | null
                                ): HTMLDivElement | null => (av = ref)}
                                data-tip={`Created by ${member?.nick}`}>
                                <Image
                                    src={`https://cdn.discordapp.com/avatars/${event.creator_id}/${event.creator?.avatar}.png?size=4096`}
                                    alt={`${event.creator?.username}`}
                                    height={20}
                                    width={20}
                                    className="rounded-full"
                                />
                                <ReactTooltip
                                    class="tooltip w-max"
                                    place="top"
                                    effect="solid"
                                />
                            </div>

                            <div
                                className="flex flex-row gap-x-1 items-center bg-mtxGray text-gray-400 rounded-full text-xs px-1"
                                ref={(
                                    ref: HTMLDivElement | null
                                ): HTMLDivElement | null => (pill = ref)}
                                data-tip={`${event.user_count} ${
                                    event.user_count === 1
                                        ? "person is"
                                        : "people are"
                                } interested`}>
                                <Icon icon={faUser} className="h-2 " />
                                {event.user_count}
                                <ReactTooltip
                                    class="tooltip w-max"
                                    place="top"
                                    effect="solid"
                                />
                            </div>
                        </div>
                    </div>
                    <Link
                        href={`https://discord.com/events/${event.guild_id}/${event.id}`}>
                        <h1 className="font-bold tracking-tight text-lg text-mtxWhite hover:underline w-max">
                            {event.name}
                        </h1>
                    </Link>
                    <p className="text-xs text-gray-300">
                        {event.description
                            ? event.description
                            : "No description has been provided by the creator."}
                    </p>
                </div>

                <div className="flex flex-col">
                    <hr className="border-gray-500" />
                    {event.channel_id && channels && (
                        <div className="flex flex-row items-center pt-2 justify-between h-min">
                            <div className="flex flex-row items-center gap-x-2">
                                {channel[
                                    channels.find(
                                        (
                                            c: GuildChannel<GuildChannelType>
                                        ): boolean => c.id === event.channel_id
                                    )?.type as keyof typeof channel
                                ] === "GUILD_TEXT" && (
                                    <TextChannel className="text-gray-400" />
                                )}
                                {channel[
                                    channels.find(
                                        (
                                            c: GuildChannel<GuildChannelType>
                                        ): boolean => c.id === event.channel_id
                                    )?.type as keyof typeof channel
                                ] === "GUILD_VOICE" && (
                                    <VoiceChannel className="text-gray-400" />
                                )}

                                <span className="text-xs text-gray-400 hover:underline">
                                    <Link
                                        href={`https://discord.com/channels/${event.guild_id}/${event.channel_id}`}>
                                        {
                                            channels.find(
                                                (
                                                    channel: GuildChannel<GuildChannelType>
                                                ): boolean =>
                                                    channel.id ===
                                                    event.channel_id
                                            )?.name
                                        }
                                    </Link>
                                </span>
                            </div>

                            <div className="flex flex-row items-center gap-x-2">
                                <Link
                                    href={`https://discord.com/events/${event.guild_id}/${event.id}`}
                                    passHref>
                                    <a
                                        type="button"
                                        className="inline-flex flex-row gap-x-1 font-semibold items-center justify-center w-auto px-4 py-2 text-xs rounded-sm md:w-auto bg-indigo-400 hover:bg-indigo-300 text-mtxWhite">
                                        <Icon
                                            className="text-mtxWhite h-3"
                                            icon={faEye}
                                        />
                                        View
                                    </a>
                                </Link>
                            </div>
                        </div>
                    )}

                    {event["entity_metadata"] &&
                        event["entity_metadata"].location && (
                            <div className="flex flex-row items-center pt-2 justify-between h-min">
                                <div className="flex flex-row items-center gap-x-2">
                                    <Location className="text-gray-400" />
                                    <span className="text-xs text-gray-400">
                                        {event["entity_metadata"].location}
                                    </span>
                                </div>

                                <div className="flex flex-row items-center gap-x-2">
                                    <Link
                                        href={`https://discord.com/events/${event.guild_id}/${event.id}`}
                                        passHref>
                                        <a
                                            type="button"
                                            className="inline-flex flex-row gap-x-1 font-semibold items-center justify-center w-auto px-4 py-2 text-xs rounded-sm md:w-auto bg-indigo-400 hover:bg-indigo-300 text-mtxWhite">
                                            <Icon
                                                className="text-mtxWhite h-3"
                                                icon={faEye}
                                            />
                                            View
                                        </a>
                                    </Link>
                                </div>
                            </div>
                        )}
                </div>
            </div>
        </div>
    );
};
