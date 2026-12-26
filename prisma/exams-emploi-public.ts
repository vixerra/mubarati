/**
 * Exams for the specialties most requested in the open concours on emploi-public.ma
 * (December 2026): Industrie & Commerce, Habitat & Urbanisme, Justice (attachés de justice).
 * No past papers are published for these specialties: questions are original and follow the
 * written-test format stated in each arrêté (QCM / questions on the specialty).
 */
import type { ExamDef, LessonDef } from "./content";

export const adm2Audit: ExamDef = {
  title: "Audit, contrôle de gestion et gestion financière",
  lang: "fr",
  durationMin: 20,
  questions: [
    { text: "Le contrôle interne, selon le référentiel COSO, comprend cinq composantes. Laquelle n'en fait PAS partie ?", options: ["L'environnement de contrôle", "L'évaluation des risques", "La certification des comptes", "Le pilotage (monitoring)"], answer: 2, explanation: "COSO : environnement de contrôle, évaluation des risques, activités de contrôle, information et communication, pilotage. La certification des comptes est la mission de l'auditeur externe." },
    { text: "Le commissaire aux comptes certifie que les états de synthèse sont :", options: ["rentables et performants", "réguliers, sincères et donnent une image fidèle", "conformes au budget", "approuvés par le conseil d'administration"], answer: 1, explanation: "Mission légale : certifier la régularité, la sincérité et l'image fidèle du patrimoine, de la situation financière et du résultat." },
    { text: "Le principe de séparation des tâches consiste à :", options: ["confier toutes les étapes d'une opération à une seule personne de confiance", "séparer les fonctions d'autorisation, d'exécution, d'enregistrement et de contrôle", "séparer le siège et les filiales", "séparer l'audit interne de la direction générale"], answer: 1, explanation: "C'est un contrôle clé contre la fraude et l'erreur : une même personne ne doit pas autoriser, payer et comptabiliser." },
    { text: "Charges fixes 200 000 DH, chiffre d'affaires 1 000 000 DH, charges variables 600 000 DH. Le seuil de rentabilité est :", options: ["400 000 DH", "500 000 DH", "600 000 DH", "800 000 DH"], answer: 1, explanation: "Taux de marge sur coût variable = (1 000 000 − 600 000) / 1 000 000 = 40 %. SR = CF / taux de MCV = 200 000 / 0,4 = 500 000 DH." },
    { text: "Avec les données précédentes, la marge de sécurité est de :", options: ["200 000 DH", "500 000 DH", "400 000 DH", "100 000 DH"], answer: 1, explanation: "Marge de sécurité = CA − SR = 1 000 000 − 500 000 = 500 000 DH (l'indice de sécurité est de 50 %)." },
    { text: "Dans l'analyse des écarts sur charges directes, l'écart total se décompose en :", options: ["écart sur budget et écart sur activité uniquement", "écart sur quantité et écart sur prix (coût unitaire)", "écart de trésorerie et écart fiscal", "écart comptable et écart analytique"], answer: 1, explanation: "Écart total = (Qr × Pr) − (Qp × Pp) = écart sur quantité (Qr − Qp) × Pp + écart sur prix (Pr − Pp) × Qr." },
    { text: "La méthode ABC (Activity Based Costing) répartit les charges indirectes grâce :", options: ["aux sections homogènes et unités d'œuvre uniquement", "aux activités et à leurs inducteurs de coûts", "au chiffre d'affaires de chaque produit", "au nombre de salariés"], answer: 1, explanation: "Les ressources sont consommées par des activités, elles-mêmes consommées par les produits selon des inducteurs (nombre de commandes, de lots...)." },
    { text: "Le Balanced Scorecard (tableau de bord prospectif) de Kaplan et Norton comporte quatre axes :", options: ["achats, production, vente, après-vente", "financier, clients, processus internes, apprentissage et innovation", "court, moyen, long terme et stratégie", "budget, réalisé, écart, action"], answer: 1, explanation: "Il complète les indicateurs financiers par trois axes non financiers liés à la stratégie." },
    { text: "Le budget base zéro consiste à :", options: ["reconduire le budget de l'année précédente", "justifier chaque dépense depuis zéro, sans reconduction automatique", "fixer toutes les dépenses à zéro", "établir un budget sans recettes"], answer: 1, explanation: "Chaque ligne doit être justifiée par son utilité, contrairement à la budgétisation incrémentale." },
    { text: "Le ratio de liquidité générale se calcule ainsi :", options: ["Capitaux propres / Total bilan", "Actif circulant / Passif circulant", "Résultat net / Chiffre d'affaires", "Dettes de financement / Capitaux propres"], answer: 1, explanation: "Supérieur à 1, il indique que les actifs à court terme couvrent les dettes à court terme." },
    { text: "La rentabilité financière (ROE) se mesure par :", options: ["Résultat net / Capitaux propres", "Résultat d'exploitation / Total actif", "EBE / Chiffre d'affaires", "Capitaux propres / Dettes"], answer: 0, explanation: "Elle mesure ce que rapportent les fonds apportés par les associés. La rentabilité économique rapporte le résultat d'exploitation aux capitaux investis." },
    { text: "Au Maroc, l'institution supérieure de contrôle des finances publiques est :", options: ["l'Inspection générale des finances", "la Cour des comptes", "Bank Al-Maghrib", "la Trésorerie générale du Royaume"], answer: 1, explanation: "Article 147 de la Constitution : la Cour des comptes exerce le contrôle supérieur de l'exécution des lois de finances. L'IGF est un corps de contrôle rattaché au ministère des Finances." },
  ],
};

