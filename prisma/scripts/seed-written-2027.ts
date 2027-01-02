/**
 * Expected written subjects (الاختبار الكتابي) for the concours of early 2027:
 * Ministry of Justice (31 January), Inspection générale des finances (31 January) and
 * Ministry of Industry and Trade (21 March). Built on the themes of past papers and on the
 * reforms checked for the expected QCM (prisma/exams-pred-2027.ts).
 * Idempotent: matched on the title.
 *   npx tsx --env-file=.env prisma/scripts/seed-written-2027.ts
 */
import { PrismaClient } from "../../generated/prisma";

const db = new PrismaClient();

type R = [criterion: string, points: number, hint?: string];
type W = {
  title: string; kind: "essay" | "case" | "synthesis" | "technical"; ministry: string; category?: string;
  lang?: "ar" | "fr"; durationMin?: number; wordsMin?: number; isFree?: boolean; prompt: string; model: string; rubric: R[];
};

const ESSAY: R[] = [
  ["فهم الموضوع وصياغة الإشكالية", 4, "مقدمة تحدد المفاهيم وتطرح السؤال المركزي"],
  ["صحة المعارف ودقتها", 6, "نصوص قانونية وتواريخ ومؤسسات مضبوطة"],
  ["التصميم وتسلسل الأفكار", 4, "محوران أو ثلاثة متوازنة"],
  ["الاقتراحات والرأي الشخصي المعلل", 3],
  ["سلامة اللغة والأسلوب الإداري", 3],
];
const CASE: R[] = [
  ["تشخيص الوضعية وتحديد المشكل", 4],
  ["تحديد الإطار القانوني أو المسطري المطبق", 5],
  ["الحلول المقترحة وواقعيتها", 6, "حلول مرتبة حسب الأولوية، مع الجهة المسؤولة والآجال"],
  ["التنظيم والوضوح", 3],
  ["سلامة اللغة", 2],
];
const NOTE: R[] = [
  ["احترام شكل المذكرة الإدارية", 4, "المرسل، المرسل إليه، الموضوع، المراجع، التاريخ والتوقيع"],
  ["استخراج المعلومات الأساسية وترتيبها", 6],
  ["الحياد والدقة والإيجاز", 4],
  ["الخلاصة والاقتراحات", 3],
  ["سلامة اللغة", 3],
];
const DISS: R[] = [
  ["Compréhension du sujet et problématique", 4, "Définition des termes, contexte, question centrale"],
  ["Exactitude et richesse des connaissances", 6, "Textes (LOF 130-13, Constitution), institutions, chiffres maîtrisés"],
  ["Plan et cohérence de l'argumentation", 4, "Deux parties équilibrées, transitions"],
  ["Esprit critique et propositions", 3],
  ["Qualité de l'expression", 3],
];
const AUDIT: R[] = [
  ["Identification des anomalies", 5],
  ["Références réglementaires", 4, "Décret 2.22.431, loi 69.00, règles de la comptabilité publique"],
  ["Analyse des risques et des responsabilités", 4],
  ["Recommandations concrètes et hiérarchisées", 5],
  ["Présentation et rédaction", 2],
];

