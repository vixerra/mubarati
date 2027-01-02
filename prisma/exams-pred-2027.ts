/**
 * "Expected questions" for the Ministry of Justice concours of January 2027 (هيئة كتابة الضبط).
 * Built from what the past papers keep asking (the ministry's organisation, the greffe statute,
 * recent reforms, office software and mail handling for the 4th grade) and from the reforms
 * that came into force since the last concours. Dates and article numbers were checked against
 * decree 2.11.473 as amended by decree 2.24.955 (adala.justice.gov.ma) and press reports for the
 * entry into force of laws 43.22, 03.23 and 58.25.
 */
import type { ExamDef, LessonDef } from "./content";

const TF = "Toutes les réponses sont fausses";

/** Common to every greffe specialty: reforms 2023–2026 and the greffe statute as amended in 2024. */
export const predJusActu2027: ExamDef = {
  title: "أسئلة متوقعة 2027: مستجدات العدالة والنظام الأساسي لكتابة الضبط",
  lang: "ar",
  durationMin: 20,
  common: true,
  questions: [
    { text: "دخل القانون 43.22 المتعلق بالعقوبات البديلة حيز التنفيذ في:", options: ["22 غشت 2025", "15 يناير 2023", "8 دجنبر 2025", "24 غشت 2026"], answer: 0, explanation: "نشر سنة 2024 ودخل حيز التنفيذ يوم 22 غشت 2025، بعد سنة من نشره." },
    { text: "من العقوبات البديلة التي جاء بها القانون 43.22:", options: ["العمل لأجل المنفعة العامة", "الإعدام", "الحبس الانفرادي", "الإكراه البدني"], answer: 0, explanation: "العقوبات البديلة: العمل لأجل المنفعة العامة، المراقبة الإلكترونية (السوار الإلكتروني)، تقييد بعض الحقوق أو فرض تدابير رقابية أو علاجية أو تأهيلية، والغرامة اليومية." },
    { text: "تطبق العقوبات البديلة أساسا في:", options: ["الجنح", "الجنايات", "المخالفات فقط", "جميع الجرائم دون استثناء"], answer: 0, explanation: "تخص الجنح وفق شروط، مع استثناء جرائم خطيرة، منها الإرهاب والرشوة واختلاس المال العام والاستغلال الجنسي للقاصرين والجريمة المنظمة." },
    { text: "القانون 03.23 يتعلق بتغيير وتتميم:", options: ["قانون المسطرة الجنائية 22.01", "مدونة الأسرة", "القانون الجنائي", "قانون التنظيم القضائي 38.15"], answer: 0, explanation: "القانون 03.23 عدّل قانون المسطرة الجنائية رقم 22.01." },
    { text: "دخل قانون المسطرة الجنائية الجديد (القانون 03.23) حيز التنفيذ في:", options: ["8 دجنبر 2025", "22 غشت 2025", "15 يناير 2023", "فاتح يناير 2027"], answer: 0, explanation: "نشر في الجريدة الرسمية سنة 2025 ودخل حيز التنفيذ يوم 8 دجنبر 2025." },
    { text: "قانون المسطرة المدنية الجديد يحمل الرقم:", options: ["58.25", "02.23", "03.23", "43.22"], answer: 0, explanation: "بعد قرار المحكمة الدستورية 255.25 (2025) بعدم دستورية بعض مواد مشروع القانون 02.23، صدر القانون 58.25 بالجريدة الرسمية في 23 فبراير 2026." },
    { text: "دخل القانون 58.25 المتعلق بالمسطرة المدنية حيز التنفيذ في:", options: ["24 غشت 2026", "23 فبراير 2026", "8 دجنبر 2025", "فاتح يناير 2026"], answer: 0, explanation: "نص على سريانه بعد ستة أشهر من نشره (23 فبراير 2026)، أي يوم 24 غشت 2026." },
    { text: "الجهة التي صرحت بعدم دستورية بعض مقتضيات مشروع قانون المسطرة المدنية 02.23 هي:", options: ["المحكمة الدستورية", "محكمة النقض", "المجلس الأعلى للسلطة القضائية", "مجلس المستشارين"], answer: 0, explanation: "القرار رقم 255.25 الصادر سنة 2025 بعد إحالة القانون عليها من رئيس مجلس النواب." },
    { text: "المرسوم الذي عدّل النظام الأساسي الخاص بهيئة كتابة الضبط سنة 2024 هو:", options: ["2.24.955", "2.22.400", "2.11.474", "2.18.932"], answer: 0, explanation: "المرسوم 2.24.955 الصادر في 22 أكتوبر 2024 (ج.ر. 7348 بتاريخ 31 أكتوبر 2024) غيّر وتمم المرسوم 2.11.473." },
    { text: "بعد تعديل 2024، يشتمل إطار كتاب الضبط على:", options: ["أربع درجات تبدأ بالدرجة الثالثة", "خمس درجات تبدأ بالدرجة الرابعة", "ثلاث درجات", "درجتين"], answer: 0, explanation: "المادة 17: كاتب الضبط من الدرجة الثالثة والثانية والأولى والممتازة. وأدمج كتاب الضبط من الدرجة الرابعة في الدرجة الثالثة." },
    { text: "يشتمل إطار المحررين القضائيين على:", options: ["خمس درجات", "أربع درجات", "ثلاث درجات", "ست درجات"], answer: 0, explanation: "المادة 11 من المرسوم 2.11.473: من الدرجة الرابعة إلى الدرجة الممتازة." },
    { text: "يوظف المحررون القضائيون من الدرجة الرابعة من بين الحاصلين على:", options: ["دبلوم الدراسات الجامعية العامة أو شهادة التقني", "الإجازة", "الماستر", "الباكالوريا فقط"], answer: 0, explanation: "المادة 26: DEUG أو DEUP، شهادة التقني من التكوين المهني، شهادة مرشد اجتماعي، أو شهادة معادلة." },
    { text: "يوظف المنتدبون القضائيون من الدرجة الثانية من بين الحاصلين على:", options: ["الماستر أو الماستر المتخصص أو ما يعادلهما", "الإجازة", "شهادة التقني المتخصص", "الباكالوريا"], answer: 0, explanation: "المادة 24. أما الدرجة الثالثة فتفتح في وجه حاملي الإجازة (المادة 23)." },
    { text: "السن الأقصى لاجتياز مباريات المحررين القضائيين وكتاب الضبط هو:", options: ["40 سنة", "45 سنة", "35 سنة", "50 سنة"], answer: 0, explanation: "المادة 33: من 18 إلى 40 سنة (قابلة للتمديد إلى 45 بالخدمات). ومباراتا المنتدبين القضائيين: إلى 45 سنة." },
    { text: "مدة التمرين بالنسبة للموظفين الجدد بهيئة كتابة الضبط:", options: ["سنة قابلة للتمديد مرة واحدة", "ستة أشهر", "سنتان غير قابلتين للتمديد", "ثلاثة أشهر"], answer: 0, explanation: "المادة 35، مع تكوين خاص إلزامي لا تقل مدته عن ستة أشهر (المادة 35 المكررة)." },
    { text: "يؤدي موظف كتابة الضبط اليمين القانونية:", options: ["أمام المحكمة التي عين بها قبل الشروع في مهامه", "أمام وزير العدل", "أمام المجلس الأعلى للسلطة القضائية", "لا يؤدي أي يمين"], answer: 0, explanation: "المادة 4، ويجدد اليمين إذا توقف عن العمل لمدة سنة أو أكثر." },
    { text: "مدونة الأخلاقيات لموظفي هيئة كتابة الضبط تحدد بـ:", options: ["قرار للسلطة الحكومية المكلفة بالعدل", "ظهير شريف", "قانون تنظيمي", "قرار للمجلس الأعلى للسلطة القضائية"], answer: 0, explanation: "المادة 4 المكررة المضافة سنة 2024، طبقا للمادة 34 من القانون 54.19 بمثابة ميثاق المرافق العمومية." },
    { text: "القانون 54.19 يتعلق بـ:", options: ["ميثاق المرافق العمومية", "التنظيم القضائي", "العقوبات البديلة", "الحق في الحصول على المعلومات"], answer: 0, explanation: "القانون 54.19 بمثابة ميثاق المرافق العمومية؛ الحق في الحصول على المعلومات ينظمه القانون 31.13." },
    { text: "يدمج المساعد الإداري من الدرجة الثانية العامل بوزارة العدل، بطلب منه، في درجة:", options: ["كاتب الضبط من الدرجة الثالثة", "محرر قضائي من الدرجة الرابعة", "منتدب قضائي من الدرجة الثالثة", "كاتب الضبط من الدرجة الأولى"], answer: 0, explanation: "المادة الخامسة من المرسوم 2.24.955: جدول إدماج أطر الهيئات المشتركة (المتصرف ← منتدب قضائي، التقني ← محرر قضائي، المساعد ← كاتب الضبط)." },
    { text: "يستفيد موظف كتابة الضبط المنتدب لسد خصاص طارئ خارج الدائرة القضائية من تعويض شهري قدره:", options: ["2000 درهم", "1000 درهم", "500 درهم", "3000 درهم"], answer: 0, explanation: "المادة 38: 1000 درهم داخل الدائرة القضائية و2000 درهم خارجها، لمدة أقصاها 3 أشهر قابلة للتجديد مرة واحدة." },
  ],
};

