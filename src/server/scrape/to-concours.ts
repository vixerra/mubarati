import "server-only";

import { createHash } from "node:crypto";

import { guessFields, guessLevels } from "~/lib/concours";
import { db } from "~/server/db";

import { guessGradeSlug, guessMinistrySlug } from "./parse";

type Notice = {
  id: string; externalId: string; code: string; title: string; grade: string; specialty: string;
  organizer: string; logo: string; posts: number; deadline: Date | null; examDate: Date | null; url: string; applyUrl: string;
};

/** "وزارة الداخلية -عمالة إقليم ..." → "وزارة الداخلية": the body, without the local office. */
const bodyName = (organizer: string) => organizer.split(/\s[-–—]\s?|\s?[-–—]\s/)[0]!.replace(/\s+/g, " ").trim();

/**
 * The site's ministry for a notice's organizer: a known one (matched on its name), else one
 * created from the notice (name and logo), so every notice gets its concours page. A created
 * one has no specialties yet: it stays out of the catalogue until the admin adds some.
 */
async function ministryFor(organizer: string, logo: string) {
  const known = guessMinistrySlug(organizer);
  if (known) {
    const m = await db.ministry.findUnique({ where: { slug: known }, select: { id: true } });
    if (m) return m;
  }
  const name = bodyName(organizer);
  if (!name) return null;
  const same = await db.ministry.findFirst({ where: { name }, select: { id: true } });
  if (same) return same;
  const slug = `org-${createHash("sha1").update(name).digest("hex").slice(0, 8)}`;
  return db.ministry.upsert({
    where: { slug },
    update: {},
    create: { slug, name, shortName: name.replace(/^وزارة\s+/, ""), logo, icon: "landmark", order: 100, published: true },
    select: { id: true },
  });
}

/**
 * Turns a notice into a Concours page: ministry and grade guessed from its text, diploma
 * levels and fields of study from its grade and specialty, and our specialties of that
 * ministry and grade that match the notice's fields, for the "start preparing" links.
 * Returns null only when the notice names no organizer.
 */
export async function noticeToConcours(a: Notice, opts: { ministryId?: string; publish: boolean }) {
  const ministry = opts.ministryId
    ? await db.ministry.findUnique({ where: { id: opts.ministryId }, select: { id: true } })
    : await ministryFor(a.organizer, a.logo);
  if (!ministry) return null;

  const gradeSlug = guessGradeSlug(`${a.grade} ${a.title}`);
  const grade = gradeSlug ? await db.grade.findUnique({ where: { slug: gradeSlug }, select: { id: true } }) : null;
  const fields = guessFields(a.specialty);

  // Same competition already on the site (often written by hand from the PDF): attach the notice to it
  const sameDay = (d: Date | null) => (d ? { gte: new Date(d.getTime() - 86_400_000), lte: new Date(d.getTime() + 86_400_000) } : undefined);
  const dates = [a.examDate && { examDate: sameDay(a.examDate) }, a.deadline && { deadline: sameDay(a.deadline) }].filter(Boolean) as object[];
  const twin = dates.length
    ? await db.concours.findFirst({
        where: { ministryId: ministry.id, announcement: { is: null }, OR: dates, ...(grade ? { gradeId: grade.id } : { title: a.title, diplomas: a.specialty ? `التخصص: ${a.specialty}` : "" }) },
        orderBy: { createdAt: "asc" },
        select: { id: true, slug: true, deadline: true, applyUrl: true, sourceUrl: true },
      })
    : null;
  if (twin) {
    await db.concours.update({
      where: { id: twin.id },
      data: {
        deadline: twin.deadline ?? a.deadline,
        applyUrl: twin.applyUrl || a.applyUrl || a.url,
        sourceUrl: twin.sourceUrl || a.url,
        ...(a.posts && { posts: a.posts }),
      },
    });
    await db.announcement.update({ where: { id: a.id }, data: { concoursId: twin.id } });
    return { id: twin.id, slug: twin.slug, linked: true };
  }

  // Only our specialties in the same field as the notice (a civil engineering notice should not link to networks)
  const candidates = grade
    ? await db.category.findMany({ where: { ministryId: ministry.id, gradeId: grade.id, published: true }, select: { id: true, name: true, description: true } })
    : [];
  const specialties = fields.length
    ? candidates.filter((c) => guessFields(`${c.name} ${c.description}`).some((f) => fields.includes(f)))
    : [];

  const base = `ep-${(a.code || a.externalId.slice(0, 8)).replace(/[^0-9a-z]+/gi, "-").toLowerCase()}`.replace(/-+$/, "");
  let slug = base;
  for (let i = 2; await db.concours.findUnique({ where: { slug }, select: { id: true } }); i++) slug = `${base}-${i}`;

  const c = await db.concours.create({
    data: {
      slug,
      title: a.title,
      organizer: a.organizer,
      ministryId: ministry.id,
      gradeId: grade?.id ?? null,
      posts: a.posts,
      deadline: a.deadline,
      examDate: a.examDate,
      applyUrl: a.applyUrl || a.url,
      sourceUrl: a.url,
      diplomas: a.specialty ? `التخصص: ${a.specialty}` : "",
      levels: guessLevels(`${a.grade} ${a.title}`).join(","),
      fields: fields.join(","),
      maxAge: 0,
      notes: a.code ? `رمز المباراة على بوابة التشغيل العمومي: ${a.code}` : "",
      published: opts.publish,
      specialties: { connect: specialties.map((s) => ({ id: s.id })) },
    },
    select: { id: true, slug: true },
  });
  await db.announcement.update({ where: { id: a.id }, data: { concoursId: c.id } });
  return { ...c, linked: false };
}

/**
 * Publishes a Concours page for every new notice that is still open, has been read in
 * detail (grade and specialty known). A body that is not on the site yet is created.
 */
export async function autoPublishNotices() {
  const now = new Date();
  const todo = await db.announcement.findMany({
    where: {
      concoursId: null,
      visible: true,
      detailed: true,
      OR: [{ deadline: { gte: now } }, { deadline: null, examDate: { gte: now } }],
    },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  const out = { published: 0, linked: 0, skipped: 0, slugs: [] as string[] };
  for (const a of todo) {
    const c = await noticeToConcours(a, { publish: true });
    if (!c) out.skipped++;
    else if (c.linked) out.linked++;
    else {
      out.published++;
      out.slugs.push(c.slug);
    }
  }
  return out;
}
