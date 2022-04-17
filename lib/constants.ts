export const meta = {
    "theme-color": "#C83394", //"#2B3BB5",
    url: process.env.NODE_ENV === "production" ? "https://matrixdev.xyz/" : "http://localhost:3000",
    icon: "/assets/img/lZzmDkdGNWiMwCniFlBhX145acTSJABa.png",
    iconType: "png",
    image: "/assets/img/rjTiRpRuVriELAec6MlBoYA4caG0dEQt.png"
};

export const channels = {
    WEB_DEV: "https://discord.com/channels/755687537753718815/936007324710076437",
    JAVASCRIPT_TYPESCRIPT: "https://discord.com/channels/755687537753718815/936007137111445524",
    PYTHON: "https://discord.com/channels/755687537753718815/936007166307991553",
    C_LANGS: "https://discord.com/channels/755687537753718815/936007201389166694",
    ANNOUNCEMENTS: "https://discord.com/channels/755687537753718815/755711571530874920",
    OFF_TOPIC_ANNOUNCEMENTS: "https://discord.com/channels/755687537753718815/932189166370951169",
    GIVEAWAYS: "https://discord.com/channels/755687537753718815/846855905395736606",
    EVENTS: "https://discord.com/channels/755687537753718815/941717186593058896"
};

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
    github: "/github"
};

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
    524288: "BOT_HTTP_INTERACTIONS" // Bot uses only HTTP interactions and is shown in the online member list
};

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