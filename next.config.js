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
                source: "/discord",
                destination: "https://discord.com/invite/Cv6bBuAGZa",
                permanent: true,
            },
        ];
    }
};

module.exports = nextConfig;