/** Rédacteur judiciaire 4e grade / assistant administratif (gestion): same families as the 2026 paper, new questions. */
export const predJusBureau2027: ExamDef = {
  title: "Questions probables 2027 : bureautique, courrier et comptabilité (Justice)",
  lang: "fr",
  durationMin: 30,
  questions: [
    { text: "Dans Word, le raccourci pour rechercher un mot est :", options: ["Ctrl+F", "Ctrl+H", "Ctrl+R", TF], answer: 0, explanation: "Ctrl+F : Rechercher ; Ctrl+H : Remplacer." },
    { text: "Le publipostage dans Word sert à :", options: ["Produire des lettres personnalisées à partir d'une liste de destinataires", "Envoyer un document par fax", "Protéger un document par mot de passe", TF], answer: 0, explanation: "Onglet Publipostage : document principal + source de données (Excel, Outlook…)." },
    { text: "Pour que les titres apparaissent automatiquement dans la table des matières, il faut :", options: ["Leur appliquer les styles Titre 1, Titre 2…", "Les écrire en gras", "Les souligner", TF], answer: 0, explanation: "La table des matières se génère à partir des styles de titre." },
    { text: "Pour insérer un saut de page dans Word :", options: ["Ctrl+Entrée", "Maj+Entrée", "Alt+Entrée", TF], answer: 0, explanation: "Ctrl+Entrée insère un saut de page ; Maj+Entrée un saut de ligne ; Alt+Entrée passe à la ligne dans une cellule Excel." },
    { text: "Dans Excel, la référence $A$1 est une référence :", options: ["Absolue", "Relative", "Mixte", TF], answer: 0, explanation: "Les $ figent la colonne et la ligne lors de la recopie ; A$1 ou $A1 sont mixtes." },
    { text: "La fonction =NB.SI(A1:A20;\"Admis\") renvoie :", options: ["Le nombre de cellules contenant « Admis »", "La somme des cellules « Admis »", "La moyenne des admis", TF], answer: 0, explanation: "NB.SI compte les cellules qui remplissent un critère." },
    { text: "La fonction =SOMME.SI permet :", options: ["D'additionner les cellules qui respectent un critère", "De compter les cellules non vides", "De calculer un pourcentage", TF], answer: 0, explanation: "SOMME.SI(plage;critère;[somme_plage])." },
    { text: "Pour figer la première ligne d'un tableau Excel lors du défilement :", options: ["Affichage → Figer les volets", "Accueil → Fusionner", "Données → Trier", TF], answer: 0, explanation: "Affichage → Figer les volets → Figer la ligne supérieure." },
    { text: "L'erreur #NOM? dans Excel signifie :", options: ["Le nom de la fonction est mal écrit ou inconnu", "La colonne est trop étroite", "Une division par zéro", TF], answer: 0, explanation: "Faute de frappe dans la fonction ou nom de plage inexistant." },
    { text: "Dans Access, la clé primaire :", options: ["Identifie de façon unique chaque enregistrement", "Sert à imprimer la table", "Protège la base par mot de passe", TF], answer: 0, explanation: "Elle ne peut pas contenir de doublons ni de valeur vide." },
    { text: "Dans Access, l'objet qui sert à imprimer et présenter les données est :", options: ["L'état", "La requête", "La table", TF], answer: 0, explanation: "L'état (rapport) met en forme pour l'impression ; le formulaire sert à la saisie." },
    { text: "« Cci » dans un e-mail signifie :", options: ["Copie carbone invisible", "Courrier confidentiel interne", "Copie conforme imprimée", TF], answer: 0, explanation: "Les destinataires en Cci ne sont pas vus par les autres destinataires." },
    { text: "Le registre du courrier « arrivée » mentionne notamment :", options: ["Le numéro d'ordre, la date de réception, l'expéditeur et l'objet", "Seulement le nom du destinataire", "Le montant de l'affranchissement uniquement", TF], answer: 0, explanation: "Chaque courrier reçu reçoit un numéro d'enregistrement et une date, qui permettent son suivi." },
    { text: "Le bordereau d'envoi sert à :", options: ["Accompagner et énumérer des pièces transmises", "Convoquer une réunion", "Sanctionner un fonctionnaire", TF], answer: 0, explanation: "Il liste les pièces jointes, leur nombre et l'objet de la transmission, souvent sans lettre." },
    { text: "Le procès-verbal se distingue du compte rendu par le fait qu'il :", options: ["Constate des faits ou décisions et a une valeur juridique", "Est toujours oral", "Ne mentionne jamais la date", TF], answer: 0, explanation: "Le PV fait foi (signé) ; le compte rendu résume une réunion ou une activité." },
    { text: "La circulaire est un document :", options: ["Qui donne des instructions ou explique l'application d'un texte à plusieurs services", "Destiné à un seul particulier", "De nature commerciale", TF], answer: 0, explanation: "Adressée par une autorité à ses services, elle interprète ou précise une réglementation." },
    { text: "Le classement alphabétique consiste à ranger les documents selon :", options: ["L'ordre des lettres des noms ou des mots-clés", "La date", "Le numéro", TF], answer: 0, explanation: "On distingue le classement alphabétique, numérique, chronologique, géographique et thématique." },
    { text: "Les archives « courantes » sont :", options: ["Les documents d'usage quotidien conservés dans les bureaux", "Les documents détruits", "Les documents historiques", TF], answer: 0, explanation: "Théorie des trois âges : archives courantes, intermédiaires, puis définitives (historiques). Au Maroc, loi 69.99 relative aux archives." },
    { text: "Au Maroc, les archives publiques sont régies par :", options: ["La loi 69.99", "La loi 31.13", "La loi 54.19", TF], answer: 0, explanation: "La loi 69.99 a créé Archives du Maroc ; la loi 31.13 concerne l'accès à l'information." },
    { text: "En comptabilité, l'achat de marchandises à crédit est enregistré au crédit du compte :", options: ["Fournisseurs (4411)", "Clients (3421)", "Banque (5141)", TF], answer: 0, explanation: "Débit 6111 Achats de marchandises (et 34552 TVA récupérable), crédit 4411 Fournisseurs." },
    { text: "Le compte « Banque » appartient à la classe :", options: ["5 : comptes de trésorerie", "4 : passif circulant", "6 : charges", TF], answer: 0, explanation: "Compte 5141 (CGNC)." },
    { text: "L'actif du bilan comprend :", options: ["Les emplois : immobilisations, stocks, créances, trésorerie-actif", "Les capitaux propres", "Les dettes fournisseurs", TF], answer: 0, explanation: "Le passif regroupe les ressources : capitaux propres et dettes." },
  ],
};

