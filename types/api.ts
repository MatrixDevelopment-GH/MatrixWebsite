import type { NextApiRequest, NextApiResponse } from "next";

export type Bits = 1 | 2 | 4 | 8 | 64 | 128 | 256 | 512 | 2014 | 16384 | 65536 | 131072 | 262144 | 524288;

export type Emoji = {
    animated: boolean;
    available: boolean;
    id: string;
    managed: boolean;
    name: string;
    require_colons: string;
    roles: string;
};

export type Guild = {
    afk_channel_id: string | null;
    afk_timeout: number;
    application_id: string | null;
    approximate_member_count: number;
    approximate_presence_count: number;
    banner: string | null;
    default_message_notifications: number;
    description: string;
    discovery_splash: string;
    emojis: Emoji[];
    explicit_content_filter: number;
    features: string[];
    hub_type: string | null;
    icon: string;
    id: string;
    max_members: number;
    max_presences: number | null;
    max_video_channel_users: number;
    mfa_level: number;
    name: string;
    nsfw: boolean;
    nsfw_level: number;
    owner_id: string;
    preferred_locale: string;
    premium_progress_bar_enabled: boolean;
    premium_subscription_count: number;
    premium_tier: number;
    public_updates_channel_id: string;
    region: string;
    roles: Role[];
    rules_channel_id: string;
    splash: string;
    stickers: Sticker[];
    system_channel_flags: number;
    system_channel_id: string;
    vanity_url_code: string | null;
    verification_level: number;
    widget_channel_id: string | null;
    widget_enabled: boolean;
};

export type GuildChannel = {
    id: string;
    type: number;
    guild_id?: string;
    position: string;
    permission_overwrites?: Object[];
    name?: string;
    topic?: string;
    nsfw?: boolean;
    last_message_id?: string;
    bitrate?: number;
    user_limit?: number;
    rate_limit_per_user?: number;
    recipients?: User[];
    icon?: string;
    owner_id?: string;
    application_id?: string;
    parent_id?: string;
    last_pin_timestamp?: string;
    rtc_region?: string;
    video_quality_mode?: number;
    message_count?: number;
    member_count?: number;
    thread_metadata?: ThreadMetadata;
    member?: ThreadMember;
    default_auto_archive_duration?: string;
    permissions?: string;
    flags?: number;
}

export type GuildMember = {
    roles: string[] | null;
    nick: string | null;
    avatar: string | null;
    premium_since: string | null;
    joined_at: string;
    is_pending: boolean;
    pending: boolean | null;
    communication_disabled_until: string | null;
    flags: number;
    user: User;
    mute: false;
    deaf: false;
};

export type GuildScheduledEvent = {
    channel_id: string | null;
    creator: User;
    creator_id: string;
    description: string;
    entity_id: string | null;
    entity_metadata: {
        location: string | null;
    };
    entity_type: number;
    id: string;
    guild_id: string;
    image: string | null;
    name: string;
    privacy_level: number;
    scheduled_end_time: string;
    scheduled_start_time: string;
    sku_ids: any[];
    status: number;
    user_count?: number;
}

export type RateLimiter = {
    check: (req: NextApiRequest, res: NextApiResponse<Response>, limit: number, token: string) => Promise<void>;
};

export type Response<T = any> = {
    code: number;
    message: string;
    data?: T;
};

export type Role = {
    color: number;
    hoist: number;
    icon: string | null;
    id: "755687537753718815";
    managed: boolean;
    mentionable: boolean;
    name: string;
    permissions: boolean;
    position: number;
    unicode_emoji: string | null;
};

export type Sticker = {
    asset: string;
    available: boolean;
    description: string;
    format_type: number;
    guild_id: string;
    id: string;
    name: string;
    tags: string;
    type: number;
};

export type ThreadMember = {
    id?: string;
    user_id?: string;
    join_timestamp: string;
    flags: number;
}

export type ThreadMetadata = {
    archived: boolean;
    auto_archive_duration: number;
    archive_timestamp: string;
    locked: boolean;
    invitable?: boolean;
    create_timestamp?: string;
}

export type User = {
    id: string;
    username: string;
    avatar: string;
    discriminator: string;
    public_flags: number;
};