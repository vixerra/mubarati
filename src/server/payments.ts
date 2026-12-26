import { z } from "zod";

import { db } from "~/server/db";

/** Bank details shown to students in the payment pop-up; edited from /admin/payments. */
export const bankAccountSchema = z.object({
  bank: z.string().trim().min(2).max(60),
  holder: z.string().trim().min(2).max(80),
  rib: z
    .string()
    .transform((v) => v.replace(/\D/g, ""))
    .refine((v) => v.length === 24, "الـRIB المغربي يتكون من 24 رقما"),
});
export const paymentSettingsSchema = z.object({
  accounts: z.array(bankAccountSchema).max(4),
  instructions: z.string().trim().max(500).default(""),
});
export type PaymentSettings = z.infer<typeof paymentSettingsSchema>;

const KEY = "payment";
const DEFAULTS: PaymentSettings = { accounts: [], instructions: "" };

export async function getPaymentSettings(): Promise<PaymentSettings> {
  const row = await db.setting.findUnique({ where: { key: KEY } });
  if (!row) return DEFAULTS;
  const parsed = paymentSettingsSchema.safeParse(JSON.parse(row.value));
  return parsed.success ? parsed.data : DEFAULTS;
}

export async function savePaymentSettings(s: PaymentSettings) {
  const value = JSON.stringify(s);
  await db.setting.upsert({ where: { key: KEY }, create: { key: KEY, value }, update: { value } });
}

/** RIB grouped the usual way: bank (3) · city (3) · account (16) · key (2). */
export const fmtRib = (rib: string) => `${rib.slice(0, 3)} ${rib.slice(3, 6)} ${rib.slice(6, 22)} ${rib.slice(22)}`;

/** Moroccan mobile number, normalised to 0XXXXXXXXX. Accepts +212 / 00212 / 212 prefixes. */
export function normalizeMoroccanPhone(raw: string): string | null {
  let d = raw.replace(/[^\d+]/g, "");
  if (d.startsWith("+")) d = d.slice(1);
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("212")) d = "0" + d.slice(3);
  return /^0[5-7]\d{8}$/.test(d) ? d : null;
}

export const MAX_RECEIPT_BYTES = 4 * 1024 * 1024; // Vercel caps request bodies at 4.5 MB

/** Identify the file from its first bytes, never from the name or the browser's claim. */
export function sniffReceipt(buf: Uint8Array): "image/jpeg" | "image/png" | "image/webp" | "application/pdf" | null {
  const at = (i: number, ...bytes: number[]) => bytes.every((b, k) => buf[i + k] === b);
  if (at(0, 0xff, 0xd8, 0xff)) return "image/jpeg";
  if (at(0, 0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)) return "image/png";
  if (at(0, 0x52, 0x49, 0x46, 0x46) && at(8, 0x57, 0x45, 0x42, 0x50)) return "image/webp";
  if (at(0, 0x25, 0x50, 0x44, 0x46, 0x2d)) return "application/pdf";
  return null;
}
