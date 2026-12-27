/**
 * Ministry of Industry and Commerce · notice for the five concours of 21 March 2027 (35 posts).
 * Adds what the app did not cover yet: agro-economics / economic and social development (engineer),
 * metrology and quality (administrator 2nd grade), automotive mechanics (assistant technician
 * 2nd grade), plus a common test on the ministry's missions. No past paper is published:
 * original questions on the programme of the notice.
 */
import type { ExamDef, LessonDef } from "./content";

export const indAgroEco: ExamDef = {
  title: "Agroéconomie et ingénierie du développement économique et social",
  lang: "fr",
  durationMin: 25,
  questions: [
    { text: "L'élasticité-prix de la demande d'un bien est de −0,4. Si le prix augmente de 10 %, la quantité demandée :", options: ["Baisse de 4 %", "Baisse de 40 %", "Augmente de 4 %", "Ne change pas"], answer: 0, explanation: "Variation de la quantité = −0,4 × 10 % = −4 % : la demande est inélastique (|e| < 1), typique des produits alimentaires de base." },
    { text: "Selon la loi d'Engel, quand le revenu d'un ménage augmente :", options: ["La part de son budget consacrée à l'alimentation diminue", "La part de l'alimentation augmente", "Il consomme moins de biens de luxe", "Son épargne diminue"], answer: 0, explanation: "Les dépenses alimentaires augmentent moins vite que le revenu : leur part relative baisse." },
    { text: "La valeur actuelle nette (VAN) d'un projet est positive. Cela signifie que :", options: ["Le projet crée de la valeur au taux d'actualisation retenu", "Le projet est forcément sans risque", "Le délai de récupération est inférieur à un an", "Le TRI est nul"], answer: 0, explanation: "Les flux actualisés couvrent l'investissement : le TRI est alors supérieur au taux d'actualisation." },
    { text: "Le taux de rendement interne (TRI) est :", options: ["Le taux d'actualisation qui annule la VAN", "Le taux d'intérêt de la banque centrale", "Le rapport bénéfice / chiffre d'affaires", "Le taux d'inflation prévu"], answer: 0, explanation: "On accepte le projet si son TRI dépasse le coût du capital." },
    { text: "Dans l'analyse économique d'un projet public (analyse coûts-avantages), on retient :", options: ["Uniquement les recettes financières de l'organisme", "Tous les coûts et avantages pour la collectivité, y compris les effets externes", "Seulement le coût de construction", "Uniquement les impôts payés"], answer: 1, explanation: "L'analyse financière se limite à l'opérateur ; l'analyse économique mesure l'intérêt pour la société (emplois, temps gagné, pollution...)." },
    { text: "Le cadre logique d'un projet de développement présente notamment :", options: ["Objectif global, objectif spécifique, résultats, activités, indicateurs et hypothèses", "Uniquement le budget", "Le seul calendrier des travaux", "L'organigramme du ministère"], answer: 0, explanation: "C'est l'outil standard de planification et de suivi-évaluation des bailleurs de fonds." },
    { text: "La stratégie agricole « Génération Green » couvre la période :", options: ["2008-2020", "2020-2030", "2014-2020", "2021-2035"], answer: 1, explanation: "Elle succède au Plan Maroc Vert (2008-2020) et met l'accent sur l'élément humain et la classe moyenne agricole." },
    { text: "Le Plan Maroc Vert reposait sur deux piliers :", options: ["Pilier I : agriculture moderne à haute valeur ajoutée ; pilier II : agriculture solidaire des petits exploitants", "Pilier I : industrie ; pilier II : tourisme", "Pilier I : pêche ; pilier II : forêts", "Pilier I : exportations ; pilier II : importations"], answer: 0, explanation: "Le pilier II visait la mise à niveau des petites exploitations des zones difficiles." },
    { text: "L'Initiative nationale pour le développement humain (INDH) a été lancée en :", options: ["1999", "2005", "2011", "2018"], answer: 1, explanation: "Lancée par le Roi le 18 mai 2005 ; sa troisième phase couvre 2019-2023 puis a été prolongée." },
    { text: "L'indice de développement humain (IDH) du PNUD combine :", options: ["La santé (espérance de vie), l'éducation et le revenu par habitant", "Le PIB, l'inflation et le chômage", "La population, la superficie et le climat", "Les exportations et les importations"], answer: 0, explanation: "Trois dimensions : vie longue et en bonne santé, savoir, niveau de vie décent." },
    { text: "Le coefficient de Gini mesure :", options: ["L'inflation", "Les inégalités de répartition (revenus, dépenses)", "La croissance du PIB", "La productivité agricole"], answer: 1, explanation: "0 = égalité parfaite, 1 = inégalité maximale." },
    { text: "La théorie de l'avantage comparatif (Ricardo) affirme qu'un pays a intérêt à :", options: ["Tout produire lui-même", "Se spécialiser dans les productions où son coût relatif est le plus faible et échanger", "Interdire les importations", "Exporter uniquement des matières premières"], answer: 1, explanation: "Même un pays moins productif partout gagne à l'échange s'il se spécialise selon ses coûts relatifs." },
    { text: "Une externalité négative est :", options: ["Un coût supporté par des tiers sans compensation (ex. : pollution d'une nappe par des intrants)", "Une taxe à l'exportation", "Une subvention agricole", "Un bénéfice non distribué"], answer: 0, explanation: "Elle justifie une intervention publique : taxe, norme, quotas." },
    { text: "Au Maroc, les coopératives sont régies par la loi :", options: ["112-12", "31-08", "65-00", "17-95"], answer: 0, explanation: "Loi 112-12 ; l'Office du développement de la coopération (ODCo) les accompagne. 17-95 concerne les SA." },
    { text: "Une chaîne de valeur agro-industrielle désigne :", options: ["L'ensemble des étapes de la production à la consommation (intrants, production, transformation, distribution)", "Le prix de vente final", "Le seul circuit d'exportation", "La liste des coopératives d'une région"], answer: 0, explanation: "L'agrégation (Plan Maroc Vert) visait à mieux organiser ces chaînes autour d'agrégateurs." },
    { text: "Le Nouveau modèle de développement (NMD) a été présenté au Roi en :", options: ["2019", "2021", "2015", "2023"], answer: 1, explanation: "Rapport de la Commission spéciale présidée par Chakib Benmoussa, remis en mai 2021, avec des objectifs à l'horizon 2035." },
    { text: "Les économies d'échelle signifient que :", options: ["Le coût unitaire baisse quand la quantité produite augmente", "Le prix augmente avec la production", "Les coûts fixes disparaissent", "La qualité baisse"], answer: 0, explanation: "Les coûts fixes sont répartis sur un plus grand volume." },
    { text: "Le stress hydrique au Maroc pousse les politiques agricoles vers :", options: ["L'extension de l'irrigation gravitaire", "L'irrigation localisée (goutte-à-goutte), le dessalement et la réutilisation des eaux usées", "L'abandon de toute irrigation", "La culture exclusive de la canne à sucre"], answer: 1, explanation: "Programme national pour l'approvisionnement en eau potable et l'irrigation 2020-2027." },
  ],
};

