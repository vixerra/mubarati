"use client";

import { Check, Target } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { api } from "~/trpc/react";

/** Makes this specialty "my competition", so the تحضيري tab and the home page open on it. */
export function GoalButton({ categoryId, date, isGoal }: { categoryId: string; date: string | null; isGoal: boolean }) {
  const router = useRouter();
  const save = api.study.setGoal.useMutation({
    onSuccess: () => {
      toast.success("صارت هذه مباراتك");
      router.refresh();
    },
    onError: (e) => toast.error(e.message),
  });
  if (isGoal) {
    return <span className="inline-flex items-center gap-1.5 rounded-full bg-ok-soft px-3 py-1 text-sm font-medium text-ok"><Check className="size-4" />مباراتي</span>;
  }
  return (
    <button
      type="button"
      disabled={save.isPending}
      onClick={() => save.mutate({ categoryId, date })}
      className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-3.5 py-1 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
    >
      <Target className="size-4" />اجعلها مباراتي
    </button>
  );
}
