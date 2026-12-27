/**
 * Ministry of Economy and Finance · Ingénieurs d'État des finances, 1er grade (notice of the
 * 20 September 2026 concours, 103 posts). Written test: QCM or general subject on public
 * policies, the ministry's fields or the specialty (3 h, coef. 2). Original questions.
 */
import type { ExamDef, LessonDef } from "./content";

/* ───────────── Économie - Statistique ───────────── */

export const finIngStat: ExamDef = {
  title: "Statistique et probabilités",
  lang: "fr",
  durationMin: 20,
  questions: [
    { text: "Pour la série 2, 4, 4, 5, 10, la médiane vaut :", options: ["4", "5", "4,5", "25"], answer: 0, explanation: "Valeur centrale de la série ordonnée (3e sur 5). La moyenne vaut 5 : la valeur 10 tire la moyenne vers le haut, pas la médiane." },
    { text: "La variance d'une variable X vérifie : V(aX + b) =", options: ["aV(X) + b", "a²V(X)", "a²V(X) + b", "|a|V(X)"], answer: 1, explanation: "Une constante ajoutée ne change pas la dispersion ; le facteur a sort au carré." },
    { text: "Si X et Y sont indépendantes, alors :", options: ["V(X + Y) = V(X) + V(Y)", "V(X + Y) = V(X) × V(Y)", "E(XY) = E(X) + E(Y)", "Cov(X, Y) = 1"], answer: 0, explanation: "L'indépendance implique une covariance nulle, donc V(X+Y) = V(X) + V(Y) + 2Cov = V(X) + V(Y)." },
    { text: "Une variable de loi binomiale B(n = 10, p = 0,3) a pour espérance :", options: ["0,3", "3", "2,1", "7"], answer: 1, explanation: "E = np = 3 ; la variance vaut np(1 − p) = 2,1." },
    { text: "Pour une loi de Poisson de paramètre λ :", options: ["E(X) = λ et V(X) = λ²", "E(X) = V(X) = λ", "E(X) = 1/λ", "V(X) = 0"], answer: 1, explanation: "Elle modélise le nombre d'événements rares sur un intervalle (arrivées à un guichet, sinistres...)." },
    { text: "Pour une loi normale, environ 95 % des valeurs se trouvent dans l'intervalle :", options: ["μ ± σ", "μ ± 1,96σ", "μ ± 3σ", "μ ± 0,5σ"], answer: 1, explanation: "Environ 68 % dans μ ± σ et 99,7 % dans μ ± 3σ." },
    { text: "Le théorème central limite affirme que :", options: ["toute variable suit une loi normale", "la moyenne de n variables i.i.d. de variance finie tend vers une loi normale quand n est grand", "la variance tend vers 0 pour tout échantillon", "la médiane égale la moyenne"], answer: 1, explanation: "C'est ce qui justifie les intervalles de confiance et les tests sur une moyenne pour de grands échantillons." },
    { text: "L'erreur de première espèce (α) d'un test est :", options: ["accepter H0 alors qu'elle est fausse", "rejeter H0 alors qu'elle est vraie", "la puissance du test", "la taille de l'échantillon"], answer: 1, explanation: "L'erreur de seconde espèce (β) consiste à ne pas rejeter H0 fausse ; la puissance vaut 1 − β." },
    { text: "Au seuil de 5 %, on rejette H0 si la p-value est :", options: ["supérieure à 0,05", "inférieure à 0,05", "égale à 0,95", "négative"], answer: 1, explanation: "La p-value est la probabilité, sous H0, d'observer un résultat au moins aussi extrême." },
    { text: "Le coefficient de corrélation linéaire r est toujours compris entre :", options: ["0 et 1", "−1 et 1", "0 et +∞", "−∞ et +∞"], answer: 1, explanation: "r² est le coefficient de détermination de la régression linéaire simple." },
    { text: "Dans la régression Y = a + bX estimée par les moindres carrés ordinaires, la pente vaut :", options: ["Cov(X, Y) / V(X)", "V(X) / Cov(X, Y)", "E(Y) / E(X)", "r × V(Y)"], answer: 0, explanation: "Et l'ordonnée à l'origine vaut a = Ȳ − bX̄ : la droite passe par le point moyen." },
    { text: "L'hétéroscédasticité des résidus d'une régression signifie :", options: ["des résidus corrélés dans le temps", "une variance des résidus non constante", "une forte corrélation entre variables explicatives", "une moyenne des résidus non nulle"], answer: 1, explanation: "On la détecte par exemple avec le test de White ou de Breusch-Pagan. La corrélation entre explicatives est la multicolinéarité." },
    { text: "Le test du khi-deux d'indépendance s'applique à :", options: ["deux variables qualitatives croisées dans un tableau de contingence", "deux moyennes", "une série temporelle", "une seule variable continue"], answer: 0, explanation: "Il compare les effectifs observés aux effectifs théoriques sous l'hypothèse d'indépendance." },
    { text: "Un indice de prix de Laspeyres utilise des pondérations :", options: ["de la période courante", "de la période de base", "égales", "aléatoires"], answer: 1, explanation: "L'indice de Paasche utilise les quantités de la période courante. L'indice des prix à la consommation du HCP est de type Laspeyres." },
    { text: "Dans un échantillonnage aléatoire stratifié :", options: ["on tire au hasard dans toute la population sans distinction", "on découpe la population en groupes homogènes et on tire dans chacun", "on interroge les volontaires", "on tire une grappe entière"], answer: 1, explanation: "La stratification réduit la variance de l'estimateur quand les strates sont homogènes." },
    { text: "Une série temporelle se décompose classiquement en :", options: ["tendance, saisonnalité et composante irrégulière", "moyenne, médiane et mode", "offre et demande", "prix et quantité"], answer: 0, explanation: "La désaisonnalisation (par exemple X-13) retire la composante saisonnière pour lire la tendance." },
  ],
};

