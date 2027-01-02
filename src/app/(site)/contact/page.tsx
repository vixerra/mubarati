import { Flag, MessageCircle, Wallet } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { breadcrumb, JsonLd } from "~/components/json-ld";
import { WHATSAPP_GROUP_URL } from "~/components/whatsapp-float";
import { abs, SITE_URL } from "~/lib/site";

export const metadata: Metadata = {
  title: "اتصل بنا: مباراتي",
  description: "تواصل مع فريق مباراتي: مجموعة واتساب، التبليغ عن خطأ في سؤال، وأسئلة الاشتراك والأداء.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumb([["مباراتي", SITE_URL], ["اتصل بنا", abs("/contact")]])} />
      <article className="mx-auto max-w-3xl space-y-8 px-4 py-10 leading-8">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">اتصل بفريق مباراتي</h1>
        <section>
          <h2 className="flex items-center gap-2 text-xl font-bold"><MessageCircle className="size-5 text-brand-600" />مجموعة واتساب</h2>
          <p className="mt-2 text-muted">
            أسرع طريقة للتواصل معنا هي مجموعتنا على واتساب: ننشر فيها المباريات الجديدة ونجيب عن أسئلة المترشحين حول المنصة والتحضير.
          </p>
          <a href={WHATSAPP_GROUP_URL} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex rounded-xl bg-[#25D366] px-4 py-2 font-semibold text-white hover:opacity-90">انضم إلى المجموعة</a>
        </section>
        <section>
          <h2 className="flex items-center gap-2 text-xl font-bold"><Flag className="size-5 text-brand-600" />خطأ في سؤال أو درس</h2>
          <p className="mt-2 text-muted">
            إذا وجدت جوابا خاطئا أو شرحا غير واضح، استعمل زر «إبلاغ عن خطأ في هذا السؤال» الموجود تحته في صفحة التصحيح. يصلنا التبليغ مع السؤال المعني، فنراجعه ونصححه بسرعة.
          </p>
        </section>
        <section>
          <h2 className="flex items-center gap-2 text-xl font-bold"><Wallet className="size-5 text-brand-600" />الاشتراك والأداء</h2>
          <p className="mt-2 text-muted">
            تجد العروض وطريقة الأداء في <Link href="/pricing" className="font-medium text-brand-600 hover:underline">صفحة الأسعار</Link>، وحالة اشتراكك وطلباتك في <Link href="/account" className="font-medium text-brand-600 hover:underline">حسابي</Link>. لأي مشكل في تفعيل الاشتراك، راسلنا على مجموعة واتساب.
          </p>
        </section>
      </article>
    </>
  );
}
