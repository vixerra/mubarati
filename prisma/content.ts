/**
 * Seed structure: ministries → filières accepted in their competitions → exams and summaries.
 *
 * Exams/summaries are referenced either by key into seed-data.json (the shared bank:
 * "<bank>-<index>", e.g. "info-0") or defined inline below (ministry-specific content).
 *
 * Filières per ministry follow recent public notices (administrateurs, ingénieurs d'État,
 * techniciens, greffe). They change from one notice to the next: candidates must check
 * the official notice on emploi-public.ma.
 */

export type Q = { text: string; options: string[]; answer: number; explanation: string };
/** `common`: the general test shared by every specialty, listed apart on specialty pages. */
export type ExamDef = { title: string; lang: "ar" | "fr" | "en"; durationMin: number; common?: boolean; questions: Q[] };
export type LessonDef = { title: string; lang: "ar" | "fr" | "en"; content: string };
export type Ref<T> = string | T;

import { jusElectricite, jusEnvironnement, jusMahamGreffe, jusMecaConduite, jusSystemeJustice, lessonCodeRoute, lessonElectricite, lessonEnvDroit, lessonEnvTech, lessonGreffe, lessonInstallElec, lessonJusticeNumerique, lessonMethodeJustice, lessonOrg3815, lessonTablighTanfidh } from "./cours-justice";
import { gcRdmMarches, lessonAccueilReunion, lessonArchivage, secArchivage, lessonBureautique, lessonChantier, lessonClassement, lessonMarchesPublics, lessonRdm, secBureautique } from "./cours-autres";
import { gesComptaCourante, gesGrh, lessonComptaCourante, lessonGrh, lessonRedactionAdmin } from "./cours-gestion";
import { cultureGenerale, ingSI, ingStructures, tsBatiment, tsInfoMerise, tsReseaux } from "./exams-grades";
import { finComptaGenerale, finCultureEco, finDevInfo, finEcoGestion, finFiscalite, finReseaux, finSecretariat, finTopo, lessonFinCompta, lessonFinSecretariat, lessonFinTopo } from "./exams-fin-tech3";
import { adm2Audit, adm2RH, droitAffaires, ingCyberIA, ingIndusLog, ingSIGStats, justiceQCM, lessonAudit, lessonCyber, lessonDroitAffaires, tech3Commerce } from "./exams-emploi-public";
import { lessonMAE, lessonSante, maeDiplo, maeDroitIntl, maeEcoIntl, santeBiomed, santeManagement, santeSysteme } from "./exams-mae-sante";
import { finIngData, finIngDev, finIngEcoQuant, finIngPolPub, finIngReseaux, finIngSecu, finIngStat, lessonFinIngData, lessonFinIngEcoStat, lessonFinIngSys } from "./exams-fin-ing";
import { indAgroEco, indMecaAuto, indMetroQualite, indMissions, lessonIndMeca, lessonIndMetro, lessonIndMinistere } from "./exams-industrie-2027";
import { lessonT4Marketing, lessonT4Synthese, t4Compta, t4GestInfo, t4Marketing, t4Synthese, t4TP } from "./exams-sante-tech4";
import { igfControleAr, igfFinPub, lessonIgfFinPub, lessonIgfMethode, lessonIgfOral, lessonIgfPresentation, lessonIgfSujets } from "./exams-igf";
import { realJus14062026 } from "./exams-jus-2026";
import { lessonPredJus2027, predIgf2027, predInd2027, predJusActu2027, predJusBureau2027, predJusDroit2027 } from "./exams-pred-2027";
import { realChuCompta, realFinT3Compta, realFinT3Culture, realFinT3Info, realFinT3Reseaux } from "./exams-real-2026";
import { amazighExam, eduDidactique, eduSciences, eduSysteme, lessonEduDidactique, lessonEduMethode, lessonEduOrg, lessonEduReforme, lessonEduSciences, primArabe, primFrancais, primMaths, primSciences, secAnglais, secArabe, secEPS, secFrancais, secHistGeo, secInfo, secIslamique, secMaths, secPC, secPhilo, secSVT } from "./exams-education";
import { intAttributions, intBiomedImagerie, intBiomedInstrum, intBiomedMaint, lessonIntBiomed } from "./exams-int-biomed";
import { codeFamille, contentieuxAdmin, droitCommercial, droitFoncier, droitObligations, droitPenal, financesPubliques, fonctionPublique, lessonCommercial, lessonContentieux, lessonDelais, lessonFamille, lessonFinances, lessonFoncier, lessonFonctionPublique, lessonLibertes, lessonMethodeJuridique, lessonObligations, lessonPenal, lessonProcCivile, lessonProcPenale, libertesPubliques, procedureCivile, procedurePenale } from "./exams-droit";

export type FiliereDef = {
  slug: string;
  grade: string;
  name: string;
  targets: string;
  icon: string;
  description: string;
  exams: Ref<ExamDef>[];
  lessons: Ref<LessonDef>[];
};
export type MinistryDef = {
  slug: string;
  name: string;
  shortName: string;
  icon: string;
  description: string;
  posts: string;
  filieres: FiliereDef[];
};

// ───────────────────────── New ministry-specific content ─────────────────────────

const ecoGenerale: ExamDef = {
  title: "الاقتصاد العام",
  lang: "ar",
  durationMin: 12,
  questions: [
    { text: "الناتج الداخلي الإجمالي (PIB) يقيس:", options: ["مجموع صادرات البلد", "القيمة المضافة المنتجة داخل التراب الوطني خلال فترة معينة", "مجموع مداخيل الدولة الضريبية", "ثروة الأسر المتراكمة"], answer: 1, explanation: "PIB هو مجموع القيم المضافة التي تنتجها الوحدات المقيمة داخل التراب الوطني خلال سنة." },
    { text: "التضخم هو:", options: ["انخفاض قيمة الصادرات", "ارتفاع البطالة", "الارتفاع العام والمستمر في المستوى العام للأسعار", "عجز الميزانية"], answer: 2, explanation: "التضخم ارتفاع عام ومستمر للأسعار يؤدي إلى تراجع القدرة الشرائية للنقود." },
    { text: "المؤسسة المكلفة بالسياسة النقدية بالمغرب هي:", options: ["وزارة الاقتصاد والمالية", "الخزينة العامة للمملكة", "بنك المغرب", "المندوبية السامية للتخطيط"], answer: 2, explanation: "بنك المغرب هو البنك المركزي، ويحدد سعر الفائدة الرئيسي من أجل استقرار الأسعار." },
    { text: "سياسة نقدية توسعية تعني عادة:", options: ["رفع سعر الفائدة الرئيسي", "خفض سعر الفائدة الرئيسي", "رفع الضرائب", "تقليص النفقات العمومية"], answer: 1, explanation: "خفض سعر الفائدة يجعل الاقتراض أرخص فيشجع الاستهلاك والاستثمار." },
    { text: "يسجل ميزان الأداءات:", options: ["المعاملات بين المقيمين وغير المقيمين", "نفقات الدولة ومداخيلها", "أصول وخصوم البنوك", "الأجور في القطاع العام"], answer: 0, explanation: "ميزان الأداءات يرصد كل المعاملات الاقتصادية بين الاقتصاد الوطني وبقية العالم." },
    { text: "إذا كانت مرونة الطلب السعرية أكبر من 1 (بالقيمة المطلقة)، فالطلب:", options: ["عديم المرونة", "مرن", "ثابت", "متكافئ المرونة"], answer: 1, explanation: "الطلب مرن: الكمية المطلوبة تتغير بنسبة أكبر من نسبة تغير السعر." },
    { text: "يربط منحنى فيليبس بين:", options: ["الأجور والإنتاجية", "التضخم والبطالة", "الادخار والاستثمار", "الصادرات والواردات"], answer: 1, explanation: "يبين منحنى فيليبس علاقة عكسية قصيرة المدى بين التضخم والبطالة." },
    { text: "الاستثمار في المحاسبة الوطنية يقاس أساسا بـ:", options: ["التكوين الإجمالي للرأسمال الثابت", "الادخار الوطني", "الاستهلاك النهائي", "رصيد الميزان التجاري"], answer: 0, explanation: "FBCF يقيس اقتناء الأصول الثابتة (آلات، بنايات، تجهيزات) من طرف الوحدات المقيمة." },
  ],
};