/** Administrateurs judiciaires (law): the notions the papers ask most, with the 2025–2026 reforms. */
export const predJusDroit2027: ExamDef = {
  title: "أسئلة متوقعة 2027: القانون والمساطر (منتدب قضائي)",
  lang: "ar",
  durationMin: 20,
  questions: [
    { text: "تصنف الجرائم حسب خطورتها إلى:", options: ["جنايات وجنح ومخالفات", "جنايات وجنح فقط", "جرائم عمدية وغير عمدية فقط", "مخالفات وجنح تأديبية"], answer: 0, explanation: "الفصل 111 من القانون الجنائي." },
    { text: "مدة الحراسة النظرية في الجرائم العادية هي:", options: ["48 ساعة قابلة للتمديد مرة واحدة 24 ساعة", "24 ساعة غير قابلة للتمديد", "96 ساعة", "72 ساعة قابلة للتمديد مرتين"], answer: 0, explanation: "المادتان 66 و80 من قانون المسطرة الجنائية؛ مدد أطول في جرائم المس بأمن الدولة والإرهاب." },
    { text: "تحرك الدعوى العمومية أساسا من طرف:", options: ["النيابة العامة", "كاتب الضبط", "المفوض القضائي", "الضابطة الإدارية"], answer: 0, explanation: "يمكن أيضا للمتضرر تحريكها بشكاية مباشرة أو بالمطالبة بالحق المدني أمام قاضي التحقيق." },
    { text: "قرينة البراءة مكرسة في:", options: ["الدستور وقانون المسطرة الجنائية", "مدونة الأسرة فقط", "قانون الالتزامات والعقود", "مدونة التجارة"], answer: 0, explanation: "الفصل 23 من الدستور والمادة الأولى من قانون المسطرة الجنائية." },
    { text: "القانون المنظم للالتزامات والعقود بالمغرب هو:", options: ["ظهير 12 غشت 1913", "القانون 15.95", "القانون 70.03", "ظهير 1958"], answer: 0, explanation: "ظهير الالتزامات والعقود (ق.ل.ع) لسنة 1913؛ 15.95 مدونة التجارة، 70.03 مدونة الأسرة." },
    { text: "أركان العقد حسب الفصل 2 من ق.ل.ع هي:", options: ["الأهلية والتراضي والمحل والسبب", "الكتابة والتسجيل والتوقيع", "الثمن والمبيع فقط", "الشكل والرسمية"], answer: 0, explanation: "أهلية الالتزام، تعبير صحيح عن الإرادة، محل محقق، سبب مشروع." },
    { text: "سن الرشد القانوني في مدونة الأسرة:", options: ["18 سنة شمسية كاملة", "21 سنة", "16 سنة", "20 سنة"], answer: 0, explanation: "المادة 209 من مدونة الأسرة." },
    { text: "مدونة التجارة المغربية هي القانون:", options: ["15.95", "17.95", "5.96", "53.05"], answer: 0, explanation: "17.95 شركات المساهمة، 5.96 باقي الشركات، 53.05 التبادل الإلكتروني للمعطيات." },
    { text: "ينظم القانون 53.05:", options: ["التبادل الإلكتروني للمعطيات القانونية والتوقيع الإلكتروني", "المحاكم التجارية", "حماية المستهلك", "المساعدة القضائية"], answer: 0, explanation: "أساس حجية الوثيقة والتوقيع الإلكترونيين، وهو مهم لورش المحكمة الرقمية. ثم جاء القانون 43.20 المتعلق بخدمات الثقة." },
    { text: "من حيث الاختصاص النوعي، تنظر المحاكم الإدارية في:", options: ["دعاوى الإلغاء بسبب تجاوز السلطة والمسؤولية الإدارية", "قضايا الطلاق", "النزاعات بين التجار", "الجنح"], answer: 0, explanation: "القانون 41.90 المحدث للمحاكم الإدارية." },
    { text: "يتولى رئاسة النيابة العامة حاليا:", options: ["الوكيل العام للملك لدى محكمة النقض", "وزير العدل", "رئيس الحكومة", "الرئيس الأول لمحكمة الاستئناف"], answer: 0, explanation: "منذ القانون 33.17 (2017)." },
    { text: "من الحقوق المخولة للمشتبه فيه عند وضعه تحت الحراسة النظرية:", options: ["إشعاره بحقه في التزام الصمت وفي الاتصال بمحام", "منعه من إخبار عائلته", "حرمانه من الفحص الطبي", "إلزامه بالاعتراف"], answer: 0, explanation: "المادة 66 من قانون المسطرة الجنائية، وقد عزز القانون 03.23 ضمانات المشتبه فيه." },
    { text: "التبليغ الإلكتروني في المادة المدنية أصبح ممكنا بشكل رسمي مع:", options: ["القانون 58.25 المتعلق بالمسطرة المدنية", "ظهير الالتزامات والعقود", "مدونة الأسرة", "القانون 38.15"], answer: 0, explanation: "القانون 58.25 (ساري منذ 24 غشت 2026) نظم التبليغ والإجراءات بالوسائل الإلكترونية." },
  ],
};

