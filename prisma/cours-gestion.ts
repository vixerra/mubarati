/**
 * Management, accounting and finance track: lessons and question banks for the
 * comptabilité / gestion / finance / RH / statistics specialties, plus the real written
 * subjects of the Ministry of Economy and Finance « administrateurs 2e grade » concours
 * (sessions 2012 to 2023, read from the published papers) with answer outlines.
 */
import type { ExamDef, LessonDef } from "./content";

// ───────────────────────── Exams ─────────────────────────

export const gesComptaCourante: ExamDef = {
  title: "Comptabilité générale : opérations courantes et travaux d'inventaire",
  lang: "fr",
  durationMin: 20,
  questions: [
    { text: "Achat de marchandises à crédit : 10 000 DH HT, TVA 20 %. L'écriture est :", options: ["Débit 6111 : 10 000 ; Débit 34552 : 2 000 ; Crédit 4411 : 12 000", "Débit 4411 : 12 000 ; Crédit 6111 : 12 000", "Débit 6111 : 12 000 ; Crédit 5141 : 12 000", "Débit 7111 : 10 000 ; Crédit 4411 : 10 000"], answer: 0, explanation: "6111 Achats de marchandises, 34552 État TVA récupérable sur charges, 4411 Fournisseurs." },
    { text: "Facture de vente : prix brut 50 000 DH, remise 10 %, TVA 20 %. Le montant TTC est :", options: ["60 000", "54 000", "55 000", "45 000"], answer: 1, explanation: "Net commercial = 50 000 × 0,9 = 45 000 ; TVA = 9 000 ; TTC = 54 000. Les réductions commerciales sur facture ne sont pas comptabilisées." },
    { text: "Un escompte de règlement accordé à un client est enregistré au débit du compte :", options: ["7386 Escomptes obtenus", "6386 Escomptes accordés", "6129 RRR obtenus", "7119 RRR accordés"], answer: 1, explanation: "C'est une charge financière ; l'escompte obtenu d'un fournisseur est un produit financier (7386)." },
    { text: "Une machine de 120 000 DH HT, amortissable en 5 ans (linéaire), est acquise le 1er avril N. La dotation de l'exercice N est :", options: ["24 000", "18 000", "12 000", "6 000"], answer: 1, explanation: "120 000 × 20 % × 9/12 = 18 000 (prorata temporis d'avril à décembre)." },
    { text: "Au Maroc, le coefficient de l'amortissement dégressif pour un bien de durée 5 ans est :", options: ["1,5", "2", "2,5", "3"], answer: 1, explanation: "1,5 pour 3 ou 4 ans ; 2 pour 5 ou 6 ans ; 3 au-delà de 6 ans. Taux dégressif ici : 20 % × 2 = 40 %." },
    { text: "Une créance client de 12 000 DH TTC (TVA 20 %) est douteuse ; la perte probable est de 50 %. La provision est de :", options: ["6 000", "5 000", "12 000", "2 000"], answer: 1, explanation: "La provision se calcule sur le montant HT : 10 000 × 50 % = 5 000 (la TVA sera récupérée en cas de perte définitive)." },
    { text: "Stock initial 20 000, achats 100 000, stock final 25 000. Le coût d'achat des marchandises vendues est :", options: ["105 000", "95 000", "125 000", "100 000"], answer: 1, explanation: "Achats + SI − SF = 100 000 + 20 000 − 25 000. La variation de stock (6114) = SI − SF = −5 000." },
    { text: "Le loyer de janvier N+1 payé en décembre N est régularisé au 31/12/N par le compte :", options: ["3491 Charges constatées d'avance", "4491 Produits constatés d'avance", "4417 Fournisseurs – factures non parvenues", "3427 Produits à recevoir"], answer: 0, explanation: "On retire de l'exercice N une charge qui concerne N+1 (principe de spécialisation des exercices)." },
    { text: "La TVA due au titre d'un mois est égale à :", options: ["TVA facturée − TVA récupérable", "TVA récupérable − TVA facturée", "TVA facturée + TVA récupérable", "Le chiffre d'affaires × 20 %"], answer: 0, explanation: "Si le résultat est négatif, c'est un crédit de TVA (34558) imputable sur les mois suivants." },
    { text: "Le Code général de normalisation comptable (CGNC) retient notamment le principe de prudence. Il signifie :", options: ["Les produits ne sont comptabilisés que s'ils sont certains ; les pertes probables sont provisionnées", "Toutes les plus-values latentes sont enregistrées", "On peut changer de méthode chaque année", "On évalue les biens à leur valeur de marché"], answer: 0, explanation: "Les 7 principes : continuité d'exploitation, permanence des méthodes, coût historique, spécialisation des exercices, prudence, clarté, importance significative." },
    { text: "Le compte 3425 enregistre :", options: ["Les clients – effets à recevoir", "Les fournisseurs – effets à payer", "Les banques", "Les clients douteux"], answer: 0, explanation: "4415 : fournisseurs – effets à payer ; 3424 : clients douteux ou litigieux." },
    { text: "Dans l'état des soldes de gestion (ESG), la valeur ajoutée est égale à :", options: ["Marge brute + production de l'exercice − consommation de l'exercice", "Chiffre d'affaires − charges de personnel", "Résultat net + dotations", "Ventes − achats de marchandises uniquement"], answer: 0, explanation: "EBE = VA + subventions d'exploitation − impôts et taxes − charges de personnel." },
    { text: "La classe 5 du plan comptable marocain regroupe :", options: ["Les comptes de trésorerie", "Les charges", "Les comptes d'actif immobilisé", "Les produits"], answer: 0, explanation: "1 financement permanent, 2 actif immobilisé, 3 actif circulant, 4 passif circulant, 5 trésorerie, 6 charges, 7 produits, 8 résultats." },
    { text: "Une immobilisation acquise 100 000 DH, amortie à 70 %, est cédée 40 000 DH. Le résultat de cession est :", options: ["Plus-value de 10 000", "Moins-value de 10 000", "Plus-value de 40 000", "Nul"], answer: 0, explanation: "VNA = 100 000 − 70 000 = 30 000 ; prix de cession 40 000 ; plus-value 10 000 (7513 produit de cession, 6513 VNA)." },
    { text: "Le résultat net bénéficiaire de l'exercice est porté au compte :", options: ["1191 Résultat net de l'exercice (solde créditeur)", "1199 (solde débiteur)", "1111 Capital social", "1140 Réserve légale"], answer: 0, explanation: "Une perte est portée au compte 1199 (solde débiteur)." },
    { text: "Les frais de constitution (immobilisations en non-valeurs) doivent être amortis :", options: ["Sur 5 ans au maximum", "Sur 20 ans", "Jamais", "Sur 1 mois"], answer: 0, explanation: "Les non-valeurs (classe 21) s'amortissent en principe sur 5 ans au plus, par fractions égales." },
    { text: "Le compte 4456 « État, TVA due » est :", options: ["Un compte de passif circulant", "Un compte de charges", "Un compte d'actif immobilisé", "Un compte de produits"], answer: 0, explanation: "C'est une dette envers l'État, réglée lors de la déclaration." },
    { text: "Le bilan comptable du CGNC présente l'actif en distinguant :", options: ["Actif immobilisé, actif circulant (hors trésorerie) et trésorerie-actif", "Uniquement les biens corporels", "Charges et produits", "Capitaux propres et dettes"], answer: 0, explanation: "Le passif : financement permanent, passif circulant (hors trésorerie), trésorerie-passif." },
  ],
};

