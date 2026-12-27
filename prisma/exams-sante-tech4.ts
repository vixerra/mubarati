/**
 * Ministry of Health and Social Protection · Techniciens 4e grade (notice of 22 December 2026,
 * concours of 28 March 2027, 70 posts): Comptabilité, Travaux publics, Marketing, Gestion
 * informatisée. Written tests: specialty (3 h, coef. 3) and a general test of summary and
 * translation (3 h, coef. 2). No past paper is published for these specialties: original
 * questions on the usual technician-level programme.
 */
import type { ExamDef, LessonDef } from "./content";

export const t4Compta: ExamDef = {
  title: "Comptabilité générale : écritures courantes et inventaire",
  lang: "fr",
  durationMin: 20,
  questions: [
    { text: "Achat de marchandises à crédit : 10 000 DH HT, TVA 20 %. Quelle écriture ?", options: ["D 6111 : 10 000 ; D 34552 : 2 000 ; C 4411 : 12 000", "D 6111 : 12 000 ; C 4411 : 12 000", "D 4411 : 12 000 ; C 6111 : 10 000 ; C 4455 : 2 000", "D 3111 : 10 000 ; C 5141 : 10 000"], answer: 0, explanation: "Charge HT au 6111, TVA récupérable sur charges au 34552, dette fournisseur TTC au 4411." },
    { text: "Le règlement d'un fournisseur par chèque bancaire s'enregistre :", options: ["D 5141 / C 4411", "D 4411 / C 5141", "D 4411 / C 5161", "D 6111 / C 5141"], answer: 1, explanation: "La dette fournisseur diminue (débit 4411) et la banque diminue (crédit 5141). 5161 est la caisse." },
    { text: "Une remise obtenue sur facture (réduction commerciale) :", options: ["Est enregistrée en produit", "Vient en déduction du prix d'achat et n'est pas comptabilisée séparément", "Est une charge financière", "Est enregistrée au compte 7386"], answer: 1, explanation: "Rabais, remises et ristournes sur facture sont déduits directement. L'escompte de règlement obtenu, lui, est un produit financier (7386)." },
    { text: "Le compte 4455 « État, TVA facturée » est :", options: ["Un compte de créance", "Un compte de dette", "Un compte de charge", "Un compte de produit"], answer: 1, explanation: "La TVA collectée sur les ventes est due à l'État." },
    { text: "TVA facturée du mois : 18 000 DH ; TVA récupérable : 11 000 DH. La TVA due est :", options: ["29 000 DH", "7 000 DH", "11 000 DH", "18 000 DH"], answer: 1, explanation: "TVA due = TVA facturée − TVA récupérable = 7 000 DH (compte 4456)." },
    { text: "Une machine de 120 000 DH HT, durée 5 ans, amortie en linéaire. La dotation annuelle est :", options: ["12 000 DH", "20 000 DH", "24 000 DH", "30 000 DH"], answer: 2, explanation: "Taux 20 % ; 120 000 × 20 % = 24 000 DH." },
    { text: "Même machine acquise le 1er juillet N. La dotation de l'exercice N (linéaire, année civile) est :", options: ["24 000 DH", "12 000 DH", "6 000 DH", "20 000 DH"], answer: 1, explanation: "Prorata temporis : 24 000 × 6/12 = 12 000 DH." },
    { text: "L'écriture de dotation aux amortissements d'un matériel est :", options: ["D 6193 / C 2833", "D 2833 / C 6193", "D 6193 / C 2340", "D 7193 / C 2833"], answer: 0, explanation: "Charge 6193 « Dotations d'exploitation aux amortissements des immobilisations corporelles », crédit de l'amortissement cumulé (28xx)." },
    { text: "Salaire brut 8 000 DH ; retenues CNSS, AMO et IR 1 300 DH. Le net à payer est :", options: ["9 300 DH", "8 000 DH", "6 700 DH", "1 300 DH"], answer: 2, explanation: "Net = brut − retenues salariales = 6 700 DH." },
    { text: "Les charges de personnel sont enregistrées dans la rubrique :", options: ["611", "617", "618", "619"], answer: 1, explanation: "617 : charges de personnel (6171 rémunérations, 6174 charges sociales). 619 : dotations." },
    { text: "Une créance client de 12 000 DH TTC devient douteuse. On estime la perte à 50 % du HT (TVA 20 %). La provision est de :", options: ["6 000 DH", "5 000 DH", "12 000 DH", "10 000 DH"], answer: 1, explanation: "HT = 10 000 DH ; 50 % = 5 000 DH. La provision se calcule toujours sur le HT." },
    { text: "Les intérêts courus non échus sur un emprunt à la clôture sont :", options: ["Des produits constatés d'avance", "Des charges à payer (intérêts courus)", "Des charges constatées d'avance", "Ignorés jusqu'au paiement"], answer: 1, explanation: "Charge de l'exercice rattachée par une écriture de régularisation (compte 4493 « Intérêts courus et non échus à payer »)." },
    { text: "Le stock initial de marchandises est de 40 000 DH, le stock final de 55 000 DH. La variation de stock (compte 6114) est :", options: ["Débitrice de 15 000 DH", "Créditrice de 15 000 DH", "Nulle", "Débitrice de 95 000 DH"], answer: 1, explanation: "Variation = SI − SF = −15 000 : le stock a augmenté, ce qui diminue les achats consommés (solde créditeur)." },
    { text: "La balance des comptes permet surtout :", options: ["De vérifier l'égalité des totaux débit et crédit et de préparer les états de synthèse", "De calculer la TVA", "D'établir le budget", "De remplacer le grand-livre"], answer: 0, explanation: "Elle reprend, pour chaque compte, les totaux et les soldes." },
    { text: "Le rapprochement bancaire sert à :", options: ["Comparer le compte 5141 de l'entreprise au relevé de la banque et expliquer les écarts", "Calculer les intérêts d'un emprunt", "Établir la paie", "Classer les factures"], answer: 0, explanation: "Les écarts viennent des opérations enregistrées d'un seul côté (chèques non encaissés, frais bancaires...)." },
    { text: "Dans un établissement public de santé, la tenue de la comptabilité est soumise :", options: ["À aucune règle", "Aux règles de la comptabilité publique, sous le contrôle d'un comptable public", "Uniquement au code de commerce", "Au seul règlement intérieur"], answer: 1, explanation: "Séparation entre ordonnateur (le directeur) et comptable public, contrôle des engagements de dépenses." },
    { text: "Le résultat net de l'exercice figure au bilan dans :", options: ["L'actif immobilisé", "Les capitaux propres", "Les dettes du passif circulant", "La trésorerie-passif"], answer: 1, explanation: "Compte 1191 (bénéfice) ou 1199 (perte), dans le financement permanent." },
    { text: "Une facture d'électricité de décembre N reçue en janvier N+1 donne lieu en N à :", options: ["Aucune écriture", "Une charge à payer (fournisseurs, factures non parvenues)", "Un produit à recevoir", "Une charge constatée d'avance"], answer: 1, explanation: "D 6125 + TVA / C 4417 « Fournisseurs, factures non parvenues »." },
  ],
};

