/**
 * Phase 2 starter content: written tests, oral questions and a first national mock.
 * Idempotent: written tasks and oral questions are matched on their title/question; the session on its slug.
 *   npx tsx --env-file=.env prisma/scripts/seed-training.ts
 */
import { PrismaClient } from "../../generated/prisma";

const db = new PrismaClient();

type R = [criterion: string, points: number, hint?: string];
type W = { title: string; kind: "essay" | "case" | "synthesis" | "technical"; ministry?: string; lang?: "ar" | "fr"; durationMin?: number; wordsMin?: number; isFree?: boolean; prompt: string; model: string; rubric: string };

const ESSAY: R[] = [
  ["فهم الموضوع وصياغة الإشكالية", 4, "مقدمة تحدد المفاهيم وتطرح السؤال المركزي"],
  ["صحة المعارف ودقتها", 6, "معطيات قانونية ومؤسساتية صحيحة، وأرقام أو أمثلة مضبوطة"],
  ["التصميم وتسلسل الأفكار", 4, "محوران أو ثلاثة متوازنة، وانتقال منطقي بينها"],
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
const TECH: R[] = [
  ["صحة المفاهيم التقنية", 6],
  ["المنهجية والتحليل", 5],
  ["الحل المقترح ودقته", 6],
  ["التقديم والوضوح", 3],
];
const r = (x: R[]) => JSON.stringify(x.map(([criterion, points, hint]) => ({ criterion, points, ...(hint ? { hint } : {}) })));

const WRITTEN: W[] = [
  {
    title: "الجهوية المتقدمة ودورها في التنمية الترابية",
    kind: "essay", isFree: true,
    prompt: "تشكل الجهوية المتقدمة خيارا استراتيجيا للمغرب منذ دستور 2011.\nحلل مرتكزات هذا الورش ومكتسباته، وبيّن الإكراهات التي تحد من أثره على التنمية الترابية، مع تقديم مقترحات عملية.",
    model: "مقدمة: تعريف الجهوية المتقدمة، الإطار الدستوري (الفصل 1 والباب التاسع من دستور 2011)، القانون التنظيمي 111.14 المتعلق بالجهات. الإشكالية: إلى أي حد نجحت الجهوية في تحقيق تنمية ترابية متوازنة؟\n\nالمحور الأول – المرتكزات والمكتسبات:\n• مبادئ التدبير الحر والتفريع والتضامن.\n• انتخاب مجالس الجهات بالاقتراع المباشر، والرئيس آمر بالصرف.\n• اختصاصات ذاتية ومشتركة ومنقولة، وبرنامج التنمية الجهوية والتصميم الجهوي لإعداد التراب.\n• صندوق التأهيل الاجتماعي وصندوق التضامن بين الجهات، والوكالات الجهوية لتنفيذ المشاريع.\n• ميثاق اللاتمركز الإداري (2018) لمواكبة الجهوية.\n\nالمحور الثاني – الإكراهات:\n• ضعف الموارد الذاتية والاعتماد على تحويلات الدولة.\n• بطء نقل الاختصاصات وتداخلها.\n• محدودية الموارد البشرية المؤهلة والتنسيق مع المصالح اللاممركزة.\n• استمرار الفوارق بين الجهات.\n\nالمقترحات: تسريع تفعيل ميثاق اللاتمركز، تنويع الموارد الجبائية، التعاقد دولة–جهة، تقوية الكفاءات، اعتماد التقييم والمساءلة.\n\nخاتمة: الجهوية ورش طويل الأمد، نجاحه رهين بالتقائية السياسات العمومية والحكامة.",
    rubric: r(ESSAY),
  },
  {
    title: "الرقمنة وتحسين جودة الخدمات الإدارية",
    kind: "essay",
    prompt: "«الإدارة الرقمية رافعة لتقريب الإدارة من المرتفقين.»\nناقش هذا القول مبرزا مكتسبات التحول الرقمي للإدارة المغربية وحدوده، واقترح سبلا لتعميمه.",
    model: "مقدمة: تحديد مفهوم الإدارة الرقمية، السياق (النموذج التنموي الجديد، استراتيجية المغرب الرقمي 2030)، الإشكالية.\n\nالمحور الأول – المكتسبات:\n• القانون 55.19 المتعلق بتبسيط المساطر والإجراءات الإدارية، والبوابة الوطنية للمساطر.\n• خدمات رقمية: الضرائب والجمارك عبر الإنترنت، الصفقات العمومية الإلكترونية، بوابة التشغيل العمومي، الشكايات (chikaya.ma).\n• القانون 43.20 المتعلق بخدمات الثقة بالنسبة للمعاملات الإلكترونية.\n\nالمحور الثاني – الحدود:\n• الفجوة الرقمية (العالم القروي، الأمية).\n• ضعف الربط البيني بين الإدارات.\n• حماية المعطيات الشخصية (القانون 09.08) والأمن السيبراني (القانون 05.20).\n• مقاومة التغيير ونقص الكفاءات.\n\nمقترحات: الهوية الرقمية، مبدأ «مرة واحدة»، مواكبة المرتفقين، تكوين الموظفين، قياس رضا المرتفقين.\n\nخاتمة.",
    rubric: r(ESSAY),
  },
  {
    title: "أخلاقيات المرفق العام ومحاربة الفساد",
    kind: "essay",
    prompt: "بيّن أهمية تخليق المرفق العام في تعزيز ثقة المواطن في الإدارة، واعرض الآليات القانونية والمؤسساتية لمحاربة الفساد بالمغرب، ثم اقترح تدابير لتقويتها.",
    model: "مقدمة: مفهوم التخليق، الفصل 154 و155 من الدستور (مبادئ المرفق العام: المساواة، الاستمرارية، الجودة، الشفافية والمحاسبة).\n\nالمحور الأول – أهمية التخليق: ثقة المواطن، جاذبية الاستثمار، فعالية الإنفاق العمومي، ربط المسؤولية بالمحاسبة.\n\nالمحور الثاني – الآليات:\n• الهيئة الوطنية للنزاهة والوقاية من الرشوة ومحاربتها (الفصل 36 و167، القانون 46.19).\n• المجلس الأعلى للحسابات والمجالس الجهوية.\n• التصريح الإجباري بالممتلكات.\n• الحق في الحصول على المعلومات (القانون 31.13).\n• الاستراتيجية الوطنية لمكافحة الفساد (2015–2025).\n• حماية المبلغين والشهود (القانون 37.10).\n\nالمحور الثالث – المقترحات: الرقمنة لتقليص الاحتكاك، مدونة سلوك لكل قطاع، تكوين الموظفين، تفعيل العقوبات.\n\nخاتمة.",
    rubric: r(ESSAY),
  },
  {
    title: "تأخر معالجة طلبات المرتفقين في مصلحة",
    kind: "case", isFree: true,
    prompt: "عُيّنت رئيسا لمصلحة تستقبل يوميا عددا كبيرا من طلبات المرتفقين. لاحظت تراكم الملفات وتأخر الرد لأكثر من شهرين، وتزايد الشكايات على البوابة الوطنية، مع توتر داخل الفريق بسبب ضغط العمل وغياب موظفين اثنين.\n\nالمطلوب:\n1. شخّص أسباب الوضعية.\n2. اقترح خطة عمل قصيرة ومتوسطة المدى لتحسين الآجال.\n3. كيف تتعامل مع الشكايات المتراكمة؟",
    model: "1. التشخيص: نقص الموارد البشرية (غياب موظفين)، غياب ترتيب الأولويات، مسطرة غير مبسطة أو وثائق زائدة، غياب نظام تتبع، ضعف التواصل مع المرتفقين، توتر يقلل المردودية.\n\n2. خطة العمل:\nقصيرة المدى: جرد الملفات العالقة وتصنيفها حسب الأقدمية والاستعجال؛ توزيع واضح للمهام بأهداف يومية؛ طلب تعزيز مؤقت من الإدارة؛ اجتماع مع الفريق للاستماع وتحفيزه.\nمتوسطة المدى: تبسيط المسطرة وفق القانون 55.19 (حذف الوثائق غير الضرورية)؛ رقمنة الإيداع والتتبع؛ لوحة قيادة بمؤشرات (أجل المعالجة، عدد الملفات)؛ تكوين الموظفين؛ نشر الآجال القانونية.\n\n3. الشكايات: الرد على كل شكاية داخل الأجل مع رقم الملف والأجل المتوقع؛ معالجة الحالات الأقدم أولا؛ تحليل الشكايات لمعرفة الأسباب المتكررة؛ إخبار الرئيس المباشر بتقرير دوري.",
    rubric: r(CASE),
  },
  {
    title: "نزاع بين موظفين داخل الفريق",
    kind: "case",
    prompt: "أنت مسؤول عن فريق من ثمانية موظفين. نشب خلاف حاد بين موظفين بسبب توزيع المهام، وأصبح يؤثر على جو العمل وجودة الخدمة. أحدهما يهدد بتقديم شكاية إلى الإدارة.\n\nكيف تتصرف؟ بيّن المراحل والإجراءات، والإطار القانوني الذي تستند إليه.",
    model: "• الاستماع لكل طرف على حدة بحياد، ثم لقاء مشترك.\n• التحقق من الوقائع وتحديد السبب الحقيقي (توزيع غير عادل؟ غموض في المهام؟ سوء تواصل؟).\n• إعادة توزيع المهام بشكل مكتوب وواضح، مع معايير موضوعية.\n• التذكير بواجبات الموظف (النظام الأساسي العام للوظيفة العمومية – ظهير 24 فبراير 1958): الانضباط، الاحترام، خدمة المرفق.\n• إن استمر الخلاف: إخبار الرئيس المباشر، وإمكانية اللجوء للمسطرة التأديبية عند ارتكاب خطأ مهني (اللجان الإدارية المتساوية الأعضاء).\n• الوقاية: اجتماعات دورية، وصف للمناصب، تقييم موضوعي، أنشطة تعزز روح الفريق.",
    rubric: r(CASE),
  },
  {
    title: "مذكرة إلى المدير حول ارتفاع التغيب",
    kind: "synthesis",
    prompt: "بصفتك رئيس مصلحة الموارد البشرية، لاحظت ارتفاع نسبة التغيب في المديرية خلال الأشهر الستة الأخيرة (من 4% إلى 9%)، خاصة يومي الاثنين والجمعة، مع تزايد الشواهد الطبية القصيرة.\n\nحرر مذكرة إدارية إلى السيد المدير تعرض فيها الوضعية وأسبابها المحتملة وتقترح إجراءات.",
    model: "الشكل: المملكة المغربية / الوزارة / المديرية / المصلحة – المكان والتاريخ – من: رئيس مصلحة الموارد البشرية – إلى: السيد المدير – الموضوع: ارتفاع نسبة التغيب – المرجع إن وجد – ثم المتن – التوقيع.\n\nالمتن:\n1. الوضعية: الأرقام (4% → 9%)، التركز يومي الاثنين والجمعة، الشواهد الطبية القصيرة، الأثر على الخدمة.\n2. الأسباب المحتملة: ضعف التحفيز، ظروف العمل، غياب المراقبة، مشاكل التنقل، ضغط في بعض المصالح.\n3. الاقتراحات: نظام تتبع الحضور، تطبيق المساطر المتعلقة بالتغيب غير المبرر (الاقتطاع من الأجر، المراقبة الطبية المضادة)، دراسة رضا الموظفين، تحسين ظروف العمل، تحفيز المواظبة.\n\nخلاصة وطلب التوجيهات. أسلوب محايد ومختصر، دون آراء شخصية غير مبررة.",
    rubric: r(NOTE),
  },
  {
    title: "Le contrôle de la dépense publique au Maroc",
    kind: "essay", ministry: "finances", lang: "fr",
    prompt: "Présentez les différents niveaux de contrôle de la dépense publique au Maroc, leurs acteurs et leurs limites. Quelles évolutions apporte la loi organique relative à la loi de finances (LOF 130-13) ?",
    model: "Introduction : définition de la dépense publique, enjeux de bonne gouvernance, problématique.\n\nI. Les niveaux de contrôle\n• Contrôle administratif a priori : Trésorerie Générale du Royaume (contrôle des engagements et de la régularité des paiements, contrôle modulé), comptables publics.\n• Contrôle interne : Inspection Générale des Finances, inspections générales des ministères.\n• Contrôle juridictionnel : Cour des comptes et Cours régionales (jugement des comptes, discipline budgétaire et financière).\n• Contrôle parlementaire : vote de la loi de finances, loi de règlement, commissions.\n\nII. Limites et évolutions\n• Limites : contrôle surtout de régularité, lourdeur des procédures, faible exploitation des rapports.\n• LOF 130-13 : budgétisation axée sur la performance (programmes, objectifs, indicateurs), PPBD, rapports de performance, certification des comptes de l'État par la Cour des comptes, sincérité budgétaire.\n• Vers un contrôle de performance et l'allègement du contrôle a priori.\n\nConclusion.",
    rubric: r([["Compréhension du sujet et problématique", 4], ["Exactitude des connaissances", 6], ["Plan et cohérence", 4], ["Analyse critique et propositions", 3], ["Qualité de la langue", 3]]),
  },
  {
    title: "Note de synthèse : la réforme fiscale",
    kind: "synthesis", ministry: "finances", lang: "fr", durationMin: 90,
    prompt: "En vous appuyant sur vos connaissances, rédigez une note de synthèse (une à deux pages) à l'attention du Directeur sur les principaux axes de la loi-cadre n° 69-19 portant réforme fiscale et sur leurs effets attendus.",
    model: "En-tête de note (Royaume du Maroc / Ministère / Direction – Note à l'attention de Monsieur le Directeur – Objet – Date).\n\nIntroduction : contexte (Assises de la fiscalité 2019, loi-cadre 69-19 de 2021), objectifs : équité, neutralité, simplification, mobilisation du potentiel fiscal.\n\nI. Les axes principaux\n• IS : convergence vers un taux unifié, suppression progressive de la progressivité.\n• TVA : réduction du nombre de taux, élargissement de l'assiette, neutralité.\n• IR : allègement de la charge sur les classes moyennes, imposition des revenus du capital.\n• Fiscalité locale : rationalisation.\n• Lutte contre la fraude, digitalisation, rationalisation des incitations fiscales.\n\nII. Effets attendus et points de vigilance\n• Hausse des recettes, meilleure équité, compétitivité.\n• Risques : impact transitoire sur certaines entreprises, besoin d'accompagnement, capacités de l'administration.\n\nConclusion avec recommandations. Style neutre, concis, informatif.",
    rubric: r([["Forme de la note administrative", 4], ["Sélection et hiérarchisation des informations", 6], ["Neutralité, précision, concision", 4], ["Conclusion et recommandations", 3], ["Qualité de la langue", 3]]),
  },
  {
    title: "دور رجل السلطة في تدبير الأزمات المحلية",
    kind: "case", ministry: "interieur",
    prompt: "في جماعة قروية تابعة لنفوذك الترابي، تسببت أمطار غزيرة في فيضان واد قطع الطريق الرئيسية وعزل دواوير، مع تضرر عدد من المساكن.\n\nبصفتك رجل سلطة، ما الإجراءات التي تتخذها خلال الساعات الأولى، ثم في الأيام الموالية؟ وما الجهات التي تنسق معها؟",
    model: "الساعات الأولى: تقييم سريع للوضع ميدانيا؛ إخبار السلطة الإقليمية (العامل)؛ تفعيل لجنة اليقظة المحلية؛ تأمين الأشخاص وإجلاء المهددين نحو أماكن إيواء (مدارس، دور الطالب)؛ التنسيق مع الوقاية المدنية والدرك الملكي والقوات المساعدة؛ منع المرور في المقاطع الخطرة.\n\nالأيام الموالية: توفير المؤونة والأغطية والعلاج (مندوبية الصحة، الهلال الأحمر)؛ فتح الطريق بتنسيق مع التجهيز والجماعة؛ إحصاء الأضرار ولوائح المتضررين بدقة وشفافية؛ تواصل منتظم مع الساكنة لتفادي الإشاعات؛ تقرير مفصل للعامل.\n\nالوقاية لاحقا: إدراج النقط السوداء في مخطط تدبير المخاطر، صيانة المنشآت، الإنذار المبكر، الاستفادة من صندوق مكافحة آثار الكوارث الطبيعية ونظام تغطية عواقب الوقائع الكارثية (القانون 110.14).",
    rubric: r(CASE),
  },
  {
    title: "Sécuriser le système d'information d'une administration",
    kind: "technical", lang: "fr",
    prompt: "Vous êtes ingénieur informatique dans une administration qui vient de subir une attaque par rançongiciel (ransomware) ayant chiffré plusieurs serveurs de fichiers.\n1. Quelles actions immédiates menez-vous ?\n2. Proposez un plan de sécurisation à moyen terme (technique et organisationnel).\n3. Quel cadre juridique marocain s'applique ?",
    model: "1. Réponse immédiate : isoler les machines touchées du réseau ; ne pas payer la rançon ; préserver les preuves (journaux, images disques) ; alerter le RSSI, la hiérarchie et le maCERT (DGSSI) ; identifier le vecteur d'attaque et la variante ; restaurer depuis des sauvegardes saines après nettoyage ; changer les mots de passe et révoquer les comptes compromis.\n\n2. Plan à moyen terme :\n• Technique : sauvegardes 3-2-1 dont une hors ligne et testées ; segmentation réseau ; mises à jour et gestion des correctifs ; EDR/antivirus ; MFA ; principe du moindre privilège ; filtrage messagerie ; supervision (SIEM) et journalisation.\n• Organisationnel : PSSI, analyse de risques, plan de continuité et de reprise (PCA/PRA), sensibilisation des agents au phishing, procédure de gestion des incidents, audits réguliers.\n\n3. Cadre juridique : loi 05-20 relative à la cybersécurité (obligations des entités, déclaration des incidents à la DGSSI), Directive nationale de la sécurité des systèmes d'information (DNSSI), loi 09-08 sur la protection des données personnelles (CNDP), loi 07-03 sur les atteintes aux systèmes de traitement automatisé des données.",
    rubric: r([["Exactitude des notions techniques", 6], ["Méthodologie de réponse à incident", 5], ["Pertinence du plan de sécurisation", 6], ["Clarté et présentation", 3]]),
  },
  {
    title: "Contrôle des travaux d'un bâtiment administratif",
    kind: "technical", lang: "fr",
    prompt: "Vous êtes technicien chargé du suivi d'un chantier de construction d'un bâtiment administratif (R+2) réalisé dans le cadre d'un marché public de travaux.\n1. Citez les documents du marché que vous devez maîtriser.\n2. Quels contrôles effectuez-vous lors du coulage d'un plancher en béton armé ?\n3. Comment gérez-vous un retard de l'entreprise de 45 jours ?",
    model: "1. Documents : CPS (clauses administratives et techniques), bordereau des prix – détail estimatif, plans d'exécution visés, CCAG-Travaux, ordres de service, attachements et situations, journal de chantier, PV de réception.\n\n2. Contrôles du plancher : conformité du coffrage et de l'étaiement ; ferraillage (diamètres, espacements, enrobage, recouvrements) conforme aux plans BET ; réception du ferraillage par le BET/bureau de contrôle avant coulage ; qualité du béton (dosage, slump test, prélèvement d'éprouvettes pour essais de compression à 7 et 28 jours) ; vibration ; cure du béton ; délai de décoffrage.\n\n3. Retard : constat dans le journal de chantier ; mise en demeure par ordre de service ; analyse des causes (intempéries, ordres de service d'arrêt, défaut d'approvisionnement) ; application des pénalités de retard prévues au CPS dans les limites du CCAG ; planning de rattrapage exigé de l'entreprise ; en cas de carence grave, mesures coercitives prévues par le CCAG.",
    rubric: r(TECH),
  },
  {
    title: "الوقاية الصحية والولوج إلى العلاج",
    kind: "essay", ministry: "sante",
    prompt: "يشهد المغرب ورش تعميم الحماية الاجتماعية وإعادة هيكلة المنظومة الصحية.\nبيّن مرتكزات هذا الإصلاح وأثره المنتظر على الولوج إلى العلاج، والتحديات التي تواجه تنزيله.",
    model: "مقدمة: الحق في الصحة (الفصل 31 من الدستور)، القانون الإطار 09.21 المتعلق بالحماية الاجتماعية، القانون الإطار 06.22 المتعلق بالمنظومة الصحية الوطنية.\n\nالمحور الأول – المرتكزات: تعميم التأمين الإجباري الأساسي عن المرض (بما فيه نظام «أمو تضامن» للفئات غير القادرة على الأداء)؛ المجموعات الصحية الترابية؛ الهيئة العليا للصحة؛ الوكالة المغربية للأدوية والمنتجات الصحية والوكالة المغربية للدم؛ تثمين الموارد البشرية (الوظيفة الصحية)؛ رقمنة الملف الطبي.\n\nالمحور الثاني – الأثر المنتظر: تقليص الأداء المباشر من جيوب الأسر، تحسين العدالة المجالية، تأهيل المستشفيات ومؤسسات الرعاية الصحية الأولية.\n\nالمحور الثالث – التحديات: الخصاص في الأطر الطبية والتمريضية، التوزيع غير المتكافئ، التمويل المستدام، جودة الخدمات في القطاع العام، الحكامة.\n\nمقترحات وخاتمة.",
    rubric: r(ESSAY),
  },
];

type O = [kind: "motivation" | "ministry" | "situation" | "personality" | "technical", question: string, tips: string, sample: string, ministry?: string];
const ORAL: O[] = [
  ["motivation", "قدّم نفسك للجنة.", "دقيقتان كحد أقصى: التكوين، التجربة، كفاءة أو اثنتان مرتبطتان بالمنصب، ثم سبب الترشح. لا تسرد سيرتك الذاتية كاملة.", "اسمي … حاصل على إجازة في … سنة …. اشتغلت سنتين في … حيث تعلمت تدبير الملفات والعمل تحت الضغط. أترشح لهذا المنصب لأنه يجمع بين تخصصي ورغبتي في خدمة المرفق العام، وأرى أن تجربتي في … يمكن أن تفيد المصلحة مباشرة."],
  ["motivation", "لماذا اخترت الوظيفة العمومية؟", "تجنب الجواب عن الاستقرار والأجر فقط. اربط اختيارك بخدمة المواطن والمصلحة العامة، وبالمسار المهني داخل الإدارة.", "أرى في الوظيفة العمومية فرصة للمساهمة في خدمة المواطنين بشكل مباشر، وفي أوراش كبرى يعرفها المغرب كالرقمنة والجهوية. كما أنها توفر مسارا مهنيا واضحا يسمح بالتكوين المستمر وتحمل المسؤولية تدريجيا."],
  ["motivation", "لماذا هذه الوزارة بالذات؟", "اذكر مهمة أو مشروعا محددا للوزارة يهمك، وما يمكن أن تضيفه أنت.", ""],
  ["motivation", "أين ترى نفسك بعد خمس سنوات؟", "طموح واقعي داخل الإدارة: إتقان المهام، تكوين، ثم تحمل مسؤولية. تجنب ذكر مغادرة الإدارة أو اجتياز مباريات أخرى.", "أتمنى أن أكون قد أتقنت مهام المنصب وأصبحت مرجعا داخل المصلحة في مجال …، وأن أكون قد استفدت من التكوين المستمر لأتحمل مسؤولية أكبر، كرئاسة مكتب أو تنسيق مشروع."],
  ["motivation", "ماذا تعرف عن المنصب الذي ترشحت له؟", "اقرأ إعلان المباراة جيدا: المهام، الدرجة، الإطار. اذكر المهام اليومية المنتظرة.", ""],
  ["personality", "ما هي نقط قوتك ونقط ضعفك؟", "نقطتا قوة مع مثال لكل منهما. نقطة ضعف حقيقية لكنها غير مقصية، مع ما تفعله لتحسينها.", "من نقط قوتي التنظيم: في عملي السابق وضعت جدولا لتتبع الملفات قلّص التأخير. وأيضا الهدوء تحت الضغط. أما نقطة ضعفي فهي صعوبة رفض طلبات الزملاء، مما يزيد عبء عملي، وأتعلم الآن ترتيب الأولويات وتوضيح ما يمكنني إنجازه."],
  ["personality", "كيف تتعامل مع الضغط وكثرة المهام؟", "منهجية: ترتيب الأولويات، التخطيط، التواصل مع الرئيس. أعط مثالا ملموسا.", ""],
  ["personality", "احك لنا عن موقف صعب واجهته وكيف تعاملت معه.", "استعمل طريقة: الوضعية، المهمة، ما فعلته، النتيجة. اختر مثالا مهنيا أو دراسيا ينتهي بدرس مستفاد.", ""],
  ["personality", "هل تفضل العمل الفردي أم ضمن فريق؟", "أظهر قدرتك على الاثنين، مع تفضيل العمل الجماعي في الإدارة، ومثال على ذلك.", ""],
  ["situation", "طلب منك رئيسك إنجاز مهمة تراها مخالفة للقانون. ماذا تفعل؟", "احترام التسلسل الإداري لا يعني تنفيذ أمر غير قانوني. وضح بأدب، اطلب أمرا مكتوبا، وارجع إلى المساطر. أظهر النزاهة والهدوء.", "أستفسر أولا بأدب لأتأكد من فهمي، وأوضح لرئيسي النص القانوني الذي يبدو لي مخالفا. إن أصر، أطلب الأمر كتابة، لأن الموظف مسؤول عن الأعمال التي ينجزها. وإن كانت المخالفة واضحة وخطيرة، أرفع الأمر للتسلسل الإداري الأعلى، دون مواجهة أو تشهير."],
  ["situation", "مرتفق غاضب يصرخ في الشباك لأن ملفه لم يعالج. كيف تتصرف؟", "الهدوء، الاستماع، التعاطف، ثم الحل أو التوجيه. لا تدخل في جدال. أشر إلى احترام كرامة المرتفق وحق الإدارة في العمل في ظروف هادئة.", "أبقى هادئا وأدعوه إلى مكان أقل ازدحاما إن أمكن، وأستمع إليه دون مقاطعة. أعتذر عن التأخر وأتحقق فورا من وضعية ملفه، ثم أشرح له السبب والأجل المتوقع وأعطيه مرجعا للتتبع. وإن كان الخطأ من الإدارة، أرفع الأمر لرئيسي لمعالجته بسرعة."],
  ["situation", "اكتشفت أن زميلا يتلقى مبالغ مالية من المرتفقين. ماذا تفعل؟", "النزاهة أولا: لا تتستر ولا تتهم دون دليل. إخبار الرئيس المباشر، واستحضار الآليات القانونية (الهيئة الوطنية للنزاهة، حماية المبلغين).", ""],
  ["situation", "كُلّفت بمهمتين مستعجلتين في نفس الوقت. كيف تتصرف؟", "رتب حسب الأهمية والأجل، وأخبر رئيسك ليحدد الأولوية إذا لزم الأمر، واطلب الدعم إن كان ممكنا.", ""],
  ["situation", "زميل في الفريق لا ينجز حصته من العمل. ما العمل؟", "حوار مباشر وودي أولا لفهم السبب، ثم إخبار المسؤول إن استمر الأمر. تجنب الشكوى أمام الجميع.", ""],
  ["ministry", "ما هي المهام الأساسية لهذه الوزارة؟", "حضّر مهام الوزارة من مرسوم اختصاصاتها وموقعها الرسمي، وهيكلتها الكبرى (المديريات).", ""],
  ["ministry", "ما هي المشاريع أو الأوراش الكبرى التي تشرف عليها الوزارة حاليا؟", "اذكر مشروعين أو ثلاثة حديثة، من موقع الوزارة أو الأخبار الرسمية، وكيف يرتبط منصبك بها.", ""],
  ["ministry", "ما المقصود بالنموذج التنموي الجديد؟ وما أهم توجهاته؟", "تقرير اللجنة الخاصة (2021): اقتصاد منتج ومتنوع، رأسمال بشري، إدماج وحماية، مجالات ترابية مستدامة، ومبدأ الدولة القوية والمجتمع القوي.", "هو الإطار المرجعي الذي اقترحته اللجنة الخاصة سنة 2021 لتنمية المغرب في أفق 2035. يرتكز على تحرير الطاقات وتنويع الاقتصاد، تعزيز الرأسمال البشري عبر التعليم والصحة، الإدماج والحماية الاجتماعية، والتنمية الترابية المستدامة. وتلعب فيه الإدارة دورا محوريا من خلال الرقمنة وتحسين الخدمات."],
  ["ministry", "ما المقصود بمبادئ المرفق العام؟", "الفصل 154 من الدستور: المساواة في الولوج، الإنصاف في التغطية الترابية، الاستمرارية، الجودة، الشفافية، المحاسبة والمسؤولية.", ""],
  ["ministry", "ما هي مهام وزارة الاقتصاد والمالية؟", "إعداد وتنفيذ قانون المالية، السياسة الجبائية، تدبير الدين والخزينة، الجمارك، الضرائب، المؤسسات العمومية، الإصلاحات الاقتصادية. المديريات: الميزانية، الخزينة العامة، المديرية العامة للضرائب، إدارة الجمارك…", "", "finances"],
  ["ministry", "ما الفرق بين قانون المالية وقانون التصفية؟", "قانون المالية يتوقع ويأذن بالموارد والتكاليف لسنة مالية. قانون التصفية يثبت المبلغ النهائي للمداخيل والنفقات المنفذة، ويُرفق بتقرير المجلس الأعلى للحسابات.", "", "finances"],
  ["ministry", "ما دور وزارة الداخلية في التنمية المحلية؟", "الوصاية والمواكبة للجماعات الترابية، المبادرة الوطنية للتنمية البشرية، الولاة والعمال، الأمن والنظام العام، تدبير الكوارث.", "", "interieur"],
  ["ministry", "ما هي المبادرة الوطنية للتنمية البشرية؟", "أطلقت سنة 2005، المرحلة الثالثة (2019–2023 ثم ممددة): تدارك الخصاص في البنيات، مواكبة الأشخاص في وضعية هشاشة، تحسين الدخل وإدماج الشباب، تنمية الطفولة المبكرة.", "", "interieur"],
  ["ministry", "ما المقصود بالمجموعات الصحية الترابية؟", "مؤسسات عمومية جهوية أحدثت بالقانون 08.22 لتدبير العرض الصحي العمومي على مستوى الجهة، تطبيقا للقانون الإطار 06.22.", "", "sante"],
  ["ministry", "ما هي أولويات الدبلوماسية المغربية؟", "الوحدة الترابية، العمق الإفريقي، الشراكات المتنوعة، الدبلوماسية الاقتصادية والدينية، رعاية مغاربة العالم.", "", "affaires-etrangeres"],
  ["ministry", "ما هي أهداف خارطة الطريق 2022–2026 لإصلاح التعليم؟", "مدرسة عمومية ذات جودة: التلميذ (التعلمات الأساس، الأنشطة الموازية، الدعم)، الأستاذ (التكوين، التحفيز)، المؤسسة (مدارس الريادة).", "", "education"],
  ["ministry", "لماذا تريد أن تصبح أستاذا؟", "أظهر الشغف بالتربية، وعيا بصعوبة المهنة، وصورة عن الأستاذ الذي تريد أن تكونه، مع تجربة (دعم، تأطير، جمعية).", "", "education"],
  ["ministry", "كيف تتعامل مع تلميذ يشوش باستمرار داخل القسم؟", "الفهم قبل العقاب: الحوار الفردي، إشراكه في الأنشطة، التواصل مع الأسرة والإدارة، احترام النظام الداخلي، وتجنب الإهانة.", "", "education"],
  ["technical", "اشرح مفهوما أساسيا في تخصصك كما لو كنت تشرحه لشخص غير متخصص.", "تختبر اللجنة الفهم والتواصل معا. استعمل مثالا من الحياة اليومية، وتجنب المصطلحات المعقدة.", ""],
  ["technical", "ما هي الصفقات العمومية؟ وما المبادئ التي تحكمها؟", "المرسوم 2.22.431: حرية الولوج، المساواة بين المتنافسين، الشفافية، المنافسة، الحكامة الجيدة. طرق الإبرام: طلب العروض، المباراة، المسطرة التفاوضية، سندات الطلب.", "هي عقود بعوض تبرم بين صاحب مشروع عمومي ومقاول أو مورد أو خدماتي لإنجاز أشغال أو توريدات أو خدمات. يحكمها المرسوم 2.22.431 الذي يقوم على حرية الولوج والمساواة والشفافية والمنافسة، وطريقة الإبرام الأصلية هي طلب العروض، مع استثناءات مثل المسطرة التفاوضية وسندات الطلب."],
  ["technical", "ما معنى الأمن المعلوماتي؟ وكيف تحمي معطيات الإدارة؟", "السرية، السلامة، التوفر. كلمات مرور قوية، المصادقة الثنائية، التحديثات، النسخ الاحتياطية، التوعية. القانون 05.20 والقانون 09.08.", ""],
];

async function main() {
  const ministries = new Map((await db.ministry.findMany({ select: { id: true, slug: true } })).map((m) => [m.slug, m.id]));
  let wNew = 0, oNew = 0;

  for (const [i, w] of WRITTEN.entries()) {
    const data = {
      title: w.title, kind: w.kind, prompt: w.prompt, modelAnswer: w.model, rubric: w.rubric,
      durationMin: w.durationMin ?? (w.kind === "case" ? 45 : 60), wordsMin: w.wordsMin ?? (w.kind === "case" ? 200 : 300),
      lang: w.lang ?? "ar", ministryId: w.ministry ? (ministries.get(w.ministry) ?? null) : null, isFree: w.isFree ?? false, published: true, order: i,
    };
    const found = await db.writtenTask.findFirst({ where: { title: w.title }, select: { id: true } });
    if (found) await db.writtenTask.update({ where: { id: found.id }, data });
    else { await db.writtenTask.create({ data }); wNew++; }
  }

  for (const [i, [kind, question, tips, sample, ministry]] of ORAL.entries()) {
    const data = { kind, question, tips, sample, ministryId: ministry ? (ministries.get(ministry) ?? null) : null, order: i, published: true };
    const found = await db.oralQuestion.findFirst({ where: { question }, select: { id: true } });
    if (found) await db.oralQuestion.update({ where: { id: found.id }, data });
    else { await db.oralQuestion.create({ data }); oNew++; }
  }

  // First national mock: Saturday 16 January 2027, 10:00–22:00 Morocco time, all published specialties
  const slug = "national-2027-01";
  if (!(await db.mockSession.findUnique({ where: { slug } }))) {
    const specs = await db.category.findMany({ where: { published: true }, select: { id: true } });
    await db.mockSession.create({
      data: {
        slug, title: "المباراة البيضاء الوطنية · يناير 2027",
        description: "أول مباراة بيضاء وطنية على مباراتي: امتحان مشترك وامتحان التخصص في 90 دقيقة، بنفس الأسئلة لكل مترشحي التخصص. سجّل الآن، وشارك يوم السبت 16 يناير بين العاشرة صباحا والعاشرة ليلا.",
        startsAt: new Date("2027-01-16T10:00:00+01:00"), endsAt: new Date("2027-01-16T22:00:00+01:00"),
        durationMin: 90, commonCount: 20, specCount: 40, isFree: true, published: true,
        specialties: { connect: specs },
      },
    });
    console.log(`session ${slug} created with ${specs.length} specialties`);
  }
  console.log(`written: ${WRITTEN.length} (${wNew} new) · oral: ${ORAL.length} (${oNew} new)`);
}

main().finally(() => db.$disconnect());
