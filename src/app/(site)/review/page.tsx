import { redirect } from "next/navigation";

import { auth } from "~/server/auth";
import { ReviewRunner } from "./review-runner";

export const metadata = { title: "أخطائي", robots: { index: false, follow: false } };

export default async function ReviewPage() {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/review");
  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:py-12">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">أخطائي</h1>
      <p className="mt-1 mb-6 text-muted">الأسئلة التي أخطأت فيها تعود في الوقت المناسب: بعد يوم، ثم 3 أيام، ثم أسبوع... حتى تتقنها.</p>
      <ReviewRunner />
    </div>
  );
}