export const t4GestInfo: ExamDef = {
  title: "Gestion informatisée : bureautique, bases de données et logiciels de gestion",
  lang: "fr",
  durationMin: 20,
  questions: [
    { text: "Dans Excel, la formule qui additionne les cellules A1 à A10 est :", options: ["=SOMME(A1:A10)", "=SOMME(A1;A10)", "=TOTAL(A1-A10)", "=ADD(A1:A10)"], answer: 0, explanation: "Les deux-points désignent une plage ; le point-virgule sépare deux cellules isolées." },
    { text: "Dans Excel, $A$1 est une référence :", options: ["Relative", "Absolue", "Mixte", "Externe"], answer: 1, explanation: "Elle ne change pas quand on recopie la formule. $A1 ou A$1 sont des références mixtes." },
    { text: "Quelle fonction Excel recherche une valeur dans la première colonne d'un tableau et renvoie une valeur de la même ligne ?", options: ["SI", "RECHERCHEV", "NB.SI", "CONCATENER"], answer: 1, explanation: "RECHERCHEV (VLOOKUP) ; RECHERCHEX en est la version moderne." },
    { text: "La formule =SI(B2>=10;\"Admis\";\"Ajourné\") affiche, si B2 vaut 9,5 :", options: ["Admis", "Ajourné", "9,5", "Une erreur"], answer: 1, explanation: "La condition B2 >= 10 est fausse." },
    { text: "Un tableau croisé dynamique sert à :", options: ["Dessiner un graphique 3D", "Synthétiser et regrouper de grandes listes de données selon plusieurs critères", "Protéger un classeur", "Créer une macro"], answer: 1, explanation: "Exemple : total des dépenses par service et par mois." },
    { text: "Dans Word, le publipostage permet :", options: ["De corriger l'orthographe", "De produire une lettre personnalisée pour chaque destinataire d'une liste", "De mettre en page en colonnes", "D'insérer un sommaire"], answer: 1, explanation: "On fusionne un document principal avec une source de données (Excel, Access...)." },
    { text: "Dans une base de données, une clé étrangère :", options: ["Identifie de façon unique chaque ligne de la table", "Fait référence à la clé primaire d'une autre table", "Chiffre les données", "Trie les enregistrements"], answer: 1, explanation: "Elle crée le lien entre deux tables (ex. : id_service dans la table Agent)." },
    { text: "La requête SQL qui affiche tous les patients de la ville de Fès est :", options: ["SELECT * FROM Patient WHERE ville = 'Fès'", "SHOW Patient IF ville = 'Fès'", "SELECT Patient WHERE 'Fès'", "GET * FROM Patient = 'Fès'"], answer: 0, explanation: "SELECT colonnes FROM table WHERE condition." },
    { text: "La fonction SQL qui compte le nombre de lignes est :", options: ["SUM", "COUNT", "AVG", "MAX"], answer: 1, explanation: "Exemple : SELECT COUNT(*) FROM Patient." },
    { text: "Dans Microsoft Access, l'objet qui sert à saisir les données de manière conviviale est :", options: ["La table", "Le formulaire", "L'état", "La macro"], answer: 1, explanation: "La table stocke, la requête interroge, le formulaire sert à la saisie, l'état à l'impression." },
    { text: "Un progiciel de gestion intégré (ERP) :", options: ["Gère uniquement la paie", "Regroupe dans un même système les fonctions de l'organisation (comptabilité, achats, stocks, RH) autour d'une base commune", "Est un antivirus", "Est un tableur"], answer: 1, explanation: "Exemples : SAP, Odoo, Sage X3." },
    { text: "Dans la gestion des stocks informatisée, le seuil d'alerte (stock minimum) déclenche :", options: ["La suppression de l'article", "Une proposition de réapprovisionnement", "Une facture client", "Une sauvegarde"], answer: 1, explanation: "Il évite la rupture de stock, essentielle pour les médicaments et consommables." },
    { text: "Une sauvegarde régulière des données sert principalement à :", options: ["Accélérer le poste", "Pouvoir restaurer les données en cas de panne, d'erreur ou de virus", "Libérer de l'espace disque", "Mettre à jour le système"], answer: 1, explanation: "Idéalement : plusieurs copies, dont une hors site." },
    { text: "Un réseau local (LAN) relie :", options: ["Des ordinateurs d'un même site (bâtiment, service)", "Des pays entiers", "Uniquement des imprimantes", "Des satellites"], answer: 0, explanation: "Un WAN relie des sites éloignés, Internet étant le plus grand WAN." },
    { text: "Quelle extension correspond à un fichier PDF ?", options: [".docx", ".xlsx", ".pdf", ".pptx"], answer: 2, explanation: "Format portable, idéal pour diffuser un document sans modification." },
    { text: "Un mot de passe robuste doit :", options: ["Être la date de naissance de l'utilisateur", "Comporter au moins 12 caractères mêlant lettres, chiffres et symboles, et rester personnel", "Être identique pour tous les comptes", "Être noté sur un papier collé à l'écran"], answer: 1, explanation: "Les recommandations de la DGSSI vont dans ce sens." },
    { text: "Le système d'information hospitalier sert notamment à :", options: ["Remplacer les médecins", "Gérer les admissions, le dossier patient, la facturation et les stocks", "Uniquement afficher un site internet", "Calculer l'IR"], answer: 1, explanation: "Il relie les services administratifs, médicaux et financiers de l'hôpital." },
    { text: "1 octet est égal à :", options: ["4 bits", "8 bits", "16 bits", "1 024 bits"], answer: 1, explanation: "1 Ko = 1 024 octets dans l'usage informatique courant." },
  ],
};

