"use client";

import { BookOpen, CalendarCheck, Home, LayoutDashboard, ListChecks, LogIn, Target } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "~/lib/utils";

/** Phones only: app-style tab bar fixed to the bottom, within thumb reach. Hidden during an exam (it has its own bar). */
export function MobileTabBar({ signedIn }: { signedIn: boolean }) {
  const path = usePathname();
  if (path.startsWith("/exam/") || path.startsWith("/training/run/") || /^\/training\/written\/[^/]+$/.test(path)) return null;

  const tabs = [
    // Signed in, the training tools replace the home page tab
    signedIn
      ? { href: "/training", label: "التدريب", Icon: Target, match: (p: string) => p.startsWith("/training") || p.startsWith("/plan") }
      : { href: "/", label: "الرئيسية", Icon: Home, match: (p: string) => p === "/" },
    { href: "/ministries", label: "تحضيري", Icon: ListChecks, match: (p: string) => p.startsWith("/ministries") || p.startsWith("/tracks") || p.startsWith("/grades") },
    { href: "/concours", label: "المباريات", Icon: CalendarCheck, match: (p: string) => p === "/concours" || p.startsWith("/concours/") },
    { href: "/lessons", label: "الدروس", Icon: BookOpen, match: (p: string) => p.startsWith("/lesson") },
    signedIn
      ? { href: "/dashboard", label: "لوحتي", Icon: LayoutDashboard, match: (p: string) => p.startsWith("/dashboard") || p.startsWith("/pricing") }
      : { href: "/login", label: "دخول", Icon: LogIn, match: (p: string) => p.startsWith("/login") || p.startsWith("/register") },
  ];

  return (
    <nav
      aria-label="التنقل الرئيسي"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
    >
      <ul className="grid grid-cols-5">
        {tabs.map(({ href, label, Icon, match }) => {
          const active = match(path);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn("flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors active:bg-subtle", active ? "text-brand-600" : "text-muted")}
              >
                <span className={cn("grid h-7 w-12 place-items-center rounded-full transition-colors", active && "bg-brand-50")}>
                  <Icon className="size-[20px]" strokeWidth={active ? 2.4 : 2} />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
