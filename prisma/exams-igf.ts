/**
 * Concours « Inspecteurs des finances » (Inspection générale des finances, MEF), 31 January 2027.
 * Format from the arrêté on emploi-public.ma (C 45450/26):
 * - written test, 5 hours, coefficient 4, in two parts: an economic, financial or social topic
 *   written in Arabic, then a public finance topic written in French, English or Spanish;
 * - oral test: a 20-minute presentation on public institutions and policies (30 minutes of
 *   preparation), then questions (coefficient 4).
 * The written test is an essay, so the QCM here check the knowledge the essays rely on; the
 * lessons give the method, the real topics found for past sessions and worked plans.
 */
import type { ExamDef, LessonDef } from "./content";

export const igfFinPub: ExamDef = {
  title: "Finances publiques marocaines : LOF 130-13, exécution et contrôle",
  lang: "fr",
  durationMin: 20,
  questions: [
    { text: "La loi organique relative à la loi de finances actuellement en vigueur au Maroc porte le numéro :", options: ["130-13", "7-98", "62-99", "69-00"], answer: 0, explanation: "La LOF 130-13 (2015) a remplacé la loi organique 7-98. La loi 62-99 est le code des juridictions financières ; la loi 69-00 porte sur le contrôle financier de l'État sur les entreprises publiques." },
    { text: "Quel principe budgétaire a été expressément consacré par la LOF 130-13, en plus des principes classiques ?", options: ["La sincérité budgétaire", "L'annualité", "L'unité", "La spécialité"], answer: 0, explanation: "L'annualité, l'unité, l'universalité et la spécialité sont des principes classiques. La LOF 130-13 ajoute la sincérité : les prévisions de recettes et de charges doivent être présentées de façon fidèle." },
    { text: "La programmation budgétaire instaurée par la LOF 130-13 est :", options: ["Triennale et glissante", "Quinquennale et fixe", "Annuelle uniquement", "Décennale"], answer: 0, explanation: "Une programmation sur trois ans, actualisée chaque année en fonction de l'évolution de la conjoncture." },
    { text: "Selon la « règle d'or » de la LOF 130-13, le produit des emprunts ne peut servir qu'à financer :", options: ["L'investissement et le remboursement du principal de la dette", "Les dépenses de personnel", "Les dépenses de fonctionnement courant", "Les subventions de compensation"], answer: 0, explanation: "L'emprunt ne doit pas financer les dépenses courantes de l'État." },
    { text: "La budgétisation axée sur la performance organise les crédits en :", options: ["Programmes assortis d'objectifs et d'indicateurs", "Chapitres par nature de dépense uniquement", "Comptes spéciaux du Trésor", "Budgets annexes"], answer: 0, explanation: "Chaque ministère présente des programmes, avec un projet de performance (objectifs, indicateurs) puis un rapport de performance." },
    { text: "Les trois composantes du budget de l'État sont :", options: ["Le budget général, les budgets des SEGMA et les comptes spéciaux du Trésor", "Le budget général, le budget des collectivités et le budget de la sécurité sociale", "Le budget de fonctionnement, le budget d'investissement et le budget de la dette", "Le budget général, la loi de règlement et la loi rectificative"], answer: 0, explanation: "SEGMA : services de l'État gérés de manière autonome. Les CST retracent des opérations particulières (affectation spéciale, prêts, avances…)." },
    { text: "Quelle loi permet au Parlement de contrôler l'exécution de la loi de finances d'une année écoulée ?", options: ["La loi de règlement", "La loi de finances rectificative", "La loi-cadre", "La loi de programmation"], answer: 0, explanation: "La loi de règlement constate les résultats définitifs de l'exécution, avec le rapport de la Cour des comptes et sa déclaration générale de conformité." },
    { text: "Dans l'exécution des dépenses publiques, quelles phases relèvent de l'ordonnateur ?", options: ["Engagement, liquidation, ordonnancement", "Liquidation, paiement, contrôle", "Ordonnancement et paiement", "Engagement et paiement"], answer: 0, explanation: "Le paiement relève du comptable public : c'est le principe de séparation des ordonnateurs et des comptables." },
    { text: "Le règlement général de comptabilité publique du Maroc résulte :", options: ["Du décret royal n° 330-66 du 21 avril 1967", "De la loi 62-99", "Du dahir de 1960 créant l'IGF", "De la loi organique 130-13"], answer: 0, explanation: "Il fixe notamment les rôles de l'ordonnateur et du comptable et leur responsabilité." },
    { text: "Avant de payer, le comptable public contrôle notamment :", options: ["La qualité de l'ordonnateur, la disponibilité des crédits, l'exacte imputation et la validité de la créance", "L'opportunité de la dépense", "La rentabilité économique du projet", "Le choix du fournisseur"], answer: 0, explanation: "Le comptable contrôle la régularité, pas l'opportunité, qui relève de l'ordonnateur." },
    { text: "Depuis 2006, le contrôle des engagements de dépenses de l'État est assuré par :", options: ["La Trésorerie Générale du Royaume", "L'Inspection générale des finances", "La Cour des comptes", "La Direction du budget"], answer: 0, explanation: "Le contrôle des engagements de dépenses (CED) a été rattaché à la TGR, ce qui a rapproché contrôle de l'engagement et contrôle du paiement." },
    { text: "L'Inspection générale des finances a été créée par :", options: ["Le dahir n° 1-59-269 du 14 avril 1960", "La Constitution de 2011", "La loi 62-99", "La LOF 130-13"], answer: 0, explanation: "L'IGF est placée sous l'autorité du ministre chargé des finances. Elle contrôle les services de l'État, les collectivités et les organismes publics, et réalise des audits et des évaluations." },
    { text: "Selon la Constitution de 2011, l'institution supérieure de contrôle des finances publiques est :", options: ["La Cour des comptes", "L'Inspection générale des finances", "La Trésorerie Générale du Royaume", "Bank Al-Maghrib"], answer: 0, explanation: "Article 147. Elle assiste le Parlement et le gouvernement (article 148), et les cours régionales contrôlent les collectivités territoriales." },
    { text: "Le contrôle exercé par l'IGF est principalement :", options: ["Un contrôle administratif a posteriori", "Un contrôle juridictionnel", "Un contrôle parlementaire", "Un contrôle préalable de chaque dépense"], answer: 0, explanation: "L'IGF est un corps d'inspection administratif : elle vérifie après coup, audite et recommande. Le jugement des comptes relève de la Cour des comptes." },
    { text: "Quelle loi organise le contrôle financier de l'État sur les entreprises et établissements publics ?", options: ["La loi 69-00", "La loi 62-99", "La loi 130-13", "La loi 12-90"], answer: 0, explanation: "La loi 69-00 prévoit notamment le contrôle préalable, le contrôle d'accompagnement et le contrôle conventionnel." },
    { text: "L'article 77 de la Constitution permet au gouvernement :", options: ["D'opposer l'irrecevabilité aux propositions qui réduisent les ressources ou aggravent les charges publiques", "De dissoudre la Chambre des conseillers", "D'adopter la loi de finances sans vote", "De nommer les magistrats de la Cour des comptes"], answer: 0, explanation: "Le Parlement et le gouvernement veillent ensemble à la préservation de l'équilibre des finances de l'État." },
    { text: "Si la loi de finances n'est pas votée ou promulguée avant le début de l'exercice, le gouvernement :", options: ["Ouvre par décret les crédits nécessaires à la marche des services publics", "Applique la loi de finances de l'année précédente sans limite", "Démissionne", "Suspend le paiement des salaires"], answer: 0, explanation: "Article 75 de la Constitution : il perçoit les recettes et ouvre les crédits nécessaires, en attendant le vote." },
    { text: "Un déficit budgétaire de l'État se finance principalement par :", options: ["L'emprunt intérieur et extérieur", "La création monétaire directe de la banque centrale", "La hausse automatique de la TVA", "Les excédents des collectivités territoriales"], answer: 0, explanation: "Le financement monétaire direct du Trésor par Bank Al-Maghrib est encadré et n'est pas un mode normal de financement." },
    { text: "Quel est le numéro du projet de loi de finances pour l'année 2027 ?", options: ["60.26", "50.25", "60.27", "50.26"], answer: 0, explanation: "Le numéro reprend l'année de dépôt (2026), pas l'année budgétaire ; la LF 2026 portait le n° 50.25." },
    { text: "La loi-cadre portant réforme fiscale (2021) porte le numéro :", options: ["69-19", "09-21", "03-22", "50-21"], answer: 0, explanation: "09-21 : protection sociale ; 03-22 : charte de l'investissement ; 50-21 : réforme des établissements et entreprises publics." },
  ],
};

