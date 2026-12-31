import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

import { env } from "~/env";
import { CATALOG_TAG } from "~/server/catalog";
import { scrapeEmploiPublic } from "~/server/scrape/emploi-public";
import { syncConcoursPasses } from "~/server/passes";
import { autoPublishNotices } from "~/server/scrape/to-concours";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** Daily import of new notices from emploi-public.ma, published as concours pages (Vercel Cron, see vercel.json). */
export async function GET(req: NextRequest) {
  if (!env.CRON_SECRET || req.headers.get("authorization") !== `Bearer ${env.CRON_SECRET}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  // The list mixes notices with result lists ("لائحة المدعوين"), so open concours can sit 6–8 pages deep
  const result = await scrapeEmploiPublic({ pages: 8, details: 25 });
  // Every new notice of a ministry of the site gets its concours page, published at once
  const auto = await autoPublishNotices();
  await syncConcoursPasses();
  revalidateTag(CATALOG_TAG);
  revalidatePath("/concours");
  return NextResponse.json({ ...result, ...auto });
}
