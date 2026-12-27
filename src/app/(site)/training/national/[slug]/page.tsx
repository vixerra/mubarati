import { CalendarClock, Clock, ListChecks, Medal, Trophy, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { breadcrumb, JsonLd } from "~/components/json-ld";
import { Badge, Card } from "~/components/ui";
import { fmtDate } from "~/lib/concours";
import { abs, SITE_URL } from "~/lib/site";
import { cn, scoreText } from "~/lib/utils";
import { auth } from "~/server/auth";
import { db } from "~/server/db";
import { sessionRanking, sessionStatus, shortName } from "~/server/mock";

import { Countdown, SessionActions } from "./session-actions";

const fmtTime = (d: Date) => new Intl.DateTimeFormat("ar-MA", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Casablanca" }).format(d);

async function load(slug: string) {
  return db.mockSession.findFirst({
    where: { slug, published: true },
    include: {
      specialties: { where: { published: true }, orderBy: { name: "asc" }, select: { id: true, name: true, slug: true, ministry: { select: { shortName: true, name: true } } } },
      _count: { select: { registrants: true, attempts: true } },
    },
  });
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = await load((await params).slug);
  if (!s) return {};
  return {
    title: s.title,
    description: `${s.title}: مباراة بيضاء وطنية يوم ${fmtDate(s.startsAt)}، ${s.commonCount + s.specCount} سؤالا في ${s.durationMin} دقيقة، بترتيب وطني وتصحيح مفصل.`,
    alternates: { canonical: `/training/national/${s.slug}` },
  };
}

export default async function SessionPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ spec?: string }> }) {
  const s = await load((await params).slug);
  if (!s) notFound();
  const session = await auth();
  const uid = session?.user?.id;
  const status = sessionStatus(s);

  const [mine, registered, me] = await Promise.all([
    uid ? db.mockAttempt.findUnique({ where: { sessionId_userId: { sessionId: s.id, userId: uid } }, select: { id: true, categoryId: true } }) : null,
    uid ? db.mockSession.count({ where: { id: s.id, registrants: { some: { id: uid } } } }) : 0,
    uid ? db.user.findUnique({ where: { id: uid }, select: { goalCategoryId: true } }) : null,
  ]);
  const specs = s.specialties.map((c) => ({ id: c.id, name: c.name, ministry: c.ministry.shortName || c.ministry.name }));
  const defaultSpec = specs.find((c) => c.id === me?.goalCategoryId)?.id ?? null;

  // Rankings: shown once the session is closed, for the chosen specialty (default: mine, then the most taken)
  let board: { cat: (typeof specs)[number]; rows: Awaited<ReturnType<typeof sessionRanking>> } | null = null;
  let counts: Map<string, number> = new Map();
  if (status === "closed" && s._count.attempts) {
    const g = await db.mockAttempt.groupBy({ by: ["categoryId"], where: { sessionId: s.id, submittedAt: { not: null } }, _count: true });
    counts = new Map(g.map((x) => [x.categoryId, x._count]));
    const wanted = (await searchParams).spec;
    const pick = specs.find((c) => c.id === wanted) ?? specs.find((c) => c.id === mine?.categoryId) ?? [...specs].sort((a, b) => (counts.get(b.id) ?? 0) - (counts.get(a.id) ?? 0))[0];
    if (pick) board = { cat: pick, rows: await sessionRanking(db, s.id, pick.id) };
  }
  const myRank = board && mine ? board.rows.findIndex((r) => r.id === mine.id) + 1 : 0;

  return (
    <>
      <JsonLd
        data={[
          breadcrumb([["مباراتي", SITE_URL], ["التدريب", abs("/training")], ["المباراة البيضاء الوطنية", abs("/training/national")], [s.title, abs(`/training/national/${s.slug}`)]]),
          {
            "@context": "https://schema.org", "@type": "Event", name: s.title, startDate: s.startsAt.toISOString(), endDate: s.endsAt.toISOString(),
            eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode", eventStatus: "https://schema.org/EventScheduled",
            location: { "@type": "VirtualLocation", url: abs(`/training/national/${s.slug}`) },
            organizer: { "@type": "Organization", name: "مباراتي", url: SITE_URL },
            isAccessibleForFree: s.isFree, description: s.description || s.title,
          },
        ]}
      />
      <section className="border-b border-line bg-subtle">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
          <Link href="/training/national" className="text-sm text-muted hover:text-ink">← المباراة البيضاء الوطنية</Link>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {status === "live" ? <Badge tone="ok">جارية الآن</Badge> : status === "upcoming" ? <Badge tone="brand">قادمة</Badge> : <Badge>النتائج منشورة</Badge>}
            {s.isFree && <Badge tone="ok">مجانية</Badge>}
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight">{s.title}</h1>
          {s.description && <p className="mt-3 max-w-2xl whitespace-pre-line text-muted">{s.description}</p>}

          <div className="mt-6 grid gap-3 sm:grid-cols-4">
            <Fact icon={<CalendarClock className="size-4" />} label="اليوم" value={fmtDate(s.startsAt)} />
            <Fact icon={<Clock className="size-4" />} label="النافذة" value={`${fmtTime(s.startsAt)} – ${fmtTime(s.endsAt)}`} />
            <Fact icon={<ListChecks className="size-4" />} label="الامتحان" value={`${s.commonCount + s.specCount} سؤالا · ${s.durationMin} د`} />
            <Fact icon={<Users className="size-4" />} label={status === "closed" ? "المشاركون" : "المسجلون"} value={String(status === "closed" ? s._count.attempts : s._count.registrants)} />
          </div>

          <div className="mt-6 space-y-5">
            {status === "upcoming" && <Countdown to={s.startsAt.toISOString()} label="تبدأ المباراة بعد" />}
            {status === "live" && !mine && <Countdown to={s.endsAt.toISOString()} label="تغلق النافذة بعد" />}
            <SessionActions sessionId={s.id} slug={s.slug} status={status} signedIn={!!uid} registered={registered > 0} attemptId={mine?.id ?? null} specialties={specs} defaultSpec={defaultSpec} />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-8">
        {board ? (
          <section>
            <h2 className="flex items-center gap-2 text-xl font-bold"><Trophy className="size-5 text-warn" />الترتيب الوطني</h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {specs.filter((c) => counts.get(c.id)).map((c) => (
                <Link key={c.id} href={`?spec=${c.id}`} scroll={false} className={cn("rounded-full px-3 py-1 text-sm", c.id === board.cat.id ? "bg-ink text-white" : "bg-subtle text-muted hover:text-ink")}>
                  {c.name} · {counts.get(c.id)}
                </Link>
              ))}
            </div>
            {myRank > 0 && <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 font-semibold text-brand-700"><Medal className="size-4" />رتبتك: {myRank} من {board.rows.length}</p>}
            <ol className="mt-4 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
              {board.rows.slice(0, 50).map((r, i) => (
                <li key={r.id} className={cn("flex items-center gap-3 px-4 py-3", r.id === mine?.id && "bg-brand-50")}>
                  <span className={cn("grid size-8 place-items-center rounded-full text-sm font-bold", i < 3 ? "bg-warn/15 text-warn" : "bg-subtle text-muted")}>{i + 1}</span>
                  <span className="flex-1 truncate">{r.id === mine?.id ? "أنت" : shortName(r.user.name)}</span>
                  <span className="text-sm text-muted">{r.correct}/{r.total}</span>
                  <span className={cn("w-16 text-end font-bold tabular-nums", scoreText(r.score))}>{r.score}/20</span>
                </li>
              ))}
            </ol>
            {myRank > 50 && <p className="mt-2 text-center text-sm text-muted">… وأنت في الرتبة {myRank}</p>}
          </section>
        ) : (
          <section className="grid gap-4 sm:grid-cols-2">
            <Card className="p-5">
              <h2 className="font-bold">كيف تجري؟</h2>
              <ul className="mt-3 list-disc space-y-1.5 ps-5 text-sm text-muted">
                <li>ابدأ في أي وقت داخل النافذة، ولديك {s.durationMin} دقيقة من لحظة البدء.</li>
                <li>{s.commonCount} سؤالا من الامتحان المشترك ثم {s.specCount} سؤالا في تخصصك.</li>
                <li>نفس الأسئلة لكل مترشحي التخصص، بترتيب مختلف، ومحاولة واحدة لكل مترشح.</li>
                <li>النقطة والتصحيح والترتيب تنشر عند إغلاق النافذة.</li>
              </ul>
            </Card>
            <Card className="p-5">
              <h2 className="font-bold">التخصصات المعنية ({specs.length})</h2>
              <div className="mt-3 flex max-h-52 flex-wrap gap-1.5 overflow-auto">
                {specs.map((c) => <span key={c.id} className="rounded-md bg-subtle px-2 py-1 text-sm text-muted">{c.ministry} · {c.name}</span>)}
              </div>
            </Card>
          </section>
        )}
      </div>
    </>
  );
}

function Fact({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white p-3 ring-1 ring-line">
      <p className="flex items-center gap-1.5 text-xs text-muted">{icon}{label}</p>
      <p className="mt-1 font-semibold">{value}</p>
    </div>
  );
}