export const igfControleAr: ExamDef = {
  title: "الرقابة على المالية العمومية والمؤسسات الاقتصادية المغربية",
  lang: "ar",
  durationMin: 15,
  questions: [
    { text: "ما هي الهيئة التي تمارس الرقابة العليا على المالية العمومية حسب دستور 2011؟", options: ["المجلس الأعلى للحسابات", "المفتشية العامة للمالية", "الخزينة العامة للمملكة", "مديرية الميزانية"], answer: 0, explanation: "الفصل 147 من الدستور، وتتولى المجالس الجهوية للحسابات مراقبة حسابات الجماعات الترابية." },
    { text: "تحت سلطة من توضع المفتشية العامة للمالية؟", options: ["الوزير المكلف بالمالية", "رئيس الحكومة", "البرلمان", "الرئيس الأول للمجلس الأعلى للحسابات"], answer: 0, explanation: "أحدثت بظهير 14 أبريل 1960، وهي جهاز رقابة إدارية تابع لوزارة المالية." },
    { text: "ما طبيعة رقابة المفتشية العامة للمالية؟", options: ["رقابة إدارية بعدية وتدقيق وتقييم", "رقابة قضائية تصدر أحكاما", "رقابة سياسية", "رقابة قبلية على كل نفقة"], answer: 0, explanation: "تفتش وتدقق وتقيم وتصدر توصيات؛ أما البت في الحسابات والتأديب المالي فمن اختصاص المحاكم المالية." },
    { text: "القانون المتعلق بمدونة المحاكم المالية هو:", options: ["القانون رقم 62.99", "القانون التنظيمي 130.13", "القانون رقم 69.00", "القانون رقم 82.20"], answer: 0, explanation: "ينظم المجلس الأعلى للحسابات والمجالس الجهوية للحسابات." },
    { text: "ما هي الوكالة المحدثة بالقانون 82.20 لتدبير مساهمات الدولة؟", options: ["الوكالة الوطنية للتدبير الاستراتيجي لمساهمات الدولة وتتبع نجاعة أداء المؤسسات والمقاولات العمومية", "الوكالة المغربية لتنمية الاستثمارات والصادرات", "صندوق محمد السادس للاستثمار", "الوكالة القضائية للمملكة"], answer: 0, explanation: "جاءت في إطار القانون الإطار 50.21 المتعلق بإصلاح المؤسسات والمقاولات العمومية." },
    { text: "ما هو القانون الإطار المتعلق بالحماية الاجتماعية؟", options: ["09.21", "69.19", "03.22", "50.21"], answer: 0, explanation: "يهدف إلى تعميم التغطية الصحية الإجبارية والتعويضات العائلية وتوسيع التقاعد والتعويض عن فقدان الشغل." },
    { text: "ما هو القانون الإطار بمثابة ميثاق الاستثمار؟", options: ["03.22", "69.19", "09.21", "47.18"], answer: 0, explanation: "صدر سنة 2022، ويتضمن منحة أساسية ومنحا خاصة لتشجيع الاستثمار الخاص وخلق الشغل." },
    { text: "ما هي المراحل الإدارية لتنفيذ النفقة العمومية التي يختص بها الآمر بالصرف؟", options: ["الالتزام والتصفية والأمر بالصرف", "الأداء فقط", "التصفية والأداء", "الالتزام والأداء"], answer: 0, explanation: "الأداء من اختصاص المحاسب العمومي، طبقا لمبدأ الفصل بين الآمر بالصرف والمحاسب." },
    { text: "ما هو سعر الفائدة الرئيسي لبنك المغرب في دجنبر 2026؟", options: ["2,25 %", "2,75 %", "3,00 %", "1,75 %"], answer: 0, explanation: "أبقى عليه مجلس البنك في 15 دجنبر 2026، وهو المستوى المعمول به منذ مارس 2025." },
    { text: "من ترأس اللجنة الخاصة بالنموذج التنموي التي قدمت تقريرها سنة 2021؟", options: ["شكيب بنموسى", "إدريس جطو", "عبد اللطيف الجواهري", "أحمد الحليمي"], answer: 0, explanation: "قدم تقرير النموذج التنموي الجديد إلى جلالة الملك في ماي 2021، بطموح مضاعفة الناتج الداخلي الفردي في أفق 2035." },
    { text: "ما هو القانون التنظيمي المتعلق بالجهات؟", options: ["111.14", "112.14", "113.14", "130.13"], answer: 0, explanation: "112.14 للعمالات والأقاليم و113.14 للجماعات. ويضم التقسيم الجهوي 12 جهة." },
    { text: "حسب قانون المالية 2027، ما هو سقف الدخل السنوي المعفى من الضريبة على الدخل ابتداء من 2027؟", options: ["60 000 درهم", "40 000 درهم", "30 000 درهم", "80 000 درهم"], answer: 0, explanation: "رفع من 40 000 إلى 60 000 درهم، مع جدول انتقالي إلى غاية 2030 وثلاث شرائح فقط خاضعة للضريبة في 2031." },
    { text: "أي مؤسسة تنشر الحسابات الوطنية ونتائج البحث الوطني حول التشغيل؟", options: ["المندوبية السامية للتخطيط", "بنك المغرب", "مكتب الصرف", "الخزينة العامة للمملكة"], answer: 0, explanation: "ومكتب الصرف ينشر إحصائيات المبادلات الخارجية وميزان الأداءات." },
    { text: "أي مبدأ يقتضي ألا تخصص مداخيل معينة لنفقات معينة في الميزانية العامة؟", options: ["مبدأ الشمولية (عدم التخصيص)", "مبدأ السنوية", "مبدأ الوحدة", "مبدأ الصدقية"], answer: 0, explanation: "مع استثناءات محددة، أهمها الحسابات الخصوصية للخزينة التي ترصد مداخيل لنفقات معينة." },
    { text: "ما هو الأجل الأقصى لإيداع مشروع قانون المالية بمكتب مجلس النواب حسب القانون التنظيمي 130.13؟", options: ["20 أكتوبر", "1 نونبر", "31 دجنبر", "30 شتنبر"], answer: 0, explanation: "يودع المشروع بالأسبقية بمكتب مجلس النواب في أجل أقصاه 20 أكتوبر من السنة الجارية، مرفقا بالتقارير والوثائق." },
  ],
};