export const t4TP: ExamDef = {
  title: "Travaux publics : routes, terrassements, béton et métré",
  lang: "fr",
  durationMin: 20,
  questions: [
    { text: "Le foisonnement d'un sol désigne :", options: ["Sa diminution de volume après compactage", "L'augmentation de son volume après extraction", "Sa teneur en eau", "Sa couleur"], answer: 1, explanation: "Un sol extrait occupe plus de volume : on applique un coefficient de foisonnement pour le transport." },
    { text: "L'essai Proctor sert à déterminer :", options: ["La résistance du béton", "La teneur en eau optimale et la densité sèche maximale d'un sol compacté", "La granulométrie d'un sable", "La portance d'un pieu"], answer: 1, explanation: "Les remblais et couches de chaussée sont compactés à un pourcentage de l'OPM." },
    { text: "Dans une chaussée souple, la couche directement en contact avec les pneus est :", options: ["La couche de forme", "La couche de fondation", "La couche de roulement", "La couche de base"], answer: 2, explanation: "De bas en haut : plate-forme, couche de forme, fondation, base, roulement." },
    { text: "Le béton bitumineux est principalement composé :", options: ["De ciment et de sable", "De granulats liés par du bitume", "De chaux et d'argile", "D'acier et de béton"], answer: 1, explanation: "Mis en œuvre à chaud pour les couches de roulement." },
    { text: "L'essai d'affaissement au cône d'Abrams mesure :", options: ["La résistance à la compression du béton", "L'ouvrabilité (consistance) du béton frais", "La teneur en ciment", "Le temps de prise"], answer: 1, explanation: "Plus l'affaissement est grand, plus le béton est fluide." },
    { text: "La résistance du béton est généralement contrôlée sur éprouvettes écrasées à :", options: ["7 jours seulement", "28 jours", "1 an", "1 jour"], answer: 1, explanation: "La résistance caractéristique de référence est celle à 28 jours (ex. : C25/30)." },
    { text: "Dans le béton armé, les aciers reprennent principalement :", options: ["Les efforts de compression", "Les efforts de traction", "La chaleur", "L'humidité"], answer: 1, explanation: "Le béton résiste bien à la compression mais mal à la traction." },
    { text: "Une tranchée de 50 m de long, 0,80 m de large et 1,20 m de profondeur représente un déblai de :", options: ["40 m³", "48 m³", "60 m³", "4,8 m³"], answer: 1, explanation: "50 × 0,80 × 1,20 = 48 m³ (en place, avant foisonnement)." },
    { text: "Le profil en long d'une route représente :", options: ["Une coupe perpendiculaire à l'axe", "La coupe le long de l'axe, avec les altitudes du terrain et du projet", "Le plan de situation", "Le détail des ouvrages d'art"], answer: 1, explanation: "Le profil en travers est la coupe perpendiculaire à l'axe." },
    { text: "Une pente de 2 % signifie une dénivelée de :", options: ["2 m pour 1 000 m", "2 cm pour 1 m", "20 cm pour 1 m", "2 m pour 10 m"], answer: 1, explanation: "2 % = 2 m pour 100 m = 2 cm par mètre." },
    { text: "Le nivellement sert à :", options: ["Mesurer des angles horizontaux", "Déterminer des différences d'altitude entre points", "Calculer des surfaces", "Tracer des courbes de prix"], answer: 1, explanation: "Instrument : le niveau, avec une mire graduée." },
    { text: "Les caniveaux et fossés d'une route servent à :", options: ["Décorer la chaussée", "Évacuer les eaux de ruissellement et protéger la chaussée", "Stationner les véhicules", "Éclairer la voie"], answer: 1, explanation: "L'eau est le premier ennemi des chaussées." },
    { text: "Un bordereau des prix - détail estimatif (BPDE) d'un marché de travaux contient :", options: ["Les plans d'exécution", "Les prix unitaires et les quantités estimées de chaque prestation", "Le planning du chantier", "Les noms des ouvriers"], answer: 1, explanation: "Montant = Σ quantités × prix unitaires." },
    { text: "Le métré d'un mur de 12 m de long, 3 m de haut, avec une porte de 1 m × 2,10 m, donne une surface nette de :", options: ["36 m²", "33,90 m²", "38,10 m²", "34,90 m²"], answer: 1, explanation: "36 − 2,10 = 33,90 m²." },
    { text: "L'attachement sur un chantier est :", options: ["Un document de constatation contradictoire des quantités réellement exécutées", "Un câble de levage", "Une pénalité", "Un contrat de travail"], answer: 0, explanation: "Il sert de base aux décomptes et aux paiements de l'entreprise." },
    { text: "La réception provisoire d'un ouvrage marque :", options: ["Le début des travaux", "L'achèvement des travaux et le début du délai de garantie", "Le paiement du premier acompte", "L'ouverture des plis"], answer: 1, explanation: "La réception définitive intervient à la fin du délai de garantie." },
    { text: "Dans un hôpital, la voirie et les réseaux divers (VRD) comprennent :", options: ["Les appareils médicaux", "Les voies d'accès, l'assainissement, l'eau, l'électricité et l'éclairage extérieurs", "Le mobilier des chambres", "Le logiciel de gestion"], answer: 1, explanation: "Ils assurent l'accès des ambulances et le raccordement aux réseaux publics." },
  ],
};

