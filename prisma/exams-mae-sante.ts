/**
 * Ministry of Foreign Affairs (secrétaires and conseillers des affaires étrangères) and
 * Ministry of Health and Social Protection. Original questions on the usual exam programme.
 */
import type { ExamDef, LessonDef } from "./content";

/* ───────────── Affaires étrangères ───────────── */

export const maeDroitIntl: ExamDef = {
  title: "Relations internationales et droit international public",
  lang: "fr",
  durationMin: 20,
  questions: [
    { text: "La Convention de Vienne sur les relations diplomatiques date de :", options: ["1945", "1961", "1963", "1969"], answer: 1, explanation: "1961. Celle sur les relations consulaires date de 1963, celle sur le droit des traités de 1969." },
    { text: "L'agrément, en droit diplomatique, est :", options: ["la lettre de rappel d'un ambassadeur", "l'accord de l'État accréditaire sur la personne proposée comme chef de mission", "un traité commercial", "le visa diplomatique"], answer: 1, explanation: "Article 4 de la Convention de Vienne de 1961 : l'État accréditaire n'a pas à motiver un refus." },
    { text: "Un État peut déclarer un diplomate persona non grata :", options: ["seulement après un jugement", "à tout moment et sans avoir à motiver sa décision", "uniquement en temps de guerre", "avec l'accord de l'ONU"], answer: 1, explanation: "Article 9 de la Convention de Vienne de 1961." },
    { text: "Les locaux d'une mission diplomatique sont :", options: ["un territoire de l'État accréditant", "inviolables : les agents de l'État accréditaire ne peuvent y pénétrer sans le consentement du chef de mission", "soumis aux perquisitions ordinaires", "propriété de l'ONU"], answer: 1, explanation: "Article 22. L'inviolabilité ne fait pas des locaux un territoire étranger." },
    { text: "Le Conseil de sécurité des Nations unies compte :", options: ["5 membres", "10 membres", "15 membres dont 5 permanents", "193 membres"], answer: 2, explanation: "Les 10 membres non permanents sont élus pour 2 ans par l'Assemblée générale." },
    { text: "La Charte des Nations unies a été signée en 1945 à :", options: ["Genève", "New York", "San Francisco", "Paris"], answer: 2, explanation: "Le 26 juin 1945 ; elle est entrée en vigueur le 24 octobre 1945." },
    { text: "Le Maroc est devenu membre de l'ONU en :", options: ["1945", "1956", "1960", "1975"], answer: 1, explanation: "Le 12 novembre 1956, quelques mois après l'indépendance." },
    { text: "Le Maroc a réintégré l'Union africaine en :", options: ["2007", "2011", "2017", "2020"], answer: 2, explanation: "En janvier 2017, lors du 28e sommet à Addis-Abeba." },
    { text: "Selon la Constitution de 2011, les traités sont signés et ratifiés par :", options: ["le Chef du gouvernement", "le Roi", "le ministre des Affaires étrangères", "le Parlement"], answer: 1, explanation: "Article 55. Certains traités (paix, union, frontières, commerce, finances publiques...) ne peuvent être ratifiés qu'après approbation par une loi." },
    { text: "Le principe « pacta sunt servanda » signifie :", options: ["les traités ne lient que les grandes puissances", "tout traité en vigueur lie les parties et doit être exécuté de bonne foi", "un traité peut être dénoncé à tout moment", "les traités priment la Constitution"], answer: 1, explanation: "Article 26 de la Convention de Vienne de 1969." },
    { text: "La Cour internationale de justice siège à :", options: ["Genève", "La Haye", "Strasbourg", "Bruxelles"], answer: 1, explanation: "Organe judiciaire principal de l'ONU, composé de 15 juges." },
    { text: "L'Union du Maghreb arabe a été créée en 1989 par le traité de :", options: ["Rabat", "Marrakech", "Tunis", "Alger"], answer: 1, explanation: "Elle réunit le Maroc, l'Algérie, la Tunisie, la Libye et la Mauritanie." },
    { text: "L'Organisation de la coopération islamique a été fondée en 1969 à la suite du sommet de :", options: ["Rabat", "Le Caire", "Riyad", "Istanbul"], answer: 0, explanation: "Le Comité Al-Qods, issu de l'OCI, est présidé par le Roi du Maroc." },
    { text: "Le plan d'autonomie pour le Sahara a été présenté par le Maroc aux Nations unies en :", options: ["1991", "2000", "2007", "2015"], answer: 2, explanation: "En avril 2007 ; le Conseil de sécurité le qualifie de sérieux et crédible dans ses résolutions successives." },
    { text: "Les trois classes de chefs de mission selon l'article 14 de la Convention de 1961 sont :", options: ["ambassadeurs et nonces ; envoyés, ministres et internonces ; chargés d'affaires", "consuls, vice-consuls, agents consulaires", "attachés, secrétaires, conseillers", "délégués, observateurs, experts"], answer: 0, explanation: "La préséance au sein de chaque classe suit la date de prise de fonctions." },
    { text: "Le droit de veto au Conseil de sécurité appartient :", options: ["aux 15 membres", "aux 5 membres permanents : Chine, États-Unis, France, Royaume-Uni, Russie", "au Secrétaire général", "à l'Assemblée générale"], answer: 1, explanation: "Il s'applique aux questions de fond, pas aux questions de procédure." },
  ],
};