export const finIngEcoQuant: ExamDef = {
  title: "Économie, actuariat et recherche opérationnelle",
  lang: "fr",
  durationMin: 20,
  questions: [
    { text: "La valeur actuelle de 1 100 DH perçus dans un an, au taux de 10 %, est de :", options: ["990 DH", "1 000 DH", "1 100 DH", "1 210 DH"], answer: 1, explanation: "VA = 1 100 / 1,10 = 1 000 DH." },
    { text: "Un capital de 1 000 DH placé 2 ans à 5 % à intérêts composés devient :", options: ["1 100 DH", "1 102,50 DH", "1 050 DH", "1 125 DH"], answer: 1, explanation: "1 000 × 1,05² = 1 102,50 DH. Aux intérêts simples, on obtiendrait 1 100 DH." },
    { text: "La VAN d'un projet est positive. Cela signifie que :", options: ["le projet détruit de la valeur", "le projet rapporte plus que le taux d'actualisation retenu", "le TRI est nul", "le projet est sans risque"], answer: 1, explanation: "Le TRI est le taux qui annule la VAN ; si la VAN est positive au taux d'actualisation, le TRI lui est supérieur." },
    { text: "En actuariat, une table de mortalité donne notamment :", options: ["les taux d'intérêt", "le nombre de survivants à chaque âge, d'où les probabilités de décès et de survie", "les primes d'assurance automobile", "les cours de bourse"], answer: 1, explanation: "Elle sert au calcul des rentes viagères, des retraites et de l'assurance vie." },
    { text: "Le PIB peut se calculer par l'optique des dépenses comme :", options: ["C + I + G + (X − M)", "C + S + T", "salaires + profits uniquement", "X − M"], answer: 0, explanation: "Consommation + investissement + dépenses publiques + exportations nettes." },
    { text: "Le multiplicateur keynésien simple vaut 1 / (1 − c), où c est la propension marginale à consommer. Si c = 0,8, il vaut :", options: ["0,8", "1,25", "5", "8"], answer: 2, explanation: "1 / 0,2 = 5 : une dépense autonome de 1 augmente le revenu de 5 dans ce modèle simplifié." },
    { text: "Le coefficient de Gini mesure :", options: ["l'inflation", "les inégalités de répartition des revenus ou des dépenses", "le chômage", "la croissance"], answer: 1, explanation: "0 = égalité parfaite, 1 = inégalité maximale ; il se lit sur la courbe de Lorenz." },
    { text: "La programmation linéaire cherche à :", options: ["optimiser une fonction linéaire sous contraintes linéaires", "résoudre des équations différentielles", "trier des données", "prévoir des séries temporelles"], answer: 0, explanation: "La méthode du simplexe parcourt les sommets du polyèdre des solutions réalisables." },
    { text: "Dans un problème de programmation linéaire à deux variables, la solution optimale (si elle existe) se trouve :", options: ["au centre du domaine", "en un sommet du domaine des solutions réalisables", "toujours à l'origine", "hors du domaine"], answer: 1, explanation: "C'est la base de la résolution graphique et du simplexe." },
    { text: "La méthode PERT sert à :", options: ["calculer un impôt", "planifier un projet et déterminer son chemin critique", "mesurer l'inflation", "classer des clients"], answer: 1, explanation: "Le chemin critique est la suite de tâches sans marge : tout retard sur l'une retarde tout le projet." },
    { text: "Dans le modèle de Wilson de gestion des stocks, la quantité économique de commande minimise :", options: ["le prix d'achat", "la somme des coûts de commande et des coûts de possession", "le nombre de fournisseurs", "le délai de livraison"], answer: 1, explanation: "Q* = √(2DC / h), avec D la demande, C le coût de commande et h le coût de possession unitaire." },
    { text: "Le taux de change effectif réel tient compte :", options: ["d'une seule devise", "d'un panier de devises des partenaires et des écarts d'inflation", "du seul euro", "des taux d'intérêt seulement"], answer: 1, explanation: "Il mesure la compétitivité-prix ; le dirham est rattaché à un panier euro/dollar." },
    { text: "Une politique budgétaire expansionniste consiste à :", options: ["augmenter les impôts et réduire les dépenses", "augmenter les dépenses publiques ou baisser les impôts", "relever le taux directeur", "vendre des devises"], answer: 1, explanation: "Le taux directeur relève de la politique monétaire de Bank Al-Maghrib." },
    { text: "Le solde budgétaire primaire est :", options: ["le solde global y compris les intérêts de la dette", "le solde hors charges d'intérêts de la dette", "le solde commercial", "le solde de la balance des paiements"], answer: 1, explanation: "Il mesure l'effort budgétaire indépendamment du poids de la dette passée." },
    { text: "Un modèle d'équilibre général calculable sert surtout à :", options: ["tenir la comptabilité d'une entreprise", "simuler l'impact de politiques économiques sur l'ensemble des marchés", "gérer un réseau informatique", "calculer un amortissement"], answer: 1, explanation: "Utilisé par exemple pour évaluer une réforme fiscale ou un accord commercial." },
    { text: "Le ratio dette publique / PIB augmente mécaniquement lorsque :", options: ["le taux d'intérêt apparent de la dette dépasse la croissance nominale, à solde primaire nul", "la croissance dépasse le taux d'intérêt", "le solde primaire est fortement excédentaire", "l'inflation augmente fortement"], answer: 0, explanation: "C'est l'effet « boule de neige » de la dynamique de la dette." },
  ],
};

