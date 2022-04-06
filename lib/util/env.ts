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
        }
    }
}

export const env: NodeJS.ProcessEnv = global.process.env || {
    NODE_ENV: process.env.NODE_ENV,
    TZ: process.env.TZ,
    TOKEN: process.env.TOKEN,
    API_KEY: process.env.API_KEY,
    CLIENT_ID: process.env.CLIENT_ID,
    CLIENT_SECRET: process.env.CLIENT_SECRET,
    CALLBACK_URL: process.env.CALLBACK_URL,
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
    DATABASE_URL: process.env.DATABASE_URL
};

if (process.env.NODE_ENV !== "production") global.process.env = env;