export const droitAffaires: ExamDef = {
  title: "Droit des affaires et droit privé marocain",
  lang: "fr",
  durationMin: 18,
  questions: [
    { text: "Le Code de commerce marocain en vigueur a été promulgué par la loi :", options: ["n° 15-95", "n° 17-95", "n° 5-96", "n° 53-95"], answer: 0, explanation: "Loi 15-95 formant Code de commerce (1996). La 17-95 concerne les SA, la 5-96 les autres sociétés (SARL, SNC...), la 53-95 les tribunaux de commerce." },
    { text: "Les conditions de validité d'une obligation conventionnelle selon l'article 2 du DOC sont :", options: ["écrit, signature, date et témoins", "capacité, consentement valable, objet certain, cause licite", "offre, acceptation et paiement", "capacité et enregistrement"], answer: 1, explanation: "Dahir des obligations et contrats de 1913, article 2 : capacité de s'obliger, déclaration valable de volonté, objet certain et cause licite." },
    { text: "Le nombre minimum d'actionnaires d'une société anonyme est de :", options: ["2", "3", "5", "7"], answer: 2, explanation: "Loi 17-95 : la SA est constituée entre au moins 5 associés." },
    { text: "Une SARL ne peut pas compter plus de :", options: ["7 associés", "20 associés", "50 associés", "100 associés"], answer: 2, explanation: "Loi 5-96 : le nombre des associés d'une SARL ne peut être supérieur à 50." },
    { text: "Le capital minimum d'une SA ne faisant pas appel public à l'épargne est de :", options: ["10 000 DH", "100 000 DH", "300 000 DH", "3 000 000 DH"], answer: 2, explanation: "300 000 DH ; il est de 3 000 000 DH en cas d'appel public à l'épargne." },
    { text: "Une société commerciale acquiert la personnalité morale :", options: ["dès la signature des statuts", "dès son immatriculation au registre de commerce", "dès l'ouverture d'un compte bancaire", "dès le premier bilan"], answer: 1, explanation: "C'est l'immatriculation au registre de commerce qui donne la personnalité morale." },
    { text: "Les obligations nées entre commerçants à l'occasion de leur commerce se prescrivent, sauf disposition spéciale, par :", options: ["1 an", "5 ans", "10 ans", "15 ans"], answer: 1, explanation: "Article 5 du Code de commerce : prescription quinquennale (5 ans)." },
    { text: "Les éléments obligatoires de tout fonds de commerce sont :", options: ["le local et le matériel", "la clientèle et l'achalandage", "le nom commercial et l'enseigne", "les marchandises et le droit au bail"], answer: 1, explanation: "Article 80 du Code de commerce : le fonds comprend obligatoirement la clientèle et l'achalandage ; les autres éléments sont facultatifs." },
    { text: "Les procédures applicables aux entreprises en difficulté (sauvegarde, redressement, liquidation) figurent au livre V du Code de commerce, réformé par la loi :", options: ["n° 73-17", "n° 31-08", "n° 09-08", "n° 49-16"], answer: 0, explanation: "La loi 73-17 (2018) a réformé le livre V et introduit la procédure de sauvegarde. La 31-08 concerne la protection du consommateur, la 49-16 les baux commerciaux." },
    { text: "La modification de l'objet social d'une SA est décidée par :", options: ["le directeur général", "l'assemblée générale ordinaire", "l'assemblée générale extraordinaire", "le commissaire aux comptes"], answer: 2, explanation: "Toute modification des statuts relève de l'AGE." },
    { text: "Dans une société en nom collectif (SNC), les associés sont :", options: ["responsables dans la limite de leurs apports", "indéfiniment et solidairement responsables des dettes sociales", "jamais responsables", "responsables seulement en cas de faute"], answer: 1, explanation: "Les associés de SNC ont la qualité de commerçant et répondent indéfiniment et solidairement du passif social." },
    { text: "La protection des données personnelles au Maroc est régie par la loi 09-08, sous le contrôle de :", options: ["l'ANRT", "la CNDP", "la DGSSI", "l'OMPIC"], answer: 1, explanation: "Commission nationale de contrôle de la protection des données à caractère personnel. L'OMPIC gère la propriété industrielle et le registre central du commerce." },
  ],
};

