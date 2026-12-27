"use client";

import { BellRing, Check, Loader2, Play } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Button, ButtonLink, Select } from "~/components/ui";
import { api } from "~/trpc/react";

const two = (n: number) => String(n).padStart(2, "0");

/** Live countdown to a date (days, hours, minutes, seconds). */
export function Countdown({ to, label }: { to: string; label: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (now === null) return <div className="h-[72px]" />;
  const s = Math.max(0, Math.floor((new Date(to).getTime() - now) / 1000));
  const parts = [
    [Math.floor(s / 86400), "يوم"],
    [Math.floor((s % 86400) / 3600), "ساعة"],
    [Math.floor((s % 3600) / 60), "دقيقة"],
    [s % 60, "ثانية"],
  ] as const;
  return (
    <div>
      <p className="text-sm text-muted">{label}</p>
      <div className="mt-2 flex gap-2" dir="ltr">
        {parts.map(([v, l]) => (
          <span key={l} className="min-w-16 rounded-xl bg-white px-3 py-2 text-center ring-1 ring-line">
            <span className="block font-mono text-2xl font-bold tabular-nums">{two(v)}</span>
            <span className="block text-xs text-muted">{l}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

type Spec = { id: string; name: string; ministry: string };

export function SessionActions(p: {
  sessionId: string; slug: string; status: "upcoming" | "live" | "closed"; signedIn: boolean; registered: boolean;
  attemptId: string | null; specialties: Spec[]; defaultSpec: string | null;
}) {
  const router = useRouter();
  const [registered, setRegistered] = useState(p.registered);
  const [spec, setSpec] = useState(p.defaultSpec ?? p.specialties[0]?.id ?? "");
  const reg = api.training.sessionRegister.useMutation({
    onSuccess: (r) => { setRegistered(r.registered); toast.success(r.registered ? "تم تسجيلك، نذكرك يوم المباراة في لوحتك" : "ألغي التسجيل"); },
    onError: (e) => toast.error(e.message),
  });
  const start = api.training.sessionStart.useMutation({
    onSuccess: (r) => router.push(`/training/run/${r.id}`),
    onError: (e) => toast.error(e.message === "PAYWALL" ? "هذه المباراة البيضاء خاصة بالمشتركين" : e.message),
  });

  if (!p.signedIn) return <ButtonLink href={`/login?callbackUrl=/training/national/${p.slug}`} size="lg">سجّل الدخول للمشاركة</ButtonLink>;
  if (p.attemptId) return <ButtonLink href={`/training/run/${p.attemptId}`} size="lg">{p.status === "closed" ? "نتيجتي والتصحيح" : p.status === "live" ? "متابعة ورقتي" : "ورقتي"}</ButtonLink>;
  if (p.status === "closed") return <p className="text-muted">انتهت هذه المباراة البيضاء.</p>;

  const specPicker = p.specialties.length > 1 && (
    <label className="block w-full sm:w-auto">
      <span className="mb-1 block text-sm font-medium">تخصصك</span>
      <Select value={spec} onChange={(e) => setSpec(e.target.value)} className="sm:min-w-72">
        {p.specialties.map((s) => <option key={s.id} value={s.id}>{s.ministry} · {s.name}</option>)}
      </Select>
    </label>
  );

  if (p.status === "live")
    return (
      <div className="flex flex-wrap items-end gap-3">
        {specPicker}
        <Button size="lg" disabled={!spec || start.isPending} onClick={() => start.mutate({ sessionId: p.sessionId, categoryId: spec })}>
          {start.isPending ? <Loader2 className="size-4 animate-spin" /> : <Play className="size-4" />}ابدأ الآن
        </Button>
      </div>
    );

  return registered ? (
    <div className="flex flex-wrap items-center gap-3">
      <span className="inline-flex items-center gap-2 rounded-xl bg-ok/10 px-4 py-2.5 font-semibold text-ok"><Check className="size-4" />أنت مسجل</span>
      <button type="button" className="text-sm text-muted hover:text-ink" onClick={() => reg.mutate({ sessionId: p.sessionId, on: false })}>إلغاء التسجيل</button>
    </div>
  ) : (
    <Button size="lg" disabled={reg.isPending} onClick={() => reg.mutate({ sessionId: p.sessionId, on: true })}>
      {reg.isPending ? <Loader2 className="size-4 animate-spin" /> : <BellRing className="size-4" />}سجّل مجانا
    </Button>
  );
}
