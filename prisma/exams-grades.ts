/**
 * Exams written for specific grades. Topics follow the structure of past papers
 * (general test + specialty test: Merise/SQL, OSI/TCP-IP, network hardware, building site,
 * structures...). Questions are original, written in the style of those papers.
 */
import type { ExamDef } from "./content";

export const cultureGenerale: ExamDef = {
  common: true,
  title: "الاختبار العام: الثقافة العامة والتنظيم الإداري",
  lang: "ar",
  durationMin: 15,
  questions: [
    { text: "صدر النظام الأساسي العام للوظيفة العمومية بمقتضى ظهير:", options: ["24 فبراير 1958", "12 غشت 1913", "29 يوليوز 2011", "2 يونيو 2015"], answer: 0, explanation: "الظهير الشريف رقم 1.58.008 بتاريخ 24 فبراير 1958، وقد عُدّل عدة مرات." },
    { text: "أي مما يلي ليس من المبادئ التقليدية للمرفق العام؟", options: ["الاستمرارية", "المساواة", "قابلية التكيف", "تحقيق الربح"], answer: 3, explanation: "المرفق العام يهدف إلى تحقيق المصلحة العامة، لا الربح. مبادئه: الاستمرارية، المساواة، التكيف." },
    { text: "حسب الفصل 5 من دستور 2011، اللغات الرسمية للدولة هي:", options: ["العربية فقط", "العربية والأمازيغية", "العربية والفرنسية", "العربية والأمازيغية والحسانية"], answer: 1, explanation: "العربية تظل اللغة الرسمية للدولة، وتعد الأمازيغية أيضا لغة رسمية. الحسانية مكون ثقافي تعمل الدولة على صيانته." },
    { text: "الميثاق الوطني للاتمركز الإداري صدر بمقتضى المرسوم رقم:", options: ["2.17.618", "2.12.349", "2.05.72", "2.10.452"], answer: 0, explanation: "مرسوم 2.17.618 بتاريخ 26 دجنبر 2018 بمثابة ميثاق وطني للاتمركز الإداري." },
    { text: "القانون رقم 55.19 يتعلق بـ:", options: ["الحق في الحصول على المعلومات", "تبسيط المساطر والإجراءات الإدارية", "الأمن السيبراني", "حماية المعطيات الشخصية"], answer: 1, explanation: "القانون 55.19 المتعلق بتبسيط المساطر والإجراءات الإدارية (2020)." },
    { text: "الحق في الحصول على المعلومات مكرس في الفصل ... من الدستور، ونظمه القانون ...", options: ["27 والقانون 31.13", "19 والقانون 09.08", "154 والقانون 55.19", "6 والقانون 103.13"], answer: 0, explanation: "الفصل 27 من الدستور، والقانون 31.13 المتعلق بالحق في الحصول على المعلومات." },
    { text: "يتكون البرلمان المغربي من:", options: ["مجلس واحد", "مجلس النواب ومجلس المستشارين", "مجلس النواب والمجلس الاقتصادي والاجتماعي", "مجلس المستشارين والمحكمة الدستورية"], answer: 1, explanation: "الفصل 60 من الدستور: يتكون البرلمان من مجلسين، مجلس النواب ومجلس المستشارين." },
    { text: "اللاتمركز الإداري يعني:", options: ["نقل اختصاصات من الدولة إلى الجماعات الترابية المنتخبة", "نقل سلطة القرار من الإدارة المركزية إلى مصالحها الخارجية التابعة لها", "خوصصة المرافق العمومية", "إلغاء الوزارات"], answer: 1, explanation: "اللاتمركز توزيع داخل نفس الشخص المعنوي (الدولة)؛ اللامركزية نقل إلى أشخاص معنوية مستقلة منتخبة." },
    { text: "قُدِّم تقرير النموذج التنموي الجديد سنة:", options: ["2011", "2015", "2021", "2024"], answer: 2, explanation: "قدمت اللجنة الخاصة بالنموذج التنموي تقريرها العام إلى جلالة الملك في ماي 2021." },
    { text: "الرقمنة في الإدارة تهدف أساسا إلى:", options: ["تعويض الموظفين بالكامل", "تقريب الإدارة من المرتفق وتبسيط الولوج إلى الخدمات", "رفع الرسوم الإدارية", "إلغاء الوثائق الرسمية"], answer: 1, explanation: "الإدارة الرقمية تهدف إلى خدمات أسرع وأكثر شفافية وأقل تنقلا للمرتفق." },
  ],
};

