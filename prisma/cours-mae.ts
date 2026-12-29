/**
 * Foreign affairs track (secrétaires et conseillers des affaires étrangères): lessons and
 * question banks on the UN, diplomatic and consular law, treaties, Moroccan foreign policy,
 * regional organisations, international economics and diplomatic writing. Original questions.
 */
import type { ExamDef, LessonDef } from "./content";

// ───────────────────────── Exams ─────────────────────────

export const maeOnu: ExamDef = {
  title: "Nations unies et organisations régionales",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "La Charte des Nations unies a été signée à :", options: ["Genève en 1919", "San Francisco le 26 juin 1945", "New York en 1948", "Paris en 1946"], answer: 1, explanation: "Elle est entrée en vigueur le 24 octobre 1945, date célébrée comme la Journée des Nations unies." },
    { text: "Combien d'organes principaux la Charte institue-t-elle ?", options: ["4", "5", "6", "7"], answer: 2, explanation: "Assemblée générale, Conseil de sécurité, ECOSOC, Conseil de tutelle, Cour internationale de justice, Secrétariat." },
    { text: "Le Conseil de sécurité compte :", options: ["5 membres permanents et 10 membres non permanents élus pour 2 ans", "15 membres permanents", "10 membres permanents et 5 élus", "193 membres"], answer: 0, explanation: "Membres permanents : Chine, États-Unis, France, Royaume-Uni, Russie, avec droit de veto sur les questions de fond." },
    { text: "Le chapitre VII de la Charte permet au Conseil de sécurité :", options: ["De décider de mesures coercitives (sanctions, usage de la force) en cas de menace contre la paix", "D'élire le Secrétaire général seul", "De juger les États", "D'adopter le budget de l'ONU"], answer: 0, explanation: "Le chapitre VI porte sur le règlement pacifique des différends." },
    { text: "La Cour internationale de justice siège à :", options: ["Genève", "La Haye", "New York", "Strasbourg"], answer: 1, explanation: "15 juges élus pour 9 ans par l'Assemblée générale et le Conseil de sécurité ; compétence contentieuse et consultative." },
    { text: "Le Secrétaire général de l'ONU est nommé par :", options: ["Le Conseil de sécurité seul", "L'Assemblée générale sur recommandation du Conseil de sécurité", "La Cour internationale de justice", "Les membres permanents seuls"], answer: 1, explanation: "Article 97 de la Charte ; mandat de 5 ans renouvelable par usage." },
    { text: "Le Maroc est devenu membre de l'ONU le :", options: ["2 mars 1956", "12 novembre 1956", "18 novembre 1955", "1er janvier 1960"], answer: 1, explanation: "Quelques mois après l'indépendance du 2 mars 1956." },
    { text: "Le Maroc a réintégré l'Union africaine en :", options: ["1984", "2002", "janvier 2017", "2020"], answer: 2, explanation: "Lors du sommet d'Addis-Abeba du 30 janvier 2017, après avoir quitté l'OUA en 1984." },
    { text: "L'Union du Maghreb arabe a été créée par le traité de :", options: ["Marrakech, le 17 février 1989", "Rabat, en 1969", "Tunis, en 1994", "Alger, en 1988"], answer: 0, explanation: "Cinq États : Maroc, Algérie, Tunisie, Libye, Mauritanie." },
    { text: "L'Organisation de la coopération islamique est née après le sommet de :", options: ["Rabat en 1969", "La Mecque en 1981", "Casablanca en 1994", "Le Caire en 1945"], answer: 0, explanation: "Le Comité Al-Qods, créé en 1975 au sein de l'OCI, est présidé par le Roi du Maroc." },
    { text: "Le « statut avancé » du Maroc avec l'Union européenne a été obtenu en :", options: ["1996", "2000", "2008", "2019"], answer: 2, explanation: "Après l'accord d'association de 1996 (en vigueur en 2000)." },
    { text: "La MINURSO a été créée en :", options: ["1975", "1991", "2007", "2017"], answer: 1, explanation: "Résolution 690 du Conseil de sécurité ; son mandat est renouvelé par le Conseil, généralement chaque année en octobre." },
    { text: "Le Maroc a présenté l'initiative pour la négociation d'un statut d'autonomie de la région du Sahara en :", options: ["1999", "avril 2007", "2011", "2020"], answer: 1, explanation: "Plan remis au Secrétaire général le 11 avril 2007." },
    { text: "Le Pacte mondial pour des migrations sûres, ordonnées et régulières a été adopté à :", options: ["Genève en 2015", "Marrakech en décembre 2018", "Rabat en 2006", "New York en 2000"], answer: 1, explanation: "Le Processus de Rabat (2006) est un dialogue euro-africain sur la migration et le développement." },
    { text: "L'ECOSOC est :", options: ["Le Conseil économique et social de l'ONU", "Une banque de développement", "Une agence de l'Union africaine", "Un tribunal économique"], answer: 0, explanation: "Il coordonne les travaux économiques et sociaux des institutions spécialisées." },
    { text: "La Ligue des États arabes a été fondée en :", options: ["1945", "1958", "1969", "1989"], answer: 0, explanation: "Fondée au Caire en 1945 ; le Maroc y a adhéré en 1958." },
  ],
};

