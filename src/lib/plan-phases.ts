/** Phases of the revision plan (shared by the server and the plan page). */
export type Phase = "learn" | "consolidate" | "final";
export const PHASES: Record<Phase, { label: string; text: string }> = {
  learn: { label: "مرحلة التعلم", text: "درس واحد وامتحان قصير كل يوم، مع البدء بالمحاور الأضعف." },
  consolidate: { label: "مرحلة التثبيت", text: "امتحانات في المحاور الضعيفة، امتحانان أبيضان في الأسبوع، وتدريب على الكتابي والشفوي." },
  final: { label: "السباق النهائي", text: "امتحانات بيضاء متقاربة في ظروف حقيقية، مراجعة الأخطاء، والتحضير للشفوي." },
};

