"use client";

import { useRouter } from "next/navigation";

import { GoalForm } from "../dashboard/goal-card";

export function GoalSetup({ categories }: { categories: { id: string; name: string; ministry: string; grade: string }[] }) {
  const router = useRouter();
  return <GoalForm initial={{ date: null, daysLeft: null, category: null }} categories={categories} onDone={() => router.refresh()} />;
}
