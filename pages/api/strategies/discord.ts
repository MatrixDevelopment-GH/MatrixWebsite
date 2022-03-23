import { Strategy as DiscordStrategy } from "passport-discord";
import passport from "passport";

const clientID: string = "859422848199819284";

passport.use(new DiscordStrategy({
    clientID: clientID,
    clientSecret: process.env.CLIENT_SECRET,
    callbackURL: "http://localhost:3000/api/oauth/redirect",
    scope: [
        "identify",
        "guilds"
    ]
}, (_accessToken: string, _refreshToken: string, profile: DiscordStrategy.Profile, _done): void => {
    fetch("http://localhost:3000/api/oauth/callback", {
        method: "POST",
        body: JSON.stringify(profile),
        headers: { 
            "Content-Type": "application/json"
        }
    })
}));