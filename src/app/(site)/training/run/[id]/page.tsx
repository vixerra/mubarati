import { redirect } from "next/navigation";

import { auth } from "~/server/auth";

import { MockRunner } from "./runner";

export const metadata = { title: "امتحان أبيض", robots: { index: false, follow: false } };

export default async function RunPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user) redirect(`/login?callbackUrl=/training/run/${id}`);
  return <MockRunner id={id} />;
}