export const indMetroQualite: ExamDef = {
  title: "Métrologie, qualité et sciences analytiques",
  lang: "fr",
  durationMin: 25,
  questions: [
    { text: "L'étalonnage d'un instrument consiste à :", options: ["Le réparer", "Établir la relation entre ses indications et les valeurs d'un étalon, avec leur incertitude", "Le peindre aux couleurs de l'entreprise", "Le remplacer chaque année"], answer: 1, explanation: "La vérification, elle, compare le résultat à une tolérance pour déclarer l'instrument conforme ou non." },
    { text: "La traçabilité métrologique d'un résultat signifie :", options: ["Qu'on peut le relier aux unités du SI par une chaîne ininterrompue d'étalonnages documentés", "Qu'il est enregistré dans un logiciel", "Qu'il a été mesuré deux fois", "Qu'il est signé par un responsable"], answer: 0, explanation: "Chaque maillon de la chaîne apporte sa contribution d'incertitude." },
    { text: "Combien d'unités de base compte le Système international (SI) ?", options: ["5", "7", "9", "12"], answer: 1, explanation: "Mètre, kilogramme, seconde, ampère, kelvin, mole, candela." },
    { text: "L'unité SI de température thermodynamique est :", options: ["Le degré Celsius", "Le kelvin", "Le degré Fahrenheit", "Le joule"], answer: 1, explanation: "T(K) = t(°C) + 273,15." },
    { text: "La répétabilité d'une mesure correspond à :", options: ["L'étroitesse de l'accord entre mesures répétées dans les mêmes conditions (même opérateur, même instrument, courte durée)", "L'accord entre laboratoires différents", "L'écart à la valeur vraie", "La résolution de l'afficheur"], answer: 0, explanation: "La reproductibilité fait varier les conditions (opérateur, laboratoire, jour)." },
    { text: "Une incertitude élargie calculée avec un facteur d'élargissement k = 2 correspond à un niveau de confiance d'environ :", options: ["68 %", "95 %", "99,7 %", "50 %"], answer: 1, explanation: "Pour une loi normale : k = 1 ≈ 68 %, k = 2 ≈ 95 %, k = 3 ≈ 99,7 %." },
    { text: "Une évaluation d'incertitude de type A repose sur :", options: ["L'analyse statistique de séries de mesures", "Les certificats d'étalonnage et la documentation du fabricant", "L'avis de l'opérateur", "Le prix de l'instrument"], answer: 0, explanation: "Le type B utilise les autres informations (certificats, résolution, spécifications)." },
    { text: "La norme ISO/IEC 17025 définit les exigences pour :", options: ["Les systèmes de management environnemental", "La compétence des laboratoires d'étalonnage et d'essais", "La sécurité de l'information", "La santé et la sécurité au travail"], answer: 1, explanation: "Elle sert de base à l'accréditation des laboratoires." },
    { text: "Au Maroc, l'organisme national de normalisation est :", options: ["L'IMANOR", "L'ONSSA", "L'ANRT", "L'OMPIC"], answer: 0, explanation: "Institut marocain de normalisation, créé par la loi 12-06 relative à la normalisation, à la certification et à l'accréditation." },
    { text: "L'accréditation des organismes d'évaluation de la conformité au Maroc relève :", options: ["Du SEMAC (Service marocain d'accréditation)", "De la DGSN", "De Bank Al-Maghrib", "Du HCP"], answer: 0, explanation: "Le SEMAC relève du ministère chargé de l'industrie." },
    { text: "La norme ISO 9001 porte sur :", options: ["Le management de la qualité", "Le management environnemental", "La sécurité alimentaire", "Le management de l'énergie"], answer: 0, explanation: "ISO 14001 : environnement ; ISO 22000 : sécurité des denrées ; ISO 50001 : énergie." },
    { text: "Le cycle PDCA (roue de Deming) signifie :", options: ["Plan, Do, Check, Act", "Produce, Deliver, Control, Audit", "Prévoir, Décider, Contrôler, Archiver", "Plan, Design, Correct, Apply"], answer: 0, explanation: "Planifier, réaliser, vérifier, agir : la base de l'amélioration continue." },
    { text: "Le diagramme d'Ishikawa (5M) sert à :", options: ["Classer les causes possibles d'un problème : matière, matériel, méthode, main-d'œuvre, milieu", "Calculer une incertitude", "Planifier un projet", "Représenter un budget"], answer: 0, explanation: "On l'appelle aussi diagramme causes-effet ou en arête de poisson." },
    { text: "Le diagramme de Pareto permet de :", options: ["Identifier les quelques causes qui expliquent la majorité des défauts (règle des 80/20)", "Suivre la température d'un four", "Calculer une moyenne", "Tracer un organigramme"], answer: 0, explanation: "On traite en priorité les causes les plus fréquentes ou coûteuses." },
    { text: "Une carte de contrôle (Shewhart) sert à :", options: ["Surveiller la stabilité d'un procédé dans le temps grâce à des limites de contrôle", "Contrôler les accès à l'usine", "Vérifier les factures", "Calculer le coût de revient"], answer: 0, explanation: "Un point hors limites signale une cause spéciale à rechercher." },
    { text: "En spectrophotométrie UV-visible, la loi de Beer-Lambert indique que l'absorbance est proportionnelle :", options: ["À la concentration de l'espèce absorbante et à la longueur du trajet optique", "À la masse de l'échantillon uniquement", "À la température", "Au volume du flacon"], answer: 0, explanation: "A = ε × l × c." },
    { text: "La chromatographie liquide haute performance (HPLC) sert principalement à :", options: ["Séparer, identifier et doser les constituants d'un mélange", "Mesurer une masse", "Mesurer un pH", "Stériliser des échantillons"], answer: 0, explanation: "Utilisée pour les contaminants, additifs, résidus de pesticides..." },
    { text: "Dans l'analyse des eaux usées, la DCO mesure :", options: ["La quantité d'oxygène nécessaire pour oxyder chimiquement la matière présente", "La température de l'eau", "La dureté de l'eau", "Le débit de rejet"], answer: 0, explanation: "La DBO5 mesure la part biodégradable en 5 jours ; le rapport DCO/DBO5 renseigne sur la biodégradabilité." },
  ],
};