export const maeDiplo: ExamDef = {
  title: "الدبلوماسية المغربية والقضايا الدولية",
  lang: "ar",
  durationMin: 18,
  questions: [
    { text: "الاسم الحالي للوزارة المكلفة بالشؤون الخارجية هو:", options: ["وزارة الشؤون الخارجية والتعاون", "وزارة الشؤون الخارجية والتعاون الإفريقي والمغاربة المقيمين بالخارج", "وزارة الخارجية والجالية", "وزارة التعاون الدولي"], answer: 1, explanation: "تشمل اختصاصاتها التعاون الإفريقي وشؤون مغاربة العالم." },
    { text: "حسب تصدير الدستور، تؤكد المملكة تشبثها بالانتماء إلى:", options: ["الاتحاد الأوروبي", "الأمة العربية والإسلامية، وتقوية روابط الأخوة مع شعوب إفريقيا", "حلف الشمال الأطلسي", "مجموعة العشرين"], answer: 1, explanation: "يتضمن التصدير أيضا العمل على بناء الاتحاد المغاربي كخيار استراتيجي." },
    { text: "المبادرة الأطلسية التي أطلقها جلالة الملك سنة 2023 تهدف إلى:", options: ["إنشاء قاعدة عسكرية", "تمكين دول الساحل من الولوج إلى المحيط الأطلسي", "إنشاء عملة موحدة", "تنظيم كأس العالم"], answer: 1, explanation: "تهم دولا غير ساحلية مثل مالي والنيجر وبوركينا فاسو وتشاد." },
    { text: "مشروع أنبوب الغاز الذي يربط نيجيريا بالمغرب يمر عبر:", options: ["البحر الأبيض المتوسط", "الساحل الأطلسي لدول غرب إفريقيا", "الصحراء الكبرى نحو مصر", "البحر الأحمر"], answer: 1, explanation: "يهدف إلى ربط عدة دول بغرب إفريقيا وصولا إلى أوروبا." },
    { text: "حصل المغرب على الوضع المتقدم مع الاتحاد الأوروبي سنة:", options: ["1996", "2000", "2008", "2019"], answer: 2, explanation: "سنة 2008، بعد اتفاق الشراكة الموقع سنة 1996." },
    { text: "دخل اتفاق التبادل الحر بين المغرب والولايات المتحدة حيز التنفيذ سنة:", options: ["2000", "2006", "2012", "2016"], answer: 1, explanation: "وُقع سنة 2004 ودخل حيز التنفيذ في يناير 2006." },
    { text: "التمثيل القنصلي يهتم أساسا بـ:", options: ["المفاوضات السياسية بين الحكومات", "خدمة مواطني الدولة بالخارج كالحالة المدنية وجوازات السفر والتأشيرات", "قيادة الجيوش", "إبرام المعاهدات"], answer: 1, explanation: "تنظمه اتفاقية فيينا للعلاقات القنصلية لسنة 1963." },
    { text: "الحصانة القضائية الجنائية للمبعوث الدبلوماسي في الدولة المعتمد لديها:", options: ["منعدمة", "كاملة", "تقتصر على الجنح البسيطة", "تمنحها المحاكم حسب كل حالة"], answer: 1, explanation: "المادة 31 من اتفاقية فيينا 1961، ويمكن للدولة المعتمدة التنازل عنها صراحة." },
    { text: "الحقيبة الدبلوماسية:", options: ["يجوز فتحها عند الحدود", "لا يجوز فتحها ولا حجزها", "تخضع للرسوم الجمركية", "تفتش بحضور الشرطة"], answer: 1, explanation: "المادة 27 من اتفاقية فيينا 1961." },
    { text: "مقر منظمة الصحة العالمية ومجلس حقوق الإنسان الأممي هو:", options: ["نيويورك", "جنيف", "فيينا", "باريس"], answer: 1, explanation: "ويوجد مقر اليونسكو بباريس، والوكالة الدولية للطاقة الذرية بفيينا." },
    { text: "الأمين العام للأمم المتحدة يعين من طرف:", options: ["مجلس الأمن وحده", "الجمعية العامة بناء على توصية مجلس الأمن", "محكمة العدل الدولية", "الدول الدائمة العضوية بالتناوب"], answer: 1, explanation: "المادة 97 من ميثاق الأمم المتحدة." },
    { text: "شغل المغرب مقعدا غير دائم في مجلس الأمن آخر مرة خلال الفترة:", options: ["2000–2001", "2012–2013", "2016–2017", "2020–2021"], answer: 1, explanation: "وهي ثالث ولاية للمغرب بعد 1963–1964 و1992–1993." },
    { text: "الدبلوماسية الموازية تعني:", options: ["عمل السفارات فقط", "مساهمة البرلمان والأحزاب والمجتمع المدني والجماعات الترابية في الدفاع عن المصالح الخارجية", "الدبلوماسية السرية", "التجسس"], answer: 1, explanation: "تكمل الدبلوماسية الرسمية، خاصة في الدفاع عن القضية الوطنية." },
    { text: "رسالة اعتماد السفير يقدمها إلى:", options: ["وزير خارجية الدولة المستقبلة دائما", "رئيس الدولة المعتمد لديها", "الأمين العام للأمم المتحدة", "عميد السلك الدبلوماسي"], answer: 1, explanation: "يقدم نسخة منها لوزير الخارجية، ثم يسلم أوراق اعتماده لرئيس الدولة." },
  ],
};

export const maeEcoIntl: ExamDef = {
  title: "Économie internationale et diplomatie économique",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "L'Organisation mondiale du commerce a été créée par les accords signés en 1994 à :", options: ["Genève", "Marrakech", "Doha", "Bretton Woods"], answer: 1, explanation: "Accords de Marrakech (avril 1994) ; l'OMC existe depuis le 1er janvier 1995 et siège à Genève." },
    { text: "La théorie des avantages comparatifs est associée à :", options: ["Adam Smith", "David Ricardo", "Keynes", "Marx"], answer: 1, explanation: "Chaque pays gagne à se spécialiser là où son désavantage relatif est le plus faible. Adam Smith parlait d'avantages absolus." },
    { text: "Le FMI et la Banque mondiale sont issus des accords de :", options: ["Bretton Woods (1944)", "Marrakech (1994)", "Rome (1957)", "Maastricht (1992)"], answer: 0, explanation: "Le FMI veille à la stabilité monétaire, la Banque mondiale finance le développement." },
    { text: "La balance des paiements comprend notamment :", options: ["le budget de l'État", "le compte des transactions courantes et le compte financier", "les comptes des banques commerciales", "la dette des ménages"], answer: 1, explanation: "Les transferts des Marocains résidant à l'étranger figurent dans le compte des transactions courantes." },
    { text: "Les termes de l'échange mesurent :", options: ["le rapport entre l'indice des prix à l'exportation et l'indice des prix à l'importation", "le volume total du commerce", "le taux de change officiel", "le nombre d'accords commerciaux"], answer: 0, explanation: "Leur amélioration signifie qu'une même quantité d'exportations permet d'acheter plus d'importations." },
    { text: "Un investissement direct étranger (IDE) suppose généralement une participation d'au moins :", options: ["1 %", "10 % du capital", "50 %", "100 %"], answer: 1, explanation: "Seuil de 10 % retenu par le FMI et l'OCDE ; en dessous, on parle d'investissement de portefeuille." },
    { text: "La ZLECAf est :", options: ["une banque africaine", "la Zone de libre-échange continentale africaine", "un accord monétaire européen", "une organisation pétrolière"], answer: 1, explanation: "Lancée par l'Union africaine, elle vise un marché unique continental." },
    { text: "L'agence marocaine chargée de la promotion des investissements et des exportations est :", options: ["l'AMDIE", "l'ANAPEC", "l'ONEE", "l'OMPIC"], answer: 0, explanation: "Agence marocaine de développement des investissements et des exportations." },
    { text: "Une dévaluation de la monnaie nationale tend à :", options: ["renchérir les exportations", "rendre les exportations plus compétitives et les importations plus chères", "réduire l'inflation importée", "supprimer le déficit budgétaire"], answer: 1, explanation: "L'effet sur la balance commerciale dépend de l'élasticité des volumes (courbe en J)." },
    { text: "La diplomatie économique vise principalement à :", options: ["négocier des cessez-le-feu", "mettre l'action extérieure au service de l'attractivité, des exportations et des investissements", "délivrer des visas", "organiser des élections"], answer: 1, explanation: "Elle mobilise ambassades, agences de promotion et opérateurs privés." },
    { text: "Le protectionnisme désigne :", options: ["la suppression de toutes les barrières douanières", "les mesures qui limitent les importations pour protéger la production nationale", "la protection des données", "la politique de change fixe"], answer: 1, explanation: "Droits de douane, quotas, normes, subventions..." },
    { text: "Le G20 rassemble :", options: ["les 20 pays les plus peuplés", "les principales économies développées et émergentes ainsi que l'UE et l'UA", "les pays africains", "les membres permanents de l'ONU"], answer: 1, explanation: "L'Union africaine en est devenue membre permanent en 2023." },
  ],
};