export const maeDroitDiplo: ExamDef = {
  title: "Droit diplomatique, consulaire et droit des traités",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "Les relations diplomatiques sont régies par la Convention de Vienne de :", options: ["1961", "1963", "1969", "1945"], answer: 0, explanation: "1963 : relations consulaires ; 1969 : droit des traités." },
    { text: "Avant de nommer un ambassadeur, l'État accréditant doit obtenir de l'État accréditaire :", options: ["L'exequatur", "L'agrément", "Une note verbale", "Un visa"], answer: 1, explanation: "Article 4 de la Convention de 1961 ; l'exequatur concerne les chefs de poste consulaire." },
    { text: "Selon l'article 22 de la Convention de 1961, les locaux de la mission :", options: ["Sont inviolables : les agents de l'État accréditaire ne peuvent y pénétrer sans le consentement du chef de mission", "Appartiennent à l'État accréditaire", "Peuvent être perquisitionnés sur décision judiciaire", "Sont soumis à l'impôt foncier ordinaire"], answer: 0, explanation: "L'État accréditaire doit en outre les protéger contre toute intrusion." },
    { text: "La valise diplomatique :", options: ["Ne peut être ni ouverte ni retenue", "Peut être ouverte par la douane", "Est limitée à 5 kg", "N'existe que pour les consulats"], answer: 0, explanation: "Article 27 de la Convention de 1961." },
    { text: "L'État accréditaire peut déclarer un diplomate persona non grata :", options: ["À tout moment et sans avoir à motiver sa décision", "Seulement après un jugement", "Uniquement avec l'accord de l'ONU", "Jamais"], answer: 0, explanation: "Article 9 : l'État accréditant rappelle alors la personne ou met fin à ses fonctions." },
    { text: "Les classes de chefs de mission (article 14) sont :", options: ["Ambassadeurs ou nonces ; envoyés, ministres ou internonces ; chargés d'affaires", "Consuls généraux, consuls, vice-consuls", "Conseillers, secrétaires, attachés", "Ministres, préfets, gouverneurs"], answer: 0, explanation: "Le doyen du corps diplomatique est en principe le plus ancien chef de mission de la classe la plus élevée." },
    { text: "Parmi les fonctions consulaires figurent :", options: ["La délivrance des passeports et visas, l'état civil et la protection des ressortissants", "La négociation des traités de paix", "Le commandement des forces armées", "La présidence des tribunaux locaux"], answer: 0, explanation: "Article 5 de la Convention de Vienne de 1963 sur les relations consulaires." },
    { text: "Le principe pacta sunt servanda signifie que :", options: ["Tout traité en vigueur lie les parties et doit être exécuté de bonne foi", "Un traité peut être ignoré en cas de changement de gouvernement", "Seuls les traités bilatéraux sont obligatoires", "Les traités priment toujours la Constitution"], answer: 0, explanation: "Article 26 de la Convention de Vienne de 1969." },
    { text: "Une norme de jus cogens est :", options: ["Une norme impérative du droit international général à laquelle aucune dérogation n'est permise", "Une coutume régionale", "Une recommandation de l'Assemblée générale", "Une règle de procédure"], answer: 0, explanation: "Un traité contraire au jus cogens est nul (article 53) ; exemples : interdiction du génocide, de la torture, de l'esclavage." },
    { text: "La réserve à un traité est :", options: ["Une déclaration unilatérale par laquelle un État exclut ou modifie l'effet de certaines dispositions à son égard", "Un fonds financier", "Une annexe obligatoire", "Le refus total de signer"], answer: 0, explanation: "Elle est interdite si le traité l'interdit ou si elle est incompatible avec son objet et son but." },
    { text: "Selon l'article 55 de la Constitution marocaine, les traités engageant les finances de l'État :", options: ["Sont ratifiés par le Roi après avoir été approuvés par la loi", "N'ont besoin d'aucune approbation", "Sont ratifiés par le chef du gouvernement seul", "Sont soumis à référendum"], answer: 0, explanation: "Sont concernés notamment les traités de paix, d'union, relatifs au tracé des frontières, de commerce, et ceux qui engagent les finances de l'État ou les libertés." },
    { text: "La ratification d'un traité est :", options: ["L'acte par lequel un État exprime définitivement son consentement à être lié", "La simple négociation du texte", "L'authentification du texte par les négociateurs", "La publication dans un journal étranger"], answer: 0, explanation: "La signature, en principe, authentifie le texte ; la ratification engage l'État." },
    { text: "Le dépositaire d'un traité multilatéral est chargé notamment de :", options: ["Conserver l'original et recevoir les instruments de ratification", "Appliquer des sanctions", "Juger les litiges", "Traduire le traité dans toutes les langues"], answer: 0, explanation: "Souvent le Secrétaire général de l'ONU ou l'État hôte de la conférence." },
    { text: "L'immunité de juridiction pénale de l'agent diplomatique dans l'État accréditaire est :", options: ["Totale", "Limitée aux actes officiels", "Inexistante", "Levée automatiquement pour les délits routiers"], answer: 0, explanation: "Article 31 ; seul l'État accréditant peut y renoncer (article 32), et l'agent reste justiciable dans son propre pays." },
  ],
};