export const indMecaAuto: ExamDef = {
  title: "Mécanique automobile : moteur, freinage, électricité et entretien",
  lang: "fr",
  durationMin: 25,
  questions: [
    { text: "Les quatre temps d'un moteur à combustion interne sont, dans l'ordre :", options: ["Admission, compression, combustion-détente, échappement", "Compression, admission, échappement, détente", "Admission, détente, compression, échappement", "Injection, allumage, refroidissement, graissage"], answer: 0, explanation: "Le cycle complet se fait en deux tours de vilebrequin." },
    { text: "Dans un moteur Diesel, l'inflammation du mélange est obtenue :", options: ["Par une bougie d'allumage", "Par la chaleur de l'air fortement comprimé (auto-inflammation)", "Par une étincelle de l'alternateur", "Par le démarreur"], answer: 1, explanation: "Les bougies de préchauffage aident seulement au démarrage à froid." },
    { text: "La courroie de distribution sert à :", options: ["Entraîner l'alternateur seulement", "Synchroniser l'arbre à cames avec le vilebrequin", "Faire tourner les roues", "Refroidir le moteur"], answer: 1, explanation: "Sa rupture peut provoquer le contact soupapes-pistons : elle se remplace selon le kilométrage préconisé." },
    { text: "L'indication 5W-30 sur une huile moteur désigne :", options: ["Sa viscosité à froid (5W) et à chaud (30)", "Sa date de fabrication", "Sa contenance en litres", "Son prix"], answer: 0, explanation: "Plus le chiffre avant W est bas, plus l'huile est fluide à froid." },
    { text: "Le liquide de frein (DOT 4) doit être remplacé périodiquement surtout parce qu'il :", options: ["S'évapore", "Absorbe l'humidité (hygroscopique), ce qui abaisse son point d'ébullition", "Change de couleur", "Gèle en été"], answer: 1, explanation: "De l'eau dans le circuit peut créer des bulles de vapeur au freinage intense : la pédale devient spongieuse." },
    { text: "Le système ABS a pour rôle :", options: ["D'augmenter la vitesse maximale", "D'empêcher le blocage des roues au freinage pour garder la maîtrise de la direction", "De réduire la consommation", "De gonfler les pneus"], answer: 1, explanation: "Des capteurs de vitesse de roue commandent un modulateur de pression." },
    { text: "La tension nominale de la batterie d'une voiture particulière est généralement de :", options: ["6 V", "12 V", "24 V", "220 V"], answer: 1, explanation: "Moteur tournant, l'alternateur la recharge à environ 13,8 à 14,5 V." },
    { text: "L'alternateur sert à :", options: ["Démarrer le moteur", "Produire le courant qui recharge la batterie et alimente les équipements moteur tournant", "Refroidir le moteur", "Commander l'embrayage"], answer: 1, explanation: "C'est le démarreur qui lance le moteur." },
    { text: "Pour mesurer une tension, un multimètre se branche :", options: ["En série dans le circuit", "En parallèle (en dérivation) sur l'élément", "Hors du circuit", "Sur la carrosserie seulement"], answer: 1, explanation: "Un ampèremètre se branche en série." },
    { text: "La prise OBD d'un véhicule permet :", options: ["De gonfler les pneus", "De lire les codes défauts et paramètres des calculateurs avec un outil de diagnostic", "De recharger la batterie", "De régler les phares"], answer: 1, explanation: "Les codes défauts commencent par P (moteur), C (châssis), B (carrosserie) ou U (réseau)." },
    { text: "La sonde lambda est placée :", options: ["Dans le réservoir", "Dans la ligne d'échappement, pour mesurer l'oxygène des gaz et ajuster le mélange", "Dans le radiateur", "Dans la boîte de vitesses"], answer: 1, explanation: "Elle permet au calculateur de garder un mélange proche de la stœchiométrie pour le catalyseur." },
    { text: "Le pot catalytique sert à :", options: ["Réduire le bruit uniquement", "Transformer les gaz polluants (CO, HC, NOx) en gaz moins nocifs", "Augmenter la puissance", "Refroidir l'échappement"], answer: 1, explanation: "Le silencieux réduit le bruit." },
    { text: "Le rôle de l'embrayage est :", options: ["De freiner le véhicule", "D'accoupler ou désaccoupler le moteur et la boîte de vitesses", "De refroidir le moteur", "De diriger les roues"], answer: 1, explanation: "Il permet de démarrer et de changer de rapport sans à-coups." },
    { text: "Le différentiel permet :", options: ["Aux roues motrices de tourner à des vitesses différentes en virage", "De changer de rapport", "De freiner les roues arrière", "D'alimenter les injecteurs"], answer: 0, explanation: "En virage, la roue extérieure parcourt plus de distance que la roue intérieure." },
    { text: "Une usure anormale du pneu sur un seul bord indique le plus souvent :", options: ["Un mauvais réglage de la géométrie (parallélisme, carrossage)", "Une batterie faible", "Une huile trop épaisse", "Un filtre à air sale"], answer: 0, explanation: "Un sous-gonflage use les deux bords ; un surgonflage use le centre." },
    { text: "La clé dynamométrique sert à :", options: ["Serrer une vis ou un écrou au couple préconisé par le constructeur", "Mesurer la pression des pneus", "Démonter les pneus", "Contrôler la tension de la batterie"], answer: 0, explanation: "Indispensable pour les roues, la culasse et les étriers de frein." },
    { text: "Avant de travailler sous un véhicule soulevé par un cric, il faut :", options: ["Laisser le moteur tourner", "Le caler sur des chandelles adaptées, sur un sol plat et stable", "Débrancher seulement l'autoradio", "Desserrer le frein à main"], answer: 1, explanation: "Un cric seul n'est pas un moyen de maintien : risque d'écrasement." },
    { text: "Les huiles moteur usagées doivent être :", options: ["Versées dans le réseau d'égout", "Stockées puis remises à un collecteur agréé pour traitement", "Brûlées dans l'atelier", "Mélangées aux ordures ménagères"], answer: 1, explanation: "Ce sont des déchets dangereux (loi 28-00 relative à la gestion des déchets)." },
    { text: "Le permis de conduire de catégorie B, exigé par l'annonce, autorise la conduite :", options: ["Des poids lourds de plus de 7,5 tonnes", "Des véhicules de 3 500 kg au plus et de 8 places assises au plus en plus du conducteur", "Des autocars", "Uniquement des motocyclettes"], answer: 1, explanation: "Les camions relèvent des catégories C, les autocars des catégories D." },
  ],
};

