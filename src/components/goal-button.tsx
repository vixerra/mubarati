"use client";

import { ArrowLeftRight, CheckCircle2, Loader2, Target } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { api } from "~/trpc/react";

/**
 * Makes this specialty "my competition", so the تحضيري tab and the home page open on it.
 * A full-width card, so nobody misses it: choose it, or change it once chosen.
 */
export function GoalCard({ categoryId, date, isGoal, hasOther, signedIn }: { categoryId: string; date: string | null; isGoal: boolean; hasOther: boolean; signedIn: boolean }) {
  const router = useRouter();
  const save = api.study.setGoal.useMutation({
    onSuccess: () => {
      toast.success("صارت هذه مباراتك");
      router.refresh();
    },
    onError: (e) => toast.error(e.message),
  });

  if (isGoal) {
    return (
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-ok/25 bg-ok-soft p-4">
        <CheckCircle2 className="size-7 shrink-0 text-ok" />
        <div className="min-w-0 flex-1">
          <p className="font-bold text-ok">هذه مباراتك</p>
          <p className="text-sm text-ink/70">تفتح مباشرة من «تحضيري» ومن الرئيسية.</p>
        </div>
        <Link href="/ministries" className="inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-white px-4 text-[15px] font-semibold hover:bg-subtle">
          <ArrowLeftRight className="size-4" />بدّل مباراتي
        </Link>
      </div>
    );
  }

  const text = hasOther ? "عندك مباراة أخرى مختارة. اختر هذه لتصير هي مباراتك." : "نرتب لك خطة وعدّا تنازليا حتى يوم الامتحان، وتفتح مباشرة من «تحضيري».";
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl border-2 border-brand-600/30 bg-brand-50 p-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-600 text-white"><Target className="size-6" /></span>
      <div className="min-w-0 flex-1 basis-52">
        <p className="font-bold">هل تحضّر لهذه المباراة؟</p>
        <p className="text-sm text-muted">{text}</p>
      </div>
      {signedIn ? (
        <button type="button" disabled={save.isPending} onClick={() => save.mutate({ categoryId, date })}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 text-base font-semibold text-white hover:bg-brand-700 disabled:opacity-60 sm:w-auto">
          {save.isPending ? <Loader2 className="size-5 animate-spin" /> : <Target className="size-5" />}نعم، اجعلها مباراتي
        </button>
      ) : (
        <Link href="/register" className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-brand-600 px-5 text-base font-semibold text-white hover:bg-brand-700 sm:w-auto">سجّل مجانا واجعلها مباراتك</Link>
      )}
    </div>
  );
}
