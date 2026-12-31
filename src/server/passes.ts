import "server-only";
import { splitTitle } from "~/lib/concours";
import { db } from "~/server/db";

/** Price of every concours pass, in dirhams. */
export const PASS_PRICE = 29;

const FEATURES = [
  "كل امتحانات ودروس تخصصات هذه المباراة",
  "أسئلة جديدة في كل محاولة مع التصحيح الفوري والشرح",
  "الامتحان الأبيض الكامل بنفس مدة المباراة",
  "صالح إلى غاية اليوم الموالي للامتحان الكتابي",
  "أداء واحد، بدون تجديد تلقائي",
].join("\n");

/**
 * Gives every upcoming concours its own pass at PASS_PRICE.
 * Only concours that have an exam date (and at least one specialty to open) get one;
 * a pass the admin already made or edited is left untouched.
 */
export async function syncConcoursPasses() {
  const missing = await db.concours.findMany({
    where: { published: true, examDate: { gt: new Date() }, specialties: { some: {} }, passes: { none: {} } },
    select: { id: true, title: true },
  });
  for (const c of missing) {
    await db.plan.create({
      data: { name: `باس مباراة ${splitTitle(c.title).name}`, priceMad: PASS_PRICE, durationDays: 35, features: FEATURES, concoursId: c.id },
    });
  }
  return missing.length;
}

/** The pass of the next upcoming concours that opens this specialty, to offer it wherever the specialty is locked. */
export function passForSpecialty(slug: string) {
  return db.plan.findFirst({
    where: { active: true, concours: { published: true, examDate: { gt: new Date() }, specialties: { some: { slug } } } },
    orderBy: [{ concours: { examDate: "asc" } }, { order: "asc" }],
    include: { concours: { select: { title: true, slug: true, examDate: true } } },
  });
}
