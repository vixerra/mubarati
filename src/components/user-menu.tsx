"use client";

import { ChevronDown, CreditCard, LayoutDashboard, LogOut, ShieldCheck, UserRound } from "lucide-react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { useEffect, useRef, useState } from "react";

export function UserMenu({ name, email, admin, subscribed }: { name: string; email: string; admin: boolean; subscribed: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  const initial = (name || email).trim().charAt(0).toUpperCase();
  const item = "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-subtle";
  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen((o) => !o)} className="flex h-10 items-center gap-2 rounded-full border border-line bg-surface ps-1 pe-2.5 hover:bg-subtle" aria-expanded={open} aria-haspopup="menu">
        <span className="grid size-8 place-items-center rounded-full bg-brand-600 text-sm font-semibold text-white">{initial}</span>
        <ChevronDown className="size-4 text-muted" />
      </button>
      {open && (
        <div role="menu" className="animate-in absolute end-0 top-12 w-64 rounded-2xl border border-line bg-surface p-1.5 shadow-[var(--shadow-pop)]">
          <div className="border-b border-line px-3 pt-2 pb-3">
            <p className="truncate font-semibold">{name}</p>
            <p className="truncate text-xs text-muted" dir="ltr">{email}</p>
            <p className={`mt-2 text-xs font-medium ${subscribed || admin ? "text-ok" : "text-muted"}`}>{admin ? "مدير" : subscribed ? "اشتراك مفعّل" : "حساب مجاني"}</p>
          </div>
          <div className="pt-1.5" onClick={() => setOpen(false)}>
            <Link href="/dashboard" className={item}><LayoutDashboard className="size-4 text-muted" />الرئيسية</Link>
            <Link href="/account" className={item}><UserRound className="size-4 text-muted" />حسابي</Link>
            <Link href="/pricing" className={item}><CreditCard className="size-4 text-muted" />الاشتراك</Link>
            {admin && <Link href="/admin" className={item}><ShieldCheck className="size-4 text-muted" />لوحة الإدارة</Link>}
            <button onClick={() => void signOut({ callbackUrl: "/" })} className={`${item} w-full text-bad`}><LogOut className="size-4" />تسجيل الخروج</button>
          </div>
        </div>
      )}
    </div>
  );
}