export const maePolitiqueEtrangere: ExamDef = {
  title: "السياسة الخارجية للمغرب",
  lang: "ar",
  durationMin: 12,
  questions: [
    { text: "التسمية الحالية للوزارة هي:", options: ["وزارة الشؤون الخارجية والتعاون الإفريقي والمغاربة المقيمين بالخارج", "وزارة الخارجية والإعلام", "وزارة التعاون الدولي", "وزارة الشؤون الخارجية فقط"], answer: 0, explanation: "تجمع الوزارة العمل الدبلوماسي والتعاون الإفريقي وشؤون مغاربة العالم." },
    { text: "حسب الفصل 55 من الدستور، يعتمد الملك:", options: ["السفراء لدى الدول الأجنبية والمنظمات الدولية، ولديه يعتمد السفراء وممثلو المنظمات الدولية", "الولاة فقط", "القضاة فقط", "رؤساء الجماعات"], answer: 0, explanation: "ويوقع الملك على المعاهدات ويصادق عليها مع مراعاة الموافقة القانونية في الحالات المحددة." },
    { text: "عاد المغرب إلى الاتحاد الإفريقي في قمة:", options: ["أديس أبابا، يناير 2017", "مراكش 2016", "نيروبي 2010", "أبوجا 2019"], answer: 0, explanation: "بعد انسحابه من منظمة الوحدة الإفريقية سنة 1984." },
    { text: "المبادرة الملكية الأطلسية (2023) تهدف إلى:", options: ["تسهيل ولوج دول الساحل إلى المحيط الأطلسي", "إنشاء عملة موحدة", "إنشاء جيش إفريقي", "منع الهجرة"], answer: 0, explanation: "تهم أساسا مالي والنيجر وبوركينا فاسو وتشاد، عبر البنيات التحتية المغربية." },
    { text: "مشروع أنبوب الغاز الإفريقي الأطلسي يربط المغرب بـ:", options: ["نيجيريا", "الجزائر", "مصر", "جنوب إفريقيا"], answer: 0, explanation: "يمر عبر عدد من دول غرب إفريقيا الأطلسية ليصل إلى المغرب ثم أوروبا." },
    { text: "يترأس ملك المغرب لجنة:", options: ["القدس المنبثقة عن منظمة التعاون الإسلامي", "حقوق الإنسان الأممية", "الأمن والسلم الإفريقية", "التحكيم التجاري الدولي"], answer: 0, explanation: "أحدثت سنة 1975، وتنشط ميدانيا عبر وكالة بيت مال القدس الشريف." },
    { text: "دخل اتفاق التبادل الحر بين المغرب والولايات المتحدة الأمريكية حيز التنفيذ سنة:", options: ["2000", "2006", "2012", "2018"], answer: 1, explanation: "وقع سنة 2004، وهو أول اتفاق من نوعه بين واشنطن وبلد إفريقي." },
    { text: "احتضن المغرب مؤتمر الأطراف حول المناخ COP22 سنة 2016 في مدينة:", options: ["الرباط", "مراكش", "طنجة", "أكادير"], answer: 1, explanation: "سبق أن احتضنت مراكش COP7 سنة 2001." },
    { text: "تقدم المغرب بمبادرة الحكم الذاتي لجهة الصحراء سنة:", options: ["2001", "2007", "2011", "2015"], answer: 1, explanation: "يصفها مجلس الأمن في قراراته بالجدية وذات المصداقية." },
    { text: "مثل المغرب كعضو غير دائم في مجلس الأمن آخر مرة خلال الفترة:", options: ["1963-1964", "1992-1993", "2012-2013", "2020-2021"], answer: 2, explanation: "سبقتها ولايتا 1963-1964 و1992-1993." },
    { text: "اتفاقية أكادير للتبادل الحر (2004) تضم:", options: ["المغرب وتونس ومصر والأردن", "دول الاتحاد المغاربي الخمس", "المغرب وإسبانيا والبرتغال", "دول الخليج"], answer: 0, explanation: "منطقة تبادل حر عربية متوسطية بدعم من الاتحاد الأوروبي." },
    { text: "ينظم المغرب كأس العالم لكرة القدم 2030 بشراكة مع:", options: ["إسبانيا والبرتغال", "فرنسا وبلجيكا", "مصر والسعودية", "الجزائر وتونس"], answer: 0, explanation: "حدث يحمل أبعادا دبلوماسية واقتصادية (القوة الناعمة)." },
    { text: "من الدوائر التقليدية للسياسة الخارجية المغربية:", options: ["الدائرة الإفريقية والعربية الإسلامية والأورومتوسطية والأطلسية", "الدائرة الآسيوية فقط", "الدائرة القطبية", "لا توجد دوائر"], answer: 0, explanation: "مع انفتاح متزايد على الشراكات مع آسيا وأمريكا اللاتينية (تنويع الشركاء)." },
  ],
};