export const tsInfoMerise: ExamDef = {
  title: "Technicien informatique : Merise, SQL et notions de base",
  lang: "fr",
  durationMin: 12,
  questions: [
    { text: "Dans le cycle de vie d'un logiciel, quelle étape vient juste après l'analyse des besoins ?", options: ["Les tests", "La conception", "La maintenance", "Le déploiement"], answer: 1, explanation: "Ordre classique : analyse des besoins → conception → réalisation (codage) → tests → déploiement → maintenance." },
    { text: "Un avantage d'un SGBD par rapport à la gestion par fichiers est :", options: ["la redondance des données", "l'indépendance et le partage contrôlé des données", "l'absence de sécurité", "l'obligation d'un seul utilisateur"], answer: 1, explanation: "Le SGBD réduit la redondance, assure l'intégrité, la sécurité, l'accès concurrent et l'indépendance des données." },
    { text: "Dans un MCD, la cardinalité (0,n) côté entité CLIENT pour l'association « passe » COMMANDE signifie :", options: ["un client passe exactement une commande", "un client peut passer aucune ou plusieurs commandes", "une commande a plusieurs clients", "un client doit passer au moins n commandes"], answer: 1, explanation: "(0,n) : minimum 0, maximum plusieurs." },
    { text: "Lors du passage du MCD au MLD, une association (1,1)—(0,n) se traduit par :", options: ["une nouvelle table d'association", "une clé étrangère dans la table du côté (1,1)", "la suppression d'une des entités", "une clé primaire composée obligatoire"], answer: 1, explanation: "La table côté (1,1) reçoit la clé primaire de l'autre table comme clé étrangère. Les associations (n,n) donnent une table." },
    { text: "Pour afficher le nombre de clients par ville en ne gardant que les villes de plus de 10 clients, on utilise :", options: ["WHERE COUNT(*) > 10", "GROUP BY ville HAVING COUNT(*) > 10", "ORDER BY ville LIMIT 10", "DISTINCT ville WHERE > 10"], answer: 1, explanation: "WHERE filtre les lignes avant le regroupement ; HAVING filtre les groupes après GROUP BY." },
    { text: "La contrainte qui garantit qu'une colonne identifie chaque ligne de façon unique et non nulle est :", options: ["FOREIGN KEY", "PRIMARY KEY", "CHECK", "DEFAULT"], answer: 1, explanation: "PRIMARY KEY = UNIQUE + NOT NULL." },
    { text: "Dans une architecture 3-tiers, les trois niveaux sont :", options: ["clavier, écran, imprimante", "présentation, logique métier (application), données", "réseau, système, matériel", "client, routeur, serveur"], answer: 1, explanation: "Présentation (client), traitement (serveur d'application), données (serveur de base de données)." },
    { text: "La VoIP désigne :", options: ["un antivirus", "la transmission de la voix sur un réseau IP", "un langage de programmation", "un type de câble"], answer: 1, explanation: "Voice over IP : téléphonie via les réseaux IP." },
  ],
};

export const tsReseaux: ExamDef = {
  title: "Technicien réseaux : OSI, TCP/IP et matériel",
  lang: "fr",
  durationMin: 12,
  questions: [
    { text: "Le rôle principal d'un onduleur (UPS) est :", options: ["accélérer le processeur", "fournir une alimentation de secours et protéger contre les coupures", "connecter deux réseaux", "filtrer les virus"], answer: 1, explanation: "L'onduleur prend le relais par batterie en cas de coupure et régule la tension." },
    { text: "Le nombre décimal 13 s'écrit en binaire :", options: ["1011", "1101", "1110", "1001"], answer: 1, explanation: "13 = 8 + 4 + 1 → 1101." },
    { text: "Combien de couches compte le modèle OSI ?", options: ["4", "5", "7", "9"], answer: 2, explanation: "Physique, liaison, réseau, transport, session, présentation, application." },
    { text: "Le routage (choix du chemin entre réseaux) se fait au niveau de la couche :", options: ["physique", "liaison de données", "réseau", "application"], answer: 2, explanation: "Couche 3 (réseau) : adresses IP et routeurs. Le switch travaille surtout en couche 2." },
    { text: "Contrairement à un hub, un switch :", options: ["envoie chaque trame à tous les ports", "envoie la trame uniquement au port du destinataire grâce aux adresses MAC", "ne fonctionne qu'en Wi-Fi", "attribue les adresses IP"], answer: 1, explanation: "Le switch apprend les adresses MAC et commute ; le hub répète tout sur tous les ports." },
    { text: "La méthode d'accès utilisée par Ethernet classique est :", options: ["CSMA/CD", "Token Ring", "CSMA/CA", "FDMA"], answer: 0, explanation: "CSMA/CD : écoute du support et détection de collision. CSMA/CA est utilisée par le Wi-Fi." },
    { text: "Le protocole qui attribue automatiquement une adresse IP aux postes est :", options: ["DNS", "DHCP", "FTP", "SMTP"], answer: 1, explanation: "DHCP attribue IP, masque, passerelle ; DNS traduit les noms en adresses IP." },
    { text: "L'adresse 192.168.1.10/24 a pour masque :", options: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "255.255.255.255"], answer: 2, explanation: "/24 = 24 bits à 1 = 255.255.255.0." },
  ],
};