const fiscalite: ExamDef = {
  title: "الجبايات المغربية",
  lang: "ar",
  durationMin: 10,
  questions: [
    { text: "الضريبة على القيمة المضافة هي ضريبة:", options: ["مباشرة على الدخل", "غير مباشرة على الاستهلاك", "على الثروة", "محلية"], answer: 1, explanation: "TVA ضريبة غير مباشرة يتحملها المستهلك النهائي ويحصّلها الملزمون لفائدة الدولة." },
    { text: "تُفرض الضريبة على الشركات على:", options: ["أجور المستخدمين", "رقم المعاملات فقط", "أرباح الشركات", "العقارات المبنية"], answer: 2, explanation: "IS تفرض على الربح الصافي للشركات والأشخاص المعنويين الخاضعين لها." },
    { text: "أُحدثت المدونة العامة للضرائب بمقتضى قانون المالية لسنة:", options: ["2001", "2007", "2011", "2015"], answer: 1, explanation: "جمعت المدونة العامة للضرائب (CGI) النصوص الجبائية ابتداء من قانون المالية لسنة 2007." },
    { text: "تُحتسب الضريبة على الدخل وفق جدول:", options: ["بسعر ثابت واحد", "تنازلي", "تصاعدي حسب الشرائح", "حسب المدينة"], answer: 2, explanation: "سعر الضريبة على الدخل يرتفع مع ارتفاع شرائح الدخل الخاضع لها." },
    { text: "أي مما يلي لا يدخل ضمن أصناف الدخل الخاضعة للضريبة على الدخل؟", options: ["الأجور", "الدخول العقارية", "أرباح شركة مساهمة", "الدخول المهنية"], answer: 2, explanation: "أرباح شركات المساهمة تخضع للضريبة على الشركات، لا للضريبة على الدخل." },
    { text: "تتولى تحصيل الرسوم الجمركية:", options: ["إدارة الجمارك والضرائب غير المباشرة", "بنك المغرب", "المجالس الجهوية", "المحاكم التجارية"], answer: 0, explanation: "إدارة الجمارك والضرائب غير المباشرة تابعة لوزارة الاقتصاد والمالية." },
  ],
};

const genieCivil: ExamDef = {
  title: "Génie civil : béton armé et topographie",
  lang: "fr",
  durationMin: 12,
  questions: [
    { text: "Le béton seul résiste bien :", options: ["à la traction", "à la compression", "à la torsion seulement", "au cisaillement pur"], answer: 1, explanation: "Le béton a une bonne résistance en compression mais une faible résistance en traction (environ 1/10)." },
    { text: "Dans une poutre en béton armé, les armatures longitudinales servent principalement à :", options: ["alléger la poutre", "reprendre les efforts de traction", "améliorer l'isolation", "réduire le coût du coffrage"], answer: 1, explanation: "L'acier reprend la traction que le béton ne peut pas supporter." },
    { text: "La notation fc28 désigne :", options: ["la résistance à la traction à 28 jours", "le dosage en ciment", "la résistance caractéristique à la compression à 28 jours", "la flèche admissible"], answer: 2, explanation: "fc28 est la résistance à la compression mesurée sur éprouvettes à 28 jours." },
    { text: "L'essai au cône d'Abrams mesure :", options: ["la résistance du béton durci", "l'ouvrabilité (consistance) du béton frais", "la porosité", "la teneur en eau des granulats"], answer: 1, explanation: "On mesure l'affaissement du béton frais après retrait du cône." },
    { text: "L'enrobage des armatures sert surtout à :", options: ["protéger l'acier contre la corrosion et le feu", "augmenter la portée", "réduire le poids propre", "faciliter le décoffrage"], answer: 0, explanation: "La couche de béton protège l'acier de l'humidité, des agents agressifs et de l'incendie." },
    { text: "Sur un plan à l'échelle 1/1000, 1 cm représente sur le terrain :", options: ["1 m", "100 m", "10 m", "1 km"], answer: 2, explanation: "1 cm × 1000 = 1000 cm = 10 m." },
    { text: "L'instrument utilisé pour mesurer des dénivelées (nivellement direct) est :", options: ["le niveau", "le théodolite", "la boussole", "le planimètre"], answer: 0, explanation: "Le niveau associé à une mire permet le nivellement direct." },
  ],
};

const devWeb: ExamDef = {
  title: "Développement web et génie logiciel",
  lang: "fr",
  durationMin: 10,
  questions: [
    { text: "Le code HTTP 404 signifie :", options: ["Erreur interne du serveur", "Ressource introuvable", "Accès interdit", "Redirection permanente"], answer: 1, explanation: "404 Not Found ; 500 erreur serveur ; 403 interdit ; 301 redirection permanente." },
    { text: "Dans une API REST, la méthode habituelle pour créer une ressource est :", options: ["GET", "DELETE", "POST", "HEAD"], answer: 2, explanation: "POST crée ; GET lit ; PUT/PATCH modifie ; DELETE supprime." },
    { text: "Le langage exécuté nativement par le navigateur est :", options: ["PHP", "Java", "JavaScript", "Python"], answer: 2, explanation: "PHP, Java et Python s'exécutent côté serveur ; JavaScript côté client." },
    { text: "Dans l'architecture MVC, le « C » désigne :", options: ["Composant", "Contrôleur", "Client", "Classe"], answer: 1, explanation: "Modèle (données), Vue (affichage), Contrôleur (logique de traitement des requêtes)." },
    { text: "La meilleure protection contre l'injection SQL est :", options: ["masquer les messages d'erreur", "utiliser des requêtes préparées (paramétrées)", "chiffrer la base de données", "limiter la taille des champs"], answer: 1, explanation: "Les paramètres ne sont jamais interprétés comme du code SQL." },
    { text: "Le diagramme UML qui représente les acteurs et les fonctionnalités du système est :", options: ["le diagramme de classes", "le diagramme de séquence", "le diagramme de cas d'utilisation", "le diagramme de déploiement"], answer: 2, explanation: "Le diagramme de cas d'utilisation décrit qui fait quoi avec le système." },
    { text: "La commande Git qui enregistre les modifications indexées dans l'historique est :", options: ["git push", "git commit", "git clone", "git fetch"], answer: 1, explanation: "git add indexe, git commit enregistre localement, git push envoie vers le dépôt distant." },
  ],
};

const orgJudiciaire: ExamDef = {
  title: "التنظيم القضائي والنصوص الأساسية",
  lang: "ar",
  durationMin: 10,
  questions: [
    { text: "يرأس المجلس الأعلى للسلطة القضائية:", options: ["رئيس الحكومة", "وزير العدل", "الملك", "رئيس مجلس النواب"], answer: 2, explanation: "الفصل 115 من الدستور." },
    { text: "الرئيس المنتدب للمجلس الأعلى للسلطة القضائية هو:", options: ["الرئيس الأول لمحكمة النقض", "الوكيل العام للملك لدى محكمة النقض", "وزير العدل", "رئيس المحكمة الدستورية"], answer: 0, explanation: "الفصل 115 من الدستور." },
    { text: "أعلى هيئة قضائية في التنظيم القضائي المغربي هي:", options: ["محكمة الاستئناف", "محكمة النقض", "المحكمة الدستورية", "المجلس الأعلى للحسابات"], answer: 1, explanation: "محكمة النقض على رأس الهرم القضائي، وتراقب حسن تطبيق القانون." },
    { text: "يتعلق القانون رقم 38.15 بـ:", options: ["مدونة الأسرة", "التنظيم القضائي", "المسطرة المدنية", "الحق في الحصول على المعلومات"], answer: 1, explanation: "القانون 38.15 المتعلق بالتنظيم القضائي، صدر سنة 2022." },
    { text: "صدر قانون الالتزامات والعقود بظهير:", options: ["12 غشت 1913", "24 فبراير 1958", "10 شتنبر 1993", "3 فبراير 2004"], answer: 0, explanation: "ظهير 9 رمضان 1331 الموافق 12 غشت 1913." },
    { text: "مدونة الأسرة صدرت بمقتضى القانون رقم:", options: ["70.03", "22.01", "41.90", "31.13"], answer: 0, explanation: "القانون 70.03 بمثابة مدونة الأسرة (2004)." },
    { text: "يتولى رئاسة النيابة العامة منذ استقلالها عن وزارة العدل:", options: ["وزير العدل", "الوكيل العام للملك لدى محكمة النقض", "رئيس الحكومة", "الرئيس الأول لمحكمة النقض"], answer: 1, explanation: "نُقلت رئاسة النيابة العامة إلى الوكيل العام للملك لدى محكمة النقض بمقتضى القانون 33.17." },
  ],
};