export const maeEcoInternationale: ExamDef = {
  title: "Économie internationale et diplomatie économique",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "L'Organisation mondiale du commerce a été créée par l'accord signé à :", options: ["Genève en 1947", "Marrakech le 15 avril 1994", "Doha en 2001", "Bretton Woods en 1944"], answer: 1, explanation: "L'OMC fonctionne depuis le 1er janvier 1995 et a succédé au GATT." },
    { text: "Les institutions créées à Bretton Woods en 1944 sont :", options: ["Le FMI et la Banque mondiale (BIRD)", "L'OMC et l'OCDE", "L'ONU et l'UNESCO", "La BCE et le FMI"], answer: 0, explanation: "Le FMI veille à la stabilité monétaire ; la Banque mondiale finance le développement." },
    { text: "Le régime de change du dirham repose sur :", options: ["Un panier euro (60 %) et dollar (40 %) avec une bande de fluctuation de ±5 %", "Un change totalement fixe au dollar", "Un flottement libre", "L'or"], answer: 0, explanation: "Flexibilisation progressive engagée en 2018, bande élargie à ±5 % en mars 2020." },
    { text: "Le solde du compte courant de la balance des paiements comprend notamment :", options: ["Les échanges de biens et services, les revenus et les transferts courants (dont ceux des MRE)", "Les seuls investissements directs étrangers", "Les réserves de change uniquement", "Le budget de l'État"], answer: 0, explanation: "Les IDE figurent au compte financier." },
    { text: "Le premier secteur exportateur du Maroc ces dernières années est :", options: ["L'automobile", "Le textile", "La pêche", "Le tourisme"], answer: 0, explanation: "Suivi notamment des phosphates et dérivés (OCP), de l'agroalimentaire et de l'aéronautique." },
    { text: "La théorie des avantages comparatifs est associée à :", options: ["David Ricardo", "Adam Smith", "Keynes", "Marx"], answer: 0, explanation: "Smith a formulé l'avantage absolu ; Ricardo l'avantage comparatif (vin et drap)." },
    { text: "Les termes de l'échange mesurent :", options: ["Le rapport entre l'indice des prix des exportations et celui des importations", "Le volume total du commerce", "Le taux de change nominal", "Le déficit budgétaire"], answer: 0, explanation: "Leur amélioration signifie qu'un même volume d'exportations permet d'importer davantage." },
    { text: "La Zone de libre-échange continentale africaine (ZLECAf) vise :", options: ["À créer un marché unique africain des biens et services", "À créer une monnaie unique immédiate", "À remplacer l'Union africaine", "À interdire les importations européennes"], answer: 0, explanation: "Elle est opérationnelle depuis janvier 2021." },
    { text: "La diplomatie économique consiste notamment à :", options: ["Promouvoir les exportations, attirer les investissements et défendre les intérêts économiques nationaux à l'étranger", "Gérer le budget de l'ambassade", "Négocier uniquement les frontières", "Délivrer des visas"], answer: 0, explanation: "Avec des acteurs comme l'AMDIE (investissement et exportations) et les chambres de commerce." },
    { text: "L'Office des changes est chargé :", options: ["D'élaborer les statistiques des échanges extérieurs et de réglementer les opérations de change", "De fixer le taux directeur", "D'imprimer la monnaie", "De collecter la TVA"], answer: 0, explanation: "Bank Al-Maghrib conduit la politique monétaire et gère les réserves de change." },
    { text: "Un investissement direct étranger (IDE) implique en général :", options: ["Une prise de participation d'au moins 10 % donnant une influence durable sur l'entreprise", "Un simple achat d'obligations", "Un prêt de court terme", "Un don humanitaire"], answer: 0, explanation: "En dessous, on parle d'investissement de portefeuille." },
    { text: "Le protectionnisme « éducateur » de Friedrich List vise à :", options: ["Protéger temporairement les industries naissantes", "Fermer définitivement les frontières", "Supprimer toutes les taxes", "Fixer les prix mondiaux"], answer: 0, explanation: "La protection est levée une fois l'industrie devenue compétitive." },
  ],
};