/* ───────────── Common test: public policies and the ministry ───────────── */

export const finIngPolPub: ExamDef = {
  title: "السياسات العمومية واختصاصات وزارة الاقتصاد والمالية",
  lang: "ar",
  durationMin: 15,
  common: true,
  questions: [
    { text: "القانون التنظيمي لقانون المالية الجاري به العمل هو:", options: ["7.98", "130.13", "113.14", "62.99"], answer: 1, explanation: "صدر سنة 2015، وأدخل البرمجة الميزانياتية متعددة السنوات والتدبير المرتكز على النتائج (البرامج ومؤشرات النجاعة)." },
    { text: "الإدارة المكلفة بتحصيل الضرائب الداخلية (الضريبة على الشركات، الضريبة على الدخل، الضريبة على القيمة المضافة الداخلية) هي:", options: ["إدارة الجمارك والضرائب غير المباشرة", "المديرية العامة للضرائب", "الخزينة العامة للمملكة وحدها", "بنك المغرب"], answer: 1, explanation: "تحصل إدارة الجمارك الرسوم الجمركية والضريبة على القيمة المضافة عند الاستيراد، وتتولى الخزينة تحصيل الديون العمومية الأخرى." },
    { text: "الخزينة العامة للمملكة تتولى أساسا:", options: ["إعداد مشروع قانون المالية", "تنفيذ العمليات المالية للدولة: أداء النفقات ومسك المحاسبة العمومية وتدبير السيولة", "تحديد سعر الفائدة الرئيسي", "إحصاء السكان"], answer: 1, explanation: "يعد مشروع قانون المالية من طرف مديرية الميزانية." },
    { text: "النظام الأساسي الحالي لبنك المغرب صدر بموجب القانون:", options: ["40.17", "103.12", "76.03", "43.12"], answer: 0, explanation: "القانون 40.17 (2019) عزز استقلالية البنك ومهمته في استقرار الأسعار والاستقرار المالي." },
    { text: "انتقل المغرب إلى نظام صرف أكثر مرونة سنة 2018، ثم وسع نطاق تقلب الدرهم سنة 2020 إلى:", options: ["±0,3 %", "±2,5 %", "±5 %", "تعويم كامل"], answer: 2, explanation: "من ±0,3 % إلى ±2,5 % في يناير 2018، ثم إلى ±5 % في مارس 2020، حول سلة من الأورو والدولار." },
    { text: "القانون الإطار المتعلق بالإصلاح الجبائي هو:", options: ["69.19", "09.21", "03.22", "82.20"], answer: 0, explanation: "09.21 للحماية الاجتماعية، 03.22 لميثاق الاستثمار، 82.20 للوكالة الوطنية للتدبير الاستراتيجي لمساهمات الدولة." },
    { text: "السعر العادي للضريبة على القيمة المضافة بالمغرب هو:", options: ["10 %", "14 %", "20 %", "30 %"], answer: 2, explanation: "توجد أسعار مخفضة، ويتجه الإصلاح نحو تقليص عددها." },
    { text: "تتولى الوكالة الوطنية للتدبير الاستراتيجي لمساهمات الدولة:", options: ["تحصيل الضرائب", "تدبير محفظة المؤسسات والمقاولات العمومية التي تساهم فيها الدولة وتتبع نجاعتها", "منح القروض للأسر", "مراقبة البنوك"], answer: 1, explanation: "أحدثت في إطار إصلاح القطاع العام (القانون 82.20)." },
    { text: "صندوق محمد السادس للاستثمار أحدث سنة 2020 من أجل:", options: ["تمويل الانتخابات", "دعم الاستثمار والمقاولات ومواكبة الإنعاش الاقتصادي", "أداء رواتب الموظفين", "دعم أسعار المحروقات"], answer: 1, explanation: "يتدخل عبر صناديق قطاعية وموضوعاتية وبشراكة مع القطاع الخاص." },
    { text: "النص المنظم للصفقات العمومية حاليا هو المرسوم:", options: ["2.12.349", "2.22.431", "2.06.388", "2.98.482"], answer: 1, explanation: "مرسوم 2.22.431 (2023) الذي عوض مرسوم 2.12.349، ووحد القواعد بين الدولة والجماعات الترابية والمؤسسات العمومية." },
    { text: "المفتشية العامة للمالية:", options: ["تابعة للبرلمان", "هيئة رقابة تابعة لوزير الاقتصاد والمالية تراقب الآمرين بالصرف والمحاسبين", "محكمة مالية", "مصلحة بنكية"], answer: 1, explanation: "أما المجلس الأعلى للحسابات فهو هيئة دستورية مستقلة (الفصل 147)." },
    { text: "مديرية الدراسات والتوقعات المالية بوزارة الاقتصاد والمالية تختص بـ:", options: ["تحصيل الرسوم الجمركية", "التحليل الماكرو-اقتصادي والتوقعات ودراسة السياسات الاقتصادية", "الأداء", "التوظيف"], answer: 1, explanation: "ولا تخلط مع المندوبية السامية للتخطيط، وهي هيئة مستقلة عن الوزارة تنتج الإحصاءات الرسمية." },
    { text: "النموذج التنموي الجديد قدم تقريره العام سنة:", options: ["2015", "2019", "2021", "2024"], answer: 2, explanation: "قدمته اللجنة الخاصة لجلالة الملك في ماي 2021، بأفق 2035." },
    { text: "مبدأ سنوية الميزانية يعني:", options: ["أن الميزانية تعد لعدة سنوات وتنفذ دفعة واحدة", "أن الترخيص البرلماني بالنفقات والمداخيل يمنح لسنة مالية واحدة", "أن الميزانية لا تتغير أبدا", "أن الضرائب تحصل مرة في السنة"], answer: 1, explanation: "يكمله القانون التنظيمي 130.13 ببرمجة ميزانياتية لثلاث سنوات تحين سنويا." },
  ],
};

