declare global {
    namespace NodeJS {
        interface ProcessEnv {
            TOKEN: string;
            API_KEY: string;
            CLIENT_ID: string;
            CLIENT_SECRET: string;
            CALLBACK_URL: string;
            NEXTAUTH_SECRET: string;
            DATABASE_URL: string;
            ARC_SCRIPT: string;
            DISCORD_API_VERSION: number;
            API_VERSION: number;
            STAFF_SERVER_ID: string;
            SERVER_ID: string;
        }
    }
}

/**
 * Environment variables.
 */
export const env: NodeJS.ProcessEnv = global.process.env || {
    NODE_ENV: process.env.NODE_ENV,
    TZ: process.env.TZ,
    TOKEN: process.env.TOKEN,
    API_KEY: process.env.API_KEY,
    CLIENT_ID: process.env.CLIENT_ID,
    CLIENT_SECRET: process.env.CLIENT_SECRET,
    CALLBACK_URL: process.env.CALLBACK_URL,
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
    ARC_SCRIPT: process.env.ARC_SCRIPT,
    DISCORD_API_VERSION: process.env.DISCORD_API_VERSION,
    API_VERSION: process.env.API_VERSION,
    STAFF_SERVER_ID: process.env.STAFF_SERVER_ID,
    SERVER_ID: process.env.SERVER_ID
};

if (process.env.NODE_ENV !== "production") global.process.env = env;
