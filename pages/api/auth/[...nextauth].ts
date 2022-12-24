import DiscordProvider from "next-auth/providers/discord";
import NextAuth from "next-auth";

export default NextAuth({
    secret: process.env.NEXTAUTH_SECRET,
    pages: {
        signIn: "/",
        error: "/500"
    },
    providers: [
        DiscordProvider({
            clientId: process.env.CLIENT_ID,
            clientSecret: process.env.CLIENT_SECRET
        })
    ],
    callbacks: {
        async session({ session, token }): Promise<typeof session> {
            session.user.id = token.sub;
            return session;
        }
    }
});