const lessonEco: LessonDef = {
  title: "مفاتيح الاقتصاد العام",
  lang: "ar",
  content: [
    "PIB: مجموع القيم المضافة المنتجة داخل التراب الوطني خلال سنة",
    "التضخم: ارتفاع عام ومستمر للأسعار يقلص القدرة الشرائية",
    "بنك المغرب: البنك المركزي، يحدد سعر الفائدة الرئيسي لاستقرار الأسعار",
    "سياسة نقدية توسعية: خفض سعر الفائدة؛ انكماشية: رفعه",
    "ميزان الأداءات: معاملات المقيمين مع غير المقيمين (الحساب الجاري، الحساب المالي)",
    "مرونة الطلب > 1: طلب مرن؛ < 1: طلب غير مرن",
    "منحنى فيليبس: علاقة عكسية قصيرة المدى بين التضخم والبطالة",
  ].join("\n"),
};
const lessonFisc: LessonDef = {
  title: "أساسيات الجبايات المغربية",
  lang: "ar",
  content: [
    "المدونة العامة للضرائب (CGI): تجمع النصوص الجبائية منذ قانون المالية 2007",
    "الضريبة على الشركات (IS): على أرباح الأشخاص المعنويين",
    "الضريبة على الدخل (IR): جدول تصاعدي؛ تشمل الأجور والدخول المهنية والعقارية ودخول وأرباح رؤوس الأموال المنقولة",
    "الضريبة على القيمة المضافة (TVA): غير مباشرة، السعر العادي 20% وأسعار مخفضة 7% و10% و14%",
    "إدارة الجمارك والضرائب غير المباشرة: الرسوم الجمركية والضرائب الداخلية على الاستهلاك",
    "الخزينة العامة للمملكة: تنفيذ عمليات المداخيل والنفقات العمومية",
  ].join("\n"),
};
const lessonGC: LessonDef = {
  title: "Béton armé et topographie : l'essentiel",
  lang: "fr",
  content: [
    "Béton : bonne résistance en compression, faible en traction (≈ 1/10)",
    "Armatures longitudinales : reprennent la traction ; cadres/étriers : l'effort tranchant",
    "fc28 : résistance caractéristique à la compression à 28 jours",
    "Cône d'Abrams : mesure l'affaissement, donc l'ouvrabilité du béton frais",
    "Enrobage : protège les aciers contre la corrosion et le feu",
    "Échelle 1/n : 1 cm sur le plan = n cm sur le terrain (1/1000 → 10 m)",
    "Niveau + mire : nivellement direct ; théodolite : mesure des angles",
  ].join("\n"),
};
const lessonWeb: LessonDef = {
  title: "Web et génie logiciel en une page",
  lang: "fr",
  content: [
    "Codes HTTP : 200 OK, 201 Créé, 301 Redirection, 403 Interdit, 404 Introuvable, 500 Erreur serveur",
    "REST : GET lire, POST créer, PUT/PATCH modifier, DELETE supprimer ; échanges en JSON",
    "MVC : Modèle (données), Vue (affichage), Contrôleur (logique)",
    "Sécurité : requêtes préparées contre l'injection SQL ; échappement contre le XSS ; HTTPS",
    "UML : cas d'utilisation (acteurs), classes (structure), séquence (interactions dans le temps)",
    "Git : add → commit → push ; branch / merge pour travailler en parallèle",
  ].join("\n"),
};
const lessonJustice: LessonDef = {
  title: "التنظيم القضائي في نقاط",
  lang: "ar",
  content: [
    "المجلس الأعلى للسلطة القضائية: يرأسه الملك، والرئيس المنتدب هو الرئيس الأول لمحكمة النقض (الفصل 115)",
    "محكمة النقض: أعلى هيئة قضائية",
    "القانون 38.15 المتعلق بالتنظيم القضائي (2022)",
    "رئاسة النيابة العامة: الوكيل العام للملك لدى محكمة النقض (القانون 33.17)",
    "قانون الالتزامات والعقود: ظهير 12 غشت 1913",
    "مدونة الأسرة: القانون 70.03 (2004)؛ المسطرة الجنائية: القانون 22.01 كما تم تغييره",
  ].join("\n"),
};

// ───────────────────────── Grades ─────────────────────────

export type GradeDef = { slug: string; name: string; shortName: string; scale: string; diploma: string; description: string; icon: string };

export const GRADES: GradeDef[] = [
  { slug: "asst2", name: "مساعد تقني من الدرجة الثانية", shortName: "مساعد تقني د2", scale: "التأهيل المهني", diploma: "دبلوم التأهيل المهني في التخصص", description: "اختبار كتابي في التخصص، ثم شفوي أو تطبيقي.", icon: "wrench" },
  { slug: "tech4", name: "تقني من الدرجة الرابعة", shortName: "تقني د4", scale: "السلم 8", diploma: "دبلوم تقني (التكوين المهني) أو ما يعادله", description: "اختبار في التخصص، واختبار عام في التلخيص والترجمة.", icon: "wrench" },
  { slug: "tech3", name: "تقني من الدرجة الثالثة", shortName: "تقني د3", scale: "السلم 9", diploma: "دبلوم تقني متخصص، DUT، BTS (باك+2)", description: "أكثر المباريات عددا: اختبار عام واختبار في التخصص.", icon: "wrench" },
  { slug: "tech2", name: "تقني من الدرجة الثانية", shortName: "تقني د2", scale: "السلم 10", diploma: "حسب الإعلان، غالبا إجازة مهنية أو ما يعادلها", description: "مستوى أعلى في التخصص التقني.", icon: "wrench" },
  { slug: "tech1", name: "تقني من الدرجة الأولى", shortName: "تقني د1", scale: "السلم 11", diploma: "حسب الإعلان", description: "أعلى درجات التقنيين، أسئلة قريبة من مستوى المهندسين.", icon: "wrench" },
  { slug: "ing", name: "مهندس دولة من الدرجة الأولى", shortName: "مهندس دولة", scale: "السلم 11", diploma: "دبلوم مهندس دولة أو ما يعادله", description: "اختبار في التخصص، ثقافة عامة وتنظيم إداري، ثم مقابلة.", icon: "cog" },
  { slug: "adm3", name: "متصرف من الدرجة الثالثة", shortName: "متصرف د3", scale: "السلم 10", diploma: "الإجازة", description: "اقتصاد، تدبير، قانون، ومواضيع عامة.", icon: "landmark" },
  { slug: "adm2", name: "متصرف من الدرجة الثانية", shortName: "متصرف د2", scale: "السلم 11", diploma: "الماستر أو ما يعادله", description: "مستوى الماستر في القانون العام والاقتصاد والتدبير.", icon: "landmark" },
  { slug: "insp-fin", name: "مفتش المالية", shortName: "مفتش المالية", scale: "السلم 11", diploma: "الماستر أو ما يعادله، مهندس دولة، أو خبير محاسب (30 سنة على الأكثر)", description: "المفتشية العامة للمالية: مقال بالعربية ومقال في المالية العمومية بالفرنسية (5 ساعات)، ثم عرض شفوي.", icon: "shield" },
  { slug: "attache", name: "الملحقون القضائيون", shortName: "ملحق قضائي", scale: "السلم 10", diploma: "الإجازة في العلوم القانونية أو الشريعة على الأقل", description: "ولوج سلك القضاء: اختبار انتقائي QCM، ثم أربعة اختبارات كتابية وثلاثة شفوية، وتكوين بالمعهد العالي للقضاء.", icon: "gavel" },
  { slug: "greffe", name: "هيئة كتابة الضبط", shortName: "كتابة الضبط", scale: "منتدب ومحرر قضائي", diploma: "حسب الدرجة والتخصص", description: "مباريات وزارة العدل: المنتدبون والمحررون القضائيون.", icon: "gavel" },
  { slug: "secae", name: "كاتب الشؤون الخارجية", shortName: "كاتب ش. خارجية", scale: "السلم 10", diploma: "الإجازة، مع إتقان لغتين أجنبيتين", description: "السلك الدبلوماسي والقنصلي: تحرير أو ترجمة، ثم اختبار في التخصص.", icon: "globe" },
  { slug: "consae", name: "مستشار الشؤون الخارجية", shortName: "مستشار ش. خارجية", scale: "السلم 11", diploma: "الماستر أو ما يعادله، مع إتقان لغتين أجنبيتين", description: "أطر السلك الدبلوماسي: العلاقات الدولية، القانون الدولي، الدبلوماسية الاقتصادية.", icon: "globe" },
  { slug: "prof-prim", name: "أستاذ التعليم الابتدائي", shortName: "التعليم الابتدائي", scale: "السلم 10", diploma: "الإجازة أو ما يعادلها، و35 سنة على الأكثر", description: "مباراة ولوج سلك التأهيل بالمراكز الجهوية لمهن التربية والتكوين: التخصص المزدوج أو الأمازيغية.", icon: "school" },
  { slug: "prof-col", name: "أستاذ التعليم الثانوي الإعدادي", shortName: "الثانوي الإعدادي", scale: "السلم 10", diploma: "الإجازة في التخصص أو ما يعادلها، و35 سنة على الأكثر", description: "اختبار في مادة التخصص، ديداكتيك المادة، وعلوم التربية، ثم الشفوي وسنة تكوين.", icon: "school" },
  { slug: "prof-lyc", name: "أستاذ التعليم الثانوي التأهيلي", shortName: "الثانوي التأهيلي", scale: "السلم 11", diploma: "الإجازة في التخصص أو ما يعادلها، و35 سنة على الأكثر", description: "اختبار في مادة التخصص، ديداكتيك المادة، وعلوم التربية، ثم الشفوي وسنة تكوين.", icon: "school" },
];

