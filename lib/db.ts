import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const connectionString = process.env.DATABASE_URL!;

// Adapter
const adapter = new PrismaPg({ connectionString });

// 👇 Global type (for Next.js hot reload)
const globalForPrisma = global as unknown as {
  prisma: PrismaClient | undefined;
};

// 👇 Singleton Prisma instance
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    log: ["query", "error", "warn"],
  });

// 👇 Prevent multiple instances in dev
if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}