export const lessonMAE: LessonDef = {
  title: "الدبلوماسية والقانون الدولي: ما يجب حفظه",
  lang: "ar",
  content: `# الاتفاقيات الأساسية
اتفاقية فيينا 1961: العلاقات الدبلوماسية
اتفاقية فيينا 1963: العلاقات القنصلية
اتفاقية فيينا 1969: قانون المعاهدات (المادة 26: العقد شريعة المتعاقدين)
ميثاق الأمم المتحدة: سان فرانسيسكو، 26 يونيو 1945
! أرقام مواد اتفاقية 1961 الأكثر طرحا: 4 (الموافقة)، 9 (شخص غير مرغوب فيه)، 14 (رتب رؤساء البعثات)، 22 (حرمة المقرات)، 27 (الحقيبة)، 31 (الحصانة القضائية).

# الأمم المتحدة
مجلس الأمن: 15 عضوا، منهم 5 دائمون لهم حق النقض
الأمين العام: تعينه الجمعية العامة بتوصية من مجلس الأمن
محكمة العدل الدولية: لاهاي، 15 قاضيا

# المغرب والعالم
عضوية الأمم المتحدة: 12 نونبر 1956
العودة إلى الاتحاد الإفريقي: يناير 2017
اتحاد المغرب العربي: مراكش 1989
الوضع المتقدم مع الاتحاد الأوروبي: 2008
مخطط الحكم الذاتي: أبريل 2007
! الفصل 55 من الدستور: يوقع الملك على المعاهدات ويصادق عليها.

# الاختبار الكتابي
تحرير موضوع عام أو ترجمة نص من العربية إلى لغة أجنبية (ساعتان)، ثم اختبار في التخصص.
! يشترط غالبا إتقان لغتين أجنبيتين على الأقل من بين الفرنسية والإنجليزية والإسبانية.`,
};