/* ───────────── Génie logiciel et développement ───────────── */

export const finIngDev: ExamDef = {
  title: "Génie logiciel, algorithmique et bases de données avancées",
  lang: "fr",
  durationMin: 20,
  questions: [
    { text: "La complexité de la recherche dichotomique dans un tableau trié de n éléments est :", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], answer: 1, explanation: "On divise l'intervalle par deux à chaque étape." },
    { text: "Le tri qui garantit O(n log n) dans le pire des cas est :", options: ["le tri rapide (quicksort)", "le tri fusion (merge sort)", "le tri à bulles", "le tri par insertion"], answer: 1, explanation: "Le tri rapide est en O(n log n) en moyenne mais O(n²) dans le pire des cas." },
    { text: "Une pile (stack) suit le principe :", options: ["FIFO", "LIFO", "aléatoire", "par priorité"], answer: 1, explanation: "Dernier entré, premier sorti. Une file (queue) suit le principe FIFO." },
    { text: "En programmation orientée objet, le polymorphisme permet :", options: ["de cacher les attributs d'une classe", "d'appeler une même méthode sur des objets de classes différentes avec un comportement propre à chacun", "de créer une seule instance", "de compiler plus vite"], answer: 1, explanation: "Cacher les attributs relève de l'encapsulation." },
    { text: "Le principe SOLID « S » signifie :", options: ["une classe ne doit avoir qu'une seule raison de changer (responsabilité unique)", "toutes les classes doivent être statiques", "il faut utiliser des singletons", "le code doit être synchrone"], answer: 0, explanation: "Single Responsibility Principle ; les autres : Open/Closed, Liskov, Interface Segregation, Dependency Inversion." },
    { text: "Le patron de conception Singleton garantit :", options: ["qu'une classe n'a qu'une seule instance accessible globalement", "qu'une classe a plusieurs parents", "le chiffrement des données", "une interface graphique"], answer: 0, explanation: "À utiliser avec modération : il complique les tests." },
    { text: "Dans une démarche Scrum, le « sprint » est :", options: ["un document de spécifications", "une itération de durée fixe (souvent 2 à 4 semaines) produisant un incrément", "un outil de test", "une réunion annuelle"], answer: 1, explanation: "Avec le Product Owner, le Scrum Master, le backlog et la rétrospective." },
    { text: "Une base de données relationnelle en troisième forme normale (3FN) :", options: ["autorise les dépendances transitives", "élimine les dépendances transitives entre attributs non clés", "n'a pas de clé primaire", "stocke tout dans une seule table"], answer: 1, explanation: "2FN : pas de dépendance partielle à une partie de la clé ; 3FN : pas de dépendance d'un attribut non clé envers un autre attribut non clé." },
    { text: "Les propriétés ACID d'une transaction sont :", options: ["Atomicité, Cohérence, Isolation, Durabilité", "Accès, Contrôle, Index, Données", "Analyse, Conception, Implémentation, Déploiement", "Authentification, Chiffrement, Intégrité, Disponibilité"], answer: 0, explanation: "Une transaction est entièrement exécutée ou pas du tout (atomicité)." },
    { text: "En SQL, la clause qui filtre les groupes après un GROUP BY est :", options: ["WHERE", "HAVING", "ORDER BY", "LIMIT"], answer: 1, explanation: "WHERE filtre les lignes avant le regroupement ; HAVING filtre les groupes après." },
    { text: "Une jointure LEFT JOIN entre A et B renvoie :", options: ["seulement les lignes communes", "toutes les lignes de A, avec les correspondances de B ou NULL", "toutes les lignes de B uniquement", "le produit cartésien"], answer: 1, explanation: "INNER JOIN ne garde que les lignes qui ont une correspondance des deux côtés." },
    { text: "Un index sur une colonne permet surtout :", options: ["de réduire la taille de la table", "d'accélérer les recherches et les tris sur cette colonne, au prix d'écritures plus lentes", "de chiffrer la colonne", "d'empêcher les valeurs NULL"], answer: 1, explanation: "Structure généralement en arbre B+." },
    { text: "Une API REST utilise pour créer une ressource la méthode HTTP :", options: ["GET", "POST", "DELETE", "HEAD"], answer: 1, explanation: "GET lit, PUT/PATCH modifie, DELETE supprime. Le code de réponse typique est 201 Created." },
    { text: "Les tests unitaires vérifient :", options: ["l'application complète en production", "le bon fonctionnement d'une unité de code isolée (fonction, classe)", "la charge du serveur", "l'ergonomie"], answer: 1, explanation: "Puis viennent les tests d'intégration, système et d'acceptation." },
    { text: "Git : la commande qui crée une copie locale d'un dépôt distant est :", options: ["git init", "git clone", "git push", "git merge"], answer: 1, explanation: "git push envoie les commits locaux vers le dépôt distant." },
    { text: "Dans une architecture en microservices :", options: ["toute l'application est un seul bloc déployé ensemble", "l'application est découpée en services indépendants communiquant par API", "il n'y a pas de base de données", "le code est écrit dans un seul langage obligatoire"], answer: 1, explanation: "Avantages : déploiement et montée en charge indépendants ; coûts : complexité de supervision et de cohérence des données." },
  ],
};