export const ingSI: ExamDef = {
  title: "Ingénieur informatique : architecture et génie logiciel",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "Le patron de conception qui garantit qu'une classe n'a qu'une seule instance est :", options: ["Observer", "Singleton", "Factory", "Adapter"], answer: 1, explanation: "Singleton : une instance unique accessible globalement." },
    { text: "Dans ACID, le « I » signifie :", options: ["Intégrité", "Isolation", "Indexation", "Interopérabilité"], answer: 1, explanation: "Atomicité, Cohérence, Isolation, Durabilité." },
    { text: "Une relation est en 3FN si elle est en 2FN et :", options: ["elle n'a pas de clé primaire", "aucun attribut non clé ne dépend d'un autre attribut non clé", "elle contient des attributs multivalués", "elle a plus de trois colonnes"], answer: 1, explanation: "3FN : pas de dépendance transitive entre attributs non clés." },
    { text: "Dans Scrum, la liste priorisée des fonctionnalités du produit s'appelle :", options: ["Sprint review", "Product backlog", "Burndown", "Daily"], answer: 1, explanation: "Le Product Owner gère le product backlog ; le sprint backlog en est extrait pour chaque sprint." },
    { text: "Une API REST est dite « stateless » car :", options: ["elle n'a pas de base de données", "chaque requête contient toutes les informations nécessaires, le serveur ne garde pas l'état de session", "elle ne renvoie jamais d'erreurs", "elle n'utilise pas HTTP"], answer: 1, explanation: "Sans état : le serveur ne mémorise pas le contexte client entre deux requêtes." },
    { text: "Un index sur une colonne de table permet surtout :", options: ["d'accélérer les recherches au prix d'écritures un peu plus lentes", "de chiffrer la colonne", "de supprimer les doublons automatiquement", "d'augmenter la taille maximale de la table"], answer: 0, explanation: "L'index (souvent un arbre B) accélère SELECT/WHERE/JOIN mais doit être mis à jour à chaque écriture." },
    { text: "L'architecture microservices se caractérise par :", options: ["une seule application monolithique", "des services indépendants, déployables séparément et communiquant par API", "l'absence de réseau", "une base de données unique obligatoire pour tous"], answer: 1, explanation: "Chaque service a sa responsabilité et son cycle de déploiement." },
    { text: "Le test qui vérifie une fonction isolément, sans ses dépendances réelles, est :", options: ["le test d'intégration", "le test unitaire", "le test de charge", "la recette utilisateur"], answer: 1, explanation: "Le test unitaire isole une unité de code, souvent avec des mocks." },
  ],
};

