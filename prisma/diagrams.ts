/**
 * Diagrams for lessons (format: src/components/lesson-diagram.tsx).
 *  - ORG_LESSONS: one free "organisation chart" lesson per ministry, added to each of its specialties.
 *  - INSERTS: a diagram added into an existing lesson, after a given section heading (or at the top).
 * addDiagrams() is additive and idempotent: nothing is added twice, existing text is never removed.
 */
import type { PrismaClient } from "../generated/prisma";

const NOTE = "! الهيكل مبسّط لأغراض المراجعة، ومبني على المراسيم والهياكل المنشورة. قد تتغير بعض التسميات: تحقق من المرسوم المحدد لاختصاصات الوزارة وتنظيمها.";

export const ORG_LESSONS: Record<string, { title: string; content: string }> = {
  finances: {
    title: "الهيكل التنظيمي لوزارة الاقتصاد والمالية",
    content: `# الهيكل التنظيمي
@org وزارة الاقتصاد والمالية (مبسط)
وزير الاقتصاد والمالية
~ الديوان
~ الوزير المنتدب المكلف بالميزانية
~ المفتشية العامة للمالية
- الكتابة العامة
-- مديرية الشؤون الإدارية والعامة
-- مديرية الدراسات والتوقعات المالية
- مديرية الميزانية: إعداد مشروع قانون المالية وتتبع تنفيذه
- الخزينة العامة للمملكة: تنفيذ النفقات وتحصيل المداخيل ومسك حسابات الدولة
- المديرية العامة للضرائب: وعاء الضرائب ومراقبتها وتحصيلها
- إدارة الجمارك والضرائب غير المباشرة: الرسوم الجمركية ومراقبة الحدود
- مديرية الخزينة والمالية الخارجية: تمويل الخزينة والدين العمومي
- مديرية أملاك الدولة: تدبير الملك الخاص للدولة
- الوكالة القضائية للمملكة: الدفاع عن الدولة أمام المحاكم
@end
# ما يجب حفظه
الآمر بالصرف: يلتزم بالنفقة ويصفيها ويأمر بصرفها (الوزير في قطاعه)
المحاسب العمومي: يراقب صحة النفقة ويؤديها، تابع للخزينة العامة للمملكة
المفتشية العامة للمالية: تابعة مباشرة للوزير، تراقب الآمرين بالصرف والمحاسبين
! سؤال متكرر: الفصل بين مهام الآمر بالصرف والمحاسب العمومي، ومراحل النفقة الأربع: الالتزام، التصفية، الأمر بالصرف، الأداء.
${NOTE}`,
  },
  interieur: {
    title: "الهيكل التنظيمي لوزارة الداخلية",
    content: `# الهيكل التنظيمي
@org وزارة الداخلية (مبسط)
وزير الداخلية
~ الديوان
~ المفتشية العامة للإدارة الترابية
- الكتابة العامة
-- مديرية الموارد البشرية
-- مديرية أنظمة المعلومات والتواصل
- المديرية العامة للجماعات الترابية: المواكبة والمراقبة الإدارية والمالية المحلية
- المديرية العامة للشؤون الداخلية: الشؤون العامة والانتخابات
- المديرية العامة للوقاية المدنية
- المديرية العامة للأمن الوطني
- الإدارة الترابية
-- الولايات والعمالات والأقاليم: الولاة والعمال
-- الباشويات والقيادات والملحقات الإدارية
@end
# ما يجب حفظه
الولاة والعمال: يمثلون السلطة المركزية في الجماعات الترابية (الفصل 145 من الدستور)
المراقبة الإدارية: يمارسها العامل على شرعية مقررات المجالس، والقضاء الإداري هو الحكم
المفتشية العامة للإدارة الترابية: تفتيش مصالح الوزارة والجماعات الترابية
! لا تخلط بين الإدارة الترابية (ولاة، عمال، قياد: سلطة مركزية) والجماعات الترابية (مجالس منتخبة: جهات، عمالات وأقاليم، جماعات).
${NOTE}`,
  },
  justice: {
    title: "الهيكل التنظيمي لوزارة العدل",
    content: `# الهيكل التنظيمي
@org وزارة العدل (مبسط)
وزير العدل
~ الديوان
~ المفتشية العامة
- الكتابة العامة
-- مديرية الموارد البشرية
-- مديرية الميزانية والمراقبة
-- المديرية المكلفة بالتحديث والرقمنة
- مديرية التشريع: إعداد مشاريع النصوص
- مديرية الشؤون المدنية
- مديرية الشؤون الجنائية والعفو ورصد الجريمة
- الإدارة القضائية بالمحاكم
-- المديريات الفرعية الإقليمية
-- هيئة كتابة الضبط: موظفو الوزارة في المحاكم
@end
# استقلال السلطة القضائية
@flow من يدبر ماذا منذ 2017
- المجلس الأعلى للسلطة القضائية: الوضعية المهنية للقضاة (القانون التنظيمي 100.13)
- رئاسة النيابة العامة: يرأسها الوكيل العام للملك لدى محكمة النقض (القانون 33.17)
- وزارة العدل: التدبير الإداري والمالي للمحاكم وموظفي كتابة الضبط
@end
! سؤال متكرر: النيابة العامة لم تعد تابعة لوزير العدل منذ 2017، بل لرئاسة النيابة العامة.
${NOTE}`,
  },
  industrie: {
    title: "الهيكل التنظيمي لوزارة الصناعة والتجارة",
    content: `# الهيكل التنظيمي
@org وزارة الصناعة والتجارة (مبسط)
وزير الصناعة والتجارة
~ الديوان
~ المفتشية العامة
- الكتابة العامة
-- المديرية المكلفة بالموارد البشرية والميزانية
-- المديرية المكلفة بأنظمة المعلومات
- المديرية العامة للصناعة: القطاعات الصناعية والمناطق الصناعية
- المديرية العامة للتجارة: التجارة الداخلية والخارجية
- المديرية المكلفة بالجودة ومراقبة السوق: سلامة المنتجات
- المصالح اللاممركزة: المديريات الجهوية والإقليمية
@end
# مؤسسات تحت الوصاية
@mind مؤسسات يجب معرفتها
قطاع الصناعة والتجارة
- الملكية والتقييس
-- المكتب المغربي للملكية الصناعية والتجارية (OMPIC)
-- المعهد المغربي للتقييس (IMANOR)
- دعم المقاولة
-- الوكالة الوطنية للمقاولات الصغرى والمتوسطة (مغرب المقاولات)
- حماية المستهلك
-- القانون 31.08 المتعلق بتدابير حماية المستهلك
@end
${NOTE}`,
  },
  habitat: {
    title: "الهيكل التنظيمي لوزارة إعداد التراب الوطني والتعمير والإسكان",
    content: `# الهيكل التنظيمي
@org وزارة إعداد التراب الوطني والتعمير والإسكان وسياسة المدينة (مبسط)
الوزير
~ الديوان
~ المفتشية العامة
- الكتابة العامة
-- المديرية المكلفة بالموارد البشرية والشؤون العامة
- مديرية إعداد التراب الوطني
- مديرية التعمير: وثائق التعمير والمراقبة
- مديرية الهندسة المعمارية
- المديرية المكلفة بالسكنى والإنعاش العقاري
- المديرية المكلفة بسياسة المدينة
- المصالح اللاممركزة والمؤسسات
-- الوكالات الحضرية: إعداد وثائق التعمير وإبداء الرأي في المشاريع
-- مجموعة العمران: التهيئة وإنتاج السكن
@end
# وثائق التعمير
@pyramid من التخطيط الوطني إلى القطعة الأرضية
- التصميم الوطني لإعداد التراب: التوجهات الكبرى
- المخطط التوجيهي للتهيئة العمرانية (SDAU): أفق 25 سنة
- تصميم التنطيق: تحديد التخصيص العام للأراضي
- تصميم التهيئة: ملزم للإدارة والخواص، مدته 10 سنوات
- رخصة البناء ورخصة التجزئة
@end
! القانون 12.90 يتعلق بالتعمير، والقانون 25.90 بالتجزئات العقارية والمجموعات السكنية وتقسيم العقارات.
${NOTE}`,
  },
  "affaires-etrangeres": {
    title: "الهيكل التنظيمي لوزارة الشؤون الخارجية",
    content: `# الهيكل التنظيمي
@org وزارة الشؤون الخارجية والتعاون الإفريقي والمغاربة المقيمين بالخارج (مبسط)
الوزير
~ الديوان
~ المفتشية العامة
- الكتابة العامة
-- مديرية الموارد البشرية
-- المديرية المكلفة بالشؤون المالية والممتلكات
- المديريات الجغرافية
-- إفريقيا
-- أوروبا
-- الأمريكيتان
-- آسيا وأوقيانوسيا
-- العالم العربي والإسلامي
- مديرية الأمم المتحدة والمنظمات الدولية
- مديرية الشؤون القنصلية والاجتماعية: خدمات المغاربة المقيمين بالخارج
- مديرية البروتوكول: الامتيازات والحصانات الدبلوماسية
- الأكاديمية المغربية للدراسات الدبلوماسية: تكوين الدبلوماسيين
- المصالح الخارجية
-- السفارات والبعثات الدائمة
-- القنصليات العامة والقنصليات
@end
# ما يجب حفظه
اتفاقية فيينا للعلاقات الدبلوماسية: 1961، تنظم السفارات والحصانات
اتفاقية فيينا للعلاقات القنصلية: 1963، تنظم القنصليات
! الفرق بين السفارة (تمثيل الدولة سياسيا لدى دولة أخرى) والقنصلية (خدمات إدارية للمواطنين في دائرة ترابية).
${NOTE}`,
  },
  sante: {
    title: "الهيكل التنظيمي لوزارة الصحة والحماية الاجتماعية",
    content: `# الهيكل التنظيمي
@org وزارة الصحة والحماية الاجتماعية (مبسط)
وزير الصحة والحماية الاجتماعية
~ الديوان
~ المفتشية العامة
- الكتابة العامة
-- مديرية الموارد البشرية
-- مديرية التخطيط والموارد المالية
- مديرية السكان: صحة الأم والطفل والصحة الإنجابية
- مديرية علم الأوبئة ومحاربة الأمراض
- مديرية المستشفيات والعلاجات المتنقلة
- مديرية التجهيزات والصيانة
- المستوى الجهوي
-- المديريات الجهوية للصحة
-- المجموعات الصحية الترابية (القانون 08.22)
@end
# إصلاح المنظومة الصحية
@mind القانون الإطار 06.22 وهيئاته
المنظومة الصحية الوطنية
- الحكامة
-- الهيئة العليا للصحة (07.22)
-- المجموعات الصحية الترابية (08.22)
- الموارد البشرية
-- الوظيفة الصحية (09.22)
- الدواء والدم
-- الوكالة المغربية للأدوية والمنتجات الصحية (10.22)
-- الوكالة المغربية للدم ومشتقاته (11.22)
@end
${NOTE}`,
  },
};

