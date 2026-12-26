import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";

import { auth } from "~/server/auth";
import { db } from "~/server/db";

const TYPES = new Set(["visit", "paywall_open"]);
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|headless|lighthouse/i;
const COOKIE = "mb_vid";
const YEAR = 60 * 60 * 24 * 365;

/**
 * Records one anonymous analytics event for the conversion funnel. The visitor is a random id in a
 * first-party cookie; no IP address or user agent is stored, and admins are not counted.
 */
export async function POST(req: Request) {
  const ok = new NextResponse(null, { status: 204 });
  if (BOT.test(req.headers.get("user-agent") ?? "")) return ok;

  let body: { type?: unknown; path?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return new NextResponse(null, { status: 400 });
  }
  const type = typeof body.type === "string" ? body.type : "";
  if (!TYPES.has(type)) return new NextResponse(null, { status: 400 });
  const path = typeof body.path === "string" ? body.path.split("?")[0]!.slice(0, 120) : null;

  const session = await auth();
  const userId = session?.user?.id ?? null;
  if (userId) {
    const u = await db.user.findUnique({ where: { id: userId }, select: { role: true } });
    if (u?.role === "ADMIN") return ok;
  }

  const existing = req.headers.get("cookie")?.match(/(?:^|;\s*)mb_vid=([\w-]{8,64})/)?.[1];
  const visitorId = existing ?? randomUUID();

  await db.event.create({ data: { type, visitorId, userId, path } });

  if (!existing) {
    ok.cookies.set(COOKIE, visitorId, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: YEAR,
      path: "/",
    });
  }
  return ok;
}
