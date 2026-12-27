/** Adds the known competition notices (missing ones only). Run: npx tsx --env-file=.env prisma/scripts/seed-concours.ts */
import { PrismaClient } from "../../generated/prisma";
import { seedConcours } from "../concours";

const db = new PrismaClient();
seedConcours(db)
  .then((n) => console.log(`Concours +${n}`))
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => void db.$disconnect());