export const lessonIgfPresentation: LessonDef = {
  title: "مباراة مفتشي المالية: شكل الاختبارات وطريقة الاستعداد",
  lang: "ar",
  content: `# المباراة في سطور
تنظمها وزارة الاقتصاد والمالية والنجاعة العمومية لتوظيف مفتشين بالمفتشية العامة للمالية (السلم 11). دورة 31 يناير 2027 بالرباط: 25 منصبا، وآخر أجل للترشيح 13 يناير 2027 على الساعة 16:30 عبر الموقع e-recrutement.finances.gov.ma.

# من يمكنه الترشح؟
- غير الموظفين البالغون 30 سنة على الأكثر، الحاصلون على الماستر أو الماستر المتخصص أو دبلوم الدراسات العليا المعمقة أو المتخصصة في العلوم القانونية أو الاقتصادية أو التدبيرية أو الاجتماعية، أو شهادة مهندس الدولة أو مهندس معماري، أو الدبلوم الوطني لخبير محاسب، أو ما يعادلها.
- الموظفون (40 سنة على الأكثر) المرتبون في درجة متصرف من الدرجة الثانية أو مهندس دولة أو مهندس معماري من الدرجة الأولى أو درجة مماثلة، بأربع سنوات من الخدمة الفعلية على الأقل.

# الاختبار الكتابي: 5 ساعات، المعامل 4
جزآن في نفس الجلسة:
1. موضوع يتعلق بالمجالات الاقتصادية أو المالية أو الاجتماعية على الصعيد الوطني أو الدولي، يحرر وجوبا بالعربية.
2. موضوع يتعلق بالمالية العمومية، يحرر وجوبا بالفرنسية أو الإنجليزية أو الإسبانية.

# الاختبار الشفوي: المعامل 4
عرض لا يتعدى 20 دقيقة حول موضوع يتعلق بالمؤسسات والسياسات العمومية في المجالات الاقتصادية والاجتماعية، بعد 30 دقيقة من التحضير، تليه أسئلة حول العرض وأخرى ذات طابع عام.

# كيف تستعمل هذا التخصص؟
- الأسبوع الأول: اقرأ درس المنهجية، ثم درس المالية العمومية بالفرنسية ودرس الرقابة.
- الأسبوع الثاني: تمرن بالامتحانات القصيرة لتثبيت المعطيات (القوانين، الأرقام، المؤسسات)، فهي مادة المقالين.
- الأسبوع الثالث: حرر موضوعين كاملين من «المواضيع الحقيقية والتصاميم المقترحة» في 5 ساعات، ثم قارن تصميمك بالتصميم المقترح.
- قبل الامتحان: راجع أرقام قانون المالية 2027 ودرس الشفوي.

# الأخطاء التي تكلف نقطا
- تجاوز الوقت في الجزء الأول وترك الجزء الثاني ناقصا.
- سرد المعلومات دون إشكالية ولا تصميم.
- الأرقام غير الدقيقة: رقم تقريبي مع مصدره أفضل من رقم مخترع.
- إهمال اللغة: الجزء الثاني يقيس أيضا إتقانك للفرنسية.`,
};

