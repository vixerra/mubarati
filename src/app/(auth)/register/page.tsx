"use client";

import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Suspense, useState } from "react";

import { Button, Field, Input } from "~/components/ui";
import { api } from "~/trpc/react";

function RegisterForm() {
  const router = useRouter();
  const params = useSearchParams();
  const callbackUrl = params.get("callbackUrl") ?? "/ministries";
  const [error, setError] = useState("");
  const register = api.auth.register.useMutation();

  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight">أنشئ حسابك مجانا</h1>
      <p className="mt-1 mb-8 text-muted">امتحان وملخص مجانيان في كل شعبة، بلا بطاقة بنكية.</p>
      <form
        className="grid gap-4"
        onSubmit={async (e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          const data = {
            name: String(fd.get("name") ?? ""),
            email: String(fd.get("email") ?? ""),
            phone: String(fd.get("phone") ?? ""),
            password: String(fd.get("password") ?? ""),
          };
          if (data.password.length < 8) return setError("كلمة المرور يجب أن تتكون من 8 أحرف على الأقل");
          setError("");
          try {
            await register.mutateAsync(data);
            await signIn("credentials", { email: data.email, password: data.password, redirect: false });
            router.push(callbackUrl.startsWith("/") ? callbackUrl : "/");
            router.refresh();
          } catch (err) {
            setError(err instanceof Error && err.message.length < 80 ? err.message : "تعذر إنشاء الحساب، تحقق من المعلومات");
          }
        }}
      >
        <Field label="الاسم الكامل">
          <Input id="name" name="name" required minLength={2} autoComplete="name" />
        </Field>
        <Field label="البريد الإلكتروني">
          <Input id="email" name="email" type="email" required autoComplete="email" dir="ltr" placeholder="you@example.com" />
        </Field>
        <Field label="رقم الهاتف" hint="اختياري، للتواصل بخصوص الاشتراك">
          <Input id="phone" name="phone" type="tel" autoComplete="tel" dir="ltr" placeholder="06 00 00 00 00" />
        </Field>
        <Field label="كلمة المرور" hint="8 أحرف على الأقل">
          <Input id="password" name="password" type="password" required minLength={8} autoComplete="new-password" dir="ltr" />
        </Field>
        {error && <p className="rounded-xl bg-bad-soft px-3.5 py-2.5 text-sm text-bad" role="alert">{error}</p>}
        <Button type="submit" size="lg" disabled={register.isPending} className="mt-2">
          {register.isPending && <Loader2 className="size-4 animate-spin" />}إنشاء الحساب
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        لديك حساب؟ <Link href="/login" className="font-semibold text-brand-600">سجّل الدخول</Link>
      </p>
    </>
  );
}

export default function RegisterPage() {
  return <Suspense><RegisterForm /></Suspense>;
}
