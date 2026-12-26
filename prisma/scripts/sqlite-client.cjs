// Builds a second Prisma client that reads the old SQLite database (generated/sqlite),
// from the same models as prisma/schema.prisma. Used only by copy-sqlite-to-postgres.ts.
const { execSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const dir = path.join(__dirname, "..");
const schema = fs
  .readFileSync(path.join(dir, "schema.prisma"), "utf8")
  .replace('provider = "postgresql"', 'provider = "sqlite"')
  .replace('output   = "../generated/prisma"', 'output   = "../generated/sqlite"')
  .replace('url      = env("DATABASE_URL")', 'url      = env("SQLITE_URL")');
if (!schema.includes('"sqlite"') || !schema.includes("generated/sqlite")) throw new Error("schema.prisma layout changed: update sqlite-client.cjs");

const out = path.join(dir, ".sqlite.prisma");
fs.writeFileSync(out, schema);
execSync(`npx prisma generate --schema "${out}"`, { stdio: "inherit" });