export const lessonIgfMethode: LessonDef = {
  title: "منهجية المقال في 5 ساعات: الجزء العربي والجزء الفرنسي",
  lang: "ar",
  content: `# توزيع الوقت المقترح
- 15 دقيقة: قراءة الموضوعين وتحديد الكلمات المفتاح.
- لكل جزء: 30 دقيقة للتصميم على المسودة، ساعة ونصف للتحرير، 10 دقائق للمراجعة.
- ابدأ بالموضوع الذي تتحكم فيه أكثر، لكن لا تتجاوز ساعتين ونصف في الأول.

# تحليل الموضوع
1. عرّف كل مصطلح (مثلا: الاستدامة، المديونية، النجاعة).
2. حدد الإطار: الزمن (منذ دستور 2011؟ منذ الأزمة؟) والمجال (الدولة، الجماعات، المؤسسات العمومية).
3. حوّل الموضوع إلى إشكالية: سؤال يطرح توترا بين هدفين. مثال: «كيف يمكن تمويل الأوراش الاجتماعية الكبرى مع الحفاظ على استدامة المالية العمومية؟».

# المقدمة (10 إلى 15 سطرا)
- مدخل عام مرتبط بالواقع (حدث، رقم، خطاب ملكي، قانون).
- تعريف المفاهيم.
- الإشكالية في صيغة سؤال.
- الإعلان عن التصميم: «سنتناول أولا… ثم…».

# العرض: تصميم من جزأين
- التصميم الأكثر أمانا: تشخيص / حلول، أو مكتسبات / حدود وآفاق.
- كل جزء من فرعين، وكل فرع من فقرتين إلى ثلاث، في كل فقرة فكرة ودليل (قانون، رقم، تقرير، مثال دولي).
- جمل انتقالية بين الأجزاء.

# الخاتمة
خلاصة تجيب عن الإشكالية، ثم انفتاح على أفق أوسع (مثلا النموذج التنموي الجديد أو رهانات 2030).

# الجزء الفرنسي: la dissertation de finances publiques
- Introduction : accroche, définitions, problématique, annonce du plan (I / II, A / B).
- Vocabulaire à maîtriser : soutenabilité, marges de manœuvre budgétaires, performance, sincérité, redevabilité, dépenses fiscales, consolidation budgétaire, dette publique, déficit structurel.
- Phrases utiles : « Il convient de s'interroger sur… », « Si… il n'en demeure pas moins que… », « Au-delà de ces acquis, des limites persistent… ».
- Références qui valorisent la copie : LOF 130-13, articles 75 et 77 de la Constitution, rapports de la Cour des comptes, rapport sur la dette accompagnant le PLF, recommandations du NMD.

# أين تجد الأدلة؟
- التقارير المرافقة لقانون المالية (التقرير الاقتصادي والمالي، تقرير المديونية، تقرير النفقات الجبائية).
- تقارير المجلس الأعلى للحسابات وبنك المغرب والمندوبية السامية للتخطيط.
- تقرير النموذج التنموي الجديد (2021).`,
};

