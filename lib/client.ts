import { Prisma, PrismaClient } from "@prisma/client";

declare global {
    // eslint-disable-next-line no-var
    var prisma: PrismaClient;
}

export const prisma: PrismaClient<
    Prisma.PrismaClientOptions,
    never,
    Prisma.RejectOnNotFound | Prisma.RejectPerOperation
> =
    global.prisma ||
    new PrismaClient({
        log: ["query"]
    });

if (process.env.NODE_ENV !== "production") global.prisma = prisma;