/** Short guide on how these expected questions were chosen. */
export const lessonPredJus2027: LessonDef = {
  title: "كيف اخترنا الأسئلة المتوقعة لمباريات العدل 2027",
  lang: "ar",
  content: `# ما الذي يتكرر في الامتحانات السابقة
- أسئلة عن وزارة العدل نفسها: المديريات، مؤسسة التكوين، أطر هيئة كتابة الضبط (جاءت كلها في امتحان 14 يونيو 2026).
- أسئلة عن القوانين الجديدة وتواريخ دخولها حيز التنفيذ (مثل القانون 38.15 في امتحان 2026).
- بالنسبة لدرجة محرر قضائي د4 والمساعد الإداري: حوالي ثلثي الأسئلة في المعلوميات المكتبية (Word وExcel وAccess وPowerPoint)، والباقي في تدبير البريد والأرشيف ومبادئ المحاسبة.
# المستجدات التي لم تطرح بعد وقد تطرح في 2027
- القانون 43.22 المتعلق بالعقوبات البديلة (ساري منذ 22 غشت 2025).
- القانون 03.23 المعدل لقانون المسطرة الجنائية (ساري منذ 8 دجنبر 2025).
- القانون 58.25 المتعلق بالمسطرة المدنية (منشور في 23 فبراير 2026 وساري منذ 24 غشت 2026)، بعد قرار المحكمة الدستورية 255.25 بشأن المشروع 02.23.
- المرسوم 2.24.955 (أكتوبر 2024) الذي عدّل النظام الأساسي لهيئة كتابة الضبط: إلغاء الدرجة الرابعة لكتاب الضبط، مدونة الأخلاقيات، ساعات العمل، إدماج أطر الهيئات المشتركة.
# كيف تستعمل هذه الأسئلة
@flow منهجية المراجعة
- اجتز امتحان «أسئلة متوقعة» مرة أولى دون مراجعة
- اقرأ تفسير كل جواب خاطئ
- أعد الامتحان بعد يومين: الأسئلة والأجوبة تتغير في كل محاولة
! هذه أسئلة متوقعة وليست تسريبا: هي مبنية على ما يتكرر وعلى القوانين الجديدة. لا أحد يعرف الأسئلة الحقيقية قبل يوم الامتحان.
`,
};