export const lessonIgfFinPub: LessonDef = {
  title: "Finances publiques marocaines : l'essentiel pour la 2e partie de l'écrit",
  lang: "fr",
  content: `# Le cadre juridique
- Constitution de 2011 : article 75 (vote de la loi de finances, ouverture des crédits par décret si elle n'est pas votée à temps), article 77 (équilibre des finances de l'État, irrecevabilité des amendements qui aggravent les charges), articles 147 et 148 (Cour des comptes).
- Loi organique 130-13 relative à la loi de finances (2015), appliquée progressivement jusqu'en 2020. Elle remplace la loi organique 7-98.
- Décret royal 330-66 du 21 avril 1967 : règlement général de comptabilité publique.

# Les apports de la LOF 130-13
- Performance : crédits organisés en programmes, avec objectifs et indicateurs ; projets puis rapports de performance ministériels.
- Sincérité : les prévisions doivent être présentées de façon fidèle ; la Cour des comptes vérifie les comptes de l'État.
- Programmation budgétaire triennale glissante.
- Règle d'or : le produit des emprunts ne finance que l'investissement et le remboursement du principal de la dette.
- Renforcement du rôle du Parlement : plus d'informations, calendrier de dépôt (PLF déposé au bureau de la Chambre des représentants au plus tard le 20 octobre), loi de règlement déposée plus tôt.

# Les lois de finances
- Loi de finances de l'année, loi de finances rectificative, loi de règlement.
- Composantes du budget de l'État : budget général, budgets des SEGMA, comptes spéciaux du Trésor.

# L'exécution
- Dépense : engagement, liquidation, ordonnancement (ordonnateur), puis paiement (comptable).
- Recette : constatation, liquidation, émission (ordonnateur), puis recouvrement (comptable).
- Séparation des ordonnateurs et des comptables : le comptable contrôle la régularité, pas l'opportunité.
- Depuis 2006, le contrôle des engagements de dépenses est rattaché à la TGR.

# Les contrôles
- Administratif : IGF (dahir du 14 avril 1960), inspections générales des ministères, contrôle financier des EEP (loi 69-00).
- Juridictionnel : Cour des comptes et cours régionales (loi 62-99).
- Politique : Parlement (vote, questions, commissions d'enquête, évaluation des politiques publiques).

# Les grands enjeux à citer dans une dissertation
- Financer les chantiers sociaux (généralisation de la protection sociale, loi-cadre 09-21) tout en maîtrisant le déficit et la dette.
- Réforme fiscale (loi-cadre 69-19) : élargir l'assiette, réduire les dépenses fiscales, converger les taux de l'IS ; LF 2027 : seuil exonéré de l'IR porté à 60 000 DH et trois tranches imposables en 2031.
- Réforme des établissements et entreprises publics (loi-cadre 50-21, agence créée par la loi 82-20).
- Régionalisation avancée : transferts de ressources vers les régions (loi organique 111-14).
- Investissement : charte de l'investissement (loi-cadre 03-22), Fonds Mohammed VI pour l'investissement.

# Plan type : « La soutenabilité des finances publiques au Maroc »
I. Des marges de manœuvre reconstituées mais sous pression
  A. Les instruments de maîtrise : LOF 130-13, règle d'or, programmation triennale
  B. Les pressions : chantiers sociaux, subventions, charges de la dette, aléas climatiques
II. Des leviers pour garantir la soutenabilité
  A. Côté recettes : réforme fiscale et lutte contre la fraude
  B. Côté dépenses : performance, évaluation, réforme des EEP et financements innovants`,
};

