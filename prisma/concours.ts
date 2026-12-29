import type { PrismaClient } from "../generated/prisma";

/**
 * Competition notices already covered by the content (see prisma/content.ts).
 * Created only when missing: later edits in the admin are kept.
 */
type Def = {
  slug: string;
  title: string;
  ministry: string;
  grade?: string;
  organizer?: string;
  posts?: number;
  levels: string[];
  fields?: string[];
  diplomas?: string;
  maxAge?: number;
  deadline?: string; // YYYY-MM-DD
  examDate?: string;
  applyUrl?: string;
  tests: string[];
  notes?: string;
  specialties: string[]; // category slugs
};

const PORTAL = "https://www.emploi-public.ma";
const ORAL = "اختبار شفوي لمن حصل على 12/20 على الأقل في الكتابي";
const BAC2 = "دبلوم تقني متخصص أو ما يعادله في التخصص المطلوب (التكوين المهني، DUT، BTS)";
const ING = "دبلوم مهندس دولة أو ما يعادله في التخصص المطلوب";
const MASTER = "الماستر أو الماستر المتخصص أو ما يعادلهما في التخصص المطلوب";
const IND_WRITTEN = "اختبار كتابي: سؤال عام أو QCM (3 ساعات، المعامل 4)";
const IND_TECH = "اختبار كتابي في التخصص (3 ساعات، المعامل 3)";