/* ───────────── Santé et protection sociale ───────────── */

export const santeSysteme: ExamDef = {
  title: "المنظومة الصحية والحماية الاجتماعية بالمغرب",
  lang: "ar",
  durationMin: 18,
  questions: [
    { text: "القانون الإطار المتعلق بالحماية الاجتماعية هو القانون رقم:", options: ["09.21", "06.22", "65.00", "34.09"], answer: 0, explanation: "القانون الإطار 09.21 (2021): تعميم التغطية الصحية الإجبارية، والتعويضات العائلية، وتوسيع التقاعد، والتعويض عن فقدان الشغل." },
    { text: "القانون الإطار المتعلق بالمنظومة الصحية الوطنية هو القانون رقم:", options: ["06.22", "09.21", "08.22", "131.13"], answer: 0, explanation: "القانون الإطار 06.22 (2022) لإصلاح المنظومة الصحية." },
    { text: "مدونة التغطية الصحية الأساسية صدرت بموجب القانون رقم:", options: ["65.00", "09.21", "17.99", "72.18"], answer: 0, explanation: "القانون 65.00 الذي أحدث التأمين الإجباري الأساسي عن المرض (AMO) ونظام المساعدة الطبية سابقا." },
    { text: "المجموعات الصحية الترابية أحدثت بموجب القانون رقم:", options: ["08.22", "07.22", "10.22", "11.22"], answer: 0, explanation: "القانون 08.22؛ وهي مؤسسات عمومية جهوية تدبر عرض العلاج على مستوى الجهة." },
    { text: "الهيئة العليا للصحة أحدثت بموجب القانون رقم:", options: ["07.22", "08.22", "10.22", "65.00"], answer: 0, explanation: "القانون 07.22؛ تتولى التأطير التقني للتأمين الإجباري عن المرض وتقييم جودة الخدمات." },
    { text: "الوكالة المغربية للأدوية والمنتجات الصحية أحدثت بموجب القانون رقم:", options: ["10.22", "11.22", "17.04", "07.22"], answer: 0, explanation: "القانون 10.22. أما القانون 11.22 فأحدث الوكالة المغربية للدم ومشتقاته، والقانون 17.04 هو مدونة الأدوية والصيدلة." },
    { text: "نظام «أمو تضامن» عوض ابتداء من دجنبر 2022 نظام:", options: ["التقاعد", "المساعدة الطبية (راميد)", "التعويضات العائلية", "التعاضديات"], answer: 1, explanation: "تتحمل الدولة اشتراكات الفئات غير القادرة على الأداء، ويدبره الصندوق الوطني للضمان الاجتماعي." },
    { text: "الهيئة المكلفة بضبط التأمين الإجباري الأساسي عن المرض كانت:", options: ["الصندوق الوطني للضمان الاجتماعي", "الوكالة الوطنية للتأمين الصحي", "بنك المغرب", "المندوبية السامية للتخطيط"], answer: 1, explanation: "الوكالة الوطنية للتأمين الصحي (ANAM)، وقد آلت مهامها في الضبط التقني إلى الهيئة العليا للصحة بموجب القانون 07.22." },
    { text: "برنامج الدعم الاجتماعي المباشر انطلق صرفه في:", options: ["دجنبر 2023", "يناير 2020", "يوليوز 2021", "مارس 2025"], answer: 0, explanation: "يعتمد على السجل الاجتماعي الموحد لاستهداف الأسر المستحقة." },
    { text: "الخريطة الصحية وعرض العلاج ينظمهما القانون رقم:", options: ["34.09", "65.00", "131.13", "28.07"], answer: 0, explanation: "القانون 34.09 المتعلق بالمنظومة الصحية وبعرض العلاجات، وقد عوضت جزءا كبيرا منه مقتضيات القانون الإطار 06.22." },
    { text: "مزاولة مهنة الطب ينظمها القانون رقم:", options: ["131.13", "17.04", "43.13", "65.00"], answer: 0, explanation: "القانون 131.13 المتعلق بمزاولة مهنة الطب. والقانون 43.13 يتعلق بمزاولة مهن التمريض." },
    { text: "مستوى العلاجات الذي يمثل أول اتصال للمواطن بالمنظومة الصحية هو:", options: ["المستشفيات الجامعية", "مؤسسات الرعاية الصحية الأولية (المراكز الصحية)", "المستشفيات الجهوية", "المصحات الخاصة فقط"], answer: 1, explanation: "يقوم مسار العلاجات على المرور بالطبيب العام أو المركز الصحي قبل المستشفى، إلا في الحالات المستعجلة." },
    { text: "مؤتمر ألما آتا لسنة 1978 كرس مفهوم:", options: ["الطب الخاص", "الرعاية الصحية الأولية", "التأمين الإجباري", "الطب عن بعد"], answer: 1, explanation: "إعلان ألما آتا لمنظمة الصحة العالمية واليونيسيف." },
    { text: "الحق في العلاج والعناية الصحية والحماية الاجتماعية مكرس في الدستور في الفصل:", options: ["31", "19", "27", "154"], answer: 0, explanation: "الفصل 31 يلزم الدولة والمؤسسات العمومية والجماعات الترابية بتعبئة الوسائل المتاحة لتيسير استفادة المواطنين من هذه الحقوق." },
    { text: "مؤشر «متوسط مدة الإقامة» في المستشفى يحسب كالتالي:", options: ["عدد الأسرة / عدد المرضى", "مجموع أيام الاستشفاء / عدد الدخول (أو الخروج)", "عدد الأطباء / السكان", "الميزانية / عدد الأسرة"], answer: 1, explanation: "يستعمل مع معدل شغل الأسرة لتقييم نشاط المستشفى." },
    { text: "منظمة الصحة العالمية تأسست سنة:", options: ["1945", "1948", "1956", "1978"], answer: 1, explanation: "في 7 أبريل 1948، وهو اليوم العالمي للصحة، ومقرها جنيف." },
  ],
};

