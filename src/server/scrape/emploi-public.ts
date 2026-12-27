import "server-only";

import { db } from "~/server/db";

/**
 * Reads the public list of recruitment notices on emploi-public.ma (Arabic pages,
 * so titles match the site's language) and stores them in the Announcement table.
 * Only the list and the notice pages are read; robots.txt only disallows /download/.
 */
import {
  APPLY, DETAIL, LIST, parseDetail, parseList, UA, type ListItem,
} from "./parse";

async function get(url: string) {
  const res = await fetch(url, { headers: { "User-Agent": UA, "Accept-Language": "ar,fr" }, cache: "no-store", signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`emploi-public.ma: ${res.status} ${url}`);
  return res.text();
}
/** Error text with the network cause (ECONNRESET, certificate…) that fetch hides behind "fetch failed" */
const why = (e: unknown) => {
  const err = e as Error & { cause?: { code?: string; message?: string } };
  return err.cause ? `${err.message} (${err.cause.code ?? err.cause.message})` : err.message;
};
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export type ScrapeResult = { pages: number; found: number; created: number; updated: number; detailed: number; errors: string[] };

/**
 * Reads the first `pages` list pages (9 notices each, newest first), adds new notices,
 * refreshes the dates of known ones, and reads the notice page of up to `details` new ones.
 */
export async function scrapeEmploiPublic({ pages = 3, details = 30 } = {}): Promise<ScrapeResult> {
  const out: ScrapeResult = { pages: 0, found: 0, created: 0, updated: 0, detailed: 0, errors: [] };
  const seen = new Set<string>();

  for (let p = 1; p <= pages; p++) {
    let items: ListItem[];
    try {
      items = parseList(await get(`${LIST}?page=${p}`));
    } catch (e) {
      out.errors.push(why(e));
      break;
    }
    out.pages++;
    if (!items.length) break;
    for (const it of items) {
      if (seen.has(it.externalId)) continue;
      seen.add(it.externalId);
      out.found++;
      const existing = await db.announcement.findUnique({ where: { externalId: it.externalId }, select: { id: true } });
      const data = { ...it, url: DETAIL(it.externalId), applyUrl: APPLY(it.externalId) };
      if (existing) {
        await db.announcement.update({ where: { id: existing.id }, data: { posts: data.posts, deadline: data.deadline, examDate: data.examDate, logo: data.logo || undefined } });
        out.updated++;
      } else {
        await db.announcement.create({ data });
        out.created++;
      }
    }
    if (p < pages) await sleep(600);
  }

  // Notice pages of the newest notices not read yet
  const todo = await db.announcement.findMany({ where: { detailed: false }, orderBy: { createdAt: "desc" }, take: details, select: { id: true, externalId: true } });
  for (const a of todo) {
    try {
      const d = parseDetail(await get(DETAIL(a.externalId)));
      await db.announcement.update({
        where: { id: a.id },
        data: {
          grade: d.grade, specialty: d.specialty, publishedAt: d.publishedAt, detailed: true,
          ...(d.deadline && { deadline: d.deadline }), ...(d.examDate && { examDate: d.examDate }),
        },
      });
      out.detailed++;
    } catch (e) {
      out.errors.push(why(e));
    }
    await sleep(400);
  }
  return out;
}

export { guessGradeSlug, guessMinistrySlug } from "./parse";