export const CONCOURS: Def[] = [
  {
    slug: "sante-tech4-2027",
    title: "مباراة توظيف تقنيين من الدرجة الرابعة بوزارة الصحة والحماية الاجتماعية",
    ministry: "sante", grade: "tech4", posts: 70,
    levels: ["tech"], fields: ["gestion", "info", "gc", "commerce"],
    diplomas: "دبلوم التقني (التكوين المهني) أو ما يعادله في التخصص المطلوب",
    maxAge: 45, deadline: "2027-03-12", examDate: "2027-03-28",
    tests: ["اختبار في التخصص (3 ساعات، المعامل 3)", "اختبار عام: تلخيص نص والتعليق عليه وترجمة الملخص (3 ساعات، المعامل 2)", "اختبار شفوي 15 دقيقة على الأقل (المعامل 2) لمن حصل على 12/20 على الأقل"],
    specialties: ["sante-tech4-compta", "sante-tech4-gestinfo", "sante-tech4-tp", "sante-tech4-mkt"],
  },
  {
    slug: "habitat-tech3-2027",
    title: "مباراة توظيف تقنيين من الدرجة الثالثة بوزارة إعداد التراب الوطني والتعمير والإسكان",
    ministry: "habitat", grade: "tech3", posts: 27,
    levels: ["bac2"], fields: ["gc", "gestion", "info", "reseaux", "secretariat"], diplomas: BAC2,
    maxAge: 45, examDate: "2027-01-03",
    tests: ["اختبار كتابي (انظر تفاصيله في الإعلان الرسمي)", ORAL],
    specialties: ["hab-tech3-gc", "hab-tech3-gestion", "hab-tech3-info", "hab-tech3-sec"],
  },
  {
    slug: "habitat-adm2-2027",
    title: "مباراة توظيف متصرفين من الدرجة الثانية بوزارة إعداد التراب الوطني والتعمير والإسكان",
    ministry: "habitat", grade: "adm2", posts: 10,
    levels: ["master"], fields: ["droit", "gestion", "eco"], diplomas: MASTER,
    maxAge: 45, examDate: "2027-01-03",
    tests: ["اختبار كتابي (انظر تفاصيله في الإعلان الرسمي)", ORAL],
    specialties: ["hab-adm2-droit", "hab-adm2-compta"],
  },
  {
    slug: "habitat-ing-2027",
    title: "مباراة توظيف مهندسي الدولة بوزارة إعداد التراب الوطني والتعمير والإسكان",
    ministry: "habitat", grade: "ing", posts: 10,
    levels: ["ing"], fields: ["gc", "info"], diplomas: ING,
    maxAge: 45, examDate: "2027-01-03",
    tests: ["اختبار كتابي (انظر تفاصيله في الإعلان الرسمي)", ORAL],
    specialties: ["hab-ing-sig", "hab-ing-bat", "hab-ing-si"],
  },
  {
    slug: "justice-attaches-2027",
    title: "مباراة الملحقين القضائيين",
    ministry: "justice", grade: "attache", organizer: "المجلس الأعلى للسلطة القضائية", posts: 300,
    levels: ["licence", "master", "doctorat"], fields: ["droit"],
    diplomas: "الإجازة في العلوم القانونية أو في الشريعة على الأقل",
    examDate: "2027-01-29",
    tests: ["اختبار انتقائي QCM (ساعتان)", "أربعة اختبارات كتابية للناجحين في الانتقاء", "ثلاثة اختبارات شفوية", "تكوين بالمعهد العالي للقضاء"],
    notes: "شروط السن والوثائق محددة في إعلان المجلس الأعلى للسلطة القضائية.",
    specialties: ["jus-attache"],
  },
  {
    slug: "justice-mont2-2027",
    title: "مباراة توظيف 100 منتدب قضائي من الدرجة الثانية بوزارة العدل",
    ministry: "justice", grade: "greffe", posts: 100,
    levels: ["master"], fields: ["droit", "agro"], diplomas: "الماستر أو الماستر المتخصص أو دبلوم الدراسات العليا المعمقة أو المتخصصة أو ما يعادلها في العلوم القانونية (96 منصبا) أو في العلوم والتقنيات في مجال البيئة (4 مناصب)",
    maxAge: 45, deadline: "2026-12-02", examDate: "2027-01-31", applyUrl: "https://drh.justice.gov.ma",
    tests: ["اختبار كتابي يتعلق بمنظومة العدالة أو مهام الدرجة أو التخصص (ساعة ونصف، المعامل 5)", "اختبار شفوي أو تطبيقي من 15 إلى 30 دقيقة (المعامل 3)"],
    notes: "نشرت اللوائح الأولية للمقبولين لاجتياز الاختبار الكتابي. تحقق من الاستدعاء ومركز الامتحان على drh.justice.gov.ma.",
    specialties: ["jus-mont2-droit", "jus-mont2-env"],
  },
  {
    slug: "justice-red3-2027",
    title: "مباراة توظيف 30 محررا قضائيا من الدرجة الثالثة بوزارة العدل",
    ministry: "justice", grade: "greffe", posts: 30,
    levels: ["bac2"], fields: ["gc", "indus"], diplomas: "دبلوم تقني متخصص أو شهادة التقني العالي أو الدبلوم الجامعي للتكنولوجيا أو ما يعادلها في الهندسة المدنية أو الأشغال (20 منصبا) أو الهندسة الكهربائية (10 مناصب)",
    maxAge: 40, deadline: "2026-12-02", examDate: "2027-01-31", applyUrl: "https://drh.justice.gov.ma",
    tests: ["اختبار كتابي يتعلق بمنظومة العدالة أو مهام الدرجة أو التخصص (ساعة ونصف، المعامل 5)", "اختبار شفوي أو تطبيقي من 15 إلى 30 دقيقة (المعامل 3)"],
    notes: "السن من 18 إلى 40 سنة، ويمكن تمديده إلى 45 سنة بالخدمات المعتمدة في التقاعد. نشرت اللوائح الأولية للمقبولين.",
    specialties: ["jus-red3-gc", "jus-red3-elec"],
  },
  {
    slug: "justice-red4-2027",
    title: "مباراة توظيف 90 محررا قضائيا من الدرجة الرابعة بوزارة العدل",
    ministry: "justice", grade: "greffe", posts: 90,
    levels: ["tech"], fields: ["secretariat", "gestion", "indus"], diplomas: "دبلوم التقني في كتابة الإدارة أو المكتبيات أو مساعد إداري خيار التدبير (40 منصبا)، أو في إصلاح الآليات ذات المحرك أو ميكانيك السيارات أو مرشد تعليم السياقة مع رخصة السياقة صنف « ب » (50 منصبا)",
    deadline: "2026-12-02", examDate: "2027-01-31", applyUrl: "https://drh.justice.gov.ma",
    tests: ["اختبار كتابي يتعلق بمنظومة العدالة أو مهام الدرجة أو التخصص (ساعة ونصف، المعامل 5)", "اختبار شفوي أو تطبيقي من 15 إلى 30 دقيقة (المعامل 3)"],
    notes: "نشرت اللوائح الأولية للمقبولين لاجتياز الاختبار الكتابي.",
    specialties: ["jus-red4-sec", "jus-red4-meca"],
  },
  {
    slug: "industrie-ing-2027",
    title: "مباراة توظيف مهندسي الدولة بوزارة الصناعة والتجارة",
    ministry: "industrie", grade: "ing", posts: 13,
    levels: ["ing"], fields: ["info", "indus", "gc", "agro"], diplomas: ING,
    maxAge: 45, examDate: "2027-03-21",
    tests: [IND_WRITTEN, ORAL],
    specialties: ["ind-ing-cyber", "ind-ing-indus", "ind-ing-gc", "ind-ing-agro"],
  },
  {
    slug: "industrie-adm2-2027",
    title: "مباراة توظيف متصرفين من الدرجة الثانية بوزارة الصناعة والتجارة",
    ministry: "industrie", grade: "adm2", posts: 13,
    levels: ["master"], fields: ["gestion", "droit", "eco", "sciences"], diplomas: MASTER,
    maxAge: 45, examDate: "2027-03-21",
    tests: [IND_WRITTEN, ORAL],
    specialties: ["ind-adm2-audit", "ind-adm2-droit", "ind-adm2-rh", "ind-adm2-metro"],
  },
  {
    slug: "industrie-adm3-2027",
    title: "مباراة توظيف متصرفين من الدرجة الثالثة بوزارة الصناعة والتجارة",
    ministry: "industrie", grade: "adm3", posts: 2,
    levels: ["licence"], fields: ["droit"], diplomas: "الإجازة في القانون الخاص أو ما يعادلها",
    maxAge: 45, examDate: "2027-03-21",
    tests: [IND_WRITTEN, ORAL],
    specialties: ["ind-adm3-droit"],
  },
  {
    slug: "industrie-tech3-2027",
    title: "مباراة توظيف تقنيين من الدرجة الثالثة بوزارة الصناعة والتجارة",
    ministry: "industrie", grade: "tech3", posts: 5,
    levels: ["bac2"], fields: ["reseaux", "info", "commerce"], diplomas: BAC2,
    maxAge: 45, examDate: "2027-03-21",
    tests: [IND_TECH, ORAL],
    specialties: ["ind-tech3-res", "ind-tech3-com"],
  },
  {
    slug: "industrie-asst2-2027",
    title: "مباراة توظيف مساعدين تقنيين من الدرجة الثانية بوزارة الصناعة والتجارة",
    ministry: "industrie", grade: "asst2", posts: 2,
    levels: ["qualif"], fields: ["indus"], diplomas: "دبلوم التأهيل المهني في ميكانيك السيارات أو إصلاح المركبات",
    maxAge: 45, examDate: "2027-03-21",
    tests: [IND_TECH, "اختبار شفوي أو تطبيقي لمن حصل على 12/20 على الأقل"],
    specialties: ["ind-asst2-meca"],
  },
  {
    slug: "finances-tech3-2026",
    title: "مباراة توظيف تقنيين من الدرجة الثالثة بوزارة الاقتصاد والمالية",
    ministry: "finances", grade: "tech3", posts: 443,
    levels: ["bac2"], fields: ["gestion", "info", "reseaux", "gc", "secretariat"], diplomas: BAC2,
    maxAge: 45, examDate: "2026-12-27",
    tests: ["اختبار كتابي QCM (ساعتان، المعامل 2)", ORAL],
    specialties: ["fin-tech3-compta", "fin-tech3-info", "fin-tech3-res", "fin-tech3-topo", "fin-tech3-gc", "fin-tech3-sec"],
  },
  {
    slug: "education-crmef-2026",
    title: "مباراة ولوج سلك تأهيل أطر هيئة التدريس: الابتدائي والإعدادي والتأهيلي",
    ministry: "education", organizer: "الأكاديميات الجهوية للتربية والتكوين",
    levels: ["licence", "master", "doctorat"],
    diplomas: "الإجازة أو ما يعادلها؛ في الثانوي: إجازة في مادة التخصص",
    maxAge: 35, examDate: "2026-11-28", applyUrl: "https://tawdif.men.gov.ma",
    tests: ["اختبار في المادة أو المواد", "اختبار في ديداكتيك المادة", "اختبار في علوم التربية", "اختبار شفوي، ثم سنة تكوين بالمركز الجهوي لمهن التربية والتكوين"],
    specialties: [], // filled with every edu-* specialty below
  },
  {
    slug: "finances-ing-2026",
    title: "مباراة توظيف مهندسي الدولة بوزارة الاقتصاد والمالية",
    ministry: "finances", grade: "ing", posts: 103,
    levels: ["ing"], fields: ["info", "eco", "gc", "reseaux"], diplomas: ING,
    maxAge: 45, examDate: "2026-09-20",
    tests: ["اختبار كتابي QCM أو سؤال عام (3 ساعات، المعامل 2)", "اختبار شفوي و/أو تطبيقي من 15 إلى 30 دقيقة (المعامل 2) لمن حصل على 12/20 على الأقل"],
    specialties: ["fin-ing-info", "fin-ing-eco", "fin-ing-gc", "fin-ing-res", "fin-ing-secu", "fin-ing-data"],
  },
  {
    slug: "interieur-ing-biomed-2026",
    title: "مباراة توظيف مهندسي الدولة في الهندسة البيوطبية بوزارة الداخلية",
    ministry: "interieur", grade: "ing", posts: 7,
    levels: ["ing"], fields: ["sante", "indus"], diplomas: "دبلوم مهندس دولة في الهندسة البيوطبية أو ما يعادله",
    maxAge: 45, examDate: "2026-07-05",
    tests: [IND_WRITTEN, "اختبار شفوي و/أو تطبيقي (المعامل 3) لمن حصل على 12/20 على الأقل"],
    specialties: ["int-ing-biomed"],
  },
];