export const lessonIgfSujets: LessonDef = {
  title: "مواضيع حقيقية وتصاميم مقترحة: مباراة مفتشي المالية",
  lang: "ar",
  content: `# موضوعا دورة 28 نونبر 2010 (حقيقيان)
في 2010 كانت المباراة من اختبارين كتابيين:
1. موضوع عام بالعربية (4 ساعات، المعامل 2): «إلى أي حد يمكن للجهوية المتقدمة أن تشكل حلا لإشكاليات الحكامة والنمو الاقتصادي والتنمية البشرية في المغرب؟»
2. Finances publiques, en français, espagnol ou anglais (3 heures, coefficient 2) : « À la lumière des plans de relance mis en place par différents pays pour lutter contre les effets de la crise économique et financière internationale, et des plans d'austérité adoptés par d'autres pays pour relancer la croissance et l'emploi, quel argumentaire vous semble le plus opportun dans le contexte économique international actuel ? »

ملاحظة: في مباراة 31 يناير 2027 صار الاختبار الكتابي واحدا من جزأين (5 ساعات، المعامل 4)، لكن نوع المواضيع بقي هو نفسه.

# تصميم مقترح للموضوع الأول (محين)
المقدمة: من ورش الجهوية المتقدمة (2010) إلى الدستور (2011) والقانون التنظيمي 111.14 و12 جهة.
أولا: الجهوية المتقدمة رافعة للحكامة والتنمية
  أ. ديمقراطية محلية: انتخاب المجالس بالاقتراع المباشر، مبدأ التدبير الحر، التفريع.
  ب. وسائل جديدة: برامج التنمية الجهوية، صندوق التأهيل الاجتماعي وصندوق التضامن بين الجهات، تحويلات الدولة.
ثانيا: حدود يجب تجاوزها
  أ. ضعف الموارد الذاتية والاعتماد على تحويلات الدولة، وتفاوت الجهات.
  ب. اللاتمركز الإداري ونقل الاختصاصات وكفاءة الموارد البشرية.
الخاتمة: الجهوية شرط لنجاح النموذج التنموي الجديد، بشرط التنزيل الفعلي للاتمركز.

# Plan proposé pour le 2e sujet
I. Les plans de relance : soutenir la demande au prix d'un creusement des déficits
  A. La logique keynésienne et les stabilisateurs automatiques
  B. Les effets : reprise plus rapide, mais hausse de la dette publique
II. L'austérité : rétablir la soutenabilité au risque de freiner la croissance
  A. Le débat sur les multiplicateurs budgétaires
  B. Leçons pour le Maroc : règle d'or, consolidation progressive, protection de l'investissement public

# مواضيع محتملة للجزء الأول (بالعربية)
- تعميم الحماية الاجتماعية: الرهانات وإشكالية التمويل.
- الماء والجفاف: أي سياسات عمومية لضمان الأمن المائي؟
- الاستثمار الخاص والتشغيل في ضوء ميثاق الاستثمار الجديد.
- مونديال 2030: فرصة للتنمية أم عبء على المالية العمومية؟
- ربط المسؤولية بالمحاسبة ودور أجهزة الرقابة في تخليق الحياة العامة.

تصميم عام يصلح لأغلب هذه المواضيع:
أولا: الرهانات والمكتسبات (الإطار القانوني، الأرقام، المؤسسات).
ثانيا: الإكراهات والحلول (التمويل، الحكامة، التقييم).

# Sujets probables pour la 2e partie (en français)
- La dette publique au Maroc : niveau, structure et soutenabilité.
- La budgétisation axée sur la performance : bilan de la LOF 130-13.
- Les dépenses fiscales : coût, efficacité et réforme.
- Le financement des collectivités territoriales.
- Les partenariats public-privé et les financements innovants de l'investissement public.
- Le rôle des organes de contrôle (IGF, Cour des comptes) dans la performance de la dépense publique.

# Comment s'entraîner
Choisissez un sujet, rédigez-le en 2 h 20, puis comparez avec le plan type du cours de finances publiques : problématique claire, deux parties équilibrées, références précises.`,
};