// ───────────────────────── Lessons ─────────────────────────

export const lessonOnu: LessonDef = {
  title: "Les Nations unies : organes, fonctionnement et rôle",
  lang: "fr",
  content: `# Repères
Charte signée à San Francisco le 26 juin 1945, en vigueur le 24 octobre 1945 ; 193 États membres ; siège à New York
Buts (article 1) : maintien de la paix et de la sécurité, relations amicales, coopération, harmonisation des actions des nations
@org Organes principaux
Nations unies
- Assemblée générale : tous les États, une voix chacun
- Conseil de sécurité : 15 membres, dont 5 permanents avec veto
- Conseil économique et social (ECOSOC)
- Cour internationale de justice (La Haye)
- Secrétariat : Secrétaire général
- Conseil de tutelle (suspendu depuis 1994)
@end
# Le Conseil de sécurité
Chapitre VI : règlement pacifique des différends
Chapitre VII : mesures coercitives (sanctions, usage de la force)
Opérations de maintien de la paix : exemple MINURSO (1991)
# Le système des Nations unies
Institutions spécialisées : FAO, OMS, UNESCO, OIT, FMI, Banque mondiale...
Programmes et fonds : PNUD, UNICEF, HCR, PAM
# Le Maroc et l'ONU
Membre depuis le 12 novembre 1956 ; membre non permanent du Conseil de sécurité en 1963-1964, 1992-1993 et 2012-2013
Contributeur aux opérations de maintien de la paix ; accueil de grandes conférences (COP22, Pacte sur les migrations 2018)
! Sujet d'écrit fréquent : « La réforme du Conseil de sécurité » : élargissement, veto, représentation de l'Afrique.`,
};