/**
 * Inspecteurs des finances (31 January 2027): public procurement reform, tax reform, audit and
 * financial analysis, the fields the 2010 papers and the written test programme keep coming back to.
 * Checked: decree 2.22.431 in force on 1 September 2023 with 30% reserved to SMEs; VAT cut to two
 * rates (10% and 20%) from 1 January 2026 (finance laws 2024 to 2026).
 */
export const predIgf2027: ExamDef = {
  title: "Questions probables 2027 : marchés publics, fiscalité et audit (IGF)",
  lang: "fr",
  durationMin: 25,
  questions: [
    { text: "Le décret actuellement applicable aux marchés publics au Maroc porte le numéro :", options: ["2.22.431", "2.12.349", "2.06.388", TF], answer: 0, explanation: "Le décret 2.22.431 du 8 mars 2023, entré en vigueur le 1er septembre 2023, a remplacé le décret 2.12.349 de 2013." },
    { text: "Le décret 2.22.431 réserve aux PME, coopératives et auto-entrepreneurs au moins :", options: ["30% du montant prévisionnel des marchés", "10%", "50%", TF], answer: 0, explanation: "La part réservée est passée de 20% à 30% ; les acheteurs publics doivent en rendre compte chaque année." },
    { text: "Le décret 2.22.431 s'applique :", options: ["À l'État, aux collectivités territoriales et aux établissements publics concernés", "Uniquement aux ministères", "Uniquement aux communes", TF], answer: 0, explanation: "Il unifie les règles pour l'État, les collectivités territoriales et les établissements publics, auparavant régis par des textes distincts." },
    { text: "Le mode de passation de principe des marchés publics est :", options: ["L'appel d'offres", "Le marché négocié", "Le bon de commande", TF], answer: 0, explanation: "L'appel d'offres (ouvert ou restreint) est la règle ; la procédure négociée et les bons de commande sont des exceptions encadrées." },
    { text: "Les avis et documents des marchés publics sont publiés sur :", options: ["Le portail marocain des marchés publics", "Le site de la Cour des comptes", "Le Bulletin officiel uniquement", TF], answer: 0, explanation: "www.marchespublics.gov.ma, qui permet aussi la soumission électronique." },
    { text: "Depuis le 1er janvier 2026, la TVA marocaine compte :", options: ["Deux taux : 10% et 20%", "Quatre taux : 7%, 10%, 14% et 20%", "Un taux unique de 20%", TF], answer: 0, explanation: "La réforme lancée par la LF 2024 a supprimé progressivement les taux de 7% et 14% (2024–2026)." },
    { text: "Avec la réforme de l'IS engagée par la LF 2023, le taux normal visé en 2026 est de :", options: ["20%", "31%", "15%", TF], answer: 0, explanation: "Convergence vers 20% ; 35% pour les bénéfices à partir de 100 millions de dirhams et 40% pour les établissements de crédit et assurances." },
    { text: "La loi-cadre portant réforme fiscale est la loi :", options: ["69.19", "130.13", "47.06", TF], answer: 0, explanation: "Loi-cadre 69.19 (2021) : équité, neutralité, élargissement de l'assiette. 130.13 est la LOF ; 47.06 la fiscalité des collectivités locales." },
    { text: "Selon le référentiel COSO, le contrôle interne comprend :", options: ["Cinq composantes", "Trois composantes", "Sept composantes", TF], answer: 0, explanation: "Environnement de contrôle, évaluation des risques, activités de contrôle, information et communication, pilotage (17 principes depuis 2013)." },
    { text: "L'audit de performance apprécie principalement :", options: ["L'économie, l'efficience et l'efficacité", "Uniquement la régularité des dépenses", "La conformité fiscale des contribuables", TF], answer: 0, explanation: "Les « 3E » : économie des moyens, efficience (résultats/moyens), efficacité (résultats/objectifs)." },
    { text: "L'efficience se mesure par le rapport entre :", options: ["Les résultats obtenus et les moyens mis en œuvre", "Les résultats obtenus et les objectifs fixés", "Les dépenses et les recettes", TF], answer: 0, explanation: "L'efficacité compare résultats et objectifs ; l'efficience rapporte les résultats aux moyens." },
    { text: "Les normes internationales des institutions supérieures de contrôle sont les :", options: ["ISSAI de l'INTOSAI", "IFRS de l'IASB", "ISO 9001", TF], answer: 0, explanation: "ISSAI : International Standards of Supreme Audit Institutions, publiées par l'INTOSAI." },
    { text: "Le modèle des « trois lignes » de l'IIA place l'audit interne en :", options: ["Troisième ligne, indépendante du management", "Première ligne, avec les opérationnels", "Dehors de l'organisation", TF], answer: 0, explanation: "1re ligne : management opérationnel ; 2e : fonctions de gestion des risques et conformité ; 3e : audit interne." },
    { text: "Le fonds de roulement financier se calcule par :", options: ["Financement permanent − actif immobilisé", "Actif circulant − dettes fournisseurs", "Capitaux propres − dettes", TF], answer: 0, explanation: "Trésorerie nette = FR − BFR (présentation du bilan financier du CGNC)." },
    { text: "Un projet d'investissement est rentable si sa VAN est :", options: ["Positive", "Négative", "Égale au coût d'investissement", TF], answer: 0, explanation: "VAN > 0 : les flux actualisés dépassent l'investissement ; le TRI est le taux qui annule la VAN." },
    { text: "Le contrôle de la Cour des comptes sur la gestion des ordonnateurs relève de :", options: ["La discipline budgétaire et financière", "Le contrôle fiscal", "Le contrôle de constitutionnalité", TF], answer: 0, explanation: "Code des juridictions financières (loi 62.99) : jugement des comptes, discipline budgétaire et financière, contrôle de la gestion, suivi des déclarations de patrimoine." },
    { text: "La séparation des ordonnateurs et des comptables signifie que :", options: ["Celui qui décide la dépense n'est pas celui qui la paie", "Les comptables sont nommés par le Parlement", "L'ordonnateur tient la caisse", TF], answer: 0, explanation: "Principe du règlement général de comptabilité publique : l'ordonnateur engage, liquide et ordonnance ; le comptable paie après contrôle." },
  ],
};

