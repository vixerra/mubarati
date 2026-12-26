import Link from "next/link";

import { UserMenu } from "~/components/user-menu";
import { ButtonLink } from "~/components/ui";
import { activeSubscription, isAdmin } from "~/server/access";
import { auth } from "~/server/auth";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 font-bold ${className}`}>
      <span className="grid size-9 place-items-center rounded-xl bg-brand-600 text-white shadow-sm">
        <svg viewBox="0 0 40 40" className="size-5" fill="none" stroke="currentColor" strokeWidth="3">
          <rect x="11" y="11" width="18" height="18" />
          <rect x="11" y="11" width="18" height="18" transform="rotate(45 20 20)" />
        </svg>
      </span>
      <span className="text-lg tracking-tight">مباراتي</span>
    </Link>
  );
}

export async function SiteHeader() {
  const session = await auth();
  const uid = session?.user?.id;
  const [admin, sub] = await Promise.all([isAdmin(uid), activeSubscription(uid)]);
  return (
    <>
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4">
        <Logo />
        <nav className="hidden items-center gap-1 text-[15px] text-muted md:flex">
          <NavLinks uid={uid} />
        </nav>
        <div className="ms-auto flex items-center gap-2">
          {session?.user ? (
            <>
              {!sub && !admin && <ButtonLink href="/pricing" size="sm" className="hidden sm:inline-flex">اشترك الآن</ButtonLink>}
              <UserMenu name={session.user.name ?? session.user.email ?? ""} email={session.user.email ?? ""} admin={admin} subscribed={!!sub} />
            </>
          ) : (
            <>
              <ButtonLink href="/login" variant="ghost" size="sm">دخول</ButtonLink>
              <ButtonLink href="/register" size="sm">إنشاء حساب</ButtonLink>
            </>
          )}
        </div>
      </div>
    </header>
    {/* Phones: the same links on a second, scrollable row (not sticky, so exam bars keep their place) */}
    <nav className="flex gap-1 overflow-x-auto border-b border-line/70 bg-white px-2 py-1.5 text-sm text-muted md:hidden">
      <NavLinks uid={uid} />
    </nav>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 text-sm text-muted sm:grid-cols-[1fr_auto]">
        <div className="space-y-2">
          <Logo className="text-ink" />
          <p>امتحانات تجريبية لمباريات الوظيفة العمومية بالمغرب. الأسئلة مؤلفة على نمط المباريات السابقة وليست نسخا رسمية منها.</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/ministries" className="hover:text-ink">الوزارات</Link>
          <Link href="/lessons" className="hover:text-ink">الدروس</Link>
          <Link href="/pricing" className="hover:text-ink">الأسعار</Link>
          <Link href="/dashboard" className="hover:text-ink">حسابي</Link>
        </nav>
      </div>
    </footer>
  );
}

/** One path through the catalogue: ministries → grade → specialty. */
function NavLinks({ uid }: { uid?: string }) {
  const c = "shrink-0 rounded-lg px-3 py-2 hover:bg-subtle hover:text-ink";
  return (
    <>
      <Link className={c} href="/ministries">الوزارات</Link>
      <Link className={c} href="/lessons">الدروس</Link>
      <Link className={c} href="/pricing">الأسعار</Link>
      {uid && <Link className={c} href="/dashboard">لوحتي</Link>}
    </>
  );
}