export const gesAnalyseFinanciere: ExamDef = {
  title: "Analyse financière",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "Le fonds de roulement fonctionnel (FR) se calcule ainsi :", options: ["Financement permanent − actif immobilisé", "Actif circulant − passif circulant", "Trésorerie-actif − trésorerie-passif", "Capitaux propres − dettes"], answer: 0, explanation: "C'est l'excédent des ressources stables sur les emplois stables, disponible pour financer le cycle d'exploitation." },
    { text: "Financement permanent 800, actif immobilisé 600, actif circulant HT 500, passif circulant HT 450. La trésorerie nette est :", options: ["200", "50", "150", "−150"], answer: 2, explanation: "FR = 200 ; BFR = 500 − 450 = 50 ; TN = FR − BFR = 150." },
    { text: "Une trésorerie nette négative signifie que :", options: ["Le FR ne couvre pas le BFR", "L'entreprise est forcément en faillite", "Le BFR est négatif", "Le résultat est négatif"], answer: 0, explanation: "L'entreprise finance une partie de son cycle d'exploitation par des concours bancaires." },
    { text: "La capacité d'autofinancement (méthode additive) est égale à :", options: ["Résultat net + dotations − reprises − produits de cession des immobilisations + VNA des immobilisations cédées", "Chiffre d'affaires − achats", "Résultat net − dividendes", "EBE − impôts"], answer: 0, explanation: "Autofinancement = CAF − dividendes distribués." },
    { text: "Le délai moyen de recouvrement des créances clients se calcule par :", options: ["(Clients + effets à recevoir) / CA TTC × 360", "Fournisseurs / achats TTC × 360", "Stock moyen / coût d'achat × 360", "CA / clients"], answer: 0, explanation: "Le délai fournisseurs utilise les dettes fournisseurs et les achats TTC." },
    { text: "Le ratio de liquidité générale est :", options: ["Actif circulant / passif circulant", "Capitaux propres / total bilan", "Résultat net / CA", "Dettes / capitaux propres"], answer: 0, explanation: "Supérieur à 1 : les actifs à court terme couvrent les dettes à court terme." },
    { text: "La rentabilité financière (ROE) est :", options: ["Résultat net / capitaux propres", "Résultat d'exploitation / CA", "CA / total actif", "EBE / valeur ajoutée"], answer: 0, explanation: "La rentabilité économique rapporte le résultat d'exploitation (après impôt) aux capitaux investis." },
    { text: "L'effet de levier financier est positif lorsque :", options: ["La rentabilité économique est supérieure au coût de la dette", "Le coût de la dette est supérieur à la rentabilité économique", "L'entreprise n'a aucune dette", "Le résultat est négatif"], answer: 0, explanation: "L'endettement augmente alors la rentabilité des capitaux propres." },
    { text: "Dans le bilan financier (approche liquidité), les actifs sont classés par :", options: ["Liquidité croissante", "Ordre alphabétique", "Montant décroissant", "Date d'acquisition"], answer: 0, explanation: "Et les passifs par exigibilité croissante, en séparant le long terme (plus d'un an) du court terme." },
    { text: "Le ratio d'autonomie financière compare :", options: ["Les capitaux propres aux dettes de financement", "Le CA au résultat", "Les stocks aux ventes", "La trésorerie aux immobilisations"], answer: 0, explanation: "Il mesure la dépendance vis-à-vis des prêteurs ; les banques demandent souvent un ratio d'au moins 1." },
    { text: "Le tableau de financement du CGNC explique :", options: ["La variation du fonds de roulement par les emplois et ressources stables de l'exercice", "La composition du capital", "Le calcul de l'impôt", "Le détail des salaires"], answer: 0, explanation: "Synthèse des masses du bilan, puis emplois et ressources stables, puis variation du FR." },
    { text: "Le BFR augmente lorsque :", options: ["Les délais clients s'allongent", "Les délais fournisseurs s'allongent", "Les stocks diminuent", "Les clients paient comptant"], answer: 0, explanation: "Plus de créances et de stocks, ou moins de crédit fournisseurs, augmentent le besoin à financer." },
    { text: "Le taux de marge commerciale se calcule :", options: ["Marge brute / ventes de marchandises HT", "Résultat net / CA", "Achats / ventes", "VA / production"], answer: 0, explanation: "Le taux de marque rapporte la marge au prix de vente, le taux de marge au coût d'achat : attention aux définitions de l'énoncé." },
    { text: "Le ratio de solvabilité générale est :", options: ["Total actif / total des dettes", "Capitaux propres / CA", "Trésorerie / BFR", "Stocks / achats"], answer: 0, explanation: "Il indique si l'entreprise pourrait rembourser toutes ses dettes en réalisant ses actifs." },
  ],
};