const at = (d?: string) => (d ? new Date(`${d}T09:00:00+01:00`) : null);

export async function seedConcours(db: PrismaClient) {
  let created = 0;
  for (const c of CONCOURS) {
    if (await db.concours.findUnique({ where: { slug: c.slug }, select: { id: true } })) continue;
    const ministry = await db.ministry.findUnique({ where: { slug: c.ministry }, select: { id: true } });
    if (!ministry) continue;
    const grade = c.grade ? await db.grade.findUnique({ where: { slug: c.grade }, select: { id: true } }) : null;
    const specialties = c.slug === "education-crmef-2026"
      ? await db.category.findMany({ where: { slug: { startsWith: "edu-" } }, select: { id: true } })
      : await db.category.findMany({ where: { slug: { in: c.specialties } }, select: { id: true } });
    await db.concours.create({
      data: {
        slug: c.slug, title: c.title, organizer: c.organizer ?? "", ministryId: ministry.id, gradeId: grade?.id ?? null,
        posts: c.posts ?? 0, levels: c.levels.join(","), fields: (c.fields ?? []).join(","), diplomas: c.diplomas ?? "",
        maxAge: c.maxAge ?? 0, deadline: at(c.deadline), examDate: at(c.examDate), applyUrl: c.applyUrl ?? PORTAL,
        tests: c.tests.join("\n"), notes: c.notes ?? "",
        specialties: { connect: specialties },
      },
    });
    created++;
  }
  return created;
}