/** Diagrams added into existing lessons, matched by exact title. `after` = section heading text (without "#"). */
export const INSERTS: { title: string; after?: string; block: string }[] = [
  {
    title: "قانون المالية وتنفيذ الميزانية",
    after: "تنفيذ الميزانية",
    block: `@flow مراحل تنفيذ النفقة العمومية
- الالتزام: الآمر بالصرف يُنشئ النفقة
- التصفية: التحقق من الدين وتحديد مبلغه
- الأمر بالصرف: إصدار الأمر بالأداء
- الأداء: المحاسب العمومي يؤدي بعد المراقبة
@end`,
  },
  {
    title: "قانون المالية وتنفيذ الميزانية",
    after: "الإطار القانوني",
    block: `@flow مسار قانون المالية
- الإعداد: الحكومة، تحت سلطة رئيسها ووزارة المالية
- الإيداع: بمكتب مجلس النواب
- الدراسة والتصويت: مجلس النواب ثم مجلس المستشارين
- التنفيذ: الآمرون بالصرف والمحاسبون العموميون
- المراقبة: المجلس الأعلى للحسابات وقانون التصفية
@end`,
  },
  {
    title: "التدبير العمومي الجديد والحكامة الجيدة",
    after: "هيئات الحكامة",
    block: `@mind هيئات الحماية والحكامة في دستور 2011 (الفصول 161–170)
هيئات دستورية
- حماية الحقوق والحريات
-- المجلس الوطني لحقوق الإنسان
-- مؤسسة الوسيط
-- مجلس الجالية المغربية بالخارج
-- هيئة المناصفة ومكافحة التمييز
- الحكامة الجيدة والتقنين
-- الهيأة العليا للاتصال السمعي البصري
-- مجلس المنافسة
-- الهيئة الوطنية للنزاهة والوقاية من الرشوة
- التنمية البشرية والديمقراطية التشاركية
-- المجلس الأعلى للتربية والتكوين والبحث العلمي
-- المجلس الاستشاري للأسرة والطفولة
-- المجلس الاستشاري للشباب والعمل الجمعوي
@end`,
  },
  {
    title: "الجماعات الترابية والجهوية المتقدمة",
    after: "الأساس الدستوري",
    block: `@pyramid الجماعات الترابية الثلاث (الفصل 135 من الدستور)
- الجهات: 12 جهة، القانون التنظيمي 111.14
- العمالات والأقاليم: 75، القانون التنظيمي 112.14
- الجماعات: 1503 جماعة، القانون التنظيمي 113.14
@end`,
  },
  {
    title: "التنظيم القضائي في نقاط",
    block: `@pyramid درجات التقاضي
- محكمة النقض: أعلى هيئة قضائية، تراقب تطبيق القانون
- محاكم الاستئناف: العادية والإدارية والتجارية
- المحاكم الابتدائية: العادية والإدارية والتجارية
- أقسام قضاء القرب: القضايا البسيطة
@end`,
  },
  {
    title: "المساطر والآجال في التنظيم القضائي",
    after: "آجال الطعن",
    block: `@flow مسار قضية مدنية
- المقال الافتتاحي: يودع بكتابة ضبط المحكمة الابتدائية
- الحكم الابتدائي
- الاستئناف: داخل 30 يوما من التبليغ
- النقض: داخل 30 يوما، أمام محكمة النقض
@end`,
  },
  {
    title: "Systèmes d'exploitation et architecture",
    after: "Processus et ordonnancement",
    block: `@flow Cycle de vie d'un processus
- Nouveau: création du processus
- Prêt: en attente du processeur
- Élu: en exécution sur le CPU
- Bloqué: en attente d'une E/S
- Terminé: ressources libérées
@end`,
  },
  {
    title: "Systèmes d'exploitation et architecture",
    after: "Mémoire",
    block: `@pyramid Hiérarchie mémoire (du plus rapide au plus grand)
- Registres: dans le processeur
- Cache L1 / L2 / L3: SRAM
- Mémoire vive (RAM): DRAM, volatile
- Stockage: SSD, disque dur
- Archivage: bandes, cloud
@end`,
  },
  {
    title: "POO, structures de données et complexité",
    after: "Programmation orientée objet",
    block: `@mind Les 4 piliers de la POO
Programmation orientée objet
- Encapsulation
-- attributs privés
-- accesseurs (get / set)
- Héritage
-- classe mère / fille
-- réutilisation du code
- Polymorphisme
-- surcharge
-- redéfinition
- Abstraction
-- classe abstraite
-- interface
@end`,
  },
  {
    title: "Matériaux, sols et fondations",
    after: "Fondations",
    block: `@mind Types de fondations
Fondations
- Superficielles: sol porteur proche de la surface
-- semelle isolée
-- semelle filante
-- radier général
- Profondes: bon sol en profondeur
-- pieux
-- puits
-- barrettes
@end`,
  },
  {
    title: "Sécurité informatique et protection des données",
    after: "Les bases",
    block: `@mind Les objectifs de la sécurité (DIC + T)
Sécurité de l'information
- Disponibilité
-- sauvegardes
-- redondance
- Intégrité
-- hachage
-- signature
- Confidentialité
-- chiffrement
-- contrôle d'accès
- Traçabilité
-- journaux
-- authentification
@end`,
  },
  {
    title: "Comptabilité et fiscalité : l'essentiel pour le concours",
    after: "Le plan comptable marocain (CGNC)",
    block: `@flow Le circuit comptable
- Pièce justificative: facture, relevé
- Journal: enregistrement chronologique
- Grand livre: comptes par compte
- Balance: contrôle des totaux
- États de synthèse: fin d'exercice
@end`,
  },
  {
    title: "Comptabilité et fiscalité : l'essentiel pour le concours",
    after: "Les 5 documents de synthèse (modèle normal)",
    block: `@mind Les 5 états de synthèse (modèle normal)
États de synthèse
- Bilan: patrimoine à la clôture
- CPC: produits et charges, résultat
- ESG: soldes de gestion, CAF
- Tableau de financement: emplois et ressources
- ETIC: informations complémentaires
@end`,
  },
  {
    title: "Topographie : formules et notions à retenir",
    after: "Levés et cheminements",
    block: `@flow Étapes d'un levé topographique
- Reconnaissance: repérage du terrain
- Canevas: stations et points d'appui
- Mesures: angles et distances
- Calculs: fermeture et compensation
- Report: plan et calculs de surfaces
@end`,
  },
  {
    title: "سكرتارية الإدارة: المراسلات والأرشيف",
    after: "البريد",
    block: `@flow مسار البريد الوارد
- الاستلام: فتح البريد ووضع خاتم التاريخ
- التسجيل: في سجل البريد الوارد برقم ترتيبي
- الإحالة: على المصلحة المختصة
- المعالجة: الرد أو الإجراء المطلوب
- الحفظ: الترتيب ثم الأرشفة
@end`,
  },
  {
    title: "سكرتارية الإدارة: المراسلات والأرشيف",
    after: "الأرشيف",
    block: `@pyramid أعمار الأرشيف (القانون 69.99)
- الأرشيف الجاري: يُستعمل يوميا في المكتب
- الأرشيف الوسيط: يُرجع إليه أحيانا
- الأرشيف النهائي: قيمة تاريخية، يحفظ بأرشيف المغرب
@end`,
  },
  {
    title: "Cybersécurité et IA : l'essentiel",
    after: "Intelligence artificielle",
    block: `@mind Les familles de l'apprentissage automatique
Machine learning
- Supervisé: données étiquetées
-- classification
-- régression
- Non supervisé: sans étiquettes
-- clustering
-- réduction de dimension
- Par renforcement: récompenses
-- agent
-- environnement
@end`,
  },
  {
    title: "Audit et contrôle de gestion : formules et notions clés",
    after: "Contrôle interne et audit",
    block: `@flow Démarche d'une mission d'audit
- Lettre de mission: objectifs et périmètre
- Prise de connaissance: activités et risques
- Évaluation du contrôle interne
- Tests et vérifications
- Rapport: constats et recommandations
- Suivi des recommandations
@end`,
  },
  {
    title: "Droit des affaires : les textes et chiffres à connaître",
    after: "Les sociétés",
    block: `@mind Les formes de sociétés commerciales
Sociétés commerciales
- Sociétés de capitaux
-- SA: loi 17-95
-- SAS: loi 17-95
- Sociétés de personnes et SARL: loi 5-96
-- SARL
-- SNC
-- SCS et SCA
@end`,
  },
  {
    title: "الدبلوماسية والقانون الدولي: ما يجب حفظه",
    after: "الأمم المتحدة",
    block: `@org الأجهزة الرئيسية للأمم المتحدة (ميثاق 1945)
الأمم المتحدة
- الجمعية العامة: كل الدول الأعضاء، صوت لكل دولة
- مجلس الأمن: 15 عضوا منهم 5 دائمون بحق النقض
- المجلس الاقتصادي والاجتماعي
- محكمة العدل الدولية: لاهاي
- الأمانة العامة: يرأسها الأمين العام
- مجلس الوصاية: علّق أعماله منذ 1994
@end`,
  },
  {
    title: "المنظومة الصحية والحماية الاجتماعية: النصوص والأرقام",
    after: "أوراش الحماية الاجتماعية",
    block: `@flow أوراش تعميم الحماية الاجتماعية (القانون الإطار 09.21)
- التأمين الإجباري الأساسي عن المرض: 2021–2022
- التعويضات العائلية: 2023–2024
- توسيع الانخراط في أنظمة التقاعد: 2025
- التعويض عن فقدان الشغل: 2025
@end`,
  },
  {
    title: "Béton armé et topographie : l'essentiel",
    block: `@mind Le béton armé en un coup d'œil
Béton armé
- Matériaux
-- béton: fc28 = 25 MPa courant
-- acier HA: FeE500
- Éléments
-- poteaux et poutres
-- dalles
-- semelles
- Règlements
-- BAEL 91
-- RPS 2000: parasismique au Maroc
@end`,
  },
  {
    title: "Résistance des matériaux : l'essentiel",
    block: `@mind Les sollicitations simples
Sollicitations
- Traction / compression: effort normal N
- Flexion: moment fléchissant M
- Cisaillement: effort tranchant T
- Torsion: moment de torsion
@end`,
  },
];

