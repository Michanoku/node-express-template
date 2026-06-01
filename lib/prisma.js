import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";
import connectionString from "../db/config.js";

const adapter = new PrismaPg({ connectionString });

export const prisma = new PrismaClient({
  adapter,
});