export const lessonIgfOral: LessonDef = {
  title: "الاختبار الشفوي: المؤسسات والسياسات العمومية في 20 دقيقة",
  lang: "ar",
  content: `# شكل الاختبار
30 دقيقة للتحضير، ثم عرض لا يتجاوز 20 دقيقة حول موضوع يتعلق بالمؤسسات والسياسات العمومية في المجالات الاقتصادية والاجتماعية، ثم أسئلة حول العرض وأسئلة عامة (المعامل 4).

# بنية العرض
- دقيقة: تقديم الموضوع وأهميته.
- دقيقة: الإشكالية والتصميم.
- 15 دقيقة: جزآن متوازنان، في كل جزء فكرتان مع أمثلة وأرقام.
- دقيقتان: خلاصة ومقترحات.

# المؤسسات التي يجب أن تعرفها جيدا
- المفتشية العامة للمالية: مهامها (التفتيش، التدقيق، التقييم)، تبعيتها لوزير المالية، الفرق بينها وبين المجلس الأعلى للحسابات.
- مديريات وزارة المالية: الميزانية، الخزينة والمالية الخارجية، الضرائب، الجمارك، الخزينة العامة للمملكة، مديرية المنشآت العامة والخوصصة.
- بنك المغرب: استقلاليته، هدف استقرار الأسعار، سعر الفائدة الرئيسي (2,25 % في دجنبر 2026).
- المندوبية السامية للتخطيط، المجلس الاقتصادي والاجتماعي والبيئي، مجلس المنافسة، الهيئة الوطنية للنزاهة والوقاية من الرشوة ومحاربتها.

# السياسات العمومية الكبرى
- الحماية الاجتماعية (القانون الإطار 09.21) والدعم الاجتماعي المباشر.
- الإصلاح الجبائي (69.19) وإصلاح الضريبة على الدخل في قانون المالية 2027.
- إصلاح المؤسسات والمقاولات العمومية (50.21 و82.20).
- ميثاق الاستثمار (03.22) وصندوق محمد السادس للاستثمار.
- الجهوية المتقدمة واللاتمركز الإداري.
- السياسة المائية والانتقال الطاقي.

# أسئلة تطرح كثيرا
- لماذا تريد أن تصبح مفتشا للمالية؟
- ما الفرق بين التفتيش والتدقيق والتقييم؟
- ما هي مراحل تنفيذ النفقة العمومية؟ ومن يتدخل فيها؟
- ما هي مبادئ الميزانية؟ وما الجديد الذي جاء به القانون التنظيمي 130.13؟
- ما هي أهم مستجدات قانون المالية 2027؟

# نصائح
- انظر إلى جميع أعضاء اللجنة، وتحكم في الوقت بساعة أمامك.
- إذا لم تعرف الجواب، قل ذلك بهدوء واقترح ما تعرفه عن موضوع قريب.
- حضّر تقديما شخصيا من دقيقتين يبرز تكوينك وتجربتك.`,
};