export const indMissions: ExamDef = {
  title: "مهام وزارة الصناعة والتجارة والاستثمار والإدماج الاقتصادي (اختبار مشترك)",
  lang: "ar",
  durationMin: 15,
  common: true,
  questions: [
    { text: "ما هو القانون الإطار بمثابة ميثاق الاستثمار الجديد؟", options: ["القانون الإطار 03.22", "القانون 17.95", "القانون 31.08", "القانون 12.06"], answer: 0, explanation: "صدر سنة 2022، ويهدف إلى رفع حصة الاستثمار الخاص وإحداث مناصب الشغل وتقليص الفوارق المجالية." },
    { text: "أي استراتيجية صناعية اعتمدت مقاربة « المنظومات الصناعية » (écosystèmes industriels)؟", options: ["مخطط تسريع التنمية الصناعية 2014-2020", "مخطط المغرب الأخضر", "رؤية 2020 للسياحة", "مخطط أليوتيس"], answer: 0, explanation: "جمع الفاعلين الكبار والمقاولات الصغرى والمتوسطة في منظومات مندمجة مثل السيارات والطيران." },
    { text: "ما هي المؤسسة المكلفة بتنمية الاستثمارات والصادرات؟", options: ["الوكالة المغربية لتنمية الاستثمارات والصادرات (AMDIE)", "مكتب الصرف", "المكتب الوطني للسلامة الصحية للمنتجات الغذائية", "بنك المغرب"], answer: 0, explanation: "تعرف تجاريا باسم Morocco Now لجلب الاستثمار." },
    { text: "ما هي المؤسسة المكلفة بحماية الملكية الصناعية (البراءات والعلامات) ومسك السجل التجاري المركزي؟", options: ["المكتب المغربي للملكية الصناعية والتجارية (OMPIC)", "المعهد المغربي للتقييس", "الخزينة العامة للمملكة", "المندوبية السامية للتخطيط"], answer: 0, explanation: "OMPIC يمنح أيضا الشهادة السلبية لإحداث المقاولات." },
    { text: "ما هي الوكالة الوطنية المكلفة بدعم المقاولات الصغرى والمتوسطة؟", options: ["المغرب للمقاولات الصغرى والمتوسطة (Maroc PME)", "صندوق الإيداع والتدبير", "مجلس المنافسة", "الوكالة الوطنية للموانئ"], answer: 0, explanation: "خلفت الوكالة الوطنية لإنعاش المقاولة الصغرى والمتوسطة (ANPME)." },
    { text: "أي قانون يتعلق بحرية الأسعار والمنافسة؟", options: ["104.12", "31.08", "28.07", "114.13"], answer: 0, explanation: "31.08 لحماية المستهلك، 28.07 للسلامة الصحية للمنتجات الغذائية، 114.13 لنظام المقاول الذاتي." },
    { text: "القانون 31.08 يتعلق بـ:", options: ["تدابير حماية المستهلك", "الصفقات العمومية", "الشركات المجهولة الاسم", "قانون الشغل"], answer: 0, explanation: "الإعلام، الإشهار الكاذب، الشروط التعسفية، حق التراجع في البيع عن بعد." },
    { text: "في أي سنة دخل اتفاق التبادل الحر بين المغرب والولايات المتحدة الأمريكية حيز التنفيذ؟", options: ["2006", "2000", "2012", "1996"], answer: 0, explanation: "وُقّع سنة 2004 ودخل حيز التنفيذ في يناير 2006." },
    { text: "اتفاقية أكادير للتبادل الحر تجمع المغرب مع:", options: ["تونس ومصر والأردن", "فرنسا وإسبانيا", "السينغال ومالي", "دول الخليج"], answer: 0, explanation: "وُقّعت سنة 2004 في إطار منطقة التبادل الحر العربية المتوسطية." },
    { text: "قطاع السيارات بالمغرب يتمركز أساسا في:", options: ["طنجة والقنيطرة", "الراشيدية وورزازات", "العيون والداخلة", "إفران وأزرو"], answer: 0, explanation: "مصنع رونو بطنجة المتوسط، وستيلانتيس بالمنطقة الحرة لأطلانتيك القنيطرة." },
    { text: "القانون 114.13 يتعلق بـ:", options: ["نظام المقاول الذاتي", "الشركات ذات المسؤولية المحدودة", "التعاونيات", "الملكية الصناعية"], answer: 0, explanation: "نظام مبسط لممارسة نشاط فردي مع ضريبة مخففة على رقم المعاملات." },
    { text: "مناطق التسريع الصناعي (Zones d'accélération industrielle) هي:", options: ["مناطق تحفيزية للصناعة والتصدير بامتيازات جبائية وجمركية", "أحياء سكنية جديدة", "مناطق فلاحية سقوية", "محميات طبيعية"], answer: 0, explanation: "حلت محل التسمية القديمة « المناطق الحرة للتصدير »." },
    { text: "ما هي الهيئة الدستورية المستقلة المكلفة بضمان الشفافية والإنصاف في العلاقات الاقتصادية ومحاربة الاحتكار؟", options: ["مجلس المنافسة", "المجلس الاقتصادي والاجتماعي والبيئي", "الهيئة الوطنية للنزاهة", "المجلس الأعلى للحسابات"], answer: 0, explanation: "الفصل 166 من الدستور." },
    { text: "المواصفات القياسية المغربية (NM) وعلامات المطابقة لها تُعدّها وتمنحها:", options: ["المعهد المغربي للتقييس (IMANOR)", "المكتب الوطني للكهرباء", "إدارة الجمارك فقط", "الجماعات الترابية"], answer: 0, explanation: "IMANOR يُعِد المواصفات القياسية المغربية ويمنح علامات المطابقة." },
  ],
};

