import { CheckCircle2 } from "lucide-react";

import { Logo } from "~/components/site-chrome";

export const metadata = { robots: { index: false, follow: false } };

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col px-4 py-6 sm:px-10">
        <Logo />
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">{children}</div>
      </div>
      <div className="zellige relative hidden flex-col justify-end bg-brand-600 p-12 text-white lg:flex">
        <h2 className="max-w-md text-3xl leading-snug font-bold">كل ما تحتاجه للتحضير لمباراتك، في مكان واحد.</h2>
        <ul className="mt-6 space-y-3 text-white/90">
          {["امتحانات حسب الوزارة والدرجة والتخصص", "تصحيح فوري ومفصل لكل سؤال", "دروس مركزة وتتبع تقدمك"].map((t) => (
            <li key={t} className="flex items-center gap-3"><CheckCircle2 className="size-5" />{t}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