export const gesComptaAnalytique: ExamDef = {
  title: "Comptabilité analytique et contrôle de gestion",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "Les charges incorporables aux coûts sont égales à :", options: ["Charges de la comptabilité générale − charges non incorporables + charges supplétives", "Toutes les charges de la comptabilité générale", "Les seules charges de personnel", "Les charges non courantes"], answer: 0, explanation: "Charges supplétives : rémunération des capitaux propres, travail de l'exploitant non rémunéré..." },
    { text: "CA 1 000 000, charges variables 600 000, charges fixes 300 000. Le seuil de rentabilité est :", options: ["750 000", "500 000", "900 000", "300 000"], answer: 0, explanation: "Taux de marge sur coût variable = 400 000 / 1 000 000 = 40 % ; SR = 300 000 / 0,4 = 750 000." },
    { text: "Avec les données précédentes (activité régulière sur 360 jours), le point mort est atteint au bout de :", options: ["270 jours", "180 jours", "300 jours", "90 jours"], answer: 0, explanation: "750 000 / 1 000 000 × 360 = 270 jours, soit vers la fin septembre." },
    { text: "La marge de sécurité est égale à :", options: ["CA − seuil de rentabilité", "Seuil de rentabilité − charges fixes", "Charges fixes / CA", "Résultat / CA"], answer: 0, explanation: "Elle mesure de combien le CA peut baisser avant les pertes (ici 250 000, soit un indice de sécurité de 25 %)." },
    { text: "Le coefficient de levier opérationnel (ici marge sur CV 400 000, résultat 100 000) vaut :", options: ["4", "0,25", "40", "2,5"], answer: 0, explanation: "Levier = MCV / résultat : une hausse du CA de 1 % augmente le résultat de 4 %." },
    { text: "Un centre principal a un coût total de 60 000 DH pour 2 000 heures-machine (unité d'œuvre). Le coût de l'unité d'œuvre est :", options: ["30 DH", "300 DH", "3 DH", "120 DH"], answer: 0, explanation: "60 000 / 2 000 = 30 DH par heure-machine." },
    { text: "Stock initial : 100 unités à 10 DH ; entrée : 300 unités à 12 DH. Le coût moyen unitaire pondéré (CMUP en fin de période) est :", options: ["11,50", "11", "12", "10,50"], answer: 0, explanation: "(1 000 + 3 600) / 400 = 11,50 DH." },
    { text: "La répartition secondaire consiste à :", options: ["Répartir le coût des centres auxiliaires entre les centres principaux", "Affecter les charges directes aux produits", "Calculer l'impôt", "Répartir le résultat entre associés"], answer: 0, explanation: "Répartition primaire : charges indirectes vers tous les centres ; secondaire : centres auxiliaires vers centres principaux." },
    { text: "Le coût de revient d'un produit vendu comprend :", options: ["Le coût de production des produits vendus + les coûts hors production (distribution...)", "Uniquement les matières premières", "Le prix de vente", "Les seules charges fixes"], answer: 0, explanation: "Résultat analytique = chiffre d'affaires − coût de revient." },
    { text: "La méthode de l'imputation rationnelle des charges fixes consiste à :", options: ["Imputer les charges fixes en proportion de l'activité réelle par rapport à l'activité normale", "Ignorer les charges fixes", "Imputer toutes les charges fixes au premier produit", "Doubler les charges fixes"], answer: 0, explanation: "Coefficient = activité réelle / activité normale ; l'écart fait apparaître un coût de chômage (sous-activité) ou un boni de suractivité." },
    { text: "Un écart sur coût de matière se décompose en :", options: ["Écart sur prix et écart sur quantité", "Écart sur TVA et écart sur impôt", "Écart de trésorerie", "Écart de change uniquement"], answer: 0, explanation: "Écart sur quantité = (Qréelle − Qprévue) × Prix prévu ; écart sur prix = (Préel − Pprévu) × Qréelle." },
    { text: "Le tableau de bord de gestion sert principalement à :", options: ["Suivre un nombre limité d'indicateurs clés pour piloter et décider rapidement", "Remplacer la comptabilité générale", "Calculer la TVA", "Établir la liasse fiscale"], answer: 0, explanation: "Indicateurs de résultat et de pilotage, avec cibles, écarts et alertes ; le Balanced Scorecard ajoute 4 axes (finances, clients, processus, apprentissage)." },
    { text: "La méthode ABC (comptabilité par activités) répartit les charges indirectes selon :", options: ["Les activités et leurs inducteurs de coûts", "Le chiffre d'affaires uniquement", "Le nombre de salariés uniquement", "L'ordre alphabétique des produits"], answer: 0, explanation: "Inducteur : facteur qui explique la consommation de ressources par une activité (nombre de commandes, de lots...)." },
    { text: "En coûts variables (direct costing), le résultat est obtenu par :", options: ["Marge sur coût variable − charges fixes", "CA − charges fixes", "Charges variables − charges fixes", "CA × taux de TVA"], answer: 0, explanation: "Les charges fixes ne sont pas réparties entre les produits : elles sont couvertes globalement par les marges." },
  ],
};