export const adm2RH: ExamDef = {
  title: "تدبير الموارد البشرية في الإدارة العمومية",
  lang: "ar",
  durationMin: 15,
  questions: [
    { text: "يتم ولوج الوظيفة العمومية من حيث المبدأ عن طريق:", options: ["التعيين المباشر", "المباراة", "التوصية", "الأقدمية"], answer: 1, explanation: "الفصل 22 من النظام الأساسي العام للوظيفة العمومية: التوظيف عن طريق المباراة، تكريسا لمبدأي المساواة والاستحقاق." },
    { text: "الوضعية التي يتوقف فيها الموظف مؤقتا عن العمل بطلب منه، ولا يتقاضى أجرا، تسمى:", options: ["الإلحاق", "الاستيداع", "القيام بالوظيفة", "رهن الإشارة"], answer: 1, explanation: "الاستيداع: إيقاف مؤقت لنشاط الموظف دون أجر، ولا تحتسب مدته في الترقية والتقاعد. أما الإلحاق فيعني العمل لدى إدارة أخرى مع الاحتفاظ بالحقوق في الإطار الأصلي." },
    { text: "العقوبات التأديبية التي يمكن للسلطة المختصة اتخاذها دون استشارة المجلس التأديبي هي:", options: ["العزل والحذف من لائحة الترقي", "الإنذار والتوبيخ", "الإحالة على التقاعد الحتمي", "القهقرى من الرتبة"], answer: 1, explanation: "الفصل 66: الإنذار والتوبيخ يصدران بمقرر معلل دون استشارة المجلس التأديبي، أما باقي العقوبات فتستلزم رأيه." },
    { text: "التدبير التوقعي للأعداد والوظائف والكفاءات يهدف إلى:", options: ["تقليص الأجور", "ملاءمة الموارد البشرية المتوفرة مع الحاجيات المستقبلية للإدارة", "إلغاء التكوين المستمر", "تعويض المباراة بالمقابلة"], answer: 1, explanation: "يقارن الحاجيات المستقبلية بالموارد الحالية لتحديد الفوارق، ووضع خطط للتوظيف والتكوين والحركية." },
    { text: "الوثيقة التي تصف مختلف الوظائف والكفاءات المطلوبة لكل منها داخل الإدارة هي:", options: ["الميزانية", "الدليل المرجعي للوظائف والكفاءات", "سجل البريد", "الهيكل التنظيمي فقط"], answer: 1, explanation: "الدليل المرجعي للوظائف والكفاءات (REC) أداة أساسية للتوظيف والتكوين والتقييم والحركية." },
    { text: "حُددت سن الإحالة على التقاعد بالنسبة لموظفي الدولة المنخرطين في الصندوق المغربي للتقاعد، بعد إصلاح 2016، في:", options: ["60 سنة", "62 سنة", "63 سنة", "65 سنة"], answer: 2, explanation: "رُفعت السن تدريجيا من 60 إلى 63 سنة (بلغت 63 سنة ابتداء من 2019)." },
    { text: "التكوين المستمر للموظفين يهدف أساسا إلى:", options: ["تعويض التوظيف", "تحسين الكفاءات ومواكبة تطور المهام والمهن", "الترقية التلقائية", "معاقبة الموظفين"], answer: 1, explanation: "ينظمه مرسوم 2.05.1366 المتعلق بالتكوين المستمر لفائدة موظفي وأعوان الدولة." },
    { text: "معدل دوران المستخدمين (turnover) يقيس:", options: ["نسبة الأجور إلى الميزانية", "حركية الدخول والمغادرة بالنسبة لمجموع المستخدمين", "عدد ساعات التكوين", "عدد المناصب الشاغرة فقط"], answer: 1, explanation: "ارتفاعه قد يدل على مشاكل في الاستقرار أو الحوافز أو ظروف العمل." },
    { text: "تقييم أداء الموظفين ينظمه مرسوم يعتمد أساسا على:", options: ["الأقدمية فقط", "معايير مثل إنجاز المهام والمردودية والسلوك المهني والقدرة على التنظيم والابتكار", "رأي الزملاء فقط", "نتائج المباراة الأولى"], answer: 1, explanation: "المرسوم 2.05.1367 المتعلق بتنقيط وتقييم الموظفين: نقطة سنوية مبنية على معايير موضوعية." },
    { text: "الحركية الإدارية للموظف تعني:", options: ["الترقية في الدرجة فقط", "انتقال الموظف بين المصالح أو الإدارات أو الجهات لتلبية الحاجيات وتحقيق التوازن في توزيع الموارد", "الإحالة على التقاعد", "التوقيف عن العمل"], answer: 1, explanation: "من آلياتها: الانتقال، والإلحاق، والوضع رهن الإشارة، وإعادة الانتشار." },
  ],
};

