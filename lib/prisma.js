import { PrismaClient } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import { neonConfig } from "@neondatabase/serverless";
import ws from "ws";

const globalForPrisma = globalThis;

function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL ?? "";
  const log = process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"];

  // Neon databases connect through the serverless driver, which tunnels
  // Postgres over WebSockets on port 443. This survives networks where the
  // raw Postgres port (5432) is blocked or has broken IPv6 routing — the
  // most common cause of "Can't reach database server" on home ISPs.
  if (connectionString.includes("neon.tech")) {
    neonConfig.webSocketConstructor = ws;
    const adapter = new PrismaNeon({ connectionString });
    return new PrismaClient({ adapter, log });
  }

  return new PrismaClient({ log });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