export const gesMathsFin: ExamDef = {
  title: "Mathématiques financières",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "Intérêt simple d'un capital de 10 000 DH placé à 6 % l'an pendant 90 jours (année de 360 jours) :", options: ["150 DH", "600 DH", "60 DH", "1 500 DH"], answer: 0, explanation: "I = C × t × n / 360 = 10 000 × 0,06 × 90 / 360 = 150." },
    { text: "Valeur acquise de 10 000 DH placés 2 ans à intérêts composés au taux annuel de 5 % :", options: ["11 000", "11 025", "10 500", "11 050"], answer: 1, explanation: "C₂ = 10 000 × 1,05² = 11 025." },
    { text: "Escompte commercial d'un effet de 20 000 DH à 60 jours au taux de 6 % :", options: ["200 DH", "1 200 DH", "120 DH", "2 000 DH"], answer: 0, explanation: "e = V × t × n / 360 = 20 000 × 0,06 × 60 / 360 = 200 ; valeur actuelle = 19 800 (hors commissions et TVA)." },
    { text: "Le taux mensuel proportionnel à un taux annuel de 12 % est :", options: ["1 %", "0,949 %", "12 %", "0,5 %"], answer: 0, explanation: "Proportionnel : 12 % / 12 = 1 % (intérêts simples). Le taux équivalent (intérêts composés) vaut (1,12)^(1/12) − 1 ≈ 0,949 %." },
    { text: "La valeur actuelle de 11 025 DH payables dans 2 ans, au taux composé de 5 %, est :", options: ["10 000", "10 500", "11 025", "9 975"], answer: 0, explanation: "C₀ = 11 025 × 1,05⁻² = 10 000." },
    { text: "La formule de l'annuité constante a de remboursement d'un emprunt C au taux i sur n périodes est :", options: ["a = C × i / (1 − (1 + i)^−n)", "a = C / n", "a = C × (1 + i)^n", "a = C × i × n"], answer: 0, explanation: "Chaque annuité contient les intérêts de la période et un amortissement du capital croissant." },
    { text: "Un emprunt de 100 000 DH au taux de 10 %, remboursable en 2 annuités constantes. L'annuité vaut environ :", options: ["55 000", "57 619", "60 500", "50 000"], answer: 1, explanation: "a = 100 000 × 0,1 / (1 − 1,1⁻²) = 10 000 / 0,17355 ≈ 57 619." },
    { text: "Dans le tableau d'amortissement d'un emprunt par annuités constantes, la première ligne de l'exemple précédent contient un intérêt de :", options: ["10 000 et un amortissement de 47 619", "5 000 et un amortissement de 52 619", "57 619 d'intérêt", "0"], answer: 0, explanation: "Intérêt = 100 000 × 10 % = 10 000 ; amortissement = 57 619 − 10 000 = 47 619." },
    { text: "La valeur acquise d'une suite de n versements constants a, placés en fin de période au taux i, est :", options: ["a × ((1 + i)^n − 1) / i", "a × n", "a × (1 + i)^n", "a / i"], answer: 0, explanation: "Valeur actuelle de la même suite : a × (1 − (1 + i)^−n) / i." },
    { text: "Selon la règle des 72, un capital placé à 6 % par an (intérêts composés) double en environ :", options: ["6 ans", "12 ans", "18 ans", "72 ans"], answer: 1, explanation: "72 / 6 = 12 ans (approximation)." },
    { text: "Un projet d'investissement est rentable au taux d'actualisation retenu si :", options: ["Sa VAN est positive", "Sa VAN est négative", "Son TRI est nul", "Son délai de récupération dépasse sa durée de vie"], answer: 0, explanation: "VAN = somme des flux actualisés − investissement initial ; TRI : taux qui annule la VAN." },
    { text: "Deux effets sont équivalents à une date donnée lorsque :", options: ["Leurs valeurs actuelles à cette date sont égales", "Leurs valeurs nominales sont égales", "Leurs échéances sont identiques", "Ils ont le même tireur"], answer: 0, explanation: "Notion utilisée pour le remplacement ou le renouvellement d'effets." },
  ],
};

export const gesGrh: ExamDef = {
  title: "Gestion des ressources humaines",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "La GPEC (gestion prévisionnelle des emplois et des compétences) vise à :", options: ["Anticiper les besoins en emplois et compétences et réduire les écarts avec les ressources disponibles", "Calculer la paie", "Licencier en priorité les plus anciens", "Supprimer la formation"], answer: 0, explanation: "Dans l'administration marocaine, elle s'appuie sur les référentiels des emplois et des compétences (REC)." },
    { text: "Dans la pyramide de Maslow, le besoin situé au sommet est :", options: ["Le besoin physiologique", "Le besoin de sécurité", "Le besoin d'accomplissement de soi", "Le besoin d'appartenance"], answer: 2, explanation: "De la base au sommet : physiologiques, sécurité, appartenance, estime, accomplissement." },
    { text: "Selon Herzberg, le salaire est principalement :", options: ["Un facteur de motivation", "Un facteur d'hygiène : son insuffisance crée de l'insatisfaction, mais il ne motive pas durablement", "Sans effet", "Un besoin d'accomplissement"], answer: 1, explanation: "Facteurs moteurs : reconnaissance, responsabilité, contenu du travail, progression." },
    { text: "La théorie X / Y oppose deux visions du salarié. Elle est due à :", options: ["McGregor", "Taylor", "Fayol", "Mintzberg"], answer: 0, explanation: "X : le salarié fuit le travail et doit être contrôlé ; Y : il peut s'impliquer et prendre des responsabilités." },
    { text: "Selon le Code du travail marocain (loi 65.99), la durée normale du travail dans les activités non agricoles est de :", options: ["40 heures par semaine", "44 heures par semaine (2 288 heures par an)", "48 heures par semaine", "35 heures par semaine"], answer: 1, explanation: "Article 184 du Code du travail ; dans l'agriculture, 2 496 heures par an." },
    { text: "Le congé annuel payé prévu par le Code du travail est, en règle générale, de :", options: ["1,5 jour ouvrable par mois de service", "1 jour par mois", "2,5 jours par mois", "30 jours quelle que soit l'ancienneté"], answer: 0, explanation: "Article 231 ; 2 jours par mois pour les salariés de moins de 18 ans ; majoration avec l'ancienneté." },
    { text: "La durée de la période d'essai d'un cadre en contrat à durée indéterminée est, selon l'article 14 du Code du travail :", options: ["15 jours", "1 mois et demi", "3 mois", "1 an"], answer: 2, explanation: "Employés : 1 mois et demi ; ouvriers : 15 jours ; renouvelable une fois." },
    { text: "Le taux de rotation du personnel (turnover) se calcule généralement par :", options: ["Nombre de départs (ou moyenne entrées-départs) / effectif moyen", "Masse salariale / effectif", "Nombre d'absences / jours travaillés", "Effectif / chiffre d'affaires"], answer: 0, explanation: "Le taux d'absentéisme rapporte les heures d'absence aux heures théoriques de travail." },
    { text: "L'entretien annuel d'évaluation sert principalement à :", options: ["Faire le bilan de l'année, fixer des objectifs et identifier les besoins de formation", "Licencier le collaborateur", "Calculer la TVA", "Remplacer le contrat de travail"], answer: 0, explanation: "Dans la fonction publique, la notation et l'évaluation sont prévues par le décret 2.05.1367." },
    { text: "Le processus de recrutement commence par :", options: ["La définition du besoin et la description du poste", "La signature du contrat", "L'intégration du nouveau salarié", "L'entretien final"], answer: 0, explanation: "Puis sourcing, présélection, tests et entretiens, décision, intégration." },
    { text: "L'ingénierie de la formation comporte, dans l'ordre :", options: ["Analyse des besoins, conception, réalisation, évaluation", "Évaluation, réalisation, conception", "Recrutement, paie, retraite", "Conception seulement"], answer: 0, explanation: "L'évaluation de Kirkpatrick a 4 niveaux : réaction, apprentissage, comportement, résultats." },
    { text: "La masse salariale évolue sous l'effet du GVT. Ce sigle signifie :", options: ["Glissement vieillesse technicité", "Gestion de la valeur du travail", "Gain variable total", "Grille de valorisation des tâches"], answer: 0, explanation: "Effet des avancements, promotions et changements de qualification sur la masse salariale à effectif constant." },
  ],
};