// ───────────────────────── Ministries → grades → specialties ─────────────────────────
// Every specialty ends with the general test, which all written exams include.

const S = (slug: string, grade: string, name: string, icon: string, description: string, exams: Ref<ExamDef>[], lessons: Ref<LessonDef>[], targets = ""): FiliereDef => ({
  slug, grade, name, icon, description, targets, exams: [...exams, cultureGenerale], lessons,
});

/** Notice of the concours « Techniciens des finances 3e grade », exam on 27 December 2026 */
/** Ministry of Industry & Commerce: 5 concours on 21 March 2027 (arrêté on emploi-public.ma) */
const IND = (posts: number, tech = false) => `مباراة 21 مارس 2027 · ${posts === 1 ? "منصب واحد" : posts === 2 ? "منصبان" : `${posts} ${posts <= 10 ? "مناصب" : "منصبا"}`} · اختبار كتابي ${tech ? "في التخصص (3 ساعات، المعامل 3)" : "سؤال عام أو QCM (3 ساعات، المعامل 4)"} · 12/20 على الأقل للشفوي`;
/** Ministry of Housing & Urban planning: concours on 3 January 2027 */
const HAB = (posts: number, n: number) => `مباراة 3 يناير 2027 · ${posts} منصبا موزعة على ${n} تخصصات · تحقق من الإعلان الرسمي لتفاصيل الاختبار`;
/** Foreign affairs: 2026 session (40 secrétaires, 25 conseillers) */
const MAE = (posts: number) => `آخر دورة: ${posts} منصبا (2026) · تحرير موضوع عام أو ترجمة (ساعتان) ثم اختبار في التخصص · لغتان أجنبيتان على الأقل`;
/** Health: recurring concours; specialties of the latest notices */
const SANTE = (what: string) => `${what} · 12/20 على الأقل في الكتابي للمرور إلى الشفوي · تحقق من الإعلان الرسمي`;
const FIN_ING = (posts: number) => `آخر مباراة: 20 شتنبر 2026 · ${posts} منصبا · اختبار كتابي QCM أو سؤال عام (3 ساعات، المعامل 2) · شفوي و/أو تطبيقي 15–30 د (المعامل 2) · 12/20 على الأقل للشفوي`;
const SANTE_T4 = (posts: number) => `مباراة 28 مارس 2027 · ${posts} منصبا · اختبار في التخصص (3 ساعات، المعامل 3) · اختبار عام: تلخيص نص والتعليق عليه وترجمة الملخص (3 ساعات، المعامل 2) · شفوي 15 د على الأقل (المعامل 2) · 12/20 على الأقل للشفوي · التسجيل قبل 12 مارس 2027`;
/** Teachers (CRMEF): written tests of the November 2026 session, without the general culture test of other ministries */
const E = (slug: string, grade: string, name: string, icon: string, description: string, exams: Ref<ExamDef>[], lessons: Ref<LessonDef>[], targets = ""): FiliereDef => ({ slug, grade, name, icon, description, targets, exams, lessons });
const EDU_PRIM = "آخر دورة: 28 نونبر 2026 · اختبار في المواد: العربية والفرنسية والرياضيات (ساعة لكل مادة، المعامل 6) والعلوم (المعامل 2) · ديداكتيك المواد (45 دقيقة لكل مادة، المعامل 3) · علوم التربية (ساعة، المعامل 8) · ثم الشفوي وسنة تكوين بالمركز الجهوي";
const EDU_AMZ = "آخر دورة: 28 نونبر 2026 · الأمازيغية (المعامل 10) وديداكتيكها (المعامل 9) · العربية أو الفرنسية والرياضيات (المعامل 4) والعلوم (المعامل 2) · علوم التربية (ساعة، المعامل 8) · ثم الشفوي وسنة تكوين";
const EDU_SEC = "آخر دورة: 28 نونبر 2026 · اختبار في مادة التخصص (4 ساعات، المعامل 20) · ديداكتيك المادة (ساعتان، المعامل 12) · علوم التربية (ساعتان، المعامل 8) · ثم الشفوي وسنة تكوين بالمركز الجهوي";
/** Ministry of Justice: court registry concours, written test on 31 January 2027 */
const JUS = (grade: string, posts: number) => `${grade} · مباراة 31 يناير 2027 · ${posts} منصبا · اختبار كتابي (ساعة ونصف، المعامل 5) حول منظومة العدالة ومهام الدرجة أو التخصص · شفوي أو تطبيقي (المعامل 3)`;
const JUS_CORE = [jusSystemeJustice, jusMahamGreffe, predJusActu2027];
const JUS_LESSONS = [lessonMethodeJustice, lessonPredJus2027, lessonGreffe, lessonOrg3815, lessonTablighTanfidh, lessonJusticeNumerique];
const FIN_INSP = "مباراة 31 يناير 2027 · 25 منصبا · اختبار كتابي من جزأين (5 ساعات، المعامل 4): موضوع اقتصادي أو مالي أو اجتماعي بالعربية، وموضوع في المالية العمومية بالفرنسية أو الإنجليزية أو الإسبانية · شفوي: عرض 20 دقيقة حول المؤسسات والسياسات العمومية (المعامل 4)";
const FIN_T3 = (posts: number) => `مباراة 27 دجنبر 2026 · ${posts} منصبا · اختبار كتابي QCM (ساعتان، المعامل 2) · 12/20 على الأقل للشفوي`;

