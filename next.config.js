/**
 * Next.js configuration options.
 * @type {import("next").NextConfig}
 */
const nextConfig = {
    env: {
        TOKEN: process.env.TOKEN,
        API_KEY: process.env.API_KEY,
        CLIENT_ID: process.env.CLIENT_ID,
        CLIENT_SECRET: process.env.CLIENT_SECRET,
        CALLBACK_URL: process.env.CALLBACK_URL,
        NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
        NEXTAUTH_URL: process.env.NEXTAUTH_URL,
        ARC_SCRIPT: process.env.ARC_SCRIPT,
        DISCORD_API_VERSION: process.env.DISCORD_API_VERSION,
        API_VERSION: process.env.API_VERSION,
        STAFF_SERVER_ID: process.env.STAFF_SERVER_ID,
        SERVER_ID: process.env.SERVER_ID
    },
    reactStrictMode: true,
    images: {
        domains: ["images.dmca.com", "cdn.discordapp.com"]
    },
    async redirects() {
        return [
            {
                source: "/products/lynx",
                destination:
                    "https://docs.matrixdev.xyz/projects/our-discord-bots/lynx",
                permanent: true
            },
            {
                source: "/products/adix",
                destination:
                    "https://docs.matrixdev.xyz/projects/our-discord-bots/adix",
                permanent: true
            },
            {
                source: "/invite/lynx",
                destination:
                    "https://discord.com/oauth2/authorize?client_id=771621658741178368&permissions=1644971949559&scope=bot%20applications.commands",
                permanent: true
            },
            {
                source: "/invite/adix",
                destination:
                    "https://discord.com/oauth2/authorize?client_id=853464071940603954&permissions=1644971949559&scope=bot%20applications.commands",
                permanent: true
            },
            {
                source: "/discord",
                destination: "https://discord.com/invite/Cv6bBuAGZa",
                permanent: true
            },
            {
                source: "/twitter",
                destination: "https://twitter.com/Develop_Matrix",
                permanent: true
            },
            {
                source: "/instagram",
                destination: "https://www.instagram.com/develop_matrix/",
                permanent: true
            },
            {
                source: "/github",
                destination: "https://github.com/MatrixDevelopment-GH",
                permanent: true
            },
            {
                source: "/docs",
                destination: "https://docs.matrixdev.xyz",
                permanent: true
            },
            {
                source: "/status",
                destination: "https://status.matrixdev.xyz",
                permanent: true
            },
            {
                source: "/support",
                destination: "https://support.matrixdev.xyz",
                permanent: true
            },
            {
                source: "/reddit",
                destination: "https://www.reddit.com/r/MatrixDevelopment/",
                permanent: true
            }
        ];
    }
};

module.exports = nextConfig;