const firstLine = (block: string) => block.split("\n")[0]!.trim();

export async function addDiagrams(db: PrismaClient) {
  let orgs = 0;
  let inserted = 0;

  // 1) One organisation-chart lesson per ministry, in each of its specialties
  for (const [slug, l] of Object.entries(ORG_LESSONS)) {
    const cats = await db.category.findMany({ where: { ministry: { slug } }, select: { id: true, lessons: { where: { title: l.title }, select: { id: true } } } });
    for (const c of cats) {
      if (c.lessons.length) continue;
      await db.lesson.create({ data: { title: l.title, content: l.content, lang: "ar", isFree: true, order: -1, categoryId: c.id } });
      orgs++;
    }
  }

  // 2) Diagrams inside existing lessons
  for (const ins of INSERTS) {
    const head = firstLine(ins.block);
    const lessons = await db.lesson.findMany({ where: { title: ins.title }, select: { id: true, content: true } });
    for (const les of lessons) {
      if (les.content.includes(head)) continue;
      const lines = les.content.split("\n");
      const at = ins.after ? lines.findIndex((x) => x.trim().replace(/^#+\s*/, "") === ins.after) : -1;
      if (ins.after && at < 0) { console.warn(`  heading not found: «${ins.after}» in «${ins.title}»`); continue; }
      lines.splice(at + 1, 0, ins.block);
      await db.lesson.update({ where: { id: les.id }, data: { content: lines.join("\n") } });
      inserted++;
    }
  }
  console.log(`Diagrams: organisation-chart lessons +${orgs}, diagrams in lessons +${inserted}`);
}
