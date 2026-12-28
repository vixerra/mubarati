import "server-only";

import { randomInt } from "node:crypto";

import { db } from "~/server/db";

/** Approving or rejecting a bank-transfer request, shared by the admin panel and the Telegram bot. */

export class AlreadyReviewed extends Error {
  constructor() {
    super("تمت معالجة هذا الطلب من قبل");
  }
}
export class NotFound extends Error {}

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I
export const newCode = () => {
  const part = () => Array.from({ length: 4 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");
  return `MB-${part()}-${part()}`;
};

export const intlPhone = (p: string) => "212" + p.replace(/^0/, "");
export const couponMessage = (name: string, plan: string, code: string) =>
  `السلام عليكم${name ? ` ${name}` : ""}،\nتم التحقق من أدائك لاشتراك «${plan}» في مباراتي.\nرمز التفعيل: ${code}\nأدخله في صفحة الأسعار (أو اضغط «فعّل الآن» هناك) ليُفتح كل المحتوى.\nبالتوفيق في مباراتك!`;

/** Creates the activation code and marks the request approved. */
export async function approvePayment(id: string) {
  return db.$transaction(async (tx) => {
    const req = await tx.paymentRequest.findUnique({ where: { id }, include: { plan: true, user: { select: { name: true } } } });
    if (!req) throw new NotFound();
    if (req.status !== "PENDING") throw new AlreadyReviewed();
    const code = await tx.activationCode.create({
      data: { code: newCode(), planId: req.planId, note: `تحويل بنكي · ${req.phone}` },
    });
    // Guard against two admins approving the same request at once
    const done = await tx.paymentRequest.updateMany({
      where: { id: req.id, status: "PENDING" },
      data: { status: "APPROVED", codeId: code.id, reviewedAt: new Date() },
    });
    if (done.count !== 1) throw new AlreadyReviewed();
    return { code: code.code, phone: req.phone, plan: req.plan.name, name: req.user.name ?? req.payerName ?? "" };
  });
}

export async function rejectPayment(id: string, reason: string) {
  const r = await db.paymentRequest.updateMany({
    where: { id, status: "PENDING" },
    data: { status: "REJECTED", adminNote: reason, reviewedAt: new Date() },
  });
  if (!r.count) throw new AlreadyReviewed();
  return r;
}