export const santeManagement: ExamDef = {
  title: "Management des établissements de santé et économie de la santé",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "Le taux d'occupation des lits se calcule ainsi :", options: ["Admissions / Lits", "Journées d'hospitalisation réalisées / (Lits × 365) × 100", "Lits / Population × 1000", "Sorties / Décès"], answer: 1, explanation: "Exemple : 29 200 journées pour 100 lits → 29 200 / 36 500 = 80 %." },
    { text: "Un service de 40 lits a réalisé 11 680 journées dans l'année. Son taux d'occupation est de :", options: ["60 %", "70 %", "80 %", "90 %"], answer: 2, explanation: "11 680 / (40 × 365) = 11 680 / 14 600 = 80 %." },
    { text: "La durée moyenne de séjour (DMS) est égale à :", options: ["Journées d'hospitalisation / Nombre d'entrées", "Lits / Entrées", "Entrées / Journées", "Personnel / Lits"], answer: 0, explanation: "Une DMS en baisse, à qualité égale, indique une meilleure efficience." },
    { text: "Les hôpitaux publics marocains gérés en mode SEGMA bénéficient :", options: ["d'une autonomie de gestion financière avec des recettes propres", "d'une privatisation", "d'une gestion par les communes", "d'aucun budget"], answer: 0, explanation: "Services de l'État gérés de manière autonome ; les CHU sont, eux, des établissements publics." },
    { text: "La couverture sanitaire universelle (CSU), selon l'OMS, signifie :", options: ["la gratuité totale de tous les soins", "l'accès de tous aux services de santé nécessaires sans difficultés financières", "un seul hôpital par région", "l'assurance privée obligatoire"], answer: 1, explanation: "Elle combine l'accès aux services et la protection financière." },
    { text: "Le reste à charge désigne :", options: ["la part des dépenses de santé payée directement par le patient", "le budget restant du ministère", "les stocks de médicaments", "les dettes des hôpitaux"], answer: 0, explanation: "Sa réduction est un objectif central de la généralisation de l'AMO." },
    { text: "La transition épidémiologique correspond au passage :", options: ["des maladies chroniques aux maladies infectieuses", "d'une prédominance des maladies infectieuses à celle des maladies chroniques non transmissibles", "du privé au public", "de l'hôpital à la clinique"], answer: 1, explanation: "Diabète, maladies cardiovasculaires et cancers progressent avec le vieillissement et les modes de vie." },
    { text: "La gestion des stocks de la pharmacie hospitalière selon la méthode ABC consiste à :", options: ["classer les produits par ordre alphabétique", "concentrer le suivi sur les produits qui représentent la plus grande valeur de consommation", "commander tous les produits chaque jour", "supprimer le stock de sécurité"], answer: 1, explanation: "Classe A : peu de références mais l'essentiel de la valeur (principe de Pareto)." },
    { text: "Le tiers payant permet au patient :", options: ["de payer trois fois", "de ne pas avancer la part prise en charge par l'organisme d'assurance", "d'être soigné à l'étranger", "de choisir son assureur"], answer: 1, explanation: "L'assureur paie directement le prestataire de soins." },
    { text: "Un indicateur de résultat de santé publique est :", options: ["le nombre de lits", "le taux de mortalité infantile", "le budget du ministère", "le nombre de réunions"], answer: 1, explanation: "Les indicateurs de ressources (lits, personnel) mesurent les moyens, pas les résultats." },
    { text: "La démarche qualité à l'hôpital repose notamment sur :", options: ["l'accréditation et l'évaluation des pratiques", "la suppression des procédures", "l'augmentation des tarifs", "la réduction des effectifs"], answer: 0, explanation: "Elle s'appuie sur des référentiels, des audits et des indicateurs de qualité et de sécurité des soins." },
    { text: "Les dépenses de santé financées par les ménages, l'État et l'assurance maladie sont retracées dans :", options: ["les comptes nationaux de la santé", "le budget communal", "le bilan de la CNSS uniquement", "la balance commerciale"], answer: 0, explanation: "Ils permettent de suivre la structure de financement du système de santé." },
  ],
};

