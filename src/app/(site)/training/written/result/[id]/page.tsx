import { redirect } from "next/navigation";

import { auth } from "~/server/auth";

import { WrittenResult } from "./written-result";

export const metadata = { title: "تصحيح الاختبار الكتابي", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user) redirect(`/login?callbackUrl=/training/written/result/${id}`);
  return <div className="mx-auto max-w-3xl px-4 py-8"><WrittenResult id={id} /></div>;
}
