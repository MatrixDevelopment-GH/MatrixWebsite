declare global {
    namespace NodeJS {
        interface ProcessEnv {
            TOKEN: string;
            API_KEY: string;
        }
    }
}

export const env: NodeJS.ProcessEnv = global.process.env || {
    NODE_ENV: process.env.NODE_ENV,
    TZ: process.env.TZ,
    TOKEN: process.env.TOKEN,
    API_KEY: process.env.API_KEY
};

if (process.env.NODE_ENV !== "production") global.process.env = env;