import Link from "next/link";

import { BrandMark } from "~/components/brand-mark";
import { MobileTabBar } from "~/components/mobile-tab-bar";
import { UserMenu } from "~/components/user-menu";
import { ButtonLink } from "~/components/ui";
import { activeSubscription, isAdmin } from "~/server/access";
import { auth } from "~/server/auth";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="مباراتي — الصفحة الرئيسية" className={`flex items-center gap-2.5 font-bold ${className}`}>
      <BrandMark className="size-9 shrink-0" />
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
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-4 sm:h-16">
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
    {/* Phones: the main links live in a bottom tab bar instead */}
    <MobileTabBar signedIn={!!uid} />
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line sm:mt-24">
      <div className="mx-auto grid grid-cols-1 max-w-6xl gap-6 px-4 py-10 text-sm text-muted sm:grid-cols-[1fr_auto]">
        <div className="space-y-2">
          <Logo className="text-ink" />
          <p>امتحانات تجريبية لمباريات الوظيفة العمومية بالمغرب. أسئلة يعدها أشخاص لهم تجربة في هذه المباريات، على نمط المباريات السابقة، وليست نسخا رسمية منها.</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/ministries" className="hover:text-ink">تحضيري</Link>
          <Link href="/concours" className="hover:text-ink">المباريات المفتوحة</Link>
          <Link href="/lessons" className="hover:text-ink">الدروس</Link>
          <Link href="/training" className="hover:text-ink">التدريب في ظروف المباراة</Link>
          <Link href="/pricing" className="hover:text-ink">الأسعار</Link>
          <Link href="/account" className="hover:text-ink">حسابي</Link>
          <Link href="/about" className="hover:text-ink">من نحن</Link>
          <Link href="/contact" className="hover:text-ink">اتصل بنا</Link>
        </nav>
      </div>
    </footer>
  );
}

/** The same four places as the phone tab bar: home, my preparation, the competitions, my account. */
function NavLinks({ uid }: { uid?: string }) {
  const c = "shrink-0 rounded-lg px-3 py-2 hover:bg-subtle hover:text-ink";
  return (
    <>
      <Link className={c} href={uid ? "/dashboard" : "/"}>الرئيسية</Link>
      <Link className={c} href="/prepare">تحضيري</Link>
      <Link className={c} href="/concours">المباريات</Link>
      {uid ? <Link className={c} href="/account">حسابي</Link> : <Link className={c} href="/pricing">الأسعار</Link>}
    </>
  );
}