export const t4Marketing: ExamDef = {
  title: "Marketing : fondamentaux, études de marché et communication",
  lang: "fr",
  durationMin: 20,
  questions: [
    { text: "Les « 4 P » du marketing mix sont :", options: ["Produit, Prix, Place (distribution), Promotion (communication)", "Personnel, Prix, Profit, Planification", "Produit, Public, Partenaire, Presse", "Prix, Profit, Publicité, Position"], answer: 0, explanation: "Pour les services, on ajoute souvent Personnel, Processus et Preuve physique (7 P)." },
    { text: "La segmentation consiste à :", options: ["Fixer le prix de vente", "Découper un marché en groupes homogènes de consommateurs", "Choisir un slogan", "Calculer la marge"], answer: 1, explanation: "Critères : socio-démographiques, géographiques, comportementaux, psychographiques." },
    { text: "Le positionnement est :", options: ["L'emplacement du produit en rayon", "La place que l'on veut occuper dans l'esprit de la cible par rapport aux concurrents", "Le nombre de points de vente", "Le prix le plus bas du marché"], answer: 1, explanation: "Il doit être simple, crédible, attractif et distinctif." },
    { text: "Une étude qualitative (entretiens, focus groups) sert surtout à :", options: ["Mesurer précisément des pourcentages", "Comprendre les motivations, freins et perceptions", "Calculer le chiffre d'affaires", "Fixer un budget"], answer: 1, explanation: "L'étude quantitative (questionnaire sur un large échantillon) mesure et chiffre." },
    { text: "Un échantillon représentatif est :", options: ["Un groupe choisi au hasard sans règle", "Un sous-ensemble dont la structure reproduit celle de la population étudiée", "L'ensemble de la population", "Un groupe de clients fidèles uniquement"], answer: 1, explanation: "Méthode des quotas ou tirage aléatoire." },
    { text: "Les phases du cycle de vie d'un produit sont :", options: ["Lancement, croissance, maturité, déclin", "Achat, usage, revente, recyclage", "Idée, test, prix, vente", "Production, stockage, livraison, facturation"], answer: 0, explanation: "La stratégie marketing s'adapte à chaque phase." },
    { text: "Dans la matrice BCG, un produit « vache à lait » a :", options: ["Une forte part de marché dans un marché à faible croissance", "Une faible part de marché dans un marché en forte croissance", "Une faible part dans un marché en déclin", "Une forte part dans un marché en forte croissance"], answer: 0, explanation: "Il dégage des liquidités qui financent les « dilemmes » et les « vedettes »." },
    { text: "L'analyse SWOT recense :", options: ["Les forces, faiblesses, opportunités et menaces", "Les ventes, salaires, objectifs et taxes", "Les segments, cibles et prix", "Les fournisseurs et clients"], answer: 0, explanation: "Forces et faiblesses sont internes ; opportunités et menaces externes." },
    { text: "Une stratégie de prix d'écrémage consiste à :", options: ["Fixer un prix bas pour conquérir rapidement le marché", "Fixer un prix élevé pour une cible prête à payer, souvent au lancement d'une innovation", "Aligner le prix sur les concurrents", "Vendre à perte"], answer: 1, explanation: "Le prix de pénétration est l'inverse : prix bas pour gagner des parts de marché." },
    { text: "La communication « hors média » comprend notamment :", options: ["La télévision", "La radio", "Les relations publiques, le marketing direct et l'événementiel", "L'affichage"], answer: 2, explanation: "Les grands médias sont la presse, la télévision, la radio, l'affichage, le cinéma et Internet." },
    { text: "Le marketing social appliqué à la santé vise à :", options: ["Vendre des médicaments", "Changer des comportements au bénéfice de la santé publique (vaccination, dépistage, hygiène)", "Augmenter le prix des consultations", "Faire de la publicité pour les cliniques privées"], answer: 1, explanation: "Il emprunte les techniques du marketing commercial pour une cause d'intérêt général." },
    { text: "Le taux de notoriété spontanée mesure :", options: ["Le pourcentage de personnes qui citent la marque sans aide", "Le nombre de clients fidèles", "Le chiffre d'affaires par client", "La part des ventes en ligne"], answer: 0, explanation: "La notoriété assistée est mesurée en présentant une liste de marques." },
    { text: "Le taux de conversion d'un site web est :", options: ["Le nombre de pages vues", "La part des visiteurs qui réalisent l'action visée (inscription, achat)", "Le temps passé sur le site", "Le nombre d'abonnés"], answer: 1, explanation: "Conversions ÷ visiteurs × 100." },
    { text: "Le référencement naturel (SEO) consiste à :", options: ["Payer des annonces sur les moteurs de recherche", "Améliorer la visibilité d'un site dans les résultats non payants des moteurs de recherche", "Envoyer des e-mails en masse", "Imprimer des affiches"], answer: 1, explanation: "Les annonces payantes relèvent du SEA." },
    { text: "La fidélisation vise à :", options: ["Conquérir de nouveaux clients uniquement", "Garder les clients existants et renforcer la relation dans la durée", "Augmenter les prix", "Réduire la qualité"], answer: 1, explanation: "Conserver un client coûte généralement moins cher qu'en conquérir un nouveau." },
    { text: "Un persona est :", options: ["Un concurrent", "Une représentation fictive et détaillée d'un client type de la cible", "Un slogan", "Un canal de distribution"], answer: 1, explanation: "Il aide à concevoir des messages adaptés." },
    { text: "Au Maroc, la loi 31-08 encadre :", options: ["La protection du consommateur (information, publicité, clauses abusives)", "Les marchés publics", "Le statut des fonctionnaires", "La cybersécurité"], answer: 0, explanation: "Elle interdit notamment la publicité trompeuse." },
  ],
};

