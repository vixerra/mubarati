import { redirect } from "next/navigation";

import { isAdmin } from "~/server/access";
import { auth } from "~/server/auth";
import { AdminShell } from "./shell";

export const metadata = { title: { default: "لوحة الإدارة", template: "%s · إدارة مباراتي" }, robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/admin");
  if (!(await isAdmin(session.user.id))) redirect("/");
  return <AdminShell user={{ name: session.user.name ?? "", email: session.user.email ?? "" }}>{children}</AdminShell>;
}
