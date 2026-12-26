import { PrismaClient } from "../../generated/prisma";
import { extendBanks } from "../extend-banks";
const db = new PrismaClient();
const r = await extendBanks(db);
console.log(`Question banks: ${r.added} questions added across ${r.exams} matching exams`);
await db.$disconnect();
