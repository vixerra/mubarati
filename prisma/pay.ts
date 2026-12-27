/**
 * Estimated net monthly pay per grade and social benefits per ministry.
 * Grade figures: 1st échelon → last échelon of the grade, single civil servant, lowest residence zone,
 * rounded, from the 2026 pay simulators salaire.e-tice.com (techniciens, administrateurs, ingénieurs,
 * adjoints, greffe, magistrats) cross-checked with wadifa-info.com. They are estimates, editable in the admin.
 */

export type GradePay = { salaryMin: number; salaryMax: number; salaryNote: string };

export const GRADE_PAY: Record<string, GradePay> = {
  asst2: { salaryMin: 4650, salaryMax: 5070, salaryNote: "تقدير مبني على أجور المساعدين التقنيين من الدرجة الثانية." },
  tech4: { salaryMin: 5230, salaryMax: 5800, salaryNote: "" },
  tech3: { salaryMin: 5460, salaryMax: 6200, salaryNote: "" },
  tech2: { salaryMin: 6480, salaryMax: 8080, salaryNote: "" },
  tech1: { salaryMin: 8540, salaryMax: 12240, salaryNote: "" },
  ing: { salaryMin: 10510, salaryMax: 13650, salaryNote: "يرتفع بتعويضات المسؤولية عند تقلد منصب رئيس مصلحة أو رئيس قسم." },
  adm3: { salaryMin: 6480, salaryMax: 8210, salaryNote: "" },
  adm2: { salaryMin: 9120, salaryMax: 12280, salaryNote: "يرتفع بتعويضات المسؤولية عند تقلد منصب رئيس مصلحة أو رئيس قسم." },
  attache: { salaryMin: 8500, salaryMax: 0, salaryNote: "خلال فترة التكوين، ويتضمن تعويضا جزافيا. يرتفع الأجر بعد التعيين في السلك القضائي." },
  greffe: { salaryMin: 0, salaryMax: 0, salaryNote: "حسب الدرجة عند التوظيف (بداية المسار تقريبا): كاتب الضبط 5290 درهم، المحرر القضائي 6570 درهم، المنتدب القضائي من الدرجة الثالثة 8100 درهم، ومن الدرجة الثانية 11240 درهم." },
  secae: { salaryMin: 6880, salaryMax: 0, salaryNote: "في بداية المسار بالإدارة المركزية؛ يضاف تعويض الإقامة بالخارج عند التعيين في بعثة." },
  consae: { salaryMin: 10790, salaryMax: 0, salaryNote: "في بداية المسار بالإدارة المركزية؛ يضاف تعويض الإقامة بالخارج عند التعيين في بعثة." },
};

const COMMON = [
  "التعويضات العائلية عن الأطفال، والتغطية الصحية الإجبارية عن المرض.",
  "التقاعد عبر الصندوق المغربي للتقاعد.",
  "الترقي في الرتبة بالأقدمية، وفي الدرجة عبر امتحانات الكفاءة المهنية أو بالاختيار.",
  "زيادة عامة صافية قدرها 1000 درهم شهريا أقرها اتفاق الحوار الاجتماعي لأبريل 2024 (دفعتان: يوليوز 2024 ويوليوز 2025).",
];

const SPECIFIC: Record<string, string[]> = {
  finances: [
    "خدمات مؤسسة الأعمال الاجتماعية لموظفي وزارة الاقتصاد والمالية: قروض، اصطياف، منح ومساعدات اجتماعية.",
    "نظام أساسي خاص بموظفي الوزارة، مع تعويضات خاصة ببعض الهيئات (الجمارك، الضرائب…) تختلف حسب المديرية.",
  ],
  interieur: [
    "خدمات الأعمال الاجتماعية لفائدة موظفي الوزارة (اصطياف، قروض، مساعدات).",
    "إمكانية العمل بالإدارة المركزية أو بالعمالات والأقاليم والجهات.",
  ],
  justice: [
    "خدمات مؤسسة محمد السادس للنهوض بالأعمال الاجتماعية للقضاة وموظفي العدل.",
    "تعويضات خاصة بهيئة كتابة الضبط (تعويض عن التوثيق وتعويض عن التسلسل الإداري) حسب نظامها الأساسي.",
  ],
  industrie: [
    "خدمات الأعمال الاجتماعية لفائدة موظفي الوزارة.",
    "فرص تكوين مستمر في مجالات الاستثمار والتجارة والتقييس.",
  ],
  habitat: [
    "خدمات الأعمال الاجتماعية لفائدة موظفي الوزارة.",
    "إمكانية العمل بالإدارة المركزية أو بالمديريات الجهوية والإقليمية.",
  ],
  "affaires-etrangeres": [
    "تعويض الإقامة بالخارج وامتيازات مرتبطة به عند التعيين في سفارة أو قنصلية.",
    "تناوب بين الإدارة المركزية والبعثات الدبلوماسية والقنصلية.",
  ],
  sante: [
    "تعويض عن الأخطار المهنية لفائدة بعض فئات الموظفين (المرسوم 2.99.649)، يختلف مبلغه حسب الهيئة.",
    "تعويضات عن الحراسة والإلزامية للفئات المعنية في المؤسسات الصحية.",
  ],
};

export function ministryBenefits(slug: string) {
  return [...(SPECIFIC[slug] ?? []), ...COMMON].join("\n");
}