const WRITTEN: W[] = [
  // ——— Ministry of Justice ———
  {
    title: "التحول الرقمي لمنظومة العدالة ودور هيئة كتابة الضبط",
    kind: "essay", ministry: "justice", isFree: true,
    prompt: "تراهن وزارة العدل على «المحكمة الرقمية» لتحسين جودة الخدمات القضائية وتقريبها من المتقاضين.\nحلل مرتكزات التحول الرقمي لمنظومة العدالة بالمغرب، وبيّن انعكاساته على مهام هيئة كتابة الضبط، مع ذكر الإكراهات واقتراح حلول.",
    model: "مقدمة: سياق الإصلاح (ميثاق إصلاح منظومة العدالة 2013، استقلال السلطة القضائية، القانون 38.15 المتعلق بالتنظيم القضائي الساري منذ يناير 2023). الإشكالية: كيف يغير الرقمي طريقة اشتغال الإدارة القضائية وكتابة الضبط؟\n\nالمحور الأول – المرتكزات:\n• الإطار القانوني: القانون 53.05 (الوثيقة والتوقيع الإلكترونيان) والقانون 43.20 (خدمات الثقة)، والقانون 58.25 المتعلق بالمسطرة المدنية (ساري منذ 24 غشت 2026) الذي نظم الإجراءات والتبليغ بالوسائل الإلكترونية.\n• الخدمات: تتبع الملفات عن بعد، الأداء الإلكتروني للرسوم، السجل العدلي والسجل التجاري الإلكترونيان، المحاكمة عن بعد.\n\nالمحور الثاني – انعكاساتها على كتابة الضبط:\n• من مسك السجلات الورقية إلى تدبير المنصات والملفات الرقمية.\n• تسريع التبليغ والتنفيذ وتقليص الآجال.\n• مهارات جديدة: المعلوميات، أمن المعطيات، الاستقبال الرقمي للمرتفقين.\n\nالمحور الثالث – الإكراهات والحلول:\n• الفجوة الرقمية لدى المتقاضين، ضعف الربط البيني، أمن المعطيات (القانون 09.08 والقانون 05.20).\n• الحلول: التكوين المستمر (المعهد الوطني لكتابة الضبط)، شبابيك مواكبة داخل المحاكم، توحيد الأنظمة المعلوماتية، مؤشرات لقياس الجودة.\n\nخاتمة: الرقمنة ليست غاية بل وسيلة لعدالة ناجعة وشفافة، ونجاحها رهين بالعنصر البشري.",
    rubric: ESSAY,
  },
  {
    title: "العقوبات البديلة: رهانات القانون 43.22 ودور الإدارة القضائية في تنفيذه",
    kind: "essay", ministry: "justice",
    prompt: "دخل القانون 43.22 المتعلق بالعقوبات البديلة حيز التنفيذ في 22 غشت 2025.\nناقش أهداف هذا القانون وأنواع العقوبات التي جاء بها، وبيّن التحديات العملية لتنفيذه ودور مختلف المتدخلين، ومنهم كتابة الضبط.",
    model: "مقدمة: أزمة الاكتظاظ في السجون، محدودية العقوبات الحبسية القصيرة في الإصلاح وإعادة الإدماج، توجه السياسة الجنائية الحديثة. الإشكالية: هل يمكن للعقوبات البديلة أن تحقق الردع والإدماج معا؟\n\nالمحور الأول – الأهداف والمضمون:\n• الأهداف: الحد من الاكتظاظ، إعادة الإدماج، تفادي الآثار السلبية للسجن، ترشيد النفقات.\n• العقوبات: العمل لأجل المنفعة العامة، المراقبة الإلكترونية، تقييد بعض الحقوق أو فرض تدابير رقابية أو علاجية أو تأهيلية، الغرامة اليومية.\n• النطاق: الجنح وفق شروط، مع استثناء جرائم خطيرة (الإرهاب، الرشوة، الاختلاس، الاستغلال الجنسي للقاصرين…).\n\nالمحور الثاني – التنفيذ والتحديات:\n• المتدخلون: القاضي، النيابة العامة، قاضي تطبيق العقوبات، المندوبية العامة لإدارة السجون، المؤسسات المستقبلة للعمل للمنفعة العامة.\n• دور كتابة الضبط: تضمين الأحكام وتبليغها، مسك السجلات، تتبع التنفيذ وإخبار الجهات المختصة.\n• التحديات: توفير مناصب العمل للمنفعة العامة، كلفة السوار الإلكتروني وتدبيره، تقبّل المجتمع، التنسيق بين المتدخلين.\n\nمقترحات: اتفاقيات مع الجماعات والجمعيات، منصة رقمية للتتبع، تكوين مشترك، تقييم دوري للأثر.\n\nخاتمة.",
    rubric: ESSAY,
  },
  {
    title: "تراكم الملفات بمكتب التبليغ والتنفيذ في محكمة ابتدائية",
    kind: "case", ministry: "justice", isFree: true,
    prompt: "عُيّنت مسؤولا عن مكتب التبليغ والتنفيذ المدني بمحكمة ابتدائية. تبين لك أن أكثر من 1200 ملف تنفيذ عالق منذ أكثر من سنة، وأن عددا من الاستدعاءات يرجع دون تبليغ بسبب عناوين ناقصة، وأن المتقاضين يشتكون من صعوبة معرفة مآل ملفاتهم، مع نقص في عدد الموظفين.\n\nالمطلوب:\n1. شخّص أسباب الوضعية.\n2. اقترح خطة لتصفية المخلف وتحسين نسبة التبليغ.\n3. كيف تحسن التواصل مع المتقاضين؟",
    model: "1. التشخيص: نقص الموارد البشرية، غياب ترتيب الملفات حسب الأقدمية والطبيعة، ضعف جودة العناوين عند إيداع المقال، ضعف التنسيق مع المفوضين القضائيين، غياب مؤشرات للتتبع، عدم استغلال الوسائل الإلكترونية.\n\n2. خطة العمل:\n• جرد شامل وتصنيف الملفات (قابلة للتنفيذ، في حاجة لإجراء، متعذرة) مع أهداف أسبوعية.\n• تعيين مسؤول لكل فئة وعقد اجتماع أسبوعي للتتبع.\n• التنسيق مع هيئة المفوضين القضائيين وتتبع المحاضر.\n• استعمال التبليغ بالوسائل الإلكترونية الذي نظمه القانون 58.25 كلما أمكن، وتحيين العناوين.\n• طلب تعزيز مؤقت من رئيس كتابة الضبط وإعادة توزيع المهام.\n• لوحة قيادة: عدد الملفات المصفاة، نسبة التبليغ، متوسط الأجل.\n\n3. التواصل: تفعيل التتبع الإلكتروني للملفات، شباك إرشاد، لوحة إعلانات بالوثائق المطلوبة، الرد على الشكايات داخل أجل محدد، تقارير دورية لرئيس المحكمة ورئيس كتابة الضبط.\n\nالإطار: المرسوم 2.11.473 (مهام كتابة الضبط)، قانون المسطرة المدنية، القانون 81.03 المنظم لمهنة المفوضين القضائيين.",
    rubric: CASE,
  },
  {
    title: "مذكرة إلى رئيس كتابة الضبط حول استقبال المرتفقين بالمحكمة",
    kind: "synthesis", ministry: "justice",
    prompt: "بصفتك محررا قضائيا مكلفا بشباك الاستقبال، لاحظت خلال الشهر الماضي: طوابير طويلة صباحا (انتظار يفوق ساعة)، 40% من الزوار يأتون للاستفسار عن مآل ملفاتهم، تكرار رجوع المرتفقين بسبب وثائق ناقصة، وغياب لوحات توجيه.\n\nحرر مذكرة إلى السيد رئيس كتابة الضبط تعرض فيها الوضعية وتقترح حلولا عملية.",
    model: "الشكل: المملكة المغربية – وزارة العدل – المحكمة…؛ من: المحرر القضائي المكلف بشباك الاستقبال؛ إلى: السيد رئيس كتابة الضبط؛ الموضوع: تحسين استقبال المرتفقين؛ المرجع إن وجد؛ التاريخ والتوقيع.\n\nالعرض:\n• الوضعية بالأرقام: انتظار يفوق ساعة، 40% استفسارات عن الملفات، رجوع متكرر بسبب وثائق ناقصة، غياب التوجيه.\n• الأسباب: تركز الزوار صباحا، عدم معرفة إمكانية التتبع عن بعد، غياب لائحة الوثائق المطلوبة.\n\nالمقترحات:\n1. تعميم التعريف بخدمة تتبع الملفات عن بعد (ملصقات، رمز QR).\n2. لائحة موحدة للوثائق حسب نوع الطلب، معلقة ومتاحة رقميا.\n3. لوحات توجيه ونظام أرقام الانتظار.\n4. شباك خاص بالاستفسارات السريعة في أوقات الذروة.\n5. سجل لرصد الشكايات وتقرير شهري.\n\nخاتمة: طلب الموافقة على المقترحات وتحديد أجل للتقييم بعد شهر.\n\nالمرجعية: القانون 54.19 بمثابة ميثاق المرافق العمومية (الجودة، الاستقبال، الإرشاد).",
    rubric: NOTE,
  },
  // ——— Inspection générale des finances ———
  {
    title: "La performance de la dépense publique : bilan de la LOF 130-13",
    kind: "essay", ministry: "finances", category: "fin-insp", lang: "fr", durationMin: 180, wordsMin: 900,
    prompt: "Plus de dix ans après l'adoption de la loi organique n° 130-13 relative à la loi de finances, la gestion budgétaire axée sur la performance s'est-elle traduite par une dépense publique plus efficace au Maroc ?\nVous analyserez les apports de la réforme, ses limites, et proposerez des pistes d'amélioration.",
    model: "Introduction : LOF 130-13 (2015, application progressive jusqu'en 2020), passage d'une logique de moyens à une logique de résultats ; contexte de contraintes budgétaires et de chantiers sociaux (protection sociale). Problématique : la réforme a-t-elle changé la culture de gestion ?\n\nI. Des apports réels :\n• Nouvelle architecture : programmes, projets ou actions, indicateurs ; projets de performance et rapports annuels de performance.\n• Programmation budgétaire triennale glissante ; règle d'or (emprunt réservé à l'investissement et au remboursement de la dette) ; principe de sincérité.\n• Renforcement de l'information du Parlement (rapports joints au PLF, délai de dépôt au 20 octobre) et rôle de la Cour des comptes dans la certification et l'évaluation.\n\nII. Des limites persistantes :\n• Indicateurs nombreux mais peu utilisés pour arbitrer ; responsables de programmes sans réelle marge de gestion.\n• Poids des dépenses rigides (masse salariale, dette) ; reports de crédits d'investissement et faible taux d'exécution.\n• Contrôle encore centré sur la régularité a priori ; contrôle de gestion et audit de performance insuffisants.\n\nIII. Propositions :\n• Lier réellement les crédits aux résultats ; contrats d'objectifs et de moyens.\n• Alléger le contrôle a priori (contrôle modulé) et développer l'audit de performance (IGF, inspections ministérielles).\n• Revues de dépenses régulières ; évaluation des politiques publiques ; système d'information budgétaire intégré.\n\nConclusion : réforme juridique achevée, réforme culturelle encore en cours.",
    rubric: DISS,
  },
  {
    title: "Mission d'inspection : anomalies dans la gestion d'un établissement public",
    kind: "case", ministry: "finances", category: "fin-insp", lang: "fr", durationMin: 90, wordsMin: 500,
    prompt: "Dans le cadre d'une mission de l'IGF auprès d'un établissement public, vous relevez :\n– trois marchés de travaux attribués au même titulaire par procédure négociée, pour des montants proches du seuil, au cours du même exercice ;\n– des prestations payées avant la réception, sans procès-verbal ;\n– un stock de fournitures non inventorié depuis deux ans ;\n– aucun plan prévisionnel des marchés publié.\n\nTravail demandé :\n1. Qualifiez chacune des anomalies et les risques qu'elle révèle.\n2. Indiquez les textes de référence.\n3. Formulez des recommandations hiérarchisées.",
    model: "1. Qualification :\n• Fractionnement présumé de la commande pour éviter l'appel d'offres (atteinte aux principes de liberté d'accès, d'égalité et de transparence) ; risque de favoritisme.\n• Paiement avant service fait : violation de la règle du service fait ; risque de perte de fonds, responsabilité de l'ordonnateur et du comptable.\n• Absence d'inventaire : défaut de contrôle interne, risque de détournement ou de gaspillage, comptes non fiables.\n• Absence de programme prévisionnel : manquement à l'obligation de publicité et de planification, faible concurrence.\n\n2. Références : décret 2.22.431 relatif aux marchés publics (appel d'offres comme règle, conditions restrictives de la procédure négociée, publication du programme prévisionnel) ; loi 69.00 relative au contrôle financier de l'État sur les EEP ; règles de la comptabilité publique (engagement, liquidation, ordonnancement, paiement ; service fait) ; loi 62.99 (discipline budgétaire et financière devant la Cour des comptes).\n\n3. Recommandations :\n• Immédiat : suspendre les paiements sans PV de réception ; inventaire physique contradictoire ; examen des trois marchés.\n• Court terme : programme prévisionnel publié sur le portail des marchés publics ; procédure écrite de réception ; séparation des tâches.\n• Moyen terme : cartographie des risques, audit interne, formation des gestionnaires.\n• Le cas échéant, saisine des juridictions financières.",
    rubric: AUDIT,
  },
  // ——— Ministry of Industry and Trade ———
  {
    title: "الصناعة الوطنية بين جذب الاستثمار والسيادة الصناعية",
    kind: "essay", ministry: "industrie", isFree: true,
    prompt: "حقق المغرب تقدما في صناعات السيارات والطيران، وبدأ في استقطاب صناعات جديدة مثل بطاريات السيارات الكهربائية.\nحلل عوامل هذا التحول الصناعي وحدوده، وبيّن كيف يمكن تعزيز «السيادة الصناعية» والاندماج المحلي.",
    model: "مقدمة: مكانة الصناعة في النموذج التنموي الجديد (2021)، مخطط التسريع الصناعي 2014–2020 ومقاربة المنظومات الصناعية، ميثاق الاستثمار (القانون الإطار 03.22). الإشكالية: كيف ننتقل من جذب الاستثمار الأجنبي إلى قاعدة صناعية وطنية مندمجة؟\n\nالمحور الأول – عوامل النجاح:\n• البنيات التحتية: ميناء طنجة المتوسط (2007)، المناطق الحرة ومناطق التسريع الصناعي.\n• قطاع السيارات (رونو بطنجة 2012، ستيلانتيس بالقنيطرة 2019) أصبح أول قطاع مصدّر؛ الطيران بالنواصر.\n• الاستثمارات الجديدة: مصنع بطاريات Gotion بالقنيطرة (اتفاقية 6 يونيو 2024).\n• اتفاقيات التبادل الحر (الاتحاد الأوروبي، الولايات المتحدة، أكادير، منطقة التجارة الحرة القارية الإفريقية).\n\nالمحور الثاني – الحدود:\n• ضعف نسبة الاندماج المحلي والقيمة المضافة في بعض السلاسل.\n• التبعية للطلب الخارجي والمكونات المستوردة.\n• صعوبات المقاولات الصغرى والمتوسطة في التمويل والولوج إلى الصفقات.\n• الحاجة إلى الكفاءات والطاقة النظيفة بكلفة تنافسية.\n\nالمحور الثالث – مقترحات:\n• بنك مشاريع لإحلال الواردات وتشجيع المناولة المحلية.\n• دعم المقاولات الصغرى والمتوسطة (30% من الصفقات العمومية حسب المرسوم 2.22.431).\n• التكوين المهني الموجه للصناعة، البحث والتطوير.\n• الجودة والتقييس (القانون 12.06) لولوج الأسواق الخارجية.\n\nخاتمة.",
    rubric: ESSAY,
  },
  {
    title: "مذكرة حول مواكبة المقاولات الصغرى والمتوسطة للتصدير",
    kind: "synthesis", ministry: "industrie",
    prompt: "بصفتك متصرفا بمديرية بوزارة الصناعة والتجارة، طلب منك المدير مذكرة حول ضعف مشاركة المقاولات الصغرى والمتوسطة في التصدير. المعطيات المتوفرة: عدد محدود من المقاولات يحقق أغلب الصادرات، صعوبة الحصول على شهادات المطابقة، ضعف المعرفة بالأسواق الخارجية وبقواعد Incoterms، وصعوبات في التمويل.\n\nحرر المذكرة.",
    model: "الشكل: المملكة المغربية – وزارة الصناعة والتجارة – المديرية…؛ من: المتصرف…؛ إلى: السيد المدير؛ الموضوع: مواكبة المقاولات الصغرى والمتوسطة للتصدير؛ التاريخ والتوقيع.\n\nالعرض:\n• الوضعية: تركز الصادرات في عدد قليل من المقاولات، ضعف قاعدة المصدرين.\n• العوائق: المطابقة والشهادات، المعلومة حول الأسواق، المعرفة التقنية بالتجارة الدولية (Incoterms، الإجراءات الجمركية)، التمويل وتأمين مخاطر التصدير.\n\nالمقترحات:\n1. برنامج مواكبة مع الوكالة المغربية لتنمية الاستثمارات والصادرات (AMDIE) ووكالة «المغرب المقاولات الصغرى والمتوسطة».\n2. دعم الحصول على الشهادات (ISO 9001، علامات المطابقة NM) بتنسيق مع هيئة التقييس.\n3. دورات تكوينية في التجارة الدولية وقواعد Incoterms 2020.\n4. تسهيل التمويل وضمانات التصدير عبر المؤسسات المختصة.\n5. استغلال اتفاقيات التبادل الحر، خاصة منطقة التجارة الحرة القارية الإفريقية.\n6. مؤشرات تتبع: عدد المصدرين الجدد، حجم الصادرات، عدد الشهادات.\n\nخاتمة: اقتراح لقاء مع الشركاء لإطلاق البرنامج.",
    rubric: NOTE,
  },
];

