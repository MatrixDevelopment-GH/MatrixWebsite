/**
 * Next.js configuration options.
 * @type {import("next").NextConfig} 
 * 
 */
const nextConfig = {
    reactStrictMode: true,
    images: {
        domains: [
            "images.dmca.com"
        ]
    },
    async redirects() {
        return [
            {
                source: "/invite/discord",
                destination: "https://discord.com/invite/Cv6bBuAGZa",
                permanent: true,
            },
            {
                source: "/invite/lynx",
                destination: "https://discord.com/oauth2/authorize?client_id=771621658741178368&scope=bot%20applications.commands&permissions=32767",
                permanent: true
            },
            {
                source: "/invite/adix",
                destination: "https://discord.com/oauth2/authorize?client_id=853464071940603954&scope=bot%20applications.commands&permissions=32767",
                permanent: true
            }
        ];
    }
};

module.exports = nextConfig;