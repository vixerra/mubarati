import "server-only";

import { createHash, timingSafeEqual } from "node:crypto";

import { SITE_URL } from "~/lib/site";
import { db } from "~/server/db";
import { AlreadyReviewed, approvePayment, couponMessage, intlPhone, rejectPayment } from "~/server/payment-review";

/**
 * Telegram bot that pings the admin when a student sends a transfer receipt, with the receipt
 * and Approve / Reject buttons. Needs only TELEGRAM_BOT_TOKEN; the admin's chat is linked from
 * /admin/payments (it is the chat that last sent /start to the bot) and kept in Setting "telegram".
 */

const token = () => process.env.TELEGRAM_BOT_TOKEN?.trim() || "";
const KEY = "telegram";
export const REJECT_REASON = "لم نجد هذا التحويل في حسابنا. تأكد من المبلغ والحساب ثم تواصل معنا على واتساب.";

/** Secret Telegram sends back on each webhook call, derived from the token (no extra env var). */
export const webhookSecret = () => createHash("sha256").update(`mubarati-telegram:${token()}`).digest("hex").slice(0, 48);
export function validSecret(header: string | null) {
  if (!token() || !header) return false;
  const a = Buffer.from(header), b = Buffer.from(webhookSecret());
  return a.length === b.length && timingSafeEqual(a, b);
}

type Linked = { chatId: number; name: string };
async function linked(): Promise<Linked | null> {
  const row = await db.setting.findUnique({ where: { key: KEY } });
  if (!row) return null;
  try {
    const v = JSON.parse(row.value) as Partial<Linked>;
    return typeof v.chatId === "number" ? { chatId: v.chatId, name: v.name ?? "" } : null;
  } catch {
    return null;
  }
}
export const adminChatId = async () => (await linked())?.chatId ?? null;

type TgResult<T> = { ok: boolean; result?: T; description?: string };
export async function tg<T = unknown>(method: string, body: Record<string, unknown> | FormData): Promise<TgResult<T>> {
  const form = body instanceof FormData;
  const res = await fetch(`https://api.telegram.org/bot${token()}/${method}`, {
    method: "POST",
    headers: form ? undefined : { "content-type": "application/json" },
    body: form ? body : JSON.stringify(body),
    signal: AbortSignal.timeout(15_000),
  });
  return (await res.json()) as TgResult<T>;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const fmtDate = (d: Date) => d.toLocaleString("fr-MA", { timeZone: "Africa/Casablanca", dateStyle: "short", timeStyle: "short" });

export async function telegramStatus() {
  const l = await linked();
  return { configured: !!token(), linked: l ? l.name || String(l.chatId) : null };
}

const PENDING = "telegram-pending";
const PENDING_TTL = 30 * 60_000;
const chatName = (c: { id: number; first_name?: string; username?: string }) =>
  [c.first_name, c.username && `@${c.username}`].filter(Boolean).join(" ") || String(c.id);

/**
 * Links the chat that last sent /start to the bot (in the last 30 minutes). Once the webhook is
 * on, /start reaches the site, which keeps it in Setting "telegram-pending"; before that, it is
 * read with getUpdates.
 */
export async function linkTelegram(): Promise<{ ok: true; name: string } | { ok: false; error: string }> {
  if (!token()) return { ok: false, error: "أضف TELEGRAM_BOT_TOKEN في متغيرات Vercel ثم أعد النشر" };
  const me = await tg<{ username: string }>("getMe", {});
  if (!me.ok) return { ok: false, error: "رمز البوت غير صحيح" };

  let start: Linked | null = null;
  const row = await db.setting.findUnique({ where: { key: PENDING } });
  if (row) {
    const v = JSON.parse(row.value) as Linked & { at: number };
    if (Date.now() - v.at < PENDING_TTL) start = { chatId: v.chatId, name: v.name };
  }
  if (!start) {
    const info = await tg<{ url: string }>("getWebhookInfo", {});
    if (!info.result?.url) {
      const up = await tg<{ message?: { text?: string; chat: { id: number; type: string; first_name?: string; username?: string } } }[]>("getUpdates", { allowed_updates: ["message"] });
      const m = (up.result ?? []).map((u) => u.message).filter((x) => x?.chat.type === "private" && x.text?.startsWith("/start")).pop();
      if (m) start = { chatId: m.chat.id, name: chatName(m.chat) };
    }
  }

  const hook = await setWebhook();
  if (!hook.ok) return { ok: false, error: `تعذر ربط البوت بالموقع: ${hook.description ?? ""}` };
  if (!start) return { ok: false, error: `افتح t.me/${me.result!.username} على تيليغرام، أرسل /start، ثم اضغط «ربط» مرة أخرى` };

  const value = JSON.stringify(start satisfies Linked);
  await db.setting.upsert({ where: { key: KEY }, create: { key: KEY, value }, update: { value } });
  await db.setting.deleteMany({ where: { key: PENDING } });
  await tg("sendMessage", { chat_id: start.chatId, text: "✅ تم ربط مباراتي بهذا الحساب.\nستصلك هنا كل طلبات الاشتراك مع وصل التحويل وأزرار القبول والرفض." });
  return { ok: true, name: start.name };
}

const setWebhook = () =>
  tg("setWebhook", { url: `${SITE_URL}/api/telegram`, secret_token: webhookSecret(), allowed_updates: ["message", "callback_query"] });

/** Sends a new transfer request to the admin, with the receipt and the review buttons. */
export async function notifyPayment(id: string) {
  const chatId = token() ? await adminChatId() : null;
  if (!chatId) return;
  const p = await db.paymentRequest.findUnique({ where: { id }, include: { plan: true, user: { select: { name: true, email: true } } } });
  if (!p) return;
  const caption = [
    "💳 <b>طلب اشتراك جديد</b>",
    `👤 ${esc(p.user.name ?? "—")}${p.user.email ? ` · ${esc(p.user.email)}` : ""}`,
    `📞 ${esc(p.phone)}`,
    `📦 ${esc(p.plan.name)} · <b>${p.amountMad} درهم</b>`,
    p.payerName ? `🏦 صاحب التحويل: ${esc(p.payerName)}` : "",
    `🕒 ${fmtDate(p.createdAt)}`,
  ].filter(Boolean).join("\n") + "\n\nتحقق من وصول المبلغ إلى حسابك ثم اختر:";
  const keyboard = {
    inline_keyboard: [
      [{ text: "✅ قبول وإنشاء الرمز", callback_data: `pay:ok:${p.id}` }, { text: "❌ رفض", callback_data: `pay:no:${p.id}` }],
      [{ text: "فتح في لوحة الإدارة", url: `${SITE_URL}/admin/payments` }],
    ],
  };
  const form = new FormData();
  form.set("chat_id", String(chatId));
  form.set("caption", caption);
  form.set("parse_mode", "HTML");
  form.set("reply_markup", JSON.stringify(keyboard));
  const isImage = p.receiptMime.startsWith("image/");
  form.set(isImage ? "photo" : "document", new Blob([new Uint8Array(p.receipt)], { type: p.receiptMime }), p.receiptName);
  const r = await tg(isImage ? "sendPhoto" : "sendDocument", form);
  if (!r.ok) {
    // Fall back to text when the file is refused (e.g. an image Telegram cannot read)
    await tg("sendMessage", { chat_id: chatId, text: `${caption}\n\n(تعذر إرسال الوصل، افتحه من لوحة الإدارة)`, parse_mode: "HTML", reply_markup: keyboard });
  }
}

export const REPORT_REASONS: Record<string, string> = {
  WRONG_ANSWER: "الإجابة الصحيحة خاطئة",
  TYPO: "خطأ في الكتابة",
  AMBIGUOUS: "السؤال غامض أو له أكثر من جواب",
  EXPLANATION: "التصحيح غير دقيق",
  OTHER: "سبب آخر",
};

/** Tells the admin that a student flagged a question. */
export async function notifyReport(id: string) {
  const chatId = token() ? await adminChatId() : null;
  if (!chatId) return;
  const r = await db.questionReport.findUnique({
    where: { id },
    include: { question: { include: { exam: { select: { title: true } } } }, user: { select: { name: true } } },
  });
  if (!r) return;
  const text = [
    "🚩 <b>بلاغ عن خطأ في سؤال</b>",
    `📝 ${esc(r.question.exam.title)}`,
    `❓ ${esc(r.question.text.slice(0, 300))}`,
    `⚠️ ${esc(REPORT_REASONS[r.reason] ?? r.reason)}`,
    r.message ? `💬 ${esc(r.message.slice(0, 500))}` : "",
    `👤 ${esc(r.user?.name ?? "—")} · 🕒 ${fmtDate(r.createdAt)}`,
  ].filter(Boolean).join("\n");
  await tg("sendMessage", {
    chat_id: chatId, text, parse_mode: "HTML",
    reply_markup: { inline_keyboard: [[{ text: "فتح في لوحة الإدارة", url: `${SITE_URL}/admin/questions` }]] },
  });
}

type Callback = { id: string; from: { id: number }; data?: string; message?: { message_id: number; chat: { id: number }; caption?: string; text?: string } };
type Update = { message?: { chat: { id: number; type: string; first_name?: string; username?: string }; text?: string }; callback_query?: Callback };

/** Handles a webhook update: the review buttons (admin only) and /start. */
export async function handleUpdate(u: Update) {
  const chatId = await adminChatId();

  if (u.message?.text?.startsWith("/start")) {
    const c = u.message.chat;
    const mine = c.id === chatId;
    if (!mine && c.type === "private") {
      // Candidate for linking: the admin confirms it with «ربط» in /admin/payments
      const value = JSON.stringify({ chatId: c.id, name: chatName(c), at: Date.now() });
      await db.setting.upsert({ where: { key: PENDING }, create: { key: PENDING, value }, update: { value } });
    }
    await tg("sendMessage", {
      chat_id: c.id,
      text: mine
        ? "✅ هذا الحساب مربوط بمباراتي. ستصلك هنا طلبات الاشتراك."
        : "مرحبا! هذا بوت إداري خاص بمنصة مباراتي.\nإن كنت المسؤول: اضغط الآن «ربط» في لوحة الإدارة ← الأداءات (خلال 30 دقيقة).",
    });
    return;
  }

  const q = u.callback_query;
  if (!q?.data?.startsWith("pay:") || !q.message) return;
  if (!chatId || q.from.id !== chatId) {
    await tg("answerCallbackQuery", { callback_query_id: q.id, text: "غير مسموح", show_alert: true });
    return;
  }
  const [, action, id] = q.data.split(":");
  const before = q.message.caption ?? q.message.text ?? "";
  const edit = (status: string, buttons: { text: string; url: string }[][] = []) =>
    tg(q.message!.caption !== undefined ? "editMessageCaption" : "editMessageText", {
      chat_id: q.message!.chat.id,
      message_id: q.message!.message_id,
      [q.message!.caption !== undefined ? "caption" : "text"]: `${before.replace(/\n*تحقق من وصول المبلغ إلى حسابك ثم اختر:$/, "")}\n\n${status}`,
      reply_markup: { inline_keyboard: buttons },
    });

  try {
    if (action === "ok") {
      const r = await approvePayment(id!);
      await edit(`✅ مقبول · رمز التفعيل: ${r.code}`, [
        [{ text: "📲 إرسال الرمز على واتساب", url: `https://wa.me/${intlPhone(r.phone)}?text=${encodeURIComponent(couponMessage(r.name, r.plan, r.code))}` }],
      ]);
      await tg("answerCallbackQuery", { callback_query_id: q.id, text: `تم القبول. الرمز: ${r.code}` });
    } else if (action === "no") {
      await rejectPayment(id!, REJECT_REASON);
      await edit("❌ مرفوض · سيرى المشترك سبب الرفض في حسابه");
      await tg("answerCallbackQuery", { callback_query_id: q.id, text: "تم الرفض" });
    }
  } catch (e) {
    const msg = e instanceof AlreadyReviewed ? e.message : "حدث خطأ، جرّب من لوحة الإدارة";
    if (e instanceof AlreadyReviewed) await edit("ℹ️ تمت معالجة هذا الطلب من قبل (من لوحة الإدارة)", [[{ text: "فتح في لوحة الإدارة", url: `${SITE_URL}/admin/payments` }]]);
    await tg("answerCallbackQuery", { callback_query_id: q.id, text: msg, show_alert: true });
  }
}