export const lessonIndMetro: LessonDef = {
  title: "Métrologie et qualité : l'essentiel",
  lang: "fr",
  content: `# De la mesure à la confiance
@flow Chaîne de traçabilité
- Unités SI : définitions fondées sur des constantes physiques
- Étalons nationaux et laboratoires de référence
- Laboratoires accrédités ISO/IEC 17025 (SEMAC)
- Instruments de l'entreprise, étalonnés périodiquement
- Résultat de mesure accompagné de son incertitude
@end
# Vocabulaire à maîtriser
Étalonnage : relation indication / étalon, avec incertitude
Vérification : comparaison à une tolérance, décision conforme ou non
Répétabilité : mêmes conditions ; reproductibilité : conditions différentes
Justesse : proche de la valeur vraie ; fidélité : mesures groupées
Incertitude type A (statistique) et type B (certificats, résolution) ; élargie avec k = 2 ≈ 95 %
# Qualité
@flow Amélioration continue (PDCA)
- Plan : objectifs, processus, ressources
- Do : mise en œuvre
- Check : mesures, audits, indicateurs
- Act : actions correctives et préventives
@end
Outils : Ishikawa (5M), Pareto (80/20), cartes de contrôle, 5 pourquoi, AMDEC
Normes : ISO 9001 (qualité), ISO 14001 (environnement), ISO 45001 (sécurité), ISO 22000 (aliments)
Maroc : loi 12-06 ; IMANOR (normalisation) ; SEMAC (accréditation)
! Piège fréquent : confondre étalonnage et vérification, ou justesse et fidélité.`,
};