export const ingCyberIA: ExamDef = {
  title: "Cybersécurité et intelligence artificielle",
  lang: "fr",
  durationMin: 18,
  questions: [
    { text: "La triade CIA de la sécurité de l'information désigne :", options: ["Contrôle, Inspection, Audit", "Confidentialité, Intégrité, Disponibilité", "Chiffrement, Identification, Authentification", "Cloud, Internet, Applications"], answer: 1, explanation: "Confidentiality, Integrity, Availability : les trois propriétés fondamentales à protéger." },
    { text: "Un rançongiciel (ransomware) :", options: ["affiche de la publicité", "chiffre les données de la victime et exige une rançon", "accélère le réseau", "sauvegarde automatiquement les fichiers"], answer: 1, explanation: "Les meilleures parades : sauvegardes hors ligne, mises à jour, segmentation et sensibilisation." },
    { text: "Lequel de ces algorithmes est un chiffrement symétrique ?", options: ["RSA", "AES", "Diffie-Hellman", "ECDSA"], answer: 1, explanation: "AES utilise la même clé pour chiffrer et déchiffrer. RSA et ECDSA sont asymétriques ; Diffie-Hellman est un échange de clés." },
    { text: "Une fonction de hachage comme SHA-256 sert principalement à garantir :", options: ["la confidentialité", "l'intégrité", "la disponibilité", "la compression"], answer: 1, explanation: "Toute modification du message change l'empreinte. Le hachage n'est pas réversible : ce n'est pas du chiffrement." },
    { text: "La meilleure protection contre l'injection SQL est :", options: ["un mot de passe administrateur long", "les requêtes paramétrées (requêtes préparées)", "un antivirus", "le chiffrement du disque"], answer: 1, explanation: "Les requêtes préparées séparent le code SQL des données saisies, qui ne peuvent plus être interprétées comme des commandes." },
    { text: "Une attaque DDoS vise principalement :", options: ["la confidentialité", "la disponibilité d'un service", "l'intégrité des sauvegardes", "le vol de mots de passe"], answer: 1, explanation: "Distributed Denial of Service : saturer un service par un très grand nombre de requêtes provenant de nombreuses machines." },
    { text: "Au Maroc, la cybersécurité est régie par la loi n° 05-20, et l'autorité nationale en la matière est :", options: ["la CNDP", "la DGSSI", "l'ANRT", "l'ADD"], answer: 1, explanation: "Direction générale de la sécurité des systèmes d'information, rattachée à l'Administration de la défense nationale." },
    { text: "L'authentification multifacteur (MFA) combine :", options: ["deux mots de passe", "au moins deux facteurs de natures différentes : ce que l'on sait, ce que l'on possède, ce que l'on est", "un identifiant et une adresse e-mail", "deux navigateurs"], answer: 1, explanation: "Exemple : mot de passe + code reçu sur le téléphone, ou empreinte digitale." },
    { text: "En apprentissage automatique, l'apprentissage supervisé utilise :", options: ["des données sans étiquettes", "des données étiquetées (entrée et sortie attendue)", "uniquement des images", "des règles écrites à la main"], answer: 1, explanation: "Le modèle apprend la relation entrée → étiquette. Le clustering, sans étiquettes, relève du non supervisé." },
    { text: "Un modèle très performant sur les données d'entraînement mais mauvais sur de nouvelles données souffre de :", options: ["sous-apprentissage (underfitting)", "surapprentissage (overfitting)", "normalisation", "parallélisme"], answer: 1, explanation: "Il a « mémorisé » les données d'entraînement. Remèdes : plus de données, régularisation, validation croisée, modèle plus simple." },
    { text: "Prédire le prix d'un logement à partir de ses caractéristiques est un problème de :", options: ["classification", "régression", "clustering", "réduction de dimension"], answer: 1, explanation: "La sortie est une valeur numérique continue : régression. Prédire une catégorie (spam / non spam) : classification." },
    { text: "Dans une matrice de confusion, le rappel (recall) mesure :", options: ["la part des prédictions positives qui sont correctes", "la part des vrais positifs détectés parmi tous les positifs réels", "le temps de calcul", "la taille du jeu de données"], answer: 1, explanation: "Rappel = VP / (VP + FN). La précision = VP / (VP + FP)." },
  ],
};

