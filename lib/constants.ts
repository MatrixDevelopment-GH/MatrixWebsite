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

export const applicationWebhooks = {
    developer: "https://discord.com/api/webhooks/908932551794638899/QQz8HP3HU-cz4DzNhzEDStUyRpgIA9pM-3636LgegwkcSBtK41mdhNJs1MlgVPolC8p_",
    support: "https://discord.com/api/webhooks/908932865729904670/VjLgSoEWSyVUlM1AGivcucXv8Gvj3IVZS9Y9oFGcDxAge8tWAmoE4E-3aicCRzSbYws9",
    supervisor: "https://discord.com/api/webhooks/908932774449258586/O5oNqzCcDEFcaV-K7_PLSPG8lmHzu0DgewPI28FsshSD8PCiW0RM8V1-n8-KmmOqaP_M",
    moderator: "https://discord.com/api/webhooks/908933132714139659/4g7O9lkW5gsz3VffxAUQdL7ON5KYli0le-WqzG0NkYDBxtfq4e7EdMfXNlhHKIXAh5Xt",
    marketing: "https://discord.com/api/webhooks/908933334141394954/jAxj-gC-vfyoGlQjWtxdO5qTXjMEsVmfhPhNElvg_ovx034URBgami3VA_gUH9I5qPxN",
    DSA: "https://discord.com/api/webhooks/908933518887878716/U5XAZVMTsJScCLXxezkeXgb6b6b9lnKJUskrV05UmQfiE9w1NtG1We-wd6sMZFf6odZ9"
};

const genericStarterFormQuestions: string = `
**Email:** {email}
**Discord Username/Tag:** {dsc}
**Discord User ID: ** {id}
**Timezone (UTC):** {timezone}
**On a scale of 1-10, how active are you on Discord?** {active}
**On a scale of 1-10, how good is your grammar?** {grammar}
**On a scale of 1-10, how good are you at co-operating with others?** {co-operation}
`;

const genericEndFormQuestions: string = `
**If your application is accepted, then you will receive an email/message (on Discord) from us. It can take up to two weeks for us to process your application. Messaging our staff members won&apos;t make it go any faster. You will also be given an interview (through Discord) at a time of your choosing. When you submit your application, all of our available positions might be filled. Would you like us to hold your application until one of our positions become available?** {hold-application}
**Any other questions?** {questions}
`;

export const applicationForms = {
    developer: `${genericStarterFormQuestions}
**How reliable are you?** {reliability}
**How long have you been in the server?** {member-duration}
**Why do you want to become a developer for Matrix?** {motives}
**How many months/years of experience do you have as a developer?** {experience}
**What languages, tools, and/or frameworks do you know and/or work with? Which one do you prefer using?** {skillset}
**Preferred development type (Next.js used for main website)** {preferences}
**How capable are you when it comes to maintaining a project?** {maintenance}
**Do you have any previous work that you can show us?** {previous-work}
**Do you have GitHub? If you don't then find out what it is and get a GitHub account.** {github}
${genericEndFormQuestions}`
};