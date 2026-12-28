import { after, NextResponse } from "next/server";

import { auth } from "~/server/auth";
import { db } from "~/server/db";
import { MAX_RECEIPT_BYTES, normalizeMoroccanPhone, sniffReceipt } from "~/server/payments";
import { notifyPayment } from "~/server/telegram";

const fail = (message: string, status = 400) => NextResponse.json({ error: message }, { status });

/** A student sends the bank-transfer receipt for a plan; it waits for an admin to check it. */
export async function POST(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return fail("سجّل الدخول أولا", 401);

  const user = await db.user.findUnique({ where: { id: userId }, select: { banned: true } });
  if (!user || user.banned) return fail("الحساب غير مفعل", 403);

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return fail("الملف كبير جدا (الحد الأقصى 4 ميغا)");
  }
  const planId = String(form.get("planId") ?? "");
  const phone = normalizeMoroccanPhone(String(form.get("phone") ?? ""));
  const payerName = String(form.get("payerName") ?? "").trim().slice(0, 80) || null;
  const file = form.get("receipt");

  if (!phone) return fail("رقم الهاتف غير صحيح، مثال: 0612345678");
  if (!(file instanceof File) || file.size === 0) return fail("أرفق صورة وصل التحويل");
  if (file.size > MAX_RECEIPT_BYTES) return fail("الملف كبير جدا (الحد الأقصى 4 ميغا)");

  const plan = await db.plan.findFirst({ where: { id: planId, active: true } });
  if (!plan) return fail("العرض غير متوفر");

  const buf = new Uint8Array(await file.arrayBuffer());
  const mime = sniffReceipt(buf);
  if (!mime) return fail("الصيغ المقبولة: صورة (JPG، PNG، WEBP) أو PDF");

  const pending = await db.paymentRequest.count({ where: { userId, status: "PENDING" } });
  if (pending > 0) return fail("لديك طلب قيد المراجعة. سنتواصل معك قريبا.", 409);

  const created = await db.paymentRequest.create({
    data: {
      userId,
      planId: plan.id,
      amountMad: plan.priceMad,
      phone,
      payerName,
      receipt: Buffer.from(buf),
      receiptMime: mime,
      receiptName: file.name.slice(0, 120) || "receipt",
    },
    select: { id: true },
  });
  // Keep the phone on the profile too, so the admin sees it everywhere
  await db.user.update({ where: { id: userId }, data: { phone } });

  // Ping the admin on Telegram once the response is sent
  after(() => notifyPayment(created.id).catch((e) => console.error("telegram notify", e)));

  return NextResponse.json({ id: created.id });
}