export const gesStatistiques: ExamDef = {
  title: "Statistiques descriptives et indices",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "Pour la série 2, 4, 4, 4, 5, 5, 7, 9, la moyenne est :", options: ["4", "5", "4,5", "6"], answer: 1, explanation: "Somme = 40 ; 40 / 8 = 5." },
    { text: "Pour la même série, l'écart-type (population) vaut :", options: ["1", "2", "4", "5"], answer: 1, explanation: "Variance = moyenne des carrés des écarts = 32 / 8 = 4 ; écart-type = 2." },
    { text: "La médiane de la série 2, 4, 4, 4, 5, 5, 7, 9 est :", options: ["4", "4,5", "5", "5,5"], answer: 1, explanation: "8 valeurs : moyenne des 4e et 5e valeurs, (4 + 5) / 2." },
    { text: "Le mode d'une série est :", options: ["La valeur la plus fréquente", "La valeur centrale", "La moyenne", "L'étendue"], answer: 0, explanation: "Ici 4 (trois occurrences)." },
    { text: "Le coefficient de variation se calcule par :", options: ["Écart-type / moyenne", "Moyenne / écart-type", "Variance × moyenne", "Maximum − minimum"], answer: 0, explanation: "Sans unité, il permet de comparer la dispersion de séries de niveaux différents." },
    { text: "L'écart interquartile est :", options: ["Q3 − Q1", "Q2 − Q1", "Maximum − minimum", "Q3 / Q1"], answer: 0, explanation: "Il contient 50 % des observations centrales et résiste aux valeurs extrêmes." },
    { text: "Un coefficient de corrélation linéaire r = −0,95 indique :", options: ["Une forte liaison linéaire négative", "Une absence de liaison", "Une faible liaison positive", "Une erreur de calcul"], answer: 0, explanation: "r est compris entre −1 et 1 ; |r| proche de 1 : liaison forte." },
    { text: "L'indice de Laspeyres des prix est pondéré par :", options: ["Les quantités de la période de base", "Les quantités de la période courante", "Les prix courants uniquement", "Aucune pondération"], answer: 0, explanation: "Paasche pondère par les quantités courantes ; Fisher est la moyenne géométrique des deux." },
    { text: "Un prix passe de 80 à 100 DH. Son indice (base 100 au départ) et son taux de variation sont :", options: ["125 et +25 %", "120 et +20 %", "80 et −20 %", "100 et 0 %"], answer: 0, explanation: "100 / 80 × 100 = 125. Attention : une baisse de 100 à 80 représente −20 %, pas −25 %." },
    { text: "Au Maroc, l'indice des prix à la consommation (IPC) est produit par :", options: ["Le Haut-Commissariat au Plan (HCP)", "Bank Al-Maghrib", "La Direction générale des impôts", "L'Office des changes"], answer: 0, explanation: "Le HCP publie aussi le taux de chômage, les comptes nationaux et les recensements." },
    { text: "Pour une loi normale, environ 95 % des observations se situent dans l'intervalle :", options: ["moyenne ± 1 écart-type", "moyenne ± 2 écarts-types", "moyenne ± 3 écarts-types", "moyenne ± 0,5 écart-type"], answer: 1, explanation: "Règle 68 – 95 – 99,7 % pour ±1, ±2 et ±3 écarts-types." },
    { text: "Un taux de croissance annuel moyen sur plusieurs années se calcule par :", options: ["La moyenne géométrique des coefficients multiplicateurs, moins 1", "La moyenne arithmétique des niveaux", "La médiane des taux", "Le maximum des taux"], answer: 0, explanation: "TCAM = (Valeur finale / Valeur initiale)^(1/n) − 1." },
  ],
};

// ───────────────────────── Lessons ─────────────────────────

export const lessonComptaCourante: LessonDef = {
  title: "Comptabilité : les écritures courantes (achats, ventes, TVA, règlements)",
  lang: "fr",
  content: `# Les comptes à connaître par cœur
6111 Achats de marchandises ; 6121 Achats de matières premières ; 7111 Ventes de marchandises
4411 Fournisseurs ; 3421 Clients ; 4415 Fournisseurs – effets à payer ; 3425 Clients – effets à recevoir
34552 TVA récupérable sur charges ; 34551 TVA récupérable sur immobilisations ; 4455 TVA facturée ; 4456 TVA due
5141 Banques ; 5161 Caisse ; 6386 Escomptes accordés ; 7386 Escomptes obtenus
# De la facture à l'écriture
@flow Facture de vente
- Prix brut
- Moins réductions commerciales (rabais, remise, ristourne) : net commercial
- Moins escompte de règlement : net financier
- Plus TVA (taux normal 20 %) : net à payer TTC
- Écriture : débit 3421 (TTC) et débit 6386 (escompte) ; crédit 7111 (net commercial) et crédit 4455 (TVA)
@end
Les réductions commerciales sur facture ne sont pas comptabilisées ; l'escompte de règlement l'est toujours.
# Exemples
Achat à crédit 10 000 HT : D 6111 10 000 ; D 34552 2 000 ; C 4411 12 000
Règlement par chèque : D 4411 12 000 ; C 5141 12 000
Vente au comptant 20 000 HT : D 5141 24 000 ; C 7111 20 000 ; C 4455 4 000
# Déclaration de TVA
TVA due = TVA facturée − TVA récupérable ; si négative : crédit de TVA (34558)
Écriture : D 4455 ; C 34552 ; C 4456 (solde) ; puis paiement D 4456, C 5141
! Erreur fréquente : oublier que la TVA ne s'applique pas sur l'escompte déjà déduit, ou passer la remise dans un compte.`,
};

