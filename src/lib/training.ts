/** Labels shared by the training pages and the admin. */
export const WRITTEN_KINDS: Record<string, string> = {
  essay: "موضوع إنشائي",
  case: "دراسة حالة",
  synthesis: "تحرير مذكرة / تركيب",
  technical: "موضوع تقني",
};
export const ORAL_KINDS: Record<string, string> = {
  motivation: "الحافز والمسار",
  ministry: "الوزارة ومهامها",
  situation: "وضعيات مهنية",
  personality: "الشخصية",
  technical: "أسئلة تقنية",
};
export const countWords = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);