export const santeBiomed: ExamDef = {
  title: "Génie biomédical et maintenance hospitalière",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "L'IRM produit des images grâce :", options: ["aux rayons X", "à un champ magnétique intense et à des ondes radiofréquences", "aux ultrasons", "aux rayons gamma"], answer: 1, explanation: "Le scanner (TDM) utilise les rayons X ; l'échographie, les ultrasons ; la scintigraphie, des traceurs radioactifs." },
    { text: "L'échographie utilise :", options: ["des rayons X", "des ultrasons", "un champ magnétique", "des rayons infrarouges"], answer: 1, explanation: "Examen non irradiant, adapté au suivi de grossesse." },
    { text: "La maintenance préventive consiste à :", options: ["réparer après la panne", "intervenir selon un planning ou des critères avant la défaillance", "remplacer tout le parc chaque année", "attendre la fin de garantie"], answer: 1, explanation: "La maintenance corrective intervient après la panne." },
    { text: "Une GMAO est :", options: ["un appareil d'anesthésie", "un logiciel de gestion de maintenance assistée par ordinateur", "un gaz médical", "un protocole de stérilisation"], answer: 1, explanation: "Elle suit l'inventaire, les interventions, les pièces et les coûts du parc d'équipements." },
    { text: "La stérilisation à la vapeur d'eau en autoclave se fait couramment à :", options: ["60 °C pendant 1 heure", "134 °C pendant au moins 18 minutes", "200 °C pendant 5 secondes", "37 °C pendant 24 heures"], answer: 1, explanation: "Cycle de référence pour les dispositifs médicaux réutilisables thermorésistants." },
    { text: "L'unité de dose absorbée de rayonnements ionisants est :", options: ["le becquerel", "le gray", "le tesla", "le hertz"], answer: 1, explanation: "Le sievert mesure la dose efficace (effet biologique) ; le becquerel, l'activité d'une source." },
    { text: "Le défibrillateur délivre :", options: ["un choc électrique pour rétablir un rythme cardiaque normal", "de l'oxygène", "des ultrasons", "un anesthésique"], answer: 0, explanation: "Il est indiqué notamment en cas de fibrillation ventriculaire." },
    { text: "L'électrocardiogramme (ECG) enregistre :", options: ["l'activité électrique du cœur", "l'activité du cerveau", "la pression artérielle", "la glycémie"], answer: 0, explanation: "L'électroencéphalogramme (EEG) enregistre l'activité cérébrale." },
    { text: "La matériovigilance a pour objet :", options: ["la surveillance des incidents liés aux dispositifs médicaux", "le contrôle des prix des médicaments", "la gestion des ressources humaines", "la sécurité incendie"], answer: 0, explanation: "La pharmacovigilance concerne les médicaments, l'hémovigilance les produits sanguins." },
    { text: "La norme ISO 13485 concerne :", options: ["le management de la qualité des dispositifs médicaux", "l'environnement", "la sécurité de l'information", "l'alimentation"], answer: 0, explanation: "Elle s'applique aux fabricants et prestataires de dispositifs médicaux." },
    { text: "Le MTBF d'un équipement désigne :", options: ["le temps moyen entre deux pannes", "le coût moyen de réparation", "la durée de garantie", "le temps d'installation"], answer: 0, explanation: "Mean Time Between Failures ; le MTTR est le temps moyen de réparation. Disponibilité = MTBF / (MTBF + MTTR)." },
    { text: "Le dosimètre porté par le personnel de radiologie sert à :", options: ["mesurer la température", "mesurer la dose de rayonnement reçue", "mesurer la tension électrique", "contrôler l'oxygène"], answer: 1, explanation: "Il fait partie du suivi de radioprotection des travailleurs exposés." },
  ],
};

