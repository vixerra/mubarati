import { NextResponse } from "next/server";

import { handleUpdate, validSecret } from "~/server/telegram";

/** Telegram webhook: only calls carrying our secret header are handled. */
export async function POST(req: Request) {
  if (!validSecret(req.headers.get("x-telegram-bot-api-secret-token"))) return new NextResponse(null, { status: 401 });
  try {
    await handleUpdate(await req.json());
  } catch (e) {
    console.error("telegram webhook", e);
  }
  // Always 200, or Telegram keeps retrying the same update
  return NextResponse.json({ ok: true });
}