export const t4Synthese: ExamDef = {
  title: "الاختبار العام: التلخيص والترجمة والمصطلحات الإدارية",
  lang: "ar",
  durationMin: 15,
  common: true,
  questions: [
    { text: "أهم شرط في تلخيص نص هو:", options: ["نقل جمل النص كما هي", "الحفاظ على الأفكار الأساسية وتسلسلها بأسلوب شخصي ودون إبداء الرأي", "إضافة أمثلة جديدة", "الإكثار من الاستشهادات"], answer: 1, explanation: "التلخيص أمين للنص ومختصر، والتعليق يأتي في جزء مستقل." },
    { text: "حجم التلخيص المطلوب عادة يقارب:", options: ["نفس حجم النص", "ربع النص إلى ثلثه تقريبا", "سطرا واحدا", "ضعف النص"], answer: 1, explanation: "ما لم يحدد الموضوع عددا معينا من الكلمات، ويجب احترامه إن حُدد." },
    { text: "في التعليق على النص يُطلب من المترشح:", options: ["إعادة كتابة النص", "إبداء رأي معلل في الإشكالية المطروحة مع أمثلة من الواقع", "ترجمة النص كاملا", "تصحيح أخطاء الكاتب"], answer: 1, explanation: "مقدمة، عرض منظم لحجج مؤيدة أو معارضة، ثم خاتمة." },
    { text: "ترجمة « établissement public de santé » هي:", options: ["مقاولة صحية خاصة", "مؤسسة عمومية للصحة", "إدارة الصحة المركزية", "مصحة متعددة الاختصاصات"], answer: 1, explanation: "établissement public = مؤسسة عمومية." },
    { text: "ترجمة « couverture médicale de base » هي:", options: ["التغطية الصحية الأساسية", "الحماية المدنية", "المساعدة الطبية الاستعجالية", "التأمين على الحياة"], answer: 0, explanation: "القانون 65.00 بمثابة مدونة التغطية الصحية الأساسية." },
    { text: "ترجمة « marché public » هي:", options: ["السوق الأسبوعي", "الصفقة العمومية", "السوق المالية", "المرفق العمومي"], answer: 1, explanation: "أما le service public فهو المرفق العمومي." },
    { text: "ترجمة « ordonnateur » في المالية العمومية هي:", options: ["المحاسب العمومي", "الآمر بالصرف", "المراقب المالي", "أمين الصندوق"], answer: 1, explanation: "comptable public = المحاسب العمومي." },
    { text: "المقابل الفرنسي لعبارة « الجهوية المتقدمة » هو:", options: ["la régionalisation avancée", "la déconcentration administrative", "la décentralisation fiscale", "la région économique"], answer: 0, explanation: "اللاتمركز الإداري = la déconcentration administrative." },
    { text: "المقابل الفرنسي لكلمة « الحكامة » هو:", options: ["le gouvernement", "la gouvernance", "la gestion", "la gouvernabilité"], answer: 1, explanation: "مصطلح شائع في النصوص الإدارية والدستورية المغربية." },
    { text: "ترجمة « soins de santé primaires » هي:", options: ["العلاجات الاستعجالية", "الرعاية الصحية الأولية", "الجراحة العامة", "العلاجات الطويلة الأمد"], answer: 1, explanation: "تقدمها مؤسسات الرعاية الصحية الأولية (المراكز الصحية)." },
    { text: "ترجمة « fonctionnaire stagiaire » هي:", options: ["موظف رسمي", "موظف متدرب", "موظف متعاقد", "موظف متقاعد"], answer: 1, explanation: "يقضي فترة تدريب قبل الترسيم (titularisation)." },
    { text: "عند ترجمة ملخص من العربية إلى الفرنسية، الأفضل هو:", options: ["الترجمة كلمة بكلمة", "نقل المعنى بلغة سليمة تحترم تراكيب اللغة الهدف", "حذف الجمل الصعبة", "إضافة أفكار جديدة"], answer: 1, explanation: "الترجمة الجيدة أمينة للمعنى وسليمة لغويا." },
    { text: "ترجمة « la mise à niveau des hôpitaux » هي:", options: ["تأهيل المستشفيات", "إغلاق المستشفيات", "خوصصة المستشفيات", "بناء مستشفيات جديدة"], answer: 0, explanation: "mise à niveau = تأهيل." },
    { text: "ترجمة « Groupements sanitaires territoriaux » المحدثة بالقانون 08.22 هي:", options: ["المجموعات الصحية الترابية", "المراكز الاستشفائية الجامعية", "المندوبيات الإقليمية", "الوكالات الجهوية للصحة"], answer: 0, explanation: "تحل محل المديريات الجهوية في تدبير العرض الصحي على مستوى الجهة." },
  ],
};

