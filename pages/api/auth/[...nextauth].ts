import DiscordProvider from "next-auth/providers/discord";
import NextAuth from "next-auth";

const CLIENT_ID = "859422848199819284";
const CLIENT_SECRET = "j_rOBHHKXGpGqKA40p3Qz_lkk5rzpEbm";

export default NextAuth({
    secret: process.env.NEXTAUTH_SECRET,
    providers: [
        DiscordProvider({
            clientId: CLIENT_ID,
            clientSecret: CLIENT_SECRET,
        })
    ]
});