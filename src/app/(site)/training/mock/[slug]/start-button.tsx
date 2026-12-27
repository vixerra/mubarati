"use client";

import { Loader2, Lock, Play } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button, ButtonLink } from "~/components/ui";
import { api } from "~/trpc/react";

/** Starts a mock exam (or a diagnostic) and opens the runner. */
export function StartMock({ categoryId, kind, label, signedIn, callbackUrl }: { categoryId: string; kind: "mock" | "diagnostic"; label: string; signedIn: boolean; callbackUrl: string }) {
  const router = useRouter();
  const [paywall, setPaywall] = useState(false);
  const start = api.training.mockStart.useMutation({
    onSuccess: (r) => router.push(`/training/run/${r.id}`),
    onError: (e) => (e.message === "PAYWALL" ? setPaywall(true) : toast.error(e.message)),
  });
  if (!signedIn) return <ButtonLink href={`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`} size="lg"><Play className="size-4" />{label}</ButtonLink>;
  if (paywall)
    return (
      <div className="rounded-xl border border-line bg-subtle p-4">
        <p className="flex items-center gap-2 font-semibold"><Lock className="size-4" />استعملت امتحانك الأبيض المجاني</p>
        <p className="mt-1 text-sm text-muted">اشترك لاجتياز امتحانات بيضاء بلا حدود في كل التخصصات، بأسئلة جديدة في كل مرة.</p>
        <div className="mt-3 flex gap-2"><ButtonLink href="/pricing">عروض الاشتراك</ButtonLink><Link href="/training/national" className="inline-flex h-11 items-center px-3 text-sm text-muted hover:text-ink">أو المباراة البيضاء الوطنية المجانية</Link></div>
      </div>
    );
  return (
    <Button size="lg" disabled={start.isPending} onClick={() => start.mutate({ categoryId, kind })}>
      {start.isPending ? <Loader2 className="size-4 animate-spin" /> : <Play className="size-4" />}
      {label}
    </Button>
  );
}