export const lessonT4Synthese: LessonDef = {
  title: "منهجية التلخيص والتعليق والترجمة",
  lang: "ar",
  content: `# مراحل الاختبار العام
@flow من قراءة النص إلى الترجمة
- القراءة: قراءتان على الأقل وتحديد الفكرة العامة
- التحليل: استخراج الأفكار الأساسية وأدوات الربط
- التلخيص: صياغة شخصية، بنفس تسلسل الأفكار، دون رأي
- التعليق: رأي معلل بأمثلة من الواقع المغربي
- الترجمة: ترجمة الملخص إلى اللغة الأخرى بنقل المعنى لا الكلمات
@end
# قواعد التلخيص
احترم عدد الكلمات المطلوب إن حُدد، وإلا فربع النص تقريبا
لا تنقل جملا كاملة من النص ولا تضف أفكارا غير موجودة
استعمل ضمير الغائب أو صيغة محايدة، دون عبارات مثل « يقول الكاتب » في كل سطر
! الخطأ الأكثر تكلفة: خلط التلخيص بالتعليق أو تجاوز الحجم المطلوب.
# التعليق
مقدمة: تأطير الموضوع وطرح الإشكالية
عرض: فقرتان أو ثلاث، لكل فقرة فكرة وحجة ومثال
خاتمة: خلاصة ورأي أو آفاق
# مصطلحات تتكرر في النصوص الصحية والإدارية
التغطية الصحية الأساسية: couverture médicale de base
الحماية الاجتماعية: protection sociale
الرعاية الصحية الأولية: soins de santé primaires
المجموعات الصحية الترابية: groupements sanitaires territoriaux
الآمر بالصرف: ordonnateur ؛ المحاسب العمومي: comptable public
الصفقة العمومية: marché public ؛ المرفق العمومي: service public
! راجع آخر 10 دقائق للتدقيق: الإملاء، علامات الترقيم، والأزمنة في الترجمة الفرنسية.`,
};

export const lessonT4Marketing: LessonDef = {
  title: "Marketing : l'essentiel pour le concours",
  lang: "fr",
  content: `# La démarche marketing
@flow Du marché à l'action
- Analyse : études de marché, SWOT, concurrence
- Segmentation : groupes homogènes de clients ou d'usagers
- Ciblage : choix des segments prioritaires
- Positionnement : image recherchée face aux concurrents
- Marketing mix : produit, prix, distribution, communication
- Contrôle : indicateurs (notoriété, satisfaction, conversion)
@end
# Outils à connaître
Cycle de vie : lancement, croissance, maturité, déclin
BCG : vedettes, vaches à lait, dilemmes, poids morts
Prix : écrémage (élevé) ou pénétration (bas)
Études : qualitatives (pourquoi) et quantitatives (combien)
# Marketing appliqué à la santé
Marketing social : faire adopter un comportement utile (vaccination, dépistage, don de sang)
Communication : campagnes nationales, relais locaux, réseaux sociaux
Cadre : loi 31-08 sur la protection du consommateur
! Une question classique d'oral : proposer une campagne de sensibilisation et ses indicateurs de suivi.`,
};