export const lessonInventaire: LessonDef = {
  title: "Travaux d'inventaire : amortissements, provisions, régularisations",
  lang: "fr",
  content: `# Les travaux de fin d'exercice
@flow Du solde provisoire au bilan
- Amortissements des immobilisations
- Provisions pour dépréciation et pour risques et charges
- Régularisation des stocks
- Régularisation des charges et des produits
- Cessions d'immobilisations
- Calcul du résultat et établissement des états de synthèse
@end
# Amortissements
Linéaire : base × taux × (mois / 12), taux = 100 / durée
Dégressif (Maroc) : taux linéaire × coefficient 1,5 (3-4 ans), 2 (5-6 ans), 3 (plus de 6 ans) ; on passe au linéaire quand il devient plus avantageux
Écriture : D 6193 Dotations d'exploitation aux amortissements ; C 28xx Amortissements
Non-valeurs (frais préliminaires) : sur 5 ans au plus
# Provisions
Créances douteuses : provision sur le montant HT × taux de perte ; D 6196 ; C 3942
Stocks : D 6196 ; C 391x ; titres : provisions financières (6394)
Risques et charges (litiges) : D 6195 ; C 1551 Provisions pour litiges
# Stocks
Variation de stock = stock initial − stock final (6114 pour les marchandises)
# Régularisations
Charges constatées d'avance : 3491 ; produits constatés d'avance : 4491
Charges à payer : 4417 Fournisseurs – factures non parvenues ; produits à recevoir : 3427 Clients – factures à établir
# Cessions
D 3481 ou 5141 ; C 7513 Produits de cession des immobilisations
Sortie : D 28xx (amortissements) ; D 6513 (VNA) ; C 2xxx (valeur d'origine)
! Sujet type : un balance avant inventaire, 5 à 8 informations d'inventaire, et l'on demande les écritures puis le résultat.`,
};

export const lessonAnalyseFinanciere: LessonDef = {
  title: "Analyse financière : bilan, équilibre, ratios et CAF",
  lang: "fr",
  content: `# L'équilibre financier
@flow Les trois grandeurs
- FR = financement permanent − actif immobilisé
- BFR = actif circulant (hors trésorerie) − passif circulant (hors trésorerie)
- TN = trésorerie-actif − trésorerie-passif = FR − BFR
@end
Exemple : FP 800, AI 600, ACHT 500, PCHT 450 → FR 200, BFR 50, TN 150
# État des soldes de gestion (CGNC)
@pyramid Du chiffre d'affaires au résultat net
- Marge brute sur ventes en l'état, production de l'exercice
- Valeur ajoutée
- Excédent brut d'exploitation (EBE)
- Résultat d'exploitation, résultat financier, résultat courant
- Résultat non courant, puis résultat net
@end
# CAF
Méthode additive : RN + dotations − reprises − produits de cession + VNA des immobilisations cédées
Méthode soustractive : à partir de l'EBE
Autofinancement = CAF − dividendes
# Ratios
Structure : autonomie financière (capitaux propres / dettes de financement), solvabilité (actif / dettes)
Liquidité : générale (AC / PC), réduite, immédiate
Rotation : délais clients ((clients + EAR) / CA TTC × 360), fournisseurs, stocks
Rentabilité : financière (RN / CP), économique, commerciale (RN / CA)
# Effet de levier
Rentabilité financière = rentabilité économique + (rentabilité économique − coût de la dette) × dettes / capitaux propres
! À l'écrit, on demande presque toujours un commentaire : conclure sur l'équilibre et proposer des mesures (augmenter le FR, réduire le BFR).`,
};

export const lessonComptaAnalytique: LessonDef = {
  title: "Comptabilité analytique : coûts complets et seuil de rentabilité",
  lang: "fr",
  content: `# Des charges aux coûts
Charges incorporables = charges de la CG − non incorporables + supplétives
Charges directes : affectées directement à un produit ; indirectes : passent par les centres d'analyse
# La méthode des centres d'analyse
@flow Coûts complets
- Répartition primaire : charges indirectes vers tous les centres
- Répartition secondaire : centres auxiliaires vers centres principaux
- Coût de l'unité d'œuvre = coût du centre / nombre d'UO
- Coût d'achat → coût de production → coût de revient
- Résultat analytique = prix de vente − coût de revient
@end
Valorisation des sorties de stock : CMUP, premier entré premier sorti (FIFO)
# Coûts partiels
Marge sur coût variable (MCV) = CA − charges variables
Seuil de rentabilité = charges fixes / taux de MCV
Point mort (jours) = SR / CA × 360 ; marge de sécurité = CA − SR
Levier opérationnel = MCV / résultat
Exemple : CA 1 000 000, CV 600 000, CF 300 000 → taux MCV 40 %, SR 750 000, point mort 270 jours
# Contrôle de gestion
Budgets et écarts : écart sur prix et écart sur quantité
Imputation rationnelle : CF × activité réelle / activité normale
Tableau de bord, Balanced Scorecard, méthode ABC (activités et inducteurs)
! Vérifiez toujours : somme des résultats analytiques ± différences d'incorporation = résultat de la comptabilité générale.`,
};

export const lessonMathsFin: LessonDef = {
  title: "Mathématiques financières : formules et exemples",
  lang: "fr",
  content: `# Intérêts simples (court terme)
I = C × t × n / 360 (n en jours) ; exemple : 10 000 à 6 % pendant 90 jours → 150
Escompte commercial : e = V × t × n / 360 ; valeur actuelle = V − e
Taux proportionnel : taux annuel / nombre de périodes
# Intérêts composés (long terme)
Valeur acquise : Cₙ = C₀ × (1 + i)ⁿ ; exemple : 10 000 à 5 % pendant 2 ans → 11 025
Valeur actuelle : C₀ = Cₙ × (1 + i)⁻ⁿ
Taux équivalent : (1 + iₐ)^(1/k) − 1 ; règle des 72 pour le doublement
# Annuités
@flow Suite de versements constants a
- Valeur acquise : a × ((1 + i)ⁿ − 1) / i
- Valeur actuelle : a × (1 − (1 + i)⁻ⁿ) / i
- Annuité d'emprunt : a = C × i / (1 − (1 + i)⁻ⁿ)
@end
# Tableau d'amortissement d'un emprunt
Colonnes : capital début, intérêt (capital × i), amortissement (a − intérêt), annuité, capital fin
Exemple : 100 000 à 10 % en 2 ans → annuité 57 619 ; 1re ligne : intérêt 10 000, amortissement 47 619
# Choix d'investissement
VAN = Σ flux actualisés − investissement ; TRI : taux qui annule la VAN ; délai de récupération
! Utilisez une calculatrice autorisée et arrondissez à la fin, pas à chaque étape.`,
};

