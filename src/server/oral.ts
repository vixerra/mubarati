import type { Prisma } from "../../generated/prisma";

import { db } from "~/server/db";

/**
 * Oral questions that concern one specialty:
 *  - general ones (no ministry, no specialty), in the language of the concours when there are enough,
 *  - those of its ministry that are not tied to particular specialties,
 *  - those tied to this specialty (possibly shared with specialties of other ministries).
 */
export async function oralForCategory(cat: { id: string; ministryId: string }, lang: "ar" | "fr") {
  const include = { ministry: { select: { id: true, shortName: true, name: true } } } satisfies Prisma.OralQuestionInclude;
  const orderBy = [{ order: "asc" as const }];
  const [general, scoped] = await Promise.all([
    db.oralQuestion.findMany({ where: { published: true, ministryId: null, categories: { none: {} } }, orderBy, include }),
    db.oralQuestion.findMany({
      where: { published: true, OR: [{ ministryId: cat.ministryId, categories: { none: {} } }, { categories: { some: { id: cat.id } } }] },
      orderBy, include,
    }),
  ]);
  const inLang = general.filter((q) => q.lang === lang);
  return [...(inLang.length >= 5 ? inLang : general), ...scoped];
}

/** A concours is prepared in French when most of the specialty's own exams are in French. */
export function concoursLang(exams: { lang: string; isCommon: boolean }[]): "ar" | "fr" {
  const own = exams.filter((e) => !e.isCommon);
  return own.length && own.filter((e) => e.lang === "fr").length * 2 >= own.length ? "fr" : "ar";
}
