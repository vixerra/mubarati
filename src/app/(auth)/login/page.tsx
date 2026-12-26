"use client";

import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Suspense, useState } from "react";

import { Button, Field, Input } from "~/components/ui";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const callbackUrl = params.get("callbackUrl") ?? "/dashboard";
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight">مرحبا بعودتك</h1>
      <p className="mt-1 mb-8 text-muted">سجّل الدخول لمتابعة تحضيرك.</p>
      <form
        className="grid gap-4"
        onSubmit={async (e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          setPending(true);
          setError("");
          const res = await signIn("credentials", { email: fd.get("email"), password: fd.get("password"), redirect: false });
          setPending(false);
          if (res?.error) return setError("البريد الإلكتروني أو كلمة المرور غير صحيحة");
          router.push(callbackUrl.startsWith("/") ? callbackUrl : "/dashboard");
          router.refresh();
        }}
      >
        <Field label="البريد الإلكتروني">
          <Input id="email" name="email" type="email" required autoComplete="email" dir="ltr" placeholder="you@example.com" />
        </Field>
        <Field label="كلمة المرور">
          <Input id="password" name="password" type="password" required autoComplete="current-password" dir="ltr" />
        </Field>
        {error && <p className="rounded-xl bg-bad-soft px-3.5 py-2.5 text-sm text-bad" role="alert">{error}</p>}
        <Button type="submit" size="lg" disabled={pending} className="mt-2">
          {pending && <Loader2 className="size-4 animate-spin" />}دخول
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        ليس لديك حساب؟ <Link href={`/register?callbackUrl=${encodeURIComponent(callbackUrl)}`} className="font-semibold text-brand-600">أنشئ حسابا مجانيا</Link>
      </p>
    </>
  );
}

export default function LoginPage() {
  return <Suspense><LoginForm /></Suspense>;
}