/* ───────────── Réseaux et administration des systèmes ───────────── */

export const finIngReseaux: ExamDef = {
  title: "Réseaux, administration des systèmes et plateformes",
  lang: "fr",
  durationMin: 20,
  questions: [
    { text: "Un réseau 192.168.10.0/26 offre combien d'adresses hôtes utilisables ?", options: ["30", "62", "64", "126"], answer: 1, explanation: "2⁶ = 64 adresses, moins l'adresse réseau et l'adresse de diffusion." },
    { text: "Le protocole de routage dynamique à état de liens le plus répandu en entreprise est :", options: ["RIP", "OSPF", "STP", "ARP"], answer: 1, explanation: "RIP est à vecteur de distance ; BGP relie les systèmes autonomes sur Internet." },
    { text: "Les VLAN permettent :", options: ["d'augmenter le débit physique d'un câble", "de segmenter logiquement un réseau commuté en plusieurs domaines de diffusion", "de remplacer le routage IP", "de chiffrer le Wi-Fi"], answer: 1, explanation: "Le marquage des trames entre commutateurs se fait selon la norme 802.1Q." },
    { text: "Le protocole Spanning Tree (STP) sert à :", options: ["attribuer des adresses IP", "éviter les boucles de niveau 2 dans un réseau commuté redondant", "traduire les noms de domaine", "chiffrer les échanges"], answer: 1, explanation: "Il bloque certains ports pour obtenir une topologie en arbre." },
    { text: "Le NAT permet principalement :", options: ["de traduire des adresses privées en adresse(s) publique(s)", "de résoudre les noms", "de détecter les virus", "d'augmenter la bande passante"], answer: 0, explanation: "Les plages privées sont 10.0.0.0/8, 172.16.0.0/12 et 192.168.0.0/16." },
    { text: "Une adresse IPv6 est codée sur :", options: ["32 bits", "64 bits", "128 bits", "256 bits"], answer: 2, explanation: "Notée en 8 groupes de 4 chiffres hexadécimaux." },
    { text: "Sous Linux, la commande qui modifie les permissions d'un fichier est :", options: ["chown", "chmod", "ls -l", "passwd"], answer: 1, explanation: "chown change le propriétaire. chmod 750 donne rwx au propriétaire, r-x au groupe, rien aux autres." },
    { text: "Sous Linux, le fichier qui liste les comptes utilisateurs est :", options: ["/etc/passwd", "/etc/hosts", "/var/log/syslog", "/boot/grub"], answer: 0, explanation: "Les empreintes des mots de passe sont dans /etc/shadow, lisible seulement par root." },
    { text: "Active Directory est :", options: ["un pare-feu", "un service d'annuaire Microsoft qui centralise les comptes, les groupes et les stratégies (GPO)", "un système de fichiers Linux", "un protocole de routage"], answer: 1, explanation: "Il s'appuie sur LDAP, Kerberos et DNS." },
    { text: "Un hyperviseur de type 1 (bare-metal) :", options: ["s'exécute directement sur le matériel", "s'installe comme une application sur un système existant", "est un conteneur Docker", "est un antivirus"], answer: 0, explanation: "Exemples : VMware ESXi, Hyper-V, KVM. Type 2 : VirtualBox, VMware Workstation." },
    { text: "La différence principale entre un conteneur et une machine virtuelle est que le conteneur :", options: ["embarque son propre noyau", "partage le noyau du système hôte, ce qui le rend plus léger", "ne peut pas être déployé en production", "nécessite un hyperviseur de type 2"], answer: 1, explanation: "Docker pour l'exécution, Kubernetes pour l'orchestration." },
    { text: "Le RAID 1 consiste à :", options: ["répartir les données sans redondance", "dupliquer les données sur deux disques (miroir)", "utiliser une parité répartie sur au moins 3 disques", "compresser les données"], answer: 1, explanation: "RAID 0 : agrégation sans redondance ; RAID 5 : parité répartie, tolère la perte d'un disque." },
    { text: "Dans un plan de reprise d'activité, le RPO désigne :", options: ["la durée maximale d'interruption admissible", "la perte de données maximale admissible, exprimée en temps", "le coût de la reprise", "le nombre de serveurs"], answer: 1, explanation: "Le RTO est la durée maximale d'interruption. Un RPO de 1 h impose au moins une sauvegarde ou réplication horaire." },
    { text: "Le protocole SNMP est utilisé pour :", options: ["envoyer des e-mails", "superviser et gérer les équipements réseau", "transférer des fichiers", "naviguer sur le web"], answer: 1, explanation: "Outils de supervision : Zabbix, Nagios, PRTG..." },
    { text: "Un proxy inverse (reverse proxy) :", options: ["filtre la navigation des utilisateurs internes vers Internet", "reçoit les requêtes des clients et les relaie vers les serveurs internes (répartition de charge, TLS, cache)", "remplace le DNS", "attribue les adresses IP"], answer: 1, explanation: "Exemples : Nginx, HAProxy." },
    { text: "Le modèle cloud dans lequel le fournisseur gère l'infrastructure et la plateforme, et le client seulement son application, est :", options: ["IaaS", "PaaS", "SaaS", "On-premise"], answer: 1, explanation: "IaaS : le client gère aussi les systèmes ; SaaS : le client utilise une application prête à l'emploi." },
  ],
};