export const lessonDroitDiplo: LessonDef = {
  title: "Droit diplomatique et consulaire : les Conventions de Vienne",
  lang: "fr",
  content: `# Les trois conventions
1961 : relations diplomatiques ; 1963 : relations consulaires ; 1969 : droit des traités
# Établir une mission
@flow De la décision à la prise de fonctions
- Accord mutuel pour établir des relations diplomatiques
- Demande d'agrément pour le chef de mission (article 4)
- Nomination et lettres de créance
- Remise des copies figurées au ministère, puis des lettres de créance au chef de l'État
- Prise de fonctions ; rang fixé par la date de remise
@end
# Privilèges et immunités (1961)
Inviolabilité des locaux (article 22), des archives (24), de la correspondance et de la valise (27)
Inviolabilité de la personne de l'agent (29) ; immunité de juridiction pénale totale (31) ; renonciation par l'État accréditant (32)
Persona non grata : à tout moment, sans motivation (9)
# Fonctions diplomatiques (article 3)
Représenter, protéger les intérêts, négocier, s'informer, promouvoir les relations amicales
# Les consulats (1963)
Chef de poste admis par l'exequatur
Fonctions : protection des ressortissants, état civil, passeports et visas, assistance aux détenus, actes notariés
Immunités plus limitées : immunité de juridiction pour les actes accomplis dans l'exercice des fonctions
# Le droit des traités (1969)
Négociation, signature (authentification), ratification (consentement), entrée en vigueur, enregistrement à l'ONU
Pacta sunt servanda (26) ; réserves ; jus cogens (53) ; nullité, extinction, suspension
Au Maroc : article 55 de la Constitution (ratification royale, approbation par la loi pour certains traités)
! Ne confondez pas agrément (ambassadeur) et exequatur (consul).`,
};

export const lessonPolitiqueEtrangere: LessonDef = {
  title: "السياسة الخارجية للمغرب: الثوابت والدوائر والملفات",
  lang: "ar",
  content: `# الإطار الدستوري
الملك رئيس الدولة وممثلها الأسمى، يعتمد السفراء ويوقع المعاهدات ويصادق عليها (الفصل 55)
ديباجة الدستور: الانتماء إلى المغرب العربي والأمة العربية الإسلامية، وتقوية الشراكة مع إفريقيا وأوروبا والجوار المتوسطي
# الثوابت
الدفاع عن الوحدة الترابية؛ احترام القانون الدولي؛ التضامن الإفريقي؛ الدفاع عن القضية الفلسطينية والقدس؛ الحوار والوساطة
# الدوائر
@mind دوائر السياسة الخارجية
المغرب
- إفريقيا
-- العودة إلى الاتحاد الإفريقي (2017)
-- التعاون جنوب جنوب
-- المبادرة الأطلسية لدول الساحل (2023)
-- أنبوب الغاز نيجيريا المغرب
- العالم العربي والإسلامي
-- جامعة الدول العربية
-- لجنة القدس
- أوروبا والمتوسط
-- الوضع المتقدم (2008)
-- مسار الرباط حول الهجرة
- أمريكا وآسيا
-- اتفاق التبادل الحر مع الولايات المتحدة (2006)
-- تنويع الشراكات
@end
# قضية الصحراء
1975: المسيرة الخضراء؛ 1991: وقف إطلاق النار وإحداث بعثة المينورسو
2007: مبادرة الحكم الذاتي، يصفها مجلس الأمن بالجدية وذات المصداقية
تزايد الدول الداعمة للمبادرة وافتتاح قنصليات بالعيون والداخلة
# أدوات الدبلوماسية الحديثة
الدبلوماسية الاقتصادية، الدبلوماسية الدينية (تكوين الأئمة)، الدبلوماسية الرياضية والثقافية، دبلوماسية المناخ، الدبلوماسية الموازية (البرلمان، المجتمع المدني)، مغاربة العالم
! في الاختبار الشفوي يسأل المترشح غالبا عن مستجدات الأسبوع: تابع بلاغات الوزارة وخطب الملك.`,
};