export const MINISTRIES: MinistryDef[] = [
  {
    slug: "finances",
    name: "وزارة الاقتصاد والمالية",
    shortName: "المالية",
    icon: "landmark",
    description: "مباريات المتصرفين والتقنيين والمهندسين، والمصالح التابعة: الخزينة العامة، الضرائب، الجمارك.",
    posts: "متصرف، تقني، مهندس دولة",
    filieres: [
      S("fin-adm3-eco", "adm3", "الاقتصاد والتدبير", "chart", "الاقتصاد العام، المحاسبة، التدبير الاستراتيجي.", [ecoGenerale, "tasyir-0", "tasyir-1"], [lessonEco, "tasyir-0", "tasyir-1"]),
      S("fin-insp", "insp-fin", "المفتشية العامة للمالية", "shield", "منهجية المقال في 5 ساعات، المالية العمومية بالفرنسية، أجهزة الرقابة، الاقتصاد والسياسات العمومية، والتحضير للشفوي.", [igfFinPub, igfControleAr, predIgf2027, financesPubliques, "tasyir-2", fiscalite, ecoGenerale], [lessonIgfPresentation, lessonIgfMethode, lessonIgfFinPub, lessonIgfSujets, lessonIgfOral, lessonFinances, lessonFisc, lessonEco, "tasyir-2"], FIN_INSP),
      S("fin-adm3-finpub", "adm3", "المالية العامة والجبايات", "calc", "قانون المالية، الميزانية، النظام الجبائي.", ["tasyir-2", fiscalite], ["tasyir-2", lessonFisc]),
      S("fin-tech3-compta", "tech3", "تدبير المقاولات - المالية - المحاسبة", "calc", "المحاسبة العامة، الجبايات (IS، IR، TVA)، التحليل المالي، الاقتصاد وقانون الأعمال. لحاملي دبلوم تقني متخصص في المحاسبة والمالية أو محاسبة الشركات أو المحاسبة والضرائب أو المحاسبة والتسيير.", [realFinT3Compta, realChuCompta, realFinT3Culture, finComptaGenerale, finFiscalite, finEcoGestion, finCultureEco, "tasyir-0", "tasyir-2"], [lessonFinCompta, "tasyir-0", "tasyir-2"], FIN_T3(320)),
      S("fin-tech3-info", "tech3", "تنمية المعلوميات", "code", "SQL المتقدم، Merise، الخوارزميات، Java، الويب. على نمط مباراة الخزينة العامة 2014.", [realFinT3Info, realFinT3Culture, finDevInfo, tsInfoMerise, finCultureEco, "info-0", "info-1"], ["info-1", "info-0"], FIN_T3(21)),
      S("fin-tech3-res", "tech3", "شبكات المعلوميات والاتصالات", "code", "العنونة IP والشبكات الفرعية، OSI وTCP/IP، العتاد، الأمن المعلوماتي.", [realFinT3Reseaux, finReseaux, tsReseaux, realFinT3Culture, finCultureEco, "info-2"], ["info-2"], FIN_T3(26)),
      S("fin-tech3-topo", "tech3", "الطبوغرافيا", "map", "الأجهزة، التسوية، الزوايا والمقاييس، الرفع والتوقيع. لحاملي دبلوم الطبوغرافيا أو الهندسة الطبوغرافية.", [finTopo, realFinT3Culture, finCultureEco], [lessonFinTopo], FIN_T3(12)),
      S("fin-tech3-gc", "tech3", "الهندسة المدنية والبناء", "cog", "الميترية، الخرسانة، قراءة التصاميم، تتبع الأوراش.", [tsBatiment, genieCivil, realFinT3Culture, finCultureEco], [lessonGC], FIN_T3(5)),
      S("fin-tech3-sec", "tech3", "سكرتارية الإدارة", "briefcase", "المراسلات الإدارية، الأرشيف، تنظيم المكتب، المكتبيات.", [finSecretariat, realFinT3Culture, finCultureEco], [lessonFinSecretariat], FIN_T3(59)),
      S("fin-ing-info", "ing", "هندسة البرمجيات والتطوير", "code", "هندسة البرمجيات، الخوارزميات، قواعد المعطيات المتقدمة، تطوير الويب.", [finIngDev, ingSI, devWeb, finIngPolPub, "info-1"], [lessonWeb, "info-1"], FIN_ING(20)),
      S("fin-ing-eco", "ing", "الاقتصاد والإحصاء", "chart", "الإحصاء والاحتمالات، الاقتصاد القياسي، الرياضيات المالية والأكتوارية، البحث العملياتي.", [finIngStat, finIngEcoQuant, finIngPolPub], [lessonFinIngEcoStat, lessonEco], FIN_ING(38)),
      S("fin-ing-gc", "ing", "الهندسة المدنية", "cog", "الخرسانة المسلحة، البنيات والهيدروليك، الطبوغرافيا، تتبع الأوراش والصفقات.", [ingStructures, genieCivil, finIngPolPub], [lessonGC], FIN_ING(5)),
      S("fin-ing-res", "ing", "الشبكات وإدارة النظم", "code", "العنونة والتوجيه، VLAN، أنظمة Linux وWindows، الافتراضية والسحابة، استمرارية الخدمة.", [finIngReseaux, finReseaux, finIngPolPub, "info-2"], [lessonFinIngSys, "info-2"], FIN_ING(15)),
      S("fin-ing-secu", "ing", "الأمن المعلوماتي", "shield", "أمن نظم المعلومات، التشفير، القانون 05.20، ISO 27001، أمن التطبيقات.", [finIngSecu, ingCyberIA, finIngPolPub], [lessonCyber, lessonFinIngSys], FIN_ING(16)),
      S("fin-ing-data", "ing", "النظم التقريرية وعلوم البيانات", "chart", "مستودعات البيانات وETL، ذكاء الأعمال، تعلم الآلة، البيانات الضخمة.", [finIngData, finIngStat, finIngPolPub], [lessonFinIngData, lessonFinIngEcoStat], FIN_ING(9)),
    ],
  },
  {
    slug: "interieur",
    name: "وزارة الداخلية",
    shortName: "الداخلية",
    icon: "shield",
    description: "مباريات المتصرفين والمهندسين والتقنيين بالإدارة المركزية والمصالح الترابية.",
    posts: "متصرف من الدرجة الثانية، مهندس دولة، تقني",
    filieres: [
      S("int-adm2-droit", "adm2", "القانون العام والعلوم الإدارية", "scale", "التنظيم الترابي، القانون الدستوري، القانون الإداري.", ["qanun-2", "qanun-0", "qanun-1", contentieuxAdmin, fonctionPublique, financesPubliques, libertesPubliques], ["qanun-2", "qanun-0", "qanun-1", lessonContentieux, lessonFonctionPublique, lessonFinances, lessonLibertes, lessonMethodeJuridique]),
      S("int-tech3-bat", "tech3", "البناء والهندسة المدنية", "cog", "الميترية، قراءة التصاميم، الورش، الخرسانة.", [tsBatiment, genieCivil], [lessonGC]),
      S("int-tech3-res", "tech3", "الشبكات والأنظمة المعلوماتية", "code", "OSI، TCP/IP، العتاد، الشبكات المحلية.", [tsReseaux, "info-2", tsInfoMerise], ["info-2"]),
      S("int-tech2-gc", "tech2", "الهندسة المدنية", "cog", "الخرسانة المسلحة، الطبوغرافيا، مقاومة المواد.", [genieCivil, "ing-1", tsBatiment], [lessonGC, "ing-1"]),
      S("int-tech1-gc", "tech1", "الهندسة المدنية", "cog", "مقاومة المواد، الهياكل، الهيدروليك.", ["ing-1", ingStructures, genieCivil], ["ing-1", lessonGC]),
      S("int-ing-gc", "ing", "الهندسة المدنية", "cog", "حساب الهياكل، الهيدروليك، الرياضيات.", [ingStructures, "ing-1", "ing-0"], [lessonGC, "ing-1", "ing-0"]),
      S("int-ing-dev", "ing", "التطوير المعلوماتي", "code", "تطوير الويب، هندسة البرمجيات، قواعد المعطيات.", [devWeb, ingSI, "info-1"], [lessonWeb, "info-1", "info-0"]),
      S("int-ing-biomed", "ing", "الهندسة البيوطبية (Génie biomédical)", "health", "التجهيزات الطبية، التصوير الطبي والوقاية من الإشعاعات، الصيانة البيوطبية والمعايير.", [intBiomedInstrum, intBiomedImagerie, intBiomedMaint, santeBiomed, intAttributions], [lessonIntBiomed],
        "آخر مباراة: 5 يوليوز 2026 · 7 مناصب · اختبار كتابي سؤال عام أو QCM (3 ساعات، المعامل 4) · شفوي و/أو تطبيقي (المعامل 3) · 12/20 على الأقل للشفوي"),
    ],
  },
  {
    slug: "justice",
    name: "وزارة العدل",
    shortName: "العدل",
    icon: "gavel",
    description: "مباريات هيئة كتابة الضبط: المنتدبون القضائيون والمحررون القضائيون.",
    posts: "منتدب قضائي، محرر قضائي",
    filieres: [
      S("jus-greffe-droit", "greffe", "القانون", "scale", "التنظيم القضائي، المساطر، القانون الدستوري والإداري.", [orgJudiciaire, "qanun-0", "qanun-1", procedureCivile, procedurePenale, droitObligations, codeFamille, droitPenal, fonctionPublique], [lessonJustice, "qanun-0", "qanun-1", lessonProcCivile, lessonProcPenale, lessonObligations, lessonFamille, lessonPenal, lessonDelais]),
      S("jus-greffe-info", "greffe", "المعلوميات والشبكات", "code", "الأنظمة والشبكات، قواعد المعطيات، الأمن.", [tsReseaux, "info-2", "info-1"], ["info-2", "info-1"]),
      S("jus-attache", "attache", "الملحقون القضائيون (القضاء العادي)", "scale", "منظومة العدالة، التنظيم القضائي، القانون المدني والجنائي ومدونة الأسرة والقانون التجاري.", [justiceQCM, predJusDroit2027, orgJudiciaire, "qanun-0", "qanun-1", droitObligations, droitPenal, procedurePenale, procedureCivile, codeFamille, droitCommercial, droitFoncier], [lessonJustice, "qanun-0", "qanun-1", lessonObligations, lessonPenal, lessonProcPenale, lessonProcCivile, lessonFamille, lessonCommercial, lessonFoncier, lessonMethodeJuridique, lessonDelais], "المجلس الأعلى للسلطة القضائية · مباراة 29 يناير 2027 · 300 منصب · اختبار انتقائي QCM (ساعتان) ثم 4 اختبارات كتابية"),
      S("jus-mont2-droit", "greffe", "منتدب قضائي د2 · العلوم القانونية", "scale", "منظومة العدالة ومهام كتابة الضبط، المسطرة المدنية والجنائية، الالتزامات والعقود، الأسرة، التجارة. لحاملي الماستر في العلوم القانونية.", [predJusDroit2027, ...JUS_CORE, orgJudiciaire, procedureCivile, procedurePenale, droitObligations, codeFamille, droitCommercial, droitPenal, fonctionPublique, "qanun-0"], [...JUS_LESSONS, lessonJustice, lessonProcCivile, lessonProcPenale, lessonDelais, lessonObligations, lessonFamille, lessonPenal, lessonCommercial, "qanun-0"], JUS("منتدب قضائي من الدرجة الثانية", 96)),
      S("jus-mont2-env", "greffe", "منتدب قضائي د2 · العلوم والتقنيات في مجال البيئة", "globe", "قانون البيئة بالمغرب، تقنيات الماء والنفايات والهواء، التقييم البيئي، ومنظومة العدالة. لحاملي الماستر في البيئة.", [jusEnvironnement, ...JUS_CORE, orgJudiciaire], [lessonMethodeJustice, lessonPredJus2027, lessonEnvDroit, lessonEnvTech, lessonGreffe, lessonOrg3815, lessonJusticeNumerique, lessonJustice], JUS("منتدب قضائي من الدرجة الثانية", 4)),
      S("jus-red3-gc", "greffe", "محرر قضائي د3 · الهندسة المدنية أو الأشغال الكبرى أو العمومية", "cog", "الخرسانة، مقاومة المواد، الميترية، تتبع الأوراش والصفقات العمومية، وصيانة بنايات المحاكم.", [genieCivil, gcRdmMarches, tsBatiment, ...JUS_CORE], [lessonMethodeJustice, lessonPredJus2027, lessonGC, lessonRdm, lessonMarchesPublics, lessonChantier, lessonGreffe, lessonOrg3815], JUS("محرر قضائي من الدرجة الثالثة", 20)),
      S("jus-red3-elec", "greffe", "محرر قضائي د3 · الهندسة الكهربائية", "cog", "الكهرباء التقنية، الآلات، التركيبات الكهربائية للبنايات، الحماية والصيانة والتيارات الضعيفة.", [jusElectricite, ...JUS_CORE], [lessonMethodeJustice, lessonPredJus2027, lessonElectricite, lessonInstallElec, lessonMarchesPublics, lessonGreffe, lessonOrg3815], JUS("محرر قضائي من الدرجة الثالثة", 10)),
      S("jus-red4-sec", "greffe", "محرر قضائي د4 · كتابة الإدارة أو المكتبيات أو مساعد إداري (التدبير)", "briefcase", "المراسلات والتحرير الإداري، الأرشيف، المكتبيات، أساسيات المحاسبة والتدبير، ومهام كتابة الضبط.", [realJus14062026, predJusBureau2027, ...JUS_CORE, finSecretariat, secBureautique, secArchivage, gesComptaCourante, gesGrh], [lessonMethodeJustice, lessonPredJus2027, lessonGreffe, lessonTablighTanfidh, lessonRedactionAdmin, lessonFinSecretariat, lessonBureautique, lessonClassement, lessonArchivage, lessonAccueilReunion, lessonComptaCourante, lessonGrh, lessonJusticeNumerique], JUS("محرر قضائي من الدرجة الرابعة", 40)),
      S("jus-red4-meca", "greffe", "محرر قضائي د4 · ميكانيك السيارات أو إصلاح الآليات أو مرشد تعليم السياقة", "wrench", "المحرك والفرامل والكهرباء والتشخيص، مدونة السير وتعليم السياقة، وتدبير حظيرة السيارات. يشترط التوفر على رخصة السياقة صنف « ب ».", [jusMecaConduite, indMecaAuto, ...JUS_CORE], [lessonMethodeJustice, lessonPredJus2027, lessonIndMeca, lessonCodeRoute, lessonGreffe, lessonOrg3815], JUS("محرر قضائي من الدرجة الرابعة", 50)),
      S("jus-tech3-info", "tech3", "المعلوميات", "code", "تقنيو الإعلاميات بالمحاكم: Merise، SQL، الشبكات.", [tsInfoMerise, tsReseaux], ["info-1", "info-2"]),
    ],
  },
  {
    slug: "industrie",
    name: "وزارة الصناعة والتجارة",
    shortName: "الصناعة",
    icon: "factory",
    description: "وزارة الصناعة والتجارة والاستثمار والإدماج الاقتصادي: مهندسون، متصرفون، تقنيون.",
    posts: "مهندس دولة، متصرف د2 ود3، تقني د3، مساعد تقني د2",
    filieres: [
      S("ind-ing-cyber", "ing", "الأمن السيبراني والذكاء الاصطناعي", "code", "مبادئ الأمن، التشفير، الهجمات، التعلم الآلي.", [ingCyberIA, ingSI, finReseaux, indMissions, predInd2027], [lessonCyber, lessonIndMinistere], IND(2)),
      S("ind-ing-indus", "ing", "الهندسة الصناعية واللوجستيك", "cog", "Lean، الجودة، تدبير المخزون، سلاسل الإمداد.", [ingIndusLog, adm2Audit, indMissions, predInd2027], [lessonIndMinistere], IND(9)),
      S("ind-ing-gc", "ing", "الهندسة المدنية", "cog", "حساب الهياكل، الخرسانة، الهيدروليك.", [ingStructures, genieCivil, "ing-1", indMissions, predInd2027], [lessonGC, "ing-1", lessonIndMinistere], IND(1)),
      S("ind-adm2-audit", "adm2", "التدقيق ومراقبة التسيير والتدبير المالي", "chart", "المراقبة الداخلية، عتبة المردودية، الانحرافات، التحليل المالي.", [adm2Audit, finComptaGenerale, finFiscalite, indMissions, predInd2027], [lessonAudit, lessonFinCompta, lessonIndMinistere], IND(6)),
      S("ind-adm2-droit", "adm2", "قانون الأعمال والتجارة الدولية", "scale", "الشركات، العقود، مدونة التجارة، الاقتصاد الدولي.", [droitAffaires, finEcoGestion, indMissions, predInd2027, droitCommercial, droitObligations], [lessonDroitAffaires, lessonIndMinistere, lessonCommercial, lessonObligations], IND(4)),
      S("ind-adm2-rh", "adm2", "التدبير الاستراتيجي للموارد البشرية", "landmark", "الوظيفة العمومية، التدبير التوقعي، التقييم، التكوين.", [adm2RH, finEcoGestion, indMissions, predInd2027], [lessonIndMinistere], IND(1)),
      S("ind-adm3-droit", "adm3", "القانون الخاص", "scale", "الالتزامات والعقود، القانون التجاري، الشركات.", [droitAffaires, "qanun-0", indMissions, predInd2027, droitObligations, droitCommercial], [lessonDroitAffaires, "qanun-0", lessonIndMinistere, lessonObligations, lessonCommercial], IND(2)),
      S("ind-tech3-res", "tech3", "تقنيات الشبكات المعلوماتية", "code", "العنونة IP، OSI وTCP/IP، العتاد، الأمن.", [finReseaux, tsReseaux, realFinT3Reseaux, "info-2", indMissions, predInd2027], ["info-2", lessonIndMinistere], IND(4, true)),
      S("ind-ing-agro", "ing", "الاقتصاد الزراعي وهندسة التنمية الاقتصادية والاجتماعية", "chart", "تحليل المشاريع (VAN، TRI)، السياسات الفلاحية، التنمية البشرية، سلاسل القيمة.", [indAgroEco, finEcoGestion, indMissions, predInd2027], [lessonIndMinistere], IND(1)),
      S("ind-adm2-metro", "adm2", "علم القياس والجودة والعلوم التحليلية", "factory", "التعيير، الارتيابات، ISO 9001 و17025، أدوات الجودة، التحاليل الكيميائية.", [indMetroQualite, adm2Audit, indMissions, predInd2027], [lessonIndMetro, lessonIndMinistere], IND(2)),
      S("ind-asst2-meca", "asst2", "ميكانيك السيارات أو مصلح مركبات", "wrench", "المحرك، الفرامل، الكهرباء، التشخيص والصيانة. يشترط التوفر على رخصة السياقة صنف « ب ».", [indMecaAuto, indMissions, predInd2027], [lessonIndMeca, lessonIndMinistere], IND(2, true)),
      S("ind-tech3-com", "tech3", "التجارة", "chart", "التقنيات التجارية، الهوامش، التسويق، حماية المستهلك.", [tech3Commerce, finEcoGestion, indMissions, predInd2027], [lessonIndMinistere], IND(1, true)),
    ],
  },
  {
    slug: "habitat",
    name: "وزارة إعداد التراب الوطني والتعمير والإسكان",
    shortName: "الإسكان والتعمير",
    icon: "building",
    description: "وزارة إعداد التراب الوطني والتعمير والإسكان وسياسة المدينة: تقنيون، متصرفون، مهندسون، مهندسون معماريون.",
    posts: "تقني د3، متصرف د2، مهندس دولة",
    filieres: [
      S("hab-tech3-gc", "tech3", "التعمير والهندسة المدنية والرسم والميترية", "cog", "الميترية، الخرسانة، قراءة التصاميم، الطبوغرافيا.", [tsBatiment, genieCivil, finTopo], [lessonGC, lessonFinTopo], HAB(27, 6)),
      S("hab-tech3-gestion", "tech3", "تدبير المقاولات والمالية والمحاسبة", "calc", "المحاسبة العامة، الجبايات، التحليل المالي.", [finComptaGenerale, finFiscalite, finEcoGestion], [lessonFinCompta], HAB(27, 6)),
      S("hab-tech3-info", "tech3", "الشبكات والبرمجة المعلوماتية", "code", "الشبكات، SQL، Merise، الخوارزميات وJava.", [finReseaux, finDevInfo, tsInfoMerise], ["info-1", "info-2"], HAB(27, 6)),
      S("hab-tech3-sec", "tech3", "تقنيات سكرتارية الإدارة", "briefcase", "المراسلات، الأرشيف، تنظيم المكتب.", [finSecretariat], [lessonFinSecretariat], HAB(27, 6)),
      S("hab-adm2-droit", "adm2", "قانون العقود والأعمال والجبايات", "scale", "العقود والعقار، الشركات، النظام الجبائي.", [droitAffaires, fiscalite, finFiscalite, droitFoncier, droitObligations, droitCommercial], [lessonDroitAffaires, lessonFisc, lessonFoncier, lessonObligations, lessonCommercial], HAB(10, 6)),
      S("hab-adm2-compta", "adm2", "الهندسة المحاسبية والمالية", "chart", "التدقيق، مراقبة التسيير، المحاسبة والتحليل المالي.", [adm2Audit, finComptaGenerale], [lessonAudit, lessonFinCompta], HAB(10, 6)),
      S("hab-ing-sig", "ing", "نظم المعلومات الجغرافية والطبوغرافيا والإحصاء", "map", "SIG، الجيوماتيك، الإحصاء، الطبوغرافيا.", [ingSIGStats, finTopo], [lessonFinTopo], HAB(10, 5)),
      S("hab-ing-bat", "ing", "هندسة البنايات والقناطر والطرق", "cog", "حساب الهياكل، الخرسانة، الهيدروليك.", [ingStructures, genieCivil], [lessonGC], HAB(10, 5)),
      S("hab-ing-si", "ing", "نظم المعلومات وقواعد البيانات", "code", "هندسة البرمجيات، قواعد المعطيات، الويب.", [ingSI, devWeb, finDevInfo], [lessonWeb], HAB(10, 5)),
    ],
  },
  {
    slug: "affaires-etrangeres",
    name: "وزارة الشؤون الخارجية والتعاون الإفريقي والمغاربة المقيمين بالخارج",
    shortName: "الشؤون الخارجية",
    icon: "globe",
    description: "مباريات السلك الدبلوماسي والقنصلي: كتاب ومستشارو الشؤون الخارجية.",
    posts: "كاتب الشؤون الخارجية، مستشار الشؤون الخارجية",
    filieres: [
      S("mae-cons-ri", "consae", "العلاقات الدولية والقانون الدولي", "globe", "الأمم المتحدة، اتفاقيات فيينا، المعاهدات، الدبلوماسية المغربية.", [maeDroitIntl, maeDiplo], [lessonMAE], MAE(25)),
      S("mae-cons-eco", "consae", "الاقتصاد الدولي والدبلوماسية الاقتصادية", "chart", "التجارة الدولية، ميزان الأداءات، الاستثمار، الاتفاقيات التجارية.", [maeEcoIntl, maeDiplo, finEcoGestion], [lessonMAE], MAE(25)),
      S("mae-sec-ri", "secae", "العلاقات الدولية والعلوم السياسية", "globe", "التنظيم الدولي، القانون الدبلوماسي والقنصلي، القضايا الدولية.", [maeDiplo, maeDroitIntl], [lessonMAE], MAE(40)),
      S("mae-sec-droit", "secae", "القانون العام والقانون الدولي", "scale", "القانون الدستوري والإداري، القانون الدولي العام.", [maeDroitIntl, "qanun-0", "qanun-1", libertesPubliques, contentieuxAdmin], [lessonMAE, "qanun-0", lessonLibertes, lessonContentieux], MAE(40)),
    ],
  },
  {
    slug: "sante",
    name: "وزارة الصحة والحماية الاجتماعية",
    shortName: "الصحة",
    icon: "health",
    description: "المباريات الإدارية والتقنية: تقنيون، متصرفون، مهندسون (دون مباريات الأطباء والممرضين).",
    posts: "تقني د3، متصرف د2 ود3، مهندس دولة",
    filieres: [
      S("sante-tech4-compta", "tech4", "المحاسبة", "calc", "المحاسبة العامة: العمليات الجارية، الأداءات، الأجور، الاهتلاكات والجرد.", [t4Compta, realChuCompta, t4Synthese, santeSysteme], [lessonFinCompta, lessonT4Synthese, lessonSante], SANTE_T4(30)),
      S("sante-tech4-gestinfo", "tech4", "التسيير المعلوماتي", "code", "المكتبيات (Excel، Word، Access)، قواعد المعطيات وSQL، برانم التدبير، الشبكات والأمن.", [t4GestInfo, tsInfoMerise, t4Synthese, santeSysteme], ["info-1", lessonT4Synthese, lessonSante], SANTE_T4(30)),
      S("sante-tech4-tp", "tech4", "الأشغال العمومية", "building", "الطرق، الحفريات، الخرسانة، الطبوغرافيا، المتري وتتبع الأوراش.", [t4TP, genieCivil, t4Synthese, santeSysteme], [lessonT4Synthese, lessonSante], SANTE_T4(5)),
      S("sante-tech4-mkt", "tech4", "التسويق", "chart", "المزيج التسويقي، دراسات السوق، التواصل والتسويق الاجتماعي في الصحة.", [t4Marketing, t4Synthese, santeSysteme], [lessonT4Marketing, lessonT4Synthese, lessonSante], SANTE_T4(5)),
      S("sante-tech3-compta", "tech3", "المالية والمحاسبة", "calc", "المحاسبة العامة، الجبايات، والمنظومة الصحية.", [finComptaGenerale, finFiscalite, santeSysteme], [lessonFinCompta, lessonSante], SANTE("تقني من الدرجة الثالثة")),
      S("sante-tech3-info", "tech3", "المعلوميات", "code", "الشبكات، قواعد المعطيات، البرمجة.", [finReseaux, finDevInfo, tsInfoMerise], ["info-1", "info-2"], SANTE("تقني من الدرجة الثالثة")),
      S("sante-tech3-sec", "tech3", "كتابة الإدارة", "briefcase", "المراسلات، الأرشيف، تنظيم المكتب، والمنظومة الصحية.", [finSecretariat, santeSysteme], [lessonFinSecretariat, lessonSante], SANTE("تقني من الدرجة الثالثة")),
      S("sante-adm2-gestion", "adm2", "تدبير المؤسسات الصحية والاقتصاد الصحي", "chart", "مؤشرات المستشفى، التمويل، الجودة، مراقبة التسيير.", [santeManagement, santeSysteme, adm2Audit], [lessonSante, lessonAudit], SANTE("متصرف من الدرجة الثانية")),
      S("sante-adm2-rh", "adm2", "تدبير الموارد البشرية", "landmark", "الوظيفة العمومية، التدبير التوقعي، التكوين، والمنظومة الصحية.", [adm2RH, santeSysteme], [lessonSante], SANTE("متصرف من الدرجة الثانية")),
      S("sante-adm3", "adm3", "الاقتصاد والتدبير والقانون", "landmark", "المنظومة الصحية والحماية الاجتماعية، الاقتصاد والمالية العامة.", [santeSysteme, realChuCompta, finCultureEco, "qanun-0", fonctionPublique, financesPubliques], [lessonSante, lessonFisc, lessonFonctionPublique, lessonFinances], SANTE("متصرف من الدرجة الثالثة")),
      S("sante-ing-biomed", "ing", "الهندسة البيوطبية", "cog", "التصوير الطبي، صيانة التجهيزات، التعقيم، الوقاية من الإشعاع.", [santeBiomed, ingIndusLog], [], SANTE("مهندس دولة")),
      S("sante-ing-si", "ing", "نظم المعلومات", "code", "هندسة البرمجيات، الأمن السيبراني، قواعد المعطيات.", [ingSI, ingCyberIA, finDevInfo], [lessonCyber, lessonWeb], SANTE("مهندس دولة")),
    ],
  },
  {
    slug: "education",
    name: "وزارة التربية الوطنية والتعليم الأولي والرياضة",
    shortName: "التعليم",
    icon: "school",
    description: "مباريات ولوج سلك تأهيل أطر التدريس بالمراكز الجهوية لمهن التربية والتكوين (CRMEF): الابتدائي، الثانوي الإعدادي والثانوي التأهيلي.",
    posts: "أستاذ التعليم الابتدائي، أستاذ الثانوي الإعدادي، أستاذ الثانوي التأهيلي",
    filieres: [
      E("edu-prim-bil", "prof-prim", "التخصص المزدوج (عربية–فرنسية)", "school", "العربية، الفرنسية، الرياضيات، النشاط العلمي، مع ديداكتيك كل مادة وعلوم التربية.", [primMaths, primArabe, primFrancais, primSciences, eduDidactique, eduSciences, eduSysteme], [lessonEduOrg, ...[lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme]], EDU_PRIM),
      E("edu-prim-amz", "prof-prim", "اللغة الأمازيغية", "lang", "الأمازيغية وتيفيناغ وديداكتيكها، مع الرياضيات والعلوم وعلوم التربية.", [amazighExam, primMaths, primSciences, primArabe, eduDidactique, eduSciences, eduSysteme], [lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme], EDU_AMZ),
      E("edu-col-maths", "prof-col", "الرياضيات", "calc", "الجبر، الهندسة، الدوال والإحصاء، وديداكتيك الرياضيات.", [secMaths, eduDidactique, eduSciences, eduSysteme], [lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme], EDU_SEC),
      E("edu-col-pc", "prof-col", "الفيزياء والكيمياء", "cog", "الميكانيك، الكهرباء، الكيمياء، والنهج التجريبي.", [secPC, eduDidactique, eduSciences, eduSysteme], [lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme], EDU_SEC),
      E("edu-col-svt", "prof-col", "علوم الحياة والأرض", "health", "البيولوجيا، الجيولوجيا، المناعة والوراثة، والنهج العلمي.", [secSVT, eduDidactique, eduSciences, eduSysteme], [lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme], EDU_SEC),
      E("edu-col-ar", "prof-col", "اللغة العربية", "book", "النحو والصرف والبلاغة، الأدب العربي، وديداكتيك النصوص.", [secArabe, eduDidactique, eduSciences, eduSysteme], [lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme], EDU_SEC),
      E("edu-col-fr", "prof-col", "اللغة الفرنسية", "lang", "Langue, littérature, œuvres au programme et didactique du FLE.", [secFrancais, eduDidactique, eduSciences, eduSysteme], [lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme], EDU_SEC),
      E("edu-col-en", "prof-col", "اللغة الإنجليزية", "lang", "Grammar, skills, TEFL methods (CLT, PPP, TBLT).", [secAnglais, eduDidactique, eduSciences, eduSysteme], [lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme], EDU_SEC),
      E("edu-col-hg", "prof-col", "الاجتماعيات", "globe", "تاريخ المغرب والعالم، الجغرافيا، ودراسة الوثيقة.", [secHistGeo, eduDidactique, eduSciences, eduSysteme], [lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme], EDU_SEC),
      E("edu-col-islam", "prof-col", "التربية الإسلامية", "book", "المداخل الخمسة، الفقه المالكي، الحديث والسيرة.", [secIslamique, eduDidactique, eduSciences, eduSysteme], [lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme], EDU_SEC),
      E("edu-col-eps", "prof-col", "التربية البدنية والرياضية", "chart", "الصفات البدنية، الرياضات الجماعية والفردية، ديداكتيك الحصة.", [secEPS, eduDidactique, eduSciences, eduSysteme], [lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme], EDU_SEC),
      E("edu-lyc-maths", "prof-lyc", "الرياضيات", "calc", "الجبر، الهندسة، الدوال والإحصاء، وديداكتيك الرياضيات.", [secMaths, eduDidactique, eduSciences, eduSysteme], [lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme], EDU_SEC),
      E("edu-lyc-pc", "prof-lyc", "الفيزياء والكيمياء", "cog", "الميكانيك، الكهرباء، الكيمياء، والنهج التجريبي.", [secPC, eduDidactique, eduSciences, eduSysteme], [lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme], EDU_SEC),
      E("edu-lyc-svt", "prof-lyc", "علوم الحياة والأرض", "health", "البيولوجيا، الجيولوجيا، المناعة والوراثة، والنهج العلمي.", [secSVT, eduDidactique, eduSciences, eduSysteme], [lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme], EDU_SEC),
      E("edu-lyc-ar", "prof-lyc", "اللغة العربية", "book", "النحو والصرف والبلاغة، الأدب العربي، وديداكتيك النصوص.", [secArabe, eduDidactique, eduSciences, eduSysteme], [lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme], EDU_SEC),
      E("edu-lyc-fr", "prof-lyc", "اللغة الفرنسية", "lang", "Langue, littérature, œuvres au programme et didactique du FLE.", [secFrancais, eduDidactique, eduSciences, eduSysteme], [lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme], EDU_SEC),
      E("edu-lyc-en", "prof-lyc", "اللغة الإنجليزية", "lang", "Grammar, skills, TEFL methods (CLT, PPP, TBLT).", [secAnglais, eduDidactique, eduSciences, eduSysteme], [lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme], EDU_SEC),
      E("edu-lyc-hg", "prof-lyc", "الاجتماعيات", "globe", "تاريخ المغرب والعالم، الجغرافيا، ودراسة الوثيقة.", [secHistGeo, eduDidactique, eduSciences, eduSysteme], [lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme], EDU_SEC),
      E("edu-lyc-islam", "prof-lyc", "التربية الإسلامية", "book", "المداخل الخمسة، الفقه المالكي، الحديث والسيرة.", [secIslamique, eduDidactique, eduSciences, eduSysteme], [lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme], EDU_SEC),
      E("edu-lyc-philo", "prof-lyc", "الفلسفة", "scale", "مجزوءات الفلسفة، الكتابة الإنشائية، الأشكلة والمفهمة والحجاج.", [secPhilo, eduDidactique, eduSciences, eduSysteme], [lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme], EDU_SEC),
      E("edu-lyc-info", "prof-lyc", "المعلوميات", "code", "الخوارزميات، البرمجة بـ Python، قواعد البيانات والشبكات.", [secInfo, eduDidactique, eduSciences, eduSysteme], [lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme], EDU_SEC),
      E("edu-lyc-eps", "prof-lyc", "التربية البدنية والرياضية", "chart", "الصفات البدنية، الرياضات الجماعية والفردية، ديداكتيك الحصة.", [secEPS, eduDidactique, eduSciences, eduSysteme], [lessonEduMethode, lessonEduSciences, lessonEduDidactique, lessonEduReforme], EDU_SEC),
    ],
  },
];