export const lessonGrh: LessonDef = {
  title: "Gestion des ressources humaines : l'essentiel",
  lang: "fr",
  content: `# Les fonctions de la GRH
@mind GRH
Ressources humaines
- Emploi
-- GPEC et référentiels (REC)
-- recrutement et intégration
-- mobilité, carrière
- Développement
-- formation (besoins, plan, évaluation)
-- évaluation annuelle
- Rémunération
-- salaire, primes, GVT
-- masse salariale
- Relations sociales
-- dialogue social, syndicats
-- santé et sécurité au travail
@end
# Théories de la motivation
Maslow : physiologiques, sécurité, appartenance, estime, accomplissement
Herzberg : facteurs d'hygiène (salaire, conditions) et facteurs moteurs (reconnaissance, responsabilité)
McGregor : théories X et Y ; Mayo : effet Hawthorne, importance des relations humaines
# Repères du Code du travail (loi 65.99)
Durée : 44 h par semaine (2 288 h par an) hors agriculture
Congé payé : 1,5 jour ouvrable par mois de service
Période d'essai (CDI) : cadres 3 mois, employés 1 mois et demi, ouvriers 15 jours
# Dans la fonction publique
Recrutement par concours ; évaluation et notation (décret 2.05.1367) ; formation continue
Référentiels des emplois et des compétences (REC) pour la gestion prévisionnelle
# Indicateurs
Turnover, absentéisme, pyramide des âges, taux de formation, taux d'encadrement
! Sujet d'oral fréquent : « Comment motiver une équipe sans augmenter les salaires ? »`,
};

export const lessonStats: LessonDef = {
  title: "Statistiques descriptives : moyenne, dispersion, indices",
  lang: "fr",
  content: `# Tendance centrale
Moyenne : somme / effectif ; moyenne pondérée pour les séries groupées
Médiane : valeur qui partage la série ordonnée en deux moitiés
Mode : valeur la plus fréquente
# Dispersion
Variance : moyenne des carrés des écarts à la moyenne ; écart-type : racine de la variance
Coefficient de variation : écart-type / moyenne
Quartiles : Q1, Q2 (médiane), Q3 ; écart interquartile Q3 − Q1
Exemple : 2, 4, 4, 4, 5, 5, 7, 9 → moyenne 5, médiane 4,5, mode 4, variance 4, écart-type 2
# Deux variables
Covariance, corrélation r ∈ [−1 ; 1], droite des moindres carrés y = ax + b avec a = cov(x, y) / var(x)
# Indices et taux
@flow Lire une évolution
- Indice simple = valeur courante / valeur de base × 100
- Taux de variation = (V₁ − V₀) / V₀
- TCAM = (Vfin / Vdébut)^(1/n) − 1
- Laspeyres : pondérations de la base ; Paasche : pondérations courantes
@end
# Loi normale
68 % des valeurs à ±1 écart-type, 95 % à ±2, 99,7 % à ±3
! Au Maroc, les statistiques officielles sont produites par le HCP : IPC, chômage, comptes nationaux, recensement.`,
};

export const lessonRedactionAdmin: LessonDef = {
  title: "التحرير الإداري: الرسالة والمذكرة والمحضر والتقرير",
  lang: "ar",
  content: `# الوثائق الإدارية الأساسية
@mind الوثائق الإدارية
التحرير الإداري
- المراسلة
-- الرسالة الإدارية
-- المذكرة المصلحية
-- الإرسالية (ورقة الإرسال)
- التوثيق
-- المحضر
-- التقرير
-- البلاغ والإعلان
- القرارات
-- المقرر
-- المنشور والدورية
@end
# الرسالة الإدارية
العناصر: الجهة المرسلة، المكان والتاريخ، المرسل إليه، الموضوع، المرجع، المرفقات، العرض، الخاتمة، التوقيع
الأسلوب: الوضوح، الإيجاز، الموضوعية، الصيغة اللبقة، استعمال ضمير الجمع للإدارة
# المحضر والتقرير
المحضر: يسجل بأمانة ما جرى (اجتماع، معاينة) دون رأي شخصي
التقرير: يعرض الوقائع ويحللها ثم يقترح حلولا
@flow بناء تقرير إداري
- المقدمة: السياق والهدف
- العرض: الوقائع والتحليل
- الاقتراحات: حلول عملية مرتبة حسب الأولوية
- الخاتمة والتوقيع
@end
# التلخيص
قراءة النص مرتين، تحديد الفكرة العامة والأفكار الرئيسية، إعادة الصياغة بأسلوبك، احترام النسبة المطلوبة (غالبا الربع أو الثلث)
! في مباريات التقنيين والكتاب، يطلب غالبا تحرير رسالة أو تلخيص نص ثم ترجمته: درب نفسك على احترام الشكل.`,
};