export const ingIndusLog: ExamDef = {
  title: "Génie industriel, qualité et logistique",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "La méthode 5S vise à :", options: ["calculer les coûts", "organiser et maintenir un poste de travail propre, rangé et efficace", "recruter du personnel", "gérer la trésorerie"], answer: 1, explanation: "Seiri (trier), Seiton (ranger), Seiso (nettoyer), Seiketsu (standardiser), Shitsuke (maintenir la rigueur)." },
    { text: "Le TRS (taux de rendement synthétique) est égal à :", options: ["Disponibilité + Performance + Qualité", "Disponibilité × Performance × Qualité", "Production / Effectif", "Temps d'arrêt / Temps total"], answer: 1, explanation: "Exemple : 0,90 × 0,95 × 0,98 ≈ 83,8 %." },
    { text: "Le diagramme de Pareto repose sur le principe selon lequel :", options: ["toutes les causes ont le même poids", "environ 20 % des causes expliquent 80 % des effets", "il faut traiter les causes par ordre alphabétique", "la qualité coûte toujours plus cher"], answer: 1, explanation: "Il permet de prioriser les actions sur les causes les plus importantes." },
    { text: "Le Kanban est un outil :", options: ["de comptabilité", "de pilotage de la production en flux tiré", "de recrutement", "de chiffrement"], answer: 1, explanation: "Des étiquettes déclenchent la production ou le réapprovisionnement selon la consommation réelle (juste-à-temps)." },
    { text: "La quantité économique de commande selon Wilson est :", options: ["Q* = D / S", "Q* = √(2 × D × Cc / Cp)", "Q* = D × Cp", "Q* = Cc / Cp"], answer: 1, explanation: "D : demande annuelle, Cc : coût de passation d'une commande, Cp : coût de possession unitaire annuel." },
    { text: "Le stock de sécurité sert à :", options: ["augmenter la production", "faire face aux aléas de la demande et des délais de livraison", "réduire le nombre de fournisseurs", "valoriser les stocks"], answer: 1, explanation: "Il évite les ruptures quand la consommation ou le délai réels dépassent les prévisions." },
    { text: "La méthode FIFO (premier entré, premier sorti) consiste à :", options: ["sortir d'abord les articles les plus récents", "sortir d'abord les articles les plus anciens", "sortir les articles au hasard", "ne jamais sortir d'articles"], answer: 1, explanation: "FIFO limite l'obsolescence et la péremption des produits." },
    { text: "Avec l'Incoterm FOB, le transfert des risques du vendeur à l'acheteur a lieu :", options: ["à l'usine du vendeur", "lorsque la marchandise est à bord du navire au port d'embarquement", "à l'arrivée chez l'acheteur", "au dédouanement à l'import"], answer: 1, explanation: "Free On Board. À l'opposé, avec EXW tout est à la charge de l'acheteur dès l'usine du vendeur." },
    { text: "La norme ISO 9001 concerne :", options: ["le management de l'environnement", "le système de management de la qualité", "la sécurité de l'information", "la santé et la sécurité au travail"], answer: 1, explanation: "ISO 14001 : environnement ; ISO 27001 : sécurité de l'information ; ISO 45001 : santé et sécurité au travail." },
    { text: "Le cycle PDCA (roue de Deming) signifie :", options: ["Plan, Do, Check, Act", "Produce, Deliver, Control, Audit", "Price, Demand, Cost, Analysis", "Plan, Design, Create, Apply"], answer: 0, explanation: "Planifier, réaliser, vérifier, agir : la base de l'amélioration continue." },
  ],
};

