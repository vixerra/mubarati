"use client";

import { BrandMark } from "~/components/brand-mark";
import {
  Medal,
  BookOpen,
  CalendarCheck,
  Newspaper,
  Building2,
  ExternalLink,
  Flag,
  FolderTree,
  GraduationCap,
  KeyRound,
  Receipt,
  TrendingUp,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  Package,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { useEffect, useState } from "react";

import { cn } from "~/lib/utils";
import { api } from "~/trpc/react";

const NAV = [
  { href: "/admin", label: "نظرة عامة", icon: LayoutDashboard },
  { href: "/admin/conversion", label: "التحويل", icon: TrendingUp },
  { href: "/admin/users", label: "المستخدمون", icon: Users },
  { href: "/admin/payments", label: "الأداءات", icon: Receipt },
  { href: "/admin/codes", label: "رموز التفعيل", icon: KeyRound },
  { href: "/admin/plans", label: "العروض", icon: Package },
  { section: "المحتوى" },
  { href: "/admin/concours", label: "المباريات", icon: CalendarCheck },
  { href: "/admin/annonces", label: "إعلانات البوابة", icon: Newspaper },
  { href: "/admin/training", label: "التدريب", icon: Medal },
  { href: "/admin/ministries", label: "الوزارات", icon: Building2 },
  { href: "/admin/grades", label: "الدرجات", icon: GraduationCap },
  { href: "/admin/categories", label: "التخصصات", icon: FolderTree },
  { href: "/admin/exams", label: "الامتحانات", icon: ListChecks },
  { href: "/admin/lessons", label: "الدروس", icon: BookOpen },
  { href: "/admin/questions", label: "جودة الأسئلة", icon: Flag },
] as const;

export function AdminShell({
  user,
  children,
}: {
  user: { name: string; email: string };
  children: React.ReactNode;
}) {
  const path = usePathname();
  const { data: pending } = api.admin.pendingPayments.useQuery(undefined, { refetchInterval: 60_000 });
  const { data: reports } = api.admin.reportCounts.useQuery(undefined, { refetchInterval: 120_000 });
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);

  const nav = (
    <nav className="flex flex-1 flex-col gap-0.5 p-3">
      {NAV.map((n, i) =>
        "section" in n ? (
          <p key={i} className="mt-5 mb-1 px-3 text-xs font-medium text-muted">
            {n.section}
          </p>
        ) : (
          <Link
            key={n.href}
            href={n.href}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] transition-colors",
              (n.href === "/admin" ? path === n.href : path.startsWith(n.href))
                ? "bg-brand-50 font-semibold text-brand-600"
                : "text-muted hover:bg-subtle hover:text-ink",
            )}
          >
            <n.icon className="size-[18px]" />
            {n.label}
            {n.href === "/admin/questions" && !!reports?.OPEN && (
              <span className="ms-auto rounded-full bg-bad px-2 text-xs font-semibold text-white">{reports.OPEN}</span>
            )}
            {n.href === "/admin/payments" && !!pending && (
              <span className="ms-auto rounded-full bg-warn px-2 text-xs font-semibold text-white">{pending}</span>
            )}
          </Link>
        ),
      )}
      <div className="mt-auto space-y-0.5 border-t border-line pt-3">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] text-muted hover:bg-subtle hover:text-ink"
        >
          <ExternalLink className="size-[18px]" />
          عرض الموقع
        </Link>
        <button
          onClick={() => void signOut({ callbackUrl: "/" })}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] text-muted hover:bg-subtle hover:text-bad"
        >
          <LogOut className="size-[18px]" />
          خروج
        </button>
        <div className="px-3 pt-3">
          <p className="truncate text-sm font-medium">
            {user.name || "المدير"}
          </p>
          <p className="truncate text-xs text-muted" dir="ltr">
            {user.email}
          </p>
        </div>
      </div>
    </nav>
  );

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="sticky top-0 hidden h-dvh flex-col border-e border-line bg-surface lg:flex">
        <div className="flex h-16 items-center gap-2.5 border-b border-line px-5">
          <BrandMark className="size-8 shrink-0" />
          <span className="font-bold">مباراتي</span>
          <span className="rounded-md bg-subtle px-1.5 py-0.5 text-xs text-muted">
            إدارة
          </span>
        </div>
        {nav}
      </aside>

      {/* Mobile top bar + drawer */}
      <div className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-line bg-surface/90 px-4 backdrop-blur-xl lg:hidden">
        <button
          onClick={() => setOpen(true)}
          className="grid size-10 place-items-center rounded-lg hover:bg-subtle"
          aria-label="القائمة"
        >
          <Menu className="size-5" />
        </button>
        <BrandMark className="size-7 shrink-0" />
        <span className="font-bold">إدارة مباراتي</span>
      </div>
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/40 lg:hidden"
          onClick={() => setOpen(false)}
        >
          <aside
            className="animate-in flex h-full w-72 flex-col bg-surface"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex h-14 items-center justify-between border-b border-line px-4">
              <span className="flex items-center gap-2 font-bold"><BrandMark className="size-7 shrink-0" />إدارة مباراتي</span>
              <button
                onClick={() => setOpen(false)}
                className="grid size-10 place-items-center rounded-lg hover:bg-subtle"
                aria-label="إغلاق"
              >
                <X className="size-5" />
              </button>
            </div>
            {nav}
          </aside>
        </div>
      )}

      <main className="min-w-0 px-4 py-6 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
