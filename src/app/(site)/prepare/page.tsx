import { redirect } from "next/navigation";

import { auth } from "~/server/auth";
import { db } from "~/server/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "تحضيري", robots: { index: false, follow: true } };

/** "تحضيري" tab: straight to the candidate's own specialty (goal, else the last one practised), else the choice of ministry. */
export default async function Prepare() {
  const session = await auth();
  const uid = session?.user?.id;
  if (uid) {
    const me = await db.user.findUnique({ where: { id: uid }, select: { goalCategory: { select: { slug: true, published: true } } } });
    if (me?.goalCategory?.published) redirect(`/tracks/${me.goalCategory.slug}`);
    const last = await db.attempt.findFirst({ where: { userId: uid, exam: { category: { published: true } } }, orderBy: { createdAt: "desc" }, select: { exam: { select: { category: { select: { slug: true } } } } } });
    if (last) redirect(`/tracks/${last.exam.category.slug}`);
  }
  redirect("/ministries");
}