export const ingSIGStats: ExamDef = {
  title: "SIG, géomatique et statistiques",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "Dans un SIG, le mode raster représente l'information :", options: ["par des points, lignes et polygones", "par une grille de cellules (pixels) portant chacune une valeur", "uniquement sous forme de tableaux", "par des courbes de Bézier"], answer: 1, explanation: "Raster : images, MNT, occupation du sol. Vecteur : points, lignes et polygones (parcelles, routes, réseaux)." },
    { text: "Le géoréférencement consiste à :", options: ["imprimer une carte", "associer des coordonnées d'un système de référence à une image ou à des données", "compresser une image", "dessiner une légende"], answer: 1, explanation: "On cale l'image grâce à des points de contrôle dont les coordonnées sont connues." },
    { text: "Le système géodésique mondial utilisé par le GPS est :", options: ["Lambert Nord Maroc", "WGS 84", "Merchich", "UTM zone 29 uniquement"], answer: 1, explanation: "WGS 84 est le référentiel du GPS. Au Maroc, la cartographie nationale utilise aussi les projections Lambert." },
    { text: "Un MNT (modèle numérique de terrain) représente :", options: ["la population par commune", "l'altitude du sol en chaque point", "le réseau routier", "les limites administratives"], answer: 1, explanation: "Il permet de calculer des pentes, des bassins versants, des profils en long et des volumes." },
    { text: "Parmi ces logiciels, lequel est un SIG libre et open source ?", options: ["AutoCAD", "QGIS", "Excel", "Photoshop"], answer: 1, explanation: "QGIS est libre ; ArcGIS est le principal logiciel SIG commercial." },
    { text: "Les valeurs 4, 7, 7, 9, 13 ont pour médiane :", options: ["7", "8", "9", "7,5"], answer: 0, explanation: "Médiane = valeur centrale de la série ordonnée (3e sur 5) = 7. Moyenne = 40 / 5 = 8." },
    { text: "Pour une loi normale, environ 95 % des observations se situent dans l'intervalle :", options: ["moyenne ± 1 écart-type", "moyenne ± 2 écarts-types", "moyenne ± 3 écarts-types", "entre le minimum et la médiane"], answer: 1, explanation: "Règle 68-95-99,7 : ±1σ ≈ 68 %, ±2σ ≈ 95 %, ±3σ ≈ 99,7 %." },
    { text: "Un coefficient de corrélation linéaire égal à −0,95 indique :", options: ["aucune relation", "une forte relation linéaire négative", "une faible relation positive", "une relation de cause à effet certaine"], answer: 1, explanation: "Proche de −1 : quand une variable augmente, l'autre diminue. La corrélation ne prouve pas la causalité." },
    { text: "L'organisme chargé de la production statistique officielle au Maroc et du recensement général est :", options: ["Bank Al-Maghrib", "le Haut-Commissariat au Plan (HCP)", "la DGI", "l'ANCFCC"], answer: 1, explanation: "Le HCP réalise le recensement général de la population et de l'habitat (le dernier en 2024)." },
    { text: "Une requête spatiale qui sélectionne les parcelles situées à moins de 100 m d'une route utilise :", options: ["une jointure attributaire", "une zone tampon (buffer)", "un tri alphabétique", "une projection"], answer: 1, explanation: "Le buffer crée une zone de 100 m autour de la route, que l'on croise ensuite avec la couche des parcelles." },
  ],
};

export const tech3Commerce: ExamDef = {
  title: "Techniques commerciales",
  lang: "fr",
  durationMin: 12,
  questions: [
    { text: "Un article est acheté 80 DH HT et vendu 100 DH HT. Le taux de marge est de :", options: ["20 %", "25 %", "80 %", "125 %"], answer: 1, explanation: "Taux de marge = marge / coût d'achat = 20 / 80 = 25 %. Le taux de marque = marge / prix de vente = 20 / 100 = 20 %." },
    { text: "Avec les mêmes données, le taux de marque est de :", options: ["20 %", "25 %", "80 %", "100 %"], answer: 0, explanation: "Taux de marque = marge / PV HT = 20 / 100 = 20 %." },
    { text: "Une réduction accordée en fin de période selon le chiffre d'affaires réalisé avec un client est :", options: ["une remise", "un rabais", "une ristourne", "un escompte"], answer: 2, explanation: "Remise : selon la quantité ou la qualité du client ; rabais : pour un défaut ou un retard ; ristourne : sur le volume d'une période ; escompte : pour paiement anticipé." },
    { text: "Les « 4P » du marketing mix sont :", options: ["Prix, Produit, Promotion (communication), Place (distribution)", "Prospect, Profit, Plan, Personnel", "Prix, Publicité, Presse, Partenaires", "Produit, Production, Profit, Prévision"], answer: 0, explanation: "Product, Price, Promotion, Place : les quatre leviers d'action commerciale." },
    { text: "La zone de chalandise d'un magasin est :", options: ["l'entrepôt du magasin", "la zone géographique d'où provient l'essentiel de sa clientèle", "la liste des fournisseurs", "la surface de vente"], answer: 1, explanation: "On la découpe souvent en zones primaire, secondaire et tertiaire selon le temps d'accès." },
    { text: "Le B2B désigne :", options: ["la vente aux particuliers", "les échanges commerciaux entre entreprises", "la vente entre particuliers", "le commerce avec l'administration uniquement"], answer: 1, explanation: "Business to Business ; B2C : entreprise vers consommateur ; C2C : entre particuliers." },
    { text: "La fidélisation de la clientèle vise à :", options: ["attirer uniquement de nouveaux clients", "conserver les clients existants et augmenter leurs achats répétés", "augmenter les prix", "réduire le nombre de produits"], answer: 1, explanation: "Fidéliser coûte généralement moins cher que conquérir : cartes de fidélité, service après-vente, programmes de points..." },
    { text: "Le prix de vente TTC d'un article à 500 DH HT, avec une TVA de 20 %, est de :", options: ["520 DH", "580 DH", "600 DH", "620 DH"], answer: 2, explanation: "500 × 1,20 = 600 DH TTC." },
    { text: "La protection du consommateur au Maroc est régie par la loi :", options: ["n° 31-08", "n° 15-95", "n° 09-08", "n° 104-12"], answer: 0, explanation: "Loi 31-08 édictant des mesures de protection du consommateur. La 104-12 porte sur la liberté des prix et de la concurrence." },
    { text: "La première étape d'un entretien de vente est généralement :", options: ["la conclusion", "la prise de contact et l'accueil", "le traitement des objections", "la facturation"], answer: 1, explanation: "Étapes classiques : prise de contact, découverte des besoins, argumentation, traitement des objections, conclusion, prise de congé." },
  ],
};

