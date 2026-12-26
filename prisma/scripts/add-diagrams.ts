// Standalone runner: npx tsx --env-file=.env prisma/scripts/add-diagrams.ts
import { PrismaClient } from "../../generated/prisma";
import { addDiagrams } from "../diagrams";

const db = new PrismaClient();
addDiagrams(db).finally(() => void db.$disconnect());