/* ───────────── Sécurité des systèmes d'information ───────────── */

export const finIngSecu: ExamDef = {
  title: "Sécurité des systèmes d'information",
  lang: "fr",
  durationMin: 20,
  questions: [
    { text: "La triade de la sécurité de l'information (DIC) regroupe :", options: ["Disponibilité, Intégrité, Confidentialité", "Données, Internet, Cloud", "Détection, Investigation, Correction", "Domaine, Identité, Certificat"], answer: 0, explanation: "On y ajoute souvent la traçabilité (preuve) et l'authenticité." },
    { text: "Au Maroc, la loi relative à la cybersécurité est :", options: ["la loi 05-20", "la loi 09-08", "la loi 53-05", "la loi 07-03"], answer: 0, explanation: "09-08 : protection des données personnelles (CNDP) ; 53-05 : échange électronique de données juridiques ; 07-03 : atteintes aux systèmes de traitement automatisé des données (code pénal)." },
    { text: "L'autorité nationale chargée de la sécurité des systèmes d'information au Maroc est :", options: ["la CNDP", "la DGSSI (Direction générale de la sécurité des systèmes d'information)", "l'ANRT", "l'ADD"], answer: 1, explanation: "Rattachée à l'Administration de la Défense nationale ; elle publie la Directive nationale de la sécurité des systèmes d'information (DNSSI) et héberge le maCERT." },
    { text: "La norme ISO/IEC 27001 spécifie :", options: ["les exigences d'un système de management de la sécurité de l'information (SMSI)", "les règles de codage HTML", "la qualité des logiciels", "la gestion des projets"], answer: 0, explanation: "L'ISO 27002 détaille les mesures de sécurité ; l'ISO 27005 traite de la gestion des risques." },
    { text: "En chiffrement asymétrique, pour envoyer un message confidentiel à Ali, on le chiffre avec :", options: ["la clé privée d'Ali", "la clé publique d'Ali", "sa propre clé privée", "une clé partagée diffusée publiquement"], answer: 1, explanation: "Seul Ali, avec sa clé privée, pourra déchiffrer. Pour signer, on utilise sa propre clé privée." },
    { text: "AES est un algorithme de chiffrement :", options: ["asymétrique", "symétrique par blocs", "de hachage", "de compression"], answer: 1, explanation: "Clés de 128, 192 ou 256 bits. RSA et ECC sont asymétriques ; SHA-256 est une fonction de hachage." },
    { text: "Une fonction de hachage cryptographique doit notamment être :", options: ["réversible", "résistante aux collisions", "lente à calculer pour tout usage", "à sortie de taille variable"], answer: 1, explanation: "Pour stocker des mots de passe, on utilise un hachage salé et lent (bcrypt, Argon2)." },
    { text: "Une infrastructure à clés publiques (PKI) sert à :", options: ["accélérer le réseau", "émettre et gérer des certificats liant une clé publique à une identité", "sauvegarder les données", "filtrer les e-mails"], answer: 1, explanation: "L'autorité de certification signe les certificats X.509 ; la révocation passe par CRL ou OCSP." },
    { text: "L'injection SQL se prévient principalement par :", options: ["un antivirus", "des requêtes paramétrées (préparées) et la validation des entrées", "un mot de passe plus long", "le chiffrement du disque"], answer: 1, explanation: "Elle figure dans la catégorie « injection » du Top 10 de l'OWASP." },
    { text: "Une attaque XSS consiste à :", options: ["saturer un serveur de requêtes", "injecter du script malveillant dans une page vue par d'autres utilisateurs", "voler un câble réseau", "deviner un mot de passe"], answer: 1, explanation: "On s'en protège en échappant les sorties et avec une politique de sécurité du contenu (CSP)." },
    { text: "Une attaque DDoS vise principalement :", options: ["la confidentialité", "la disponibilité", "l'intégrité des sauvegardes uniquement", "la traçabilité"], answer: 1, explanation: "Saturation par des requêtes venant de nombreuses machines (souvent un botnet)." },
    { text: "L'hameçonnage (phishing) est :", options: ["une technique d'ingénierie sociale incitant la victime à livrer des informations ou à ouvrir une pièce piégée", "un protocole de routage", "un pare-feu applicatif", "une sauvegarde"], answer: 0, explanation: "La sensibilisation des utilisateurs et l'authentification multifacteur réduisent fortement le risque." },
    { text: "Le principe du moindre privilège signifie :", options: ["donner les droits administrateur à tous", "n'accorder à chaque utilisateur que les droits strictement nécessaires à sa fonction", "supprimer tous les comptes", "partager les mots de passe"], answer: 1, explanation: "À compléter par la séparation des tâches et la revue périodique des habilitations." },
    { text: "Un SIEM permet :", options: ["de développer des applications", "de collecter, corréler et analyser les journaux de sécurité pour détecter les incidents", "de chiffrer les disques", "de gérer la paie"], answer: 1, explanation: "C'est l'outil central d'un centre opérationnel de sécurité (SOC)." },
    { text: "Un rançongiciel (ransomware) :", options: ["chiffre les données de la victime et exige une rançon", "accélère l'ordinateur", "corrige les failles", "est un antivirus"], answer: 0, explanation: "La meilleure parade reste des sauvegardes hors ligne testées, plus la mise à jour des systèmes." },
    { text: "Un test d'intrusion (pentest) est :", options: ["une attaque réelle non autorisée", "une évaluation autorisée de la sécurité, simulant les techniques d'un attaquant", "une sauvegarde", "une mise à jour"], answer: 1, explanation: "Il se fait dans un périmètre et un cadre contractuel définis, et se conclut par un rapport de recommandations." },
  ],
};