export const lessonSante: LessonDef = {
  title: "المنظومة الصحية والحماية الاجتماعية: النصوص والأرقام",
  lang: "ar",
  content: `# النصوص المرجعية
القانون 65.00: مدونة التغطية الصحية الأساسية (AMO)
القانون الإطار 09.21: الحماية الاجتماعية
القانون الإطار 06.22: المنظومة الصحية الوطنية
القانون 07.22: الهيئة العليا للصحة
القانون 08.22: المجموعات الصحية الترابية
القانون 10.22: الوكالة المغربية للأدوية والمنتجات الصحية
القانون 11.22: الوكالة المغربية للدم ومشتقاته
القانون 131.13: مزاولة مهنة الطب · القانون 17.04: مدونة الأدوية والصيدلة
! الفصل 31 من الدستور: الحق في العلاج والعناية الصحية والحماية الاجتماعية.

# أوراش الحماية الاجتماعية
تعميم التأمين الإجباري عن المرض: يشمل العمال غير الأجراء، و«أمو تضامن» منذ دجنبر 2022 بدل راميد
التعويضات العائلية: الدعم الاجتماعي المباشر منذ دجنبر 2023
توسيع الانخراط في أنظمة التقاعد، والتعويض عن فقدان الشغل
السجل الاجتماعي الموحد: القانون 72.18، أداة الاستهداف

# مؤشرات المستشفى
معدل شغل الأسرة: أيام الاستشفاء / (عدد الأسرة × 365)
متوسط مدة الإقامة: أيام الاستشفاء / عدد الدخول
! مثال: 40 سريرا و11 680 يوما ← 11 680 / 14 600 = 80%.`,
};
