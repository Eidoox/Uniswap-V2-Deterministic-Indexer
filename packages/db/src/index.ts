import { PrismaClient, type Prisma } from "@prisma/client";
import { logger } from "@uniswapv2-indexer/logger";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export async function connectDb(): Promise<void> {
  try {
    await prisma.$connect();
    logger.info("Database connected");
  } catch (e) {
    logger.error("Database connection failed", { error: e });
    throw e;
  }
}

export async function disconnectDb(): Promise<void> {
  await prisma.$disconnect();
  logger.info("Database disconnected");
}

export type { Prisma };