/**
 * Ministry of Industry and Trade (21 March 2027): economy, trade, quality and industrial news.
 * Checked: Gotion High-Tech battery gigafactory agreement signed in Rabat on 6 June 2024
 * (12.8 billion dirhams, Kenitra).
 */
export const predInd2027: ExamDef = {
  title: "أسئلة متوقعة 2027: الاقتصاد والتجارة والجودة (وزارة الصناعة والتجارة)",
  lang: "ar",
  durationMin: 20,
  common: true,
  questions: [
    { text: "أول مصنع ضخم لبطاريات السيارات الكهربائية بإفريقيا (Gigafactory) تقيمه بالمغرب شركة:", options: ["Gotion High-Tech بالقنيطرة", "Renault بطنجة", "Stellantis بالدار البيضاء", "Boeing بالنواصر"], answer: 0, explanation: "اتفاقية استثمار وقعت بالرباط في 6 يونيو 2024 بقيمة 12.8 مليار درهم، في المنطقة الحرة أطلانتيك بالقنيطرة (بطاريات LFP)." },
    { text: "مصنع Stellantis (PSA سابقا) بالمغرب يوجد في:", options: ["القنيطرة", "طنجة", "فاس", "وجدة"], answer: 0, explanation: "افتتح سنة 2019 بالمنطقة الحرة أطلانتيك بالقنيطرة؛ ومصنع رونو بملوسة (طنجة) منذ 2012." },
    { text: "ميناء طنجة المتوسط بدأ استغلاله سنة:", options: ["2007", "1999", "2015", "2020"], answer: 0, explanation: "دخل الخدمة سنة 2007، وأضيف إليه ميناء طنجة المتوسط 2 سنة 2019." },
    { text: "منطقة التجارة الحرة القارية الإفريقية تعرف اختصارا بـ:", options: ["ZLECAf", "UMA", "CEDEAO", "OMC"], answer: 0, explanation: "Zone de libre-échange continentale africaine، صادق عليها المغرب سنة 2019." },
    { text: "اتفاق الشراكة بين المغرب والاتحاد الأوروبي دخل حيز التنفيذ سنة:", options: ["2000", "1986", "2012", "2021"], answer: 0, explanation: "وقع سنة 1996 ودخل حيز التنفيذ في مارس 2000، ثم منح المغرب «الوضع المتقدم» سنة 2008." },
    { text: "قواعد Incoterms تصدرها:", options: ["غرفة التجارة الدولية", "منظمة التجارة العالمية", "صندوق النقد الدولي", "الأمم المتحدة"], answer: 0, explanation: "آخر نسخة Incoterms 2020 وتضم 11 قاعدة (EXW، FOB، CIF، DDP…)." },
    { text: "في قاعدة FOB تنتقل المخاطر إلى المشتري:", options: ["عند وضع البضاعة على متن السفينة في ميناء الشحن", "عند وصول البضاعة إلى مستودع المشتري", "عند خروجها من مصنع البائع", "بعد أداء الرسوم الجمركية"], answer: 0, explanation: "Free On Board: البائع يتحمل المصاريف والمخاطر إلى غاية الشحن على متن السفينة." },
    { text: "المعيار الدولي لأنظمة تدبير الجودة هو:", options: ["ISO 9001", "ISO 14001", "ISO 45001", "ISO 27001"], answer: 0, explanation: "14001 للبيئة، 45001 للصحة والسلامة المهنية، 27001 لأمن المعلومات." },
    { text: "المعيار المتعلق بكفاءة مختبرات الاختبار والمعايرة هو:", options: ["ISO/IEC 17025", "ISO 9001", "ISO 22000", "ISO 50001"], answer: 0, explanation: "17025 أساس اعتماد المختبرات؛ 22000 لسلامة الأغذية؛ 50001 لتدبير الطاقة." },
    { text: "عدد الوحدات الأساسية في النظام الدولي للوحدات (SI) هو:", options: ["7", "5", "10", "12"], answer: 0, explanation: "المتر، الكيلوغرام، الثانية، الأمبير، الكلفن، المول، الشمعة (كانديلا)." },
    { text: "القانون المتعلق بالتقييس والشهادة بالمطابقة والاعتماد هو:", options: ["12.06", "31.08", "104.12", "17.97"], answer: 0, explanation: "31.08 حماية المستهلك، 104.12 حرية الأسعار والمنافسة، 17.97 الملكية الصناعية." },
    { text: "حماية الملكية الصناعية بالمغرب ينظمها القانون:", options: ["17.97", "15.95", "53.05", "69.99"], answer: 0, explanation: "ويطبقه المكتب المغربي للملكية الصناعية والتجارية (OMPIC)." },
    { text: "القطاع الأول في الصادرات الصناعية المغربية خلال السنوات الأخيرة هو:", options: ["صناعة السيارات", "النسيج", "الصناعة الغذائية", "الصناعة التقليدية"], answer: 0, explanation: "تجاوزت صادرات قطاع السيارات الفوسفاط ومشتقاته وأصبحت الأولى منذ منتصف العقد الماضي." },
    { text: "ينظم المغرب كأس العالم لكرة القدم 2030 بشراكة مع:", options: ["إسبانيا والبرتغال", "فرنسا وإيطاليا", "مصر والسعودية", "الجزائر وتونس"], answer: 0, explanation: "ملف مشترك أعلنه الاتحاد الدولي سنة 2024، مع مشاريع كبرى في البنيات التحتية والنقل." },
    { text: "نسبة الصفقات العمومية المخصصة للمقاولات الصغرى والمتوسطة حسب المرسوم 2.22.431:", options: ["30%", "20%", "10%", "50%"], answer: 0, explanation: "تشمل المقاولات الصغرى والمتوسطة والتعاونيات والمقاولين الذاتيين، والمرسوم ساري منذ فاتح شتنبر 2023." },
  ],
};