const r = (x: R[]) => JSON.stringify(x.map(([criterion, points, hint]) => ({ criterion, points, ...(hint ? { hint } : {}) })));

async function main() {
  const ministries = new Map((await db.ministry.findMany({ select: { id: true, slug: true } })).map((m) => [m.slug, m.id]));
  const categories = new Map((await db.category.findMany({ select: { id: true, slug: true } })).map((c) => [c.slug, c.id]));
  let created = 0;
  for (const [i, w] of WRITTEN.entries()) {
    const total = w.rubric.reduce((s, [, p]) => s + p, 0);
    if (total !== 20) throw new Error(`rubric of "${w.title}" adds up to ${total}`);
    const data = {
      title: w.title, kind: w.kind, prompt: w.prompt, modelAnswer: w.model, rubric: r(w.rubric),
      durationMin: w.durationMin ?? (w.kind === "case" ? 45 : 60), wordsMin: w.wordsMin ?? (w.kind === "case" ? 200 : 300),
      lang: w.lang ?? "ar", ministryId: ministries.get(w.ministry) ?? null, categoryId: w.category ? (categories.get(w.category) ?? null) : null,
      isFree: w.isFree ?? false, published: true, order: -20 + i,
    };
    if (!data.ministryId) throw new Error(`unknown ministry ${w.ministry}`);
    const found = await db.writtenTask.findFirst({ where: { title: w.title }, select: { id: true } });
    if (found) await db.writtenTask.update({ where: { id: found.id }, data });
    else { await db.writtenTask.create({ data }); created++; }
  }
  console.log(`written 2027: ${WRITTEN.length} (${created} new)`);
}

main().finally(() => db.$disconnect());
