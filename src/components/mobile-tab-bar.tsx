"use client";

import { CalendarCheck, Home, LogIn, Target, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "~/lib/utils";

/** Everything about preparing (specialty, lessons, exams, mock exams, oral) sits under "تحضيري". */
export const isPrepPath = (p: string) =>
  ["/prepare", "/ministries", "/tracks", "/grades", "/lesson", "/training", "/plan", "/review"].some((x) => p.startsWith(x));

/** Phones only: app-style tab bar fixed to the bottom, within thumb reach. Hidden during an exam (it has its own bar). */
export function MobileTabBar({ signedIn }: { signedIn: boolean }) {
  const path = usePathname();
  if (path.startsWith("/exam/") || path.startsWith("/training/run/") || /^\/training\/written\/[^/]+$/.test(path)) return null;

  const tabs = [
    { href: signedIn ? "/dashboard" : "/", label: "الرئيسية", Icon: Home, match: (p: string) => p === "/" || p.startsWith("/dashboard") },
    { href: "/prepare", label: "تحضيري", Icon: Target, match: isPrepPath },
    { href: "/concours", label: "المباريات", Icon: CalendarCheck, match: (p: string) => p === "/concours" || p.startsWith("/concours/") },
    signedIn
      ? { href: "/account", label: "حسابي", Icon: UserRound, match: (p: string) => p.startsWith("/account") || p.startsWith("/pricing") }
      : { href: "/login", label: "دخول", Icon: LogIn, match: (p: string) => p.startsWith("/login") || p.startsWith("/register") },
  ];

  return (
    <nav
      aria-label="التنقل الرئيسي"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
    >
      <ul className="grid grid-cols-4">
        {tabs.map(({ href, label, Icon, match }) => {
          const active = match(path);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn("flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium transition-colors active:bg-subtle", active ? "text-brand-600" : "text-muted")}
              >
                <span className={cn("grid h-7 w-14 place-items-center rounded-full transition-colors", active && "bg-brand-50")}>
                  <Icon className="size-[22px]" strokeWidth={active ? 2.4 : 2} />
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
