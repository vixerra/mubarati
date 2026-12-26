/**
 * One-off copy of the old SQLite database into PostgreSQL (Neon).
 *
 *   npm run db:copy-from-sqlite                       # into DATABASE_URL
 *   npm run db:copy-from-sqlite -- --target PROD      # into PROD_DATABASE_URL
 *
 * Source: SQLITE_URL (default file:./app.db, i.e. prisma/app.db).
 * Run `npx prisma db push` on the target first. The target must be empty: nothing is overwritten.
 */
import { PrismaClient as Pg } from "../../generated/prisma";
import { PrismaClient as Lite } from "../../generated/sqlite";

const targetName = process.argv.includes("--target") ? process.argv[process.argv.indexOf("--target") + 1] : undefined;
const targetUrl = targetName ? process.env[`${targetName}_DATABASE_URL`] : process.env.DATABASE_URL;
if (!targetUrl?.startsWith("postgres")) throw new Error(`No PostgreSQL URL in ${targetName ? `${targetName}_DATABASE_URL` : "DATABASE_URL"}`);

const src = new Lite({ datasourceUrl: process.env.SQLITE_URL ?? "file:./app.db" });
const dst = new Pg({ datasourceUrl: targetUrl });

// Parents before children, so foreign keys always resolve
const TABLES = ["plan", "grade", "ministry", "user", "category", "exam", "question", "lesson", "attempt", "subscription", "activationCode"] as const;
type Delegate = { findMany: (a?: object) => Promise<object[]>; createMany: (a: { data: object[] }) => Promise<{ count: number }>; count: () => Promise<number> };
const table = (db: unknown, t: string) => (db as Record<string, Delegate>)[t]!;

async function main() {
  const host = new URL(targetUrl!).host;
  for (const t of TABLES) {
    if (await table(dst, t).count()) throw new Error(`Target ${host} is not empty (table ${t}). Nothing was copied.`);
  }
  console.log(`Copying SQLite → ${host}`);
  for (const t of TABLES) {
    const rows = await table(src, t).findMany();
    for (let i = 0; i < rows.length; i += 500) await table(dst, t).createMany({ data: rows.slice(i, i + 500) });
    const n = await table(dst, t).count();
    if (n !== rows.length) throw new Error(`${t}: copied ${n} of ${rows.length}`);
    console.log(`  ${t.padEnd(15)} ${rows.length}`);
  }
  console.log("Done.");
}

main().finally(() => Promise.all([src.$disconnect(), dst.$disconnect()]));