/* ───────────── Systèmes décisionnels et science des données ───────────── */

export const finIngData: ExamDef = {
  title: "Informatique décisionnelle et science des données",
  lang: "fr",
  durationMin: 20,
  questions: [
    { text: "Un entrepôt de données (data warehouse) est orienté :", options: ["transactions en temps réel (OLTP)", "analyse : données intégrées, historisées, orientées sujet (OLAP)", "stockage de fichiers multimédias", "messagerie"], answer: 1, explanation: "Définition d'Inmon : orienté sujet, intégré, non volatil, historisé." },
    { text: "Le processus ETL consiste à :", options: ["Extraire, Transformer, Charger les données", "Écrire, Tester, Livrer", "Encoder, Transmettre, Lire", "Évaluer, Trier, Lister"], answer: 0, explanation: "Il alimente l'entrepôt à partir des systèmes sources ; on parle d'ELT quand la transformation se fait après chargement." },
    { text: "Dans un schéma en étoile :", options: ["une table de faits centrale est reliée à des tables de dimensions", "toutes les tables sont reliées entre elles", "il n'y a qu'une table", "les dimensions sont normalisées en plusieurs niveaux"], answer: 0, explanation: "Les dimensions normalisées en plusieurs niveaux correspondent au schéma en flocon." },
    { text: "Une mesure dans un cube OLAP est par exemple :", options: ["le nom du client", "le montant des recettes fiscales", "la région", "l'année"], answer: 1, explanation: "Les axes d'analyse (région, année, client) sont des dimensions ; la mesure est la valeur numérique agrégée." },
    { text: "L'opération OLAP qui passe d'un niveau agrégé à un niveau plus détaillé est :", options: ["roll-up", "drill-down", "slice", "pivot"], answer: 1, explanation: "Exemple : passer du total annuel au détail mensuel." },
    { text: "Un tableau de bord décisionnel affiche surtout :", options: ["le code source", "des indicateurs clés de performance (KPI) pour suivre des objectifs", "les journaux système", "les mots de passe"], answer: 1, explanation: "Outils courants : Power BI, Tableau, Qlik, Superset." },
    { text: "En apprentissage supervisé :", options: ["les données d'entraînement sont étiquetées par la valeur à prédire", "il n'y a aucune étiquette", "l'agent apprend par récompense", "on ne fait que du regroupement"], answer: 0, explanation: "Régression (valeur continue) ou classification (classe). Le regroupement (clustering) est non supervisé." },
    { text: "L'algorithme k-means est utilisé pour :", options: ["la classification supervisée", "le regroupement (clustering) en k groupes", "la régression linéaire", "le chiffrement"], answer: 1, explanation: "Il minimise la distance des points au centre de leur groupe ; k est choisi par l'analyste (méthode du coude...)." },
    { text: "Le surapprentissage (overfitting) se manifeste par :", options: ["de bonnes performances en entraînement mais mauvaises sur de nouvelles données", "de mauvaises performances partout", "un modèle trop simple", "un temps de calcul nul"], answer: 0, explanation: "Parades : validation croisée, régularisation, plus de données, modèle plus simple." },
    { text: "Pour détecter des fraudes rares, l'exactitude (accuracy) est trompeuse. On préfère :", options: ["le nombre de colonnes", "le rappel, la précision et le score F1", "le temps d'exécution", "la taille du fichier"], answer: 1, explanation: "Un modèle qui prédit toujours « pas de fraude » peut avoir 99 % d'exactitude tout en étant inutile." },
    { text: "Une matrice de confusion permet de :", options: ["chiffrer les données", "comparer les classes prédites aux classes réelles (vrais/faux positifs et négatifs)", "normaliser une base", "fusionner des tables"], answer: 1, explanation: "Précision = VP / (VP + FP) ; rappel = VP / (VP + FN)." },
    { text: "En Python, la bibliothèque de référence pour manipuler des données tabulaires est :", options: ["pandas", "Django", "Flask", "PyGame"], answer: 0, explanation: "Avec NumPy pour le calcul numérique et scikit-learn pour l'apprentissage automatique." },
    { text: "Les « 3 V » du big data sont :", options: ["Volume, Vitesse, Variété", "Valeur, Vérité, Visibilité", "Virus, Version, Volume", "Vidéo, Voix, Vision"], answer: 0, explanation: "On ajoute souvent la Véracité et la Valeur." },
    { text: "Le framework de traitement distribué en mémoire le plus utilisé en big data est :", options: ["Apache Spark", "WordPress", "Excel", "Photoshop"], answer: 0, explanation: "Il succède largement à MapReduce (Hadoop) pour les traitements itératifs." },
    { text: "Avant d'entraîner un modèle, on sépare généralement les données en :", options: ["un seul ensemble", "un ensemble d'entraînement et un ensemble de test (et parfois de validation)", "fichiers texte et images", "lignes paires et impaires"], answer: 1, explanation: "Le test se fait sur des données jamais vues pendant l'entraînement." },
    { text: "La loi marocaine qui encadre le traitement des données à caractère personnel est :", options: ["la loi 09-08", "la loi 05-20", "la loi 31-08", "la loi 43-20"], answer: 0, explanation: "Contrôlée par la CNDP. La loi 43-20 porte sur les services de confiance pour les transactions électroniques." },
  ],
};