export const justiceQCM: ExamDef = {
  title: "منظومة العدالة: الاختبار الانتقائي الأولي للملحقين القضائيين",
  lang: "ar",
  durationMin: 18,
  questions: [
    { text: "يرأس المجلس الأعلى للسلطة القضائية:", options: ["رئيس الحكومة", "جلالة الملك", "وزير العدل", "الرئيس الأول لمحكمة النقض"], answer: 1, explanation: "الفصل 115 من الدستور: يرأس الملك المجلس الأعلى للسلطة القضائية، والرئيس الأول لمحكمة النقض رئيس منتدب له." },
    { text: "يكرس استقلال السلطة القضائية عن السلطتين التشريعية والتنفيذية الفصل:", options: ["1", "107", "147", "27"], answer: 1, explanation: "الفصل 107: السلطة القضائية مستقلة عن السلطة التشريعية وعن السلطة التنفيذية، والملك هو الضامن لاستقلالها." },
    { text: "يرأس النيابة العامة منذ 2017:", options: ["وزير العدل", "الوكيل العام للملك لدى محكمة النقض", "رئيس المحكمة الدستورية", "الأمين العام للحكومة"], answer: 1, explanation: "القانون 33.17: نقل اختصاصات السلطة الحكومية المكلفة بالعدل إلى الوكيل العام للملك لدى محكمة النقض بصفته رئيسا للنيابة العامة." },
    { text: "النظام الأساسي للقضاة يحدده القانون التنظيمي رقم:", options: ["100.13", "106.13", "38.15", "70.03"], answer: 1, explanation: "القانون التنظيمي 106.13 هو النظام الأساسي للقضاة، والقانون التنظيمي 100.13 يتعلق بالمجلس الأعلى للسلطة القضائية." },
    { text: "التنظيم القضائي للمملكة ينظمه حاليا القانون رقم:", options: ["38.15", "22.01", "53.95", "41.90"], answer: 0, explanation: "القانون 38.15 المتعلق بالتنظيم القضائي (2022). القانون 22.01 هو قانون المسطرة الجنائية، و53.95 يتعلق بالمحاكم التجارية، و41.90 بالمحاكم الإدارية." },
    { text: "أعلى هيئة قضائية في هرم القضاء العادي هي:", options: ["محكمة الاستئناف", "محكمة النقض", "المحكمة الدستورية", "المجلس الأعلى للحسابات"], answer: 1, explanation: "محكمة النقض تسهر على التطبيق السليم للقانون وتوحيد الاجتهاد القضائي. أما المحكمة الدستورية فتراقب دستورية القوانين وليست جزءا من هرم القضاء العادي." },
    { text: "مدونة الأسرة صدرت بموجب القانون رقم:", options: ["70.03", "65.99", "37.99", "103.13"], answer: 0, explanation: "القانون 70.03 بمثابة مدونة الأسرة (2004)." },
    { text: "قرينة البراءة منصوص عليها في الدستور في الفصل:", options: ["23", "6", "120", "42"], answer: 0, explanation: "الفصل 23: قرينة البراءة والحق في محاكمة عادلة مضمونان. ويكرس الفصل 120 الحق في محاكمة عادلة وفي حكم يصدر داخل أجل معقول." },
    { text: "الأجل العادي لاستئناف الأحكام المدنية هو، من تاريخ التبليغ:", options: ["8 أيام", "15 يوما", "30 يوما", "60 يوما"], answer: 2, explanation: "الأجل العام هو ثلاثون يوما من تاريخ التبليغ، مع وجود آجال خاصة في بعض المواد." },
    { text: "قانون المسطرة الجنائية الحالي هو القانون رقم:", options: ["22.01", "15.95", "31.13", "9.88"], answer: 0, explanation: "القانون 22.01 المتعلق بالمسطرة الجنائية، وقد خضع لعدة تعديلات." },
    { text: "تتولى تكوين الملحقين القضائيين مؤسسة:", options: ["المدرسة الوطنية للإدارة", "المعهد العالي للقضاء", "كليات الحقوق", "المعهد الملكي للإدارة الترابية"], answer: 1, explanation: "يستغرق التكوين بالمعهد العالي للقضاء سنتين على الأقل، بين المعهد والمحاكم والإدارات." },
    { text: "حسب مرسوم مباراة الملحقين القضائيين، يتكون الاختبار الانتقائي الأولي من:", options: ["موضوع إنشائي", "أسئلة متعددة الاختيارات حول قضايا ومواضيع ذات صلة بمنظومة العدالة، مدتها ساعتان", "مقابلة شفوية", "ترجمة نص"], answer: 1, explanation: "المرسوم 2.05.178 كما عُدل سنة 2022: اختبار انتقائي أولي (QCM، ساعتان)، ثم أربعة اختبارات كتابية وثلاثة شفوية." },
  ],
};