export const lessonIndMeca: LessonDef = {
  title: "Mécanique automobile : fiche de révision",
  lang: "fr",
  content: `# Le moteur à quatre temps
@flow Un cycle = deux tours de vilebrequin
- Admission : la soupape d'admission s'ouvre, le piston descend
- Compression : soupapes fermées, le piston remonte
- Combustion-détente : étincelle (essence) ou auto-inflammation (Diesel)
- Échappement : la soupape d'échappement s'ouvre, les gaz sortent
@end
# Systèmes à connaître
Distribution : courroie ou chaîne qui synchronise arbre à cames et vilebrequin
Lubrification : huile (ex. 5W-30), filtre, vidange selon le kilométrage
Refroidissement : radiateur, pompe à eau, thermostat, liquide de refroidissement
Freinage : disques, plaquettes, liquide DOT 4 (hygroscopique), ABS
Transmission : embrayage, boîte de vitesses, différentiel
Électricité : batterie 12 V, alternateur (≈ 14 V en charge), démarreur
Dépollution : sonde lambda, catalyseur, filtre à particules (Diesel)
# Diagnostic et sécurité
Prise OBD : codes P (moteur), C (châssis), B (carrosserie), U (réseau)
Multimètre : tension en parallèle, intensité en série
Toujours caler le véhicule sur chandelles ; serrer au couple avec une clé dynamométrique
Huiles et batteries usagées : déchets dangereux à remettre à un collecteur agréé
! L'oral comporte souvent une épreuve pratique : diagnostiquer une panne et expliquer sa démarche.`,
};

