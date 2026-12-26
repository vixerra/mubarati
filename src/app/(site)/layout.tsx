import { SiteFooter, SiteHeader } from "~/components/site-chrome";
import { VisitTracker } from "~/components/visit-tracker";
import { WhatsAppFloat } from "~/components/whatsapp-float";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
      <VisitTracker />
      <WhatsAppFloat />
      {/* room for the phone tab bar */}
      <div aria-hidden className="h-[calc(4rem+env(safe-area-inset-bottom))] md:hidden" />
    </>
  );
}
