import packageJson from "../package.json";

/**
 * Meta data value constants.
 */
export const meta = {
    "site-name": "Matrix Development",
    "theme-color": "#C83394", //"#2B3BB5",
    url:
        process.env.NODE_ENV === "production"
            ? "https://matrixdev.xyz/"
            : "http://localhost:3000",
    icon: "/assets/img/lZzmDkdGNWiMwCniFlBhX145acTSJABa.png",
    iconType: "png",
    image: "/assets/img/rjTiRpRuVriELAec6MlBoYA4caG0dEQt.png",
    keywords: packageJson.keywords
};

/**
 * Links.
 */
export const links = {
    home: "/",
    docs: "/docs",
    status: "/status",
    support: "/support",
    lynx: "/invite/lynx",
    adix: "/invite/adix",
    discord: "/discord",
    twitter: "/twitter",
    instagram: "/instagram",
    github: "/github",
    reddit: "/reddit"
};

/**
 * Discord user flags.
 */
export const flags = {
    1: "STAFF", // Discord Employee
    2: "PARTNER", // Partnered Server Owner
    4: "HYPESQUAD", //	HypeSquad Events Member
    8: "BUG_HUNTER_LEVEL_1", // Bug Hunter Level 1
    64: "HYPESQUAD_ONLINE_HOUSE_1", // Hypesquad Bravery
    128: "HYPESQUAD_ONLINE_HOUSE_2", // House Brilliance
    256: "HYPESQUAD_ONLINE_HOUSE_3", // House Balance
    512: "PREMIUM_EARLY_SUPPORTER", // Early Nitro Supporter
    1024: "TEAM_PSEUDO_USER", // User is a team
    16384: "BUG_HUNTER_LEVEL_2", // Bug Hunter Level 2
    65536: "VERIFIED_BOT", // Verified Bot
    131072: "VERIFIED_DEVELOPER", // Early Verified Bot Developer
    262144: "CERTIFIED_MODERATOR", // Discord Certified Moderator
    524288: "BOT_HTTP_INTERACTIONS", // Bot uses only HTTP interactions and is shown in the online member list
    4194304: "ACTIVE_DEVELOPER" // User is an Active Developer
};

/**
 * Discord channel types.
 */
export const channel = {
    0: "GUILD_TEXT",
    1: "DM",
    2: "GUILD_VOICE",
    3: "GROUP_DM",
    4: "GUILD_CATEGORY",
    5: "GUILD_NEWS",
    10: "GUILD_NEWS_THREAD",
    11: "GUILD_PUBLIC_THREAD",
    12: "GUILD_PRIVATE_THREAD",
    13: "GUILD_STAGE_VOICE",
    14: "GUILD_DIRECTORY",
    15: "GUILD_FORUM"
};

/**
 * Application form webhooks.
 */
export const applicationWebhooks = {
    developer:
        "https://discord.com/api/webhooks/908932774449258586/O5oNqzCcDEFcaV-K7_PLSPG8lmHzu0DgewPI28FsshSD8PCiW0RM8V1-n8-KmmOqaP_M",
    support:
        "https://discord.com/api/webhooks/908932774449258586/O5oNqzCcDEFcaV-K7_PLSPG8lmHzu0DgewPI28FsshSD8PCiW0RM8V1-n8-KmmOqaP_M",
    moderator:
        "https://discord.com/api/webhooks/908932774449258586/O5oNqzCcDEFcaV-K7_PLSPG8lmHzu0DgewPI28FsshSD8PCiW0RM8V1-n8-KmmOqaP_M",
    marketing:
        "https://discord.com/api/webhooks/908932774449258586/O5oNqzCcDEFcaV-K7_PLSPG8lmHzu0DgewPI28FsshSD8PCiW0RM8V1-n8-KmmOqaP_M",
    public: "https://discord.com/api/webhooks/908932774449258586/O5oNqzCcDEFcaV-K7_PLSPG8lmHzu0DgewPI28FsshSD8PCiW0RM8V1-n8-KmmOqaP_M"
};

/**
 * Roles from the staff server to exclude.
 */
export const excludedRoles: string[] = [
    "993702005895864371",
    "1017738074807083068",
    "1022844273818861618"
];
