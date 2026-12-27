import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

import { env } from "~/env";
import { CATALOG_TAG } from "~/server/catalog";
import { scrapeEmploiPublic } from "~/server/scrape/emploi-public";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** Daily import of new notices from emploi-public.ma (Vercel Cron, see vercel.json). */
export async function GET(req: NextRequest) {
  if (!env.CRON_SECRET || req.headers.get("authorization") !== `Bearer ${env.CRON_SECRET}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const result = await scrapeEmploiPublic({ pages: 3, details: 20 });
  revalidateTag(CATALOG_TAG);
  revalidatePath("/concours");
  return NextResponse.json(result);
}