export const lessonSujetsMefGeneral: LessonDef = {
  title: "مواضيع حقيقية: الاختبار العام لمباريات متصرفي وزارة الاقتصاد والمالية (2012-2023)",
  lang: "ar",
  content: `# شكل الاختبار
مباراة المتصرفين من الدرجة الثانية بوزارة الاقتصاد والمالية: اختبار كتابي عام حول مختلف المظاهر الاقتصادية أو الاجتماعية (3 ساعات، المعامل 2)، يختار فيه المترشح موضوعا واحدا من اثنين، بالعربية أو بالفرنسية
# المواضيع المطروحة حسب الدورات
2023: كيف يمكن ضمان توازن المالية العمومية في سياق يتسم بالإكراهات الميزانياتية والحاجيات الاقتصادية والاجتماعية المتزايدة؟ أهداف ورهانات قانون المالية لسنة 2023 في المجالين الاقتصادي والاجتماعي
2019: التدابير الممكنة في مجال السياسات العمومية لتحقيق تنمية مستدامة بالمغرب؛ التدابير الكفيلة بتحسين علاقة الإدارة بالمواطن والمقاولة
2018: مقومات نموذج تنموي جديد كفيل برفع التحديات الاجتماعية؛ الإجراءات الواجب اتخاذها للحد من الهدر المدرسي
2017: كيف يساهم ربط المسؤولية بالمحاسبة في ربح رهان التنمية؟ النهوض بالبحث العلمي بالمغرب
2016: التوفيق بين متطلبات حماية البيئة ومستلزمات التنمية؛ هل التعليم الخصوصي حل لإشكالية التعليم؟
2015: الجهوية المتقدمة بالمغرب: الرهانات والآفاق؛ محاربة السلوكات اللاحضارية
2014 (نونبر): مكانة المغرب في إفريقيا؛ دور المرأة المغربية والإكراهات التي تواجهها
2014 (فبراير): الإدارة الإلكترونية وتحسين أداء الإدارة وعلاقتها بالمواطن؛ دور المجتمع المدني في التنمية
2012: الانعكاسات الاقتصادية والاجتماعية لحوادث السير وآليات الحد منها؛ آليات تعزيز الشفافية في تدبير الشأن العام
# ما الذي يتكرر؟
@mind محاور تتكرر
المواضيع
- الحكامة والإدارة
-- علاقة الإدارة بالمرتفق
-- الشفافية وربط المسؤولية بالمحاسبة
-- الإدارة الرقمية
- المالية العمومية
-- التوازنات الماكرو اقتصادية
-- قانون المالية
- التنمية
-- النموذج التنموي الجديد
-- التنمية المستدامة والجهوية
- القضايا الاجتماعية
-- التعليم والهدر المدرسي
-- المرأة والمجتمع المدني
@end
# تصميم نموذجي: علاقة الإدارة بالمواطن والمقاولة (2019)
مقدمة: الفصل 154 وما يليه من الدستور، ميثاق المرافق العمومية (القانون 54.19)، الإشكالية
المحور الأول: التشخيص: تعقيد المساطر، بطء الآجال، ضعف الاستقبال، الرشوة، ضعف الرقمنة
المحور الثاني: الحلول: تبسيط المساطر (القانون 55.19)، الرقمنة، الحق في الحصول على المعلومات (31.13)، تعليل القرارات (03.01)، تقييم جودة الخدمة، تكوين الموظفين، آجال محددة
خاتمة: الإدارة في خدمة المرتفق رافعة للثقة والاستثمار
# تصميم نموذجي: توازن المالية العمومية (2023)
المحور الأول: الإكراهات: كتلة الأجور، الدعم، خدمة الدين، الحماية الاجتماعية، الاستثمار العمومي
المحور الثاني: الرافعات: توسيع الوعاء الضريبي وإصلاح الجبايات، ترشيد النفقات، إصلاح المؤسسات العمومية، التمويلات المبتكرة والشراكة، نجاعة الأداء (القانون التنظيمي 130.13)
! اقرأ تقارير بنك المغرب والمجلس الأعلى للحسابات وتقرير النموذج التنموي الجديد (2021): منها تأتي الأرقام التي تميز ورقتك.`,
};

export const lessonSujetsMefSpecial: LessonDef = {
  title: "مواضيع حقيقية: الاختبار الخاص (العلوم الاقتصادية والقانون الخاص) لمتصرفي وزارة الاقتصاد والمالية",
  lang: "ar",
  content: `# شكل الاختبار
اختبار كتابي خاص بالتخصص المطلوب (4 ساعات، المعامل 4)، موضوع واحد من اثنين، بالعربية أو بالفرنسية
# العلوم الاقتصادية
2019: الإجراءات الممكنة للرفع من مناصب الشغل بالمغرب؛ تدابير المالية العمومية للتوفيق بين التوازنات الماكرو اقتصادية ومتطلبات التنمية الاجتماعية
2018: الاستثمارات الخارجية المباشرة في المغرب: الواقع والآفاق؛ الإجراءات الكفيلة بجعل السياسات القطاعية أكثر فعالية
2014: تحسين مناخ الأعمال لتقوية تنافسية الاقتصاد المغربي؛ التدابير الممكنة للتحكم في آثار عجز المالية العامة
2012: هل الطاقات المتجددة حل لتبعية المغرب في مجال الطاقة؟ آثار المديونية العمومية على الاقتصاد المغربي
# القانون الخاص
2017: الإثراء بلا سبب على ضوء قانون الالتزامات والعقود؛ مسطرة وإجراءات التنفيذ الجبري للأحكام
2016: تحصيل الديون العمومية بين مدونة التحصيل والقواعد العامة للقانون؛ العقود الرسمية والعقود العرفية وآثارها في ضمان الأمن التعاقدي
2015: دور التقادم كأداة قانونية في اكتساب الحقوق وانقضاء الالتزامات؛ حجز وبيع الأصل التجاري بين مدونة التجارة والمسطرة المدنية
2014: الوسائل البديلة لتسوية المنازعات؛ الأمن القانوني كآلية لاستقرار العلاقات القانونية وتحقيق السلم داخل المجتمع
# تصميم نموذجي: آثار المديونية العمومية (2012)
@flow الجواب
- مقدمة: تعريف الدين العمومي (داخلي وخارجي، دين الخزينة)، مؤشره الأساسي: نسبة الدين إلى الناتج الداخلي الإجمالي
- المحور الأول: آثار إيجابية: تمويل الاستثمار العمومي والبنيات التحتية، دعم النمو، تمويل المرحلة الانتقالية للإصلاحات
- المحور الثاني: آثار سلبية: ثقل خدمة الدين في الميزانية، مزاحمة القطاع الخاص على الادخار، مخاطر الصرف للدين الخارجي، الضغط على التصنيف السيادي
- خاتمة: شروط الاستدامة: نمو أعلى من سعر الفائدة، عجز متحكم فيه، تدبير نشيط للدين
@end
# تصميم نموذجي: التقادم في اكتساب الحقوق وانقضاء الالتزامات (2015)
المحور الأول: التقادم المسقط: المبدأ (15 سنة، الفصل 387 ق.ل.ع)، التقادمات القصيرة، الانقطاع والوقف
المحور الثاني: التقادم المكسب (الحيازة): شروطه (مدونة الحقوق العينية 39.08)، استبعاده في العقار المحفظ (المادة 261)، والأمن القانوني كغاية
! راجع درسي «الالتزامات والعقود» و«العقار المحفظ والحقوق العينية» في مسار القانون: أغلب مواضيع القانون الخاص منهما.`,
};