/* ───────────── Lessons ───────────── */

export const lessonFinIngEcoStat: LessonDef = {
  title: "Statistique et économie quantitative : l'essentiel",
  lang: "fr",
  content: `# Probabilités
Binomiale B(n, p) : E = np ; V = np(1 − p)
Poisson P(λ) : E = V = λ (événements rares)
Normale : 68 % dans μ ± σ ; 95 % dans μ ± 1,96σ ; 99,7 % dans μ ± 3σ
V(aX + b) = a²V(X) ; si X et Y indépendantes, V(X + Y) = V(X) + V(Y)
# Tests et régression
@flow Démarche d'un test statistique
- Poser H0 et H1
- Choisir le seuil α (souvent 5 %)
- Calculer la statistique de test et la p-value
- Décider : rejet de H0 si p-value < α
@end
Erreur de 1re espèce : rejeter H0 vraie (α) ; 2e espèce : garder H0 fausse (β) ; puissance = 1 − β
MCO : b = Cov(X, Y) / V(X) ; a = Ȳ − bX̄ ; r compris entre −1 et 1
Hétéroscédasticité : variance des résidus non constante ; multicolinéarité : explicatives corrélées
! Laspeyres = pondérations de la période de base (l'IPC du HCP) ; Paasche = période courante.
# Mathématiques financières et économie
Valeur actuelle : VA = C / (1 + t)ⁿ ; capitalisation : C × (1 + t)ⁿ
VAN > 0 : le projet rapporte plus que le taux d'actualisation ; le TRI annule la VAN
PIB = C + I + G + (X − M) ; multiplicateur = 1 / (1 − c)
Dette / PIB : effet boule de neige quand le taux d'intérêt dépasse la croissance nominale
# Recherche opérationnelle
Programmation linéaire : optimum en un sommet du domaine (simplexe)
PERT : chemin critique = tâches sans marge
Wilson : Q* = √(2DC / h)
! Calculs fréquents au QCM : actualisation, binomiale, disponibilité d'une médiane ou d'une moyenne sur une petite série.`,
};

export const lessonFinIngSys: LessonDef = {
  title: "Réseaux et systèmes : aide-mémoire de l'ingénieur",
  lang: "fr",
  content: `# Adressage IP
/24 = 254 hôtes ; /25 = 126 ; /26 = 62 ; /27 = 30 ; /30 = 2 (liaisons point à point)
Plages privées : 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16
IPv6 : 128 bits ; IPv4 : 32 bits
# Commutation et routage
VLAN (802.1Q) : segmentation logique ; STP : supprime les boucles de niveau 2
OSPF : état de liens (interne) ; RIP : vecteur de distance ; BGP : entre systèmes autonomes
NAT : adresses privées vers adresse publique
# Systèmes et plateformes
@mind Plateformes à connaître
Infrastructure
- Virtualisation : hyperviseur type 1 (ESXi, Hyper-V, KVM) ou type 2 (VirtualBox)
- Conteneurs : Docker (exécution), Kubernetes (orchestration)
- Cloud : IaaS, PaaS, SaaS
- Annuaire : Active Directory (LDAP, Kerberos, DNS, GPO)
@end
Linux : chmod (droits), chown (propriétaire), /etc/passwd, /etc/shadow
RAID 0 : performance sans redondance ; RAID 1 : miroir ; RAID 5 : parité, tolère un disque
# Continuité
RTO : durée maximale d'interruption ; RPO : perte de données maximale admissible
! Piège : un /26 offre 64 adresses mais seulement 62 hôtes utilisables.`,
};

export const lessonFinIngData: LessonDef = {
  title: "Décisionnel et data science : l'essentiel",
  lang: "fr",
  content: `# La chaîne décisionnelle
@flow Des données brutes à la décision
- Sources : applications métier (OLTP), fichiers, API
- ETL : extraire, transformer, charger
- Entrepôt de données : orienté sujet, intégré, historisé
- Cubes OLAP : mesures et dimensions ; drill-down, roll-up, slice
- Restitution : tableaux de bord et KPI (Power BI, Tableau, Superset)
@end
Schéma en étoile : une table de faits et des dimensions ; en flocon : dimensions normalisées
# Apprentissage automatique
Supervisé : régression ou classification à partir de données étiquetées
Non supervisé : clustering (k-means), réduction de dimension (ACP)
Surapprentissage : bon en entraînement, mauvais en test ; parades : validation croisée, régularisation
Précision = VP / (VP + FP) ; rappel = VP / (VP + FN) ; F1 = moyenne harmonique des deux
! Données déséquilibrées (fraude fiscale, défauts de paiement) : ne jugez jamais un modèle sur la seule exactitude.
# Outils et cadre
Python : pandas, NumPy, scikit-learn ; big data : Spark ; 3 V : volume, vitesse, variété
Maroc : loi 09-08 (données personnelles, CNDP) ; loi 05-20 (cybersécurité, DGSSI)`,
};
