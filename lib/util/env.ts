declare global {
    namespace NodeJS {
        interface ProcessEnv {
            TOKEN: string;
        }
    }
}

export const env: NodeJS.ProcessEnv = global.process.env || {
    NODE_ENV: process.env.NODE_ENV,
    TZ: process.env.TZ,
    TOKEN: process.env.TOKEN
};

if (process.env.NODE_ENV !== "production") global.process.env = env;