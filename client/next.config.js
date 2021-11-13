module.exports = {
    reactStrictMode: true,
    images: {
        domains: ["matrix.anodyne8709.repl.co", "images.dmca.com"]
    },
    async redirects() { 
        return [
            {
                source: "/invite/server",
                destination: "https://discord.gg/s8rg88XF7N",
                permanent: true
            }
        ];
    }
};