module.exports = {
    reactStrictMode: true,
    images: {
        domains: ["matrix.anodyne8709.repl.co", "images.dmca.com"]
    },
    async redirects() { 
        return [
            {
                source: "/discord",
                destination: "https://discord.gg/Cv6bBuAGZa",
                permanent: true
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
