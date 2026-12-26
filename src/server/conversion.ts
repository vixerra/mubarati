import type { PrismaClient } from "../../generated/prisma";

/**
 * Conversion funnel for the admin. Visitors are counted over the period; every later step follows
 * the cohort of students who signed up in the period (did they ever do X?). "Paid" means they
 * activated a code (bank transfer approved by the admin, or a code sold by hand).
 * Days are cut in Morocco time.
 */
const TZ = "Africa/Casablanca";
const n = (v: unknown) => Number(v ?? 0);

export async function conversionReport(db: PrismaClient, days: number) {
  const since = new Date(Date.now() - days * 86_400_000);

  const [funnelRows, revenueRows, delayRows, renewRows, daily, byMinistry, pages, followUp, approvedIdle] = await Promise.all([
    db.$queryRaw<Record<string, bigint>[]>`
      WITH cohort AS (
        SELECT id FROM "User" WHERE role = 'STUDENT' AND "createdAt" >= ${since}
      )
      SELECT
        (SELECT COUNT(DISTINCT "visitorId") FROM "Event" WHERE type = 'visit' AND "createdAt" >= ${since}) AS visitors,
        (SELECT COUNT(*) FROM cohort) AS signups,
        (SELECT COUNT(*) FROM cohort c WHERE EXISTS (SELECT 1 FROM "Attempt" a WHERE a."userId" = c.id)) AS active,
        (SELECT COUNT(*) FROM cohort c WHERE EXISTS (SELECT 1 FROM "Event" e WHERE e."userId" = c.id AND e.type = 'paywall_open')) AS paywall,
        (SELECT COUNT(*) FROM cohort c WHERE EXISTS (SELECT 1 FROM "PaymentRequest" p WHERE p."userId" = c.id)) AS receipts,
        (SELECT COUNT(*) FROM cohort c WHERE EXISTS (SELECT 1 FROM "Subscription" s WHERE s."userId" = c.id AND s.source = 'CODE')) AS paid`,
    db.$queryRaw<{ revenue: bigint | null; approved: bigint }[]>`
      SELECT SUM(p."amountMad") AS revenue, COUNT(*) AS approved
      FROM "PaymentRequest" p JOIN "User" u ON u.id = p."userId" WHERE u.role = 'STUDENT' AND p.status = 'APPROVED' AND p."reviewedAt" >= ${since}`,
    // Days from sign-up to first paid subscription, for students whose first one falls in the period
    db.$queryRaw<{ avg_days: number | null; median_days: number | null }[]>`
      WITH firsts AS (
        SELECT s."userId", MIN(s."createdAt") AS first_paid
        FROM "Subscription" s WHERE s.source = 'CODE' GROUP BY s."userId"
      )
      SELECT AVG(EXTRACT(EPOCH FROM (f.first_paid - u."createdAt")) / 86400)::float AS avg_days,
             PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY EXTRACT(EPOCH FROM (f.first_paid - u."createdAt")) / 86400)::float AS median_days
      FROM firsts f JOIN "User" u ON u.id = f."userId"
      WHERE f.first_paid >= ${since} AND u.role = 'STUDENT'`,
    db.$queryRaw<{ renewals: bigint; first_time: bigint }[]>`
      SELECT
        COUNT(*) FILTER (WHERE EXISTS (SELECT 1 FROM "Subscription" p WHERE p."userId" = s."userId" AND p.source = 'CODE' AND p."createdAt" < s."createdAt")) AS renewals,
        COUNT(*) FILTER (WHERE NOT EXISTS (SELECT 1 FROM "Subscription" p WHERE p."userId" = s."userId" AND p.source = 'CODE' AND p."createdAt" < s."createdAt")) AS first_time
      FROM "Subscription" s JOIN "User" u ON u.id = s."userId" WHERE u.role = 'STUDENT' AND s.source = 'CODE' AND s."createdAt" >= ${since}`,
    db.$queryRaw<{ day: string; visitors: bigint; signups: bigint; paid: bigint }[]>`
      WITH days AS (
        SELECT to_char(d, 'YYYY-MM-DD') AS day
        FROM generate_series(date_trunc('day', ${since}::timestamptz AT TIME ZONE ${TZ}), date_trunc('day', now() AT TIME ZONE ${TZ}), interval '1 day') d
      )
      SELECT days.day,
        (SELECT COUNT(DISTINCT "visitorId") FROM "Event" e WHERE e.type = 'visit' AND to_char(e."createdAt" AT TIME ZONE 'UTC' AT TIME ZONE ${TZ}, 'YYYY-MM-DD') = days.day) AS visitors,
        (SELECT COUNT(*) FROM "User" u WHERE u.role = 'STUDENT' AND to_char(u."createdAt" AT TIME ZONE 'UTC' AT TIME ZONE ${TZ}, 'YYYY-MM-DD') = days.day) AS signups,
        (SELECT COUNT(*) FROM "Subscription" s JOIN "User" u ON u.id = s."userId" WHERE u.role = 'STUDENT' AND s.source = 'CODE' AND to_char(s."createdAt" AT TIME ZONE 'UTC' AT TIME ZONE ${TZ}, 'YYYY-MM-DD') = days.day) AS paid
      FROM days ORDER BY days.day`,
    // Ministry of each new student's first exam, and how many of them paid
    db.$queryRaw<{ name: string; users: bigint; paid: bigint }[]>`
      WITH firsts AS (
        SELECT DISTINCT ON (a."userId") a."userId", c."ministryId"
        FROM "Attempt" a
        JOIN "Exam" e ON e.id = a."examId"
        JOIN "Category" c ON c.id = e."categoryId"
        JOIN "User" u ON u.id = a."userId"
        WHERE u.role = 'STUDENT' AND u."createdAt" >= ${since}
        ORDER BY a."userId", a."createdAt"
      )
      SELECT m.name, COUNT(*) AS users,
        COUNT(*) FILTER (WHERE EXISTS (SELECT 1 FROM "Subscription" s WHERE s."userId" = f."userId" AND s.source = 'CODE')) AS paid
      FROM firsts f JOIN "Ministry" m ON m.id = f."ministryId"
      GROUP BY m.name ORDER BY users DESC`,
    db.$queryRaw<{ path: string; visitors: bigint }[]>`
      SELECT COALESCE(path, '/') AS path, COUNT(DISTINCT "visitorId") AS visitors
      FROM "Event" WHERE type = 'visit' AND "createdAt" >= ${since}
      GROUP BY 1 ORDER BY 2 DESC LIMIT 8`,
    // Opened the payment pop-up in the period, sent no receipt since, and has no running subscription
    db.$queryRaw<{ id: string; name: string | null; email: string; phone: string | null; opened_at: Date; opens: bigint }[]>`
      SELECT u.id, u.name, u.email, u.phone, MAX(e."createdAt") AS opened_at, COUNT(*) AS opens
      FROM "Event" e JOIN "User" u ON u.id = e."userId"
      WHERE e.type = 'paywall_open' AND e."createdAt" >= ${since}
        AND NOT EXISTS (SELECT 1 FROM "PaymentRequest" p WHERE p."userId" = u.id AND p."createdAt" >= e."createdAt")
        AND NOT EXISTS (SELECT 1 FROM "Subscription" s WHERE s."userId" = u.id AND s.revoked = false AND s."endsAt" > now())
      GROUP BY u.id ORDER BY opened_at DESC LIMIT 30`,
    // Approved transfers whose code was never activated (any date): worth a reminder
    db.paymentRequest.count({ where: { status: "APPROVED", code: { usedAt: null } } }),
  ]);

  const f = funnelRows[0] ?? {};
  const funnel = {
    visitors: n(f.visitors),
    signups: n(f.signups),
    active: n(f.active),
    paywall: n(f.paywall),
    receipts: n(f.receipts),
    paid: n(f.paid),
  };
  return {
    days,
    funnel,
    revenue: n(revenueRows[0]?.revenue),
    approved: n(revenueRows[0]?.approved),
    avgDays: delayRows[0]?.avg_days ?? null,
    medianDays: delayRows[0]?.median_days ?? null,
    renewals: n(renewRows[0]?.renewals),
    firstTime: n(renewRows[0]?.first_time),
    daily: daily.map((d) => ({ day: d.day, visitors: n(d.visitors), signups: n(d.signups), paid: n(d.paid) })),
    byMinistry: byMinistry.map((m) => ({ name: m.name, users: n(m.users), paid: n(m.paid) })),
    pages: pages.map((p) => ({ path: p.path, visitors: n(p.visitors) })),
    followUp: followUp.map((u) => ({ ...u, opens: n(u.opens) })),
    approvedIdle,
  };
}