export const lessonIndMinistere: LessonDef = {
  title: "وزارة الصناعة والتجارة: المهام والمؤسسات والاستراتيجيات",
  lang: "ar",
  content: `# مهام الوزارة
إعداد وتنفيذ سياسة الحكومة في الصناعة والتجارة الداخلية والخارجية والاستثمار والإدماج الاقتصادي
تأطير التقييس والجودة والقياسة وحماية المستهلك
دعم المقاولات الصغرى والمتوسطة والمقاول الذاتي
# المحطات الكبرى
@flow من الإقلاع إلى ميثاق الاستثمار
- 2005: مخطط إقلاع (Émergence)
- 2009: الميثاق الوطني للإقلاع الصناعي
- 2014: مخطط تسريع التنمية الصناعية والمنظومات الصناعية
- 2022: القانون الإطار 03.22 بمثابة ميثاق الاستثمار
@end
# المؤسسات التابعة أو الشريكة
AMDIE: تنمية الاستثمارات والصادرات
OMPIC: الملكية الصناعية والتجارية والسجل التجاري المركزي
IMANOR: التقييس والشهادة بالمطابقة ؛ SEMAC: الاعتماد
Maroc PME: دعم المقاولات الصغرى والمتوسطة
# نصوص قانونية تتكرر في الامتحان
31.08 حماية المستهلك ؛ 104.12 حرية الأسعار والمنافسة ؛ 12.06 التقييس والشهادة والاعتماد ؛ 114.13 المقاول الذاتي
! سؤال شفوي متكرر: ما دور الوزارة في جلب الاستثمار وتحسين مناخ الأعمال؟`,
};