export const lessonOrgRegionales: LessonDef = {
  title: "Organisations régionales : UA, Ligue arabe, UMA, OCI, UE",
  lang: "fr",
  content: `# Tableau de synthèse
@mind Organisations régionales
Le Maroc dans les organisations
- Union africaine
-- OUA 1963, UA 2002
-- retour du Maroc en 2017
-- siège : Addis-Abeba
- Ligue des États arabes
-- 1945, Le Caire
-- Maroc membre depuis 1958
- Union du Maghreb arabe
-- Marrakech, 17 février 1989
-- 5 États, institutions en sommeil
- OCI
-- après le sommet de Rabat (1969)
-- Comité Al-Qods (1975)
- Union européenne
-- accord d'association (1996, en vigueur 2000)
-- statut avancé (2008)
@end
# Union africaine
Organes : Conférence des chefs d'État, Commission, Conseil de paix et de sécurité, Parlement panafricain
Agenda 2063 ; ZLECAf opérationnelle depuis 2021
# Autres cadres
Accord d'Agadir (Maroc, Tunisie, Égypte, Jordanie) ; Union pour la Méditerranée ; dialogue 5+5
CEDEAO : le Maroc a demandé son adhésion en 2017
! Sujet type : « Le retour du Maroc à l'Union africaine : enjeux et bilan ».`,
};

export const lessonTheoriesRi: LessonDef = {
  title: "Relations internationales : théories et concepts clés",
  lang: "fr",
  content: `# Les grandes théories
@mind Théories des relations internationales
Théories
- Réalisme
-- l'État acteur central
-- puissance et intérêt national
-- Morgenthau, Waltz (néoréalisme)
- Libéralisme
-- coopération, institutions, interdépendance
-- paix démocratique
-- Keohane et Nye
- Constructivisme
-- identités et normes
-- Wendt : « l'anarchie est ce que les États en font »
- Approches critiques
-- marxisme, dépendance (centre et périphérie)
@end
# Concepts à maîtriser
Souveraineté : indépendance et égalité des États (article 2 de la Charte)
Puissance : hard power (militaire, économique) et soft power (attractivité, culture), smart power
Multilatéralisme et minilatéralisme ; gouvernance mondiale ; sécurité collective
Mondialisation, régionalisation, multipolarité
Non-ingérence et responsabilité de protéger (2005)
# Méthode pour une dissertation de RI
Définir les termes, situer historiquement, problématiser, construire deux parties, illustrer par des exemples précis (dont le Maroc)
! Citez des dates et des textes : un correcteur valorise un exemple précis plus qu'une affirmation générale.`,
};

export const lessonRedactionDiplo: LessonDef = {
  title: "Rédaction diplomatique : note verbale, aide-mémoire, communiqué",
  lang: "fr",
  content: `# Les principaux documents
@mind Correspondance diplomatique
Documents
- Note verbale
-- rédigée à la troisième personne
-- non signée, timbre ou paraphe
-- formule de courtoisie au début et à la fin
- Note diplomatique signée
-- à la première personne, signée par le chef de mission ou le ministre
- Aide-mémoire
-- remis en main propre pour résumer une position
-- sans formule de courtoisie
- Communiqué conjoint
-- publié à l'issue d'une visite ou d'une négociation
- Mémorandum
-- exposé détaillé d'une question
@end
# Structure d'une note verbale
Ouverture : « L'Ambassade du Royaume du Maroc présente ses compliments au Ministère des Affaires étrangères de … et a l'honneur de … »
Corps : objet précis, informations, demande
Clôture : « L'Ambassade du Royaume du Maroc saisit cette occasion pour renouveler au Ministère … les assurances de sa haute considération. »
Lieu, date, cachet
# Règles de style
Courtoisie, précision, neutralité ; pas d'abréviations ; titres et appellations exacts (Son Excellence, Majesté)
# Protocole
Préséance : ordre fixé par la date de remise des lettres de créance
Pavoisement, plan de table, accueil des délégations
! L'épreuve de traduction (arabe, français, anglais ou espagnol) utilise souvent ce type de documents : apprenez les formules dans les trois langues.`,
};