export const tsBatiment: ExamDef = {
  title: "Technicien bâtiment : métré, plans et chantier",
  lang: "fr",
  durationMin: 12,
  questions: [
    { text: "Le béton d'une dalle est métré en :", options: ["m", "m²", "m³", "kg"], answer: 2, explanation: "Les bétons se métrent en volume (m³) ; les enduits et carrelages en m² ; les aciers en kg." },
    { text: "Une dalle de 5 m × 4 m et 0,15 m d'épaisseur nécessite un volume de béton de :", options: ["2 m³", "3 m³", "20 m³", "0,6 m³"], answer: 1, explanation: "5 × 4 × 0,15 = 3 m³." },
    { text: "Le dosage courant d'un béton armé pour bâtiment est d'environ :", options: ["150 kg de ciment/m³", "350 kg de ciment/m³", "800 kg de ciment/m³", "50 kg de ciment/m³"], answer: 1, explanation: "Environ 350 kg/m³ pour un béton armé courant ; 150 à 250 kg/m³ pour un béton de propreté." },
    { text: "Le linteau est l'élément qui :", options: ["supporte la maçonnerie au-dessus d'une ouverture", "forme la fondation", "assure l'étanchéité de la toiture", "sert d'escalier"], answer: 0, explanation: "Le linteau franchit une porte ou fenêtre et reprend les charges situées au-dessus." },
    { text: "Le chaînage horizontal sert à :", options: ["décorer la façade", "ceinturer les murs pour solidariser la structure", "évacuer les eaux pluviales", "isoler thermiquement"], answer: 1, explanation: "Les chaînages en béton armé lient les murs et améliorent la tenue, notamment au séisme." },
    { text: "Sur un plan, la vue obtenue en coupant le bâtiment par un plan vertical s'appelle :", options: ["une façade", "une coupe", "un plan de masse", "un plan de situation"], answer: 1, explanation: "La coupe montre les hauteurs, planchers et fondations ; la vue en plan est une coupe horizontale." },
    { text: "L'implantation d'un bâtiment consiste à :", options: ["choisir les couleurs", "reporter sur le terrain la position exacte des axes et des fondations", "calculer le prix", "réceptionner les travaux"], answer: 1, explanation: "On matérialise les axes au moyen de chaises d'implantation, cordeaux et instruments topographiques." },
    { text: "L'enrobage minimal des aciers sert surtout à :", options: ["faciliter le coulage", "protéger les aciers contre la corrosion", "alléger la poutre", "augmenter le métré"], answer: 1, explanation: "La couche de béton protège l'acier de l'humidité et du feu." },
  ],
};

export const ingStructures: ExamDef = {
  title: "Ingénieur génie civil : structures et hydraulique",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "Pour une poutre sur deux appuis simples, de portée L, sous charge uniformément répartie q, le moment maximal vaut :", options: ["qL/2", "qL²/8", "qL²/2", "qL³/48"], answer: 1, explanation: "M max = qL²/8 à mi-portée ; l'effort tranchant max vaut qL/2 aux appuis." },
    { text: "Dans les calculs aux états limites, l'ELU vérifie :", options: ["le confort et la fissuration", "la résistance et la stabilité (ruine)", "uniquement l'esthétique", "le coût"], answer: 1, explanation: "ELU : sécurité vis-à-vis de la ruine. ELS : déformations, fissuration, durabilité en service." },
    { text: "Le coefficient partiel de sécurité habituel du béton à l'ELU (situations courantes) est :", options: ["1,00", "1,15", "1,50", "2,00"], answer: 2, explanation: "γb = 1,5 pour le béton ; γs = 1,15 pour l'acier (BAEL / Eurocode situations durables)." },
    { text: "Le débit dans une conduite de section S où l'eau circule à la vitesse moyenne V est :", options: ["Q = V/S", "Q = V × S", "Q = S/V", "Q = V² × S"], answer: 1, explanation: "Équation de continuité : Q (m³/s) = V (m/s) × S (m²)." },
    { text: "Un écoulement en conduite est généralement laminaire lorsque le nombre de Reynolds est :", options: ["inférieur à environ 2000", "supérieur à 10 000", "égal à 1", "négatif"], answer: 0, explanation: "Re < ~2000 laminaire ; Re > ~4000 turbulent ; entre les deux, zone de transition." },
    { text: "Le théorème de Bernoulli exprime, pour un fluide parfait :", options: ["la conservation de la masse", "la conservation de l'énergie le long d'une ligne de courant", "la loi de Hooke", "la poussée d'Archimède"], answer: 1, explanation: "z + p/ρg + V²/2g = constante (charge totale)." },
    { text: "La flèche d'une poutre augmente si :", options: ["le module d'élasticité E augmente", "l'inertie I augmente", "la portée L augmente", "la charge diminue"], answer: 2, explanation: "La flèche est proportionnelle à qL⁴/(EI) : elle croît fortement avec la portée." },
    { text: "Une structure isostatique est une structure dont :", options: ["les réactions se calculent avec les seules équations de la statique", "les appuis sont tous encastrés", "le nombre d'inconnues dépasse les équations", "il n'y a aucune charge"], answer: 0, explanation: "Isostatique : inconnues = équations d'équilibre. Hyperstatique : plus d'inconnues que d'équations." },
  ],
};