/* ───────────── Revision lessons ───────────── */

export const lessonAudit: LessonDef = {
  title: "Audit et contrôle de gestion : formules et notions clés",
  lang: "fr",
  content: `# Contrôle interne et audit
COSO: environnement de contrôle, évaluation des risques, activités de contrôle, information et communication, pilotage
Séparation des tâches: autoriser ≠ exécuter ≠ enregistrer ≠ contrôler
Commissaire aux comptes: certifie la régularité, la sincérité et l'image fidèle
! Audit interne : au service de la direction, il évalue le contrôle interne. Audit externe : indépendant, il certifie les comptes.

# Seuil de rentabilité
Marge sur coût variable: CA − charges variables
Taux de MCV: MCV / CA
Seuil de rentabilité: charges fixes / taux de MCV
Marge de sécurité: CA − SR
! Exemple : CF 200 000 ; taux de MCV 40 % → SR = 500 000 DH.

# Écarts et coûts
Écart sur quantité: (Qréelle − Qprévue) × Pprévu
Écart sur prix: (Préel − Pprévu) × Qréelle
Méthode ABC: ressources → activités → inducteurs → produits

# Pilotage
Balanced Scorecard: financier, clients, processus internes, apprentissage
Budget base zéro: chaque dépense est justifiée, sans reconduction
ROE: résultat net / capitaux propres
Liquidité générale: actif circulant / passif circulant`,
};

export const lessonDroitAffaires: LessonDef = {
  title: "Droit des affaires : les textes et chiffres à connaître",
  lang: "fr",
  content: `# Les textes de référence
DOC (1913): Dahir des obligations et contrats, base du droit privé
Loi 15-95: Code de commerce
Loi 17-95: sociétés anonymes
Loi 5-96: SARL, SNC, sociétés en commandite et en participation
Loi 53-95: tribunaux de commerce
Loi 73-17: entreprises en difficulté (livre V : sauvegarde, redressement, liquidation)
Loi 31-08: protection du consommateur · Loi 09-08: données personnelles (CNDP)

# Le contrat (art. 2 du DOC)
Capacité, consentement valable, objet certain, cause licite.

# Les sociétés
SA: au moins 5 actionnaires ; capital minimum 300 000 DH (3 MDH avec appel public à l'épargne)
SARL: 50 associés au maximum ; responsabilité limitée aux apports
SNC: responsabilité indéfinie et solidaire ; les associés sont commerçants
! La personnalité morale s'acquiert à l'immatriculation au registre de commerce.
! La modification des statuts relève de l'AGE.

# Commerce
Fonds de commerce: clientèle et achalandage obligatoires (art. 80)
! Prescription entre commerçants : 5 ans (art. 5 du Code de commerce).`,
};

export const lessonCyber: LessonDef = {
  title: "Cybersécurité et IA : l'essentiel",
  lang: "fr",
  content: `# Les fondamentaux
CIA: confidentialité, intégrité, disponibilité
Chiffrement symétrique: une même clé (AES)
Chiffrement asymétrique: une clé publique et une clé privée (RSA, ECC)
Hachage: empreinte non réversible (SHA-256), pour l'intégrité
MFA: au moins deux facteurs (savoir, posséder, être)

# Les menaces
Phishing: usurpation d'identité pour voler des données
Ransomware: chiffrement des données contre une rançon
DDoS: saturation d'un service, qui atteint la disponibilité
Injection SQL: parade avec les requêtes préparées
! Loi 05-20 sur la cybersécurité ; autorité nationale : la DGSSI. Données personnelles : loi 09-08, CNDP.

# Intelligence artificielle
Supervisé: données étiquetées (classification, régression)
Non supervisé: sans étiquettes (clustering)
Surapprentissage: bon sur l'entraînement, mauvais sur les nouvelles données
Précision: VP / (VP + FP) · Rappel: VP / (VP + FN)`,
};
