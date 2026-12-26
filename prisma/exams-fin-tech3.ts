/**
 * Concours « Techniciens des finances 3e grade » (Ministère de l'Économie et des Finances).
 * Written test: QCM, 2 h, coefficient 2; at least 12/20 to reach the oral.
 *
 * Questions are original. Their topics and format follow the past papers of this exam:
 * DGI 31/10/2010 and MEF/TGR 28/12/2014 (accounting–tax–finance and IT development),
 * plus the usual programmes of each specialty listed in the 2026 notice.
 */
import type { ExamDef, LessonDef } from "./content";

/* ───────────── Accounting, finance, tax (320 posts) ───────────── */

export const finComptaGenerale: ExamDef = {
  title: "Comptabilité générale et analyse financière (modèle 2014)",
  lang: "fr",
  durationMin: 25,
  questions: [
    { text: "Selon le CGNC, les documents de synthèse que doit établir une entreprise soumise au modèle normal sont au nombre de :", options: ["2 : bilan et CPC", "3 : bilan, CPC et balance", "5 : bilan, CPC, ESG, tableau de financement et ETIC", "4 : bilan, CPC, grand livre et journal"], answer: 2, explanation: "Modèle normal : Bilan, Compte de produits et charges (CPC), État des soldes de gestion (ESG), Tableau de financement (TF) et État des informations complémentaires (ETIC). Le journal et le grand livre sont des livres, pas des documents de synthèse." },
    { text: "Lequel de ces principes ne fait PAS partie des 7 principes comptables fondamentaux du CGNC ?", options: ["La prudence", "La spécialisation des exercices", "La rentabilité", "Le coût historique"], answer: 2, explanation: "Les 7 principes : continuité d'exploitation, permanence des méthodes, coût historique, spécialisation des exercices, prudence, clarté, importance significative." },
    { text: "Enregistrer une charge dès qu'elle est probable, mais un produit seulement lorsqu'il est certain, applique le principe :", options: ["de clarté", "de prudence", "de permanence des méthodes", "de continuité d'exploitation"], answer: 1, explanation: "Prudence : on ne comptabilise pas les gains latents, mais on constate les pertes probables (provisions)." },
    { text: "Dans le plan comptable marocain, la classe 3 regroupe :", options: ["Le financement permanent", "L'actif immobilisé", "L'actif circulant (hors trésorerie)", "Les comptes de trésorerie"], answer: 2, explanation: "Classe 1 financement permanent, 2 actif immobilisé, 3 actif circulant, 4 passif circulant, 5 trésorerie, 6 charges, 7 produits, 8 résultats." },
    { text: "L'entreprise verse une avance de 10 000 DH à un fournisseur avant la livraison. Quel compte est débité ?", options: ["4411 Fournisseurs", "3411 Fournisseurs débiteurs, avances et acomptes", "4421 Clients créditeurs, avances et acomptes", "6111 Achats de marchandises"], answer: 1, explanation: "L'avance versée est une créance sur le fournisseur : débit 3411, crédit 5141 Banque. Le compte 4421 concerne les avances reçues des clients." },
    { text: "La TVA facturée sur les ventes est enregistrée au crédit du compte :", options: ["3455 État, TVA récupérable", "4455 État, TVA facturée", "6167 Impôts et taxes", "7111 Ventes de marchandises"], answer: 1, explanation: "TVA collectée sur les ventes : crédit 4455. La TVA sur les achats est récupérable : débit 3455." },
    { text: "Une machine acquise 120 000 DH HT le 1er avril N est amortie linéairement sur 5 ans. La dotation de l'exercice N (clôture au 31/12) est :", options: ["24 000 DH", "18 000 DH", "12 000 DH", "30 000 DH"], answer: 1, explanation: "Annuité pleine : 120 000 / 5 = 24 000. Prorata temporis d'avril à décembre (9 mois) : 24 000 × 9/12 = 18 000 DH." },
    { text: "Au Maroc, le coefficient de l'amortissement dégressif pour un bien d'une durée de 5 ou 6 ans est :", options: ["1,5", "2", "2,5", "3"], answer: 1, explanation: "Coefficients : 1,5 pour 3 et 4 ans ; 2 pour 5 et 6 ans ; 3 au-delà de 6 ans." },
    { text: "Les produits constatés d'avance figurent :", options: ["à l'actif circulant", "au passif circulant", "dans les capitaux propres", "en trésorerie-actif"], answer: 1, explanation: "Produit encaissé ou facturé mais qui concerne l'exercice suivant : c'est une dette envers l'exercice futur, au passif circulant (compte 4491). Les charges constatées d'avance sont à l'actif (3491)." },
    { text: "Le report à nouveau débiteur correspond à :", options: ["des bénéfices en attente d'affectation", "des pertes antérieures en attente d'être compensées", "des dividendes à payer", "une réserve légale"], answer: 1, explanation: "Report à nouveau débiteur (solde débiteur) = pertes des exercices antérieurs. Créditeur = bénéfices non encore affectés." },
    { text: "Le fonds de roulement fonctionnel (FR) se calcule ainsi :", options: ["Actif circulant − Passif circulant", "Financement permanent − Actif immobilisé", "Trésorerie-actif − Trésorerie-passif", "Capitaux propres − Dettes de financement"], answer: 1, explanation: "FR = Financement permanent − Actif immobilisé. BFG = Actif circulant − Passif circulant. Trésorerie nette = FR − BFG." },
    { text: "FR = 300 000 DH et BFG = 380 000 DH. La trésorerie nette est :", options: ["+80 000 DH", "−80 000 DH", "680 000 DH", "0 DH"], answer: 1, explanation: "TN = FR − BFG = 300 000 − 380 000 = −80 000 DH : le FR ne couvre pas le besoin, l'entreprise recourt à des crédits de trésorerie (trésorerie-passif)." },
    { text: "Un compte bancaire à découvert apparaît au bilan :", options: ["en trésorerie-actif", "en trésorerie-passif", "au financement permanent", "en actif immobilisé"], answer: 1, explanation: "Banque créditrice (découvert) = trésorerie-passif (compte 5541 Banques, soldes créditeurs)." },
    { text: "Dans l'ESG, l'excédent brut d'exploitation (EBE) est égal à :", options: ["Valeur ajoutée − charges de personnel", "Valeur ajoutée + subventions d'exploitation − impôts et taxes − charges de personnel", "Chiffre d'affaires − achats consommés", "Résultat net + dotations"], answer: 1, explanation: "EBE = VA + subventions d'exploitation − impôts et taxes − charges de personnel. S'il est négatif, on parle d'IBE (insuffisance brute)." },
    { text: "Les pertes sur créances irrécouvrables sont classées parmi :", options: ["les charges financières", "les charges d'exploitation", "les charges non courantes", "les immobilisations"], answer: 2, explanation: "Compte 6585 Créances devenues irrécouvrables : charges non courantes (classe 65)." },
    { text: "Un gain de change réalisé sur une dette fournisseur en devise est :", options: ["un produit d'exploitation", "un produit financier", "un produit non courant", "une diminution du capital"], answer: 1, explanation: "Gains de change : compte 7331, produits financiers." },
    { text: "La différence essentielle entre amortissement et provision est que :", options: ["ce sont deux noms de la même notion", "l'amortissement constate une dépréciation irréversible liée à l'usage, la provision un risque ou une dépréciation probable et réversible", "les provisions ne concernent que les stocks", "l'amortissement concerne uniquement les créances"], answer: 1, explanation: "Amortissement : dépréciation irréversible (usage, temps, obsolescence) des immobilisations. Provision : perte probable, pouvant être reprise si elle disparaît." },
    { text: "La comptabilité analytique permet principalement de :", options: ["calculer l'impôt sur les sociétés", "calculer les coûts et analyser la performance par produit ou activité", "établir le bilan légal", "tenir le journal général"], answer: 1, explanation: "La comptabilité analytique (de gestion) calcule coûts et coûts de revient, et localise les zones de performance ou de non-performance." },
  ],
};

export const finFiscalite: ExamDef = {
  title: "Fiscalité marocaine : IS, IR, TVA (modèle 2010 et 2014)",
  lang: "fr",
  durationMin: 20,
  questions: [
    { text: "Le résultat fiscal est égal à :", options: ["au résultat comptable", "au résultat comptable + réintégrations − déductions", "au résultat comptable − réintégrations + déductions", "au chiffre d'affaires − charges"], answer: 1, explanation: "On part du résultat comptable, on réintègre les charges non déductibles et on déduit les produits non imposables (ou déjà imposés)." },
    { text: "Une société soumise à l'IS clôture son exercice le 31 décembre N. Elle doit déposer sa déclaration du résultat fiscal au plus tard le :", options: ["31 janvier N+1", "31 mars N+1", "30 juin N+1", "31 décembre N+1"], answer: 1, explanation: "La déclaration est déposée dans les 3 mois qui suivent la date de clôture de l'exercice : clôture 31/12 → 31 mars." },
    { text: "La TVA est un impôt sur :", options: ["le revenu", "le capital", "la dépense (la consommation)", "le patrimoine"], answer: 2, explanation: "La TVA est un impôt indirect sur la consommation, supporté finalement par le consommateur final." },
    { text: "Le taux normal de la TVA au Maroc est de :", options: ["7 %", "14 %", "20 %", "25 %"], answer: 2, explanation: "Taux normal : 20 %. Il existe aussi des taux réduits pour certaines opérations." },
    { text: "Une entreprise achète des marchandises pour 50 000 DH HT (TVA 20 %) et les revend 80 000 DH HT (TVA 20 %). La TVA due au titre de la période est :", options: ["16 000 DH", "10 000 DH", "6 000 DH", "26 000 DH"], answer: 2, explanation: "TVA facturée 80 000 × 20 % = 16 000 ; TVA récupérable 50 000 × 20 % = 10 000. TVA due = 16 000 − 10 000 = 6 000 DH." },
    { text: "Les dotations aux amortissements d'une voiture de tourisme sont déductibles dans la limite d'une valeur d'acquisition de :", options: ["200 000 DH TTC", "300 000 DH TTC", "400 000 DH HT", "Aucune limite"], answer: 1, explanation: "La base amortissable fiscalement est plafonnée à 300 000 DH TTC par véhicule de transport de personnes, au taux de 20 % par an. Au-delà, la dotation est réintégrée." },
    { text: "En droit fiscal marocain, les documents comptables doivent être conservés pendant :", options: ["3 ans", "5 ans", "10 ans", "15 ans"], answer: 2, explanation: "Article 211 du CGI : conservation pendant 10 ans au lieu où le contribuable est imposé." },
    { text: "Lequel de ces impôts n'est PAS déductible du résultat fiscal ?", options: ["La taxe professionnelle", "La taxe sur les services communaux", "L'impôt sur les sociétés lui-même", "Les droits d'enregistrement liés à l'exploitation"], answer: 2, explanation: "L'IS n'est jamais déductible de sa propre base : il est réintégré. Les impôts et taxes liés à l'exploitation sont déductibles." },
    { text: "Le taux normal de la cotisation minimale (CM) est de :", options: ["0,25 % des produits", "0,75 % des produits", "1 % des produits", "2 % des produits"], answer: 0, explanation: "Depuis la loi de finances 2023, le taux normal de la CM est de 0,25 %. Elle est due même en cas de déficit, avec un montant minimum." },
    { text: "Le régime de droit commun pour la détermination du revenu professionnel en matière d'IR est :", options: ["le régime du forfait", "le régime du résultat net réel", "la contribution professionnelle unique", "le régime du résultat net simplifié"], answer: 1, explanation: "Le résultat net réel est le régime de droit commun ; le résultat net simplifié et la CPU sont des régimes sur option, sous conditions." },
    { text: "Pour un salarié, l'IR sur salaires est payé :", options: ["par le salarié chaque fin d'année uniquement", "par voie de retenue à la source opérée par l'employeur", "par la CNSS", "par la banque du salarié"], answer: 1, explanation: "L'employeur retient l'IR chaque mois sur le salaire et le verse au Trésor." },
    { text: "Quelle part minimale du produit de la TVA est affectée aux collectivités territoriales ?", options: ["10 %", "20 %", "30 %", "50 %"], answer: 2, explanation: "Au moins 30 % du produit de la TVA est affecté aux collectivités territoriales." },
  ],
};

export const finEcoGestion: ExamDef = {
  title: "Économie, droit des affaires et gestion (QCM)",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "La croissance économique se mesure par :", options: ["le taux de croissance du PIB en valeur", "le taux de croissance du PIB en volume (à prix constants)", "l'indice des prix à la consommation", "le taux de chômage"], answer: 1, explanation: "On retient le PIB en volume pour éliminer l'effet de la hausse des prix." },
    { text: "L'inflation est :", options: ["une hausse du PIB", "une hausse générale et durable du niveau des prix", "une baisse de la masse monétaire", "un déficit de la balance commerciale"], answer: 1, explanation: "Inflation = hausse générale et durable des prix ; elle réduit le pouvoir d'achat de la monnaie." },
    { text: "L'instrument principal de la politique monétaire de Bank Al-Maghrib est :", options: ["le taux de l'IS", "le taux directeur", "le taux de TVA", "le SMIG"], answer: 1, explanation: "Bank Al-Maghrib fixe le taux directeur pour piloter le coût du crédit et maîtriser l'inflation." },
    { text: "La balance commerciale retrace :", options: ["tous les échanges de biens et services et de capitaux", "les échanges de marchandises entre un pays et le reste du monde", "uniquement les transferts des MRE", "le budget de l'État"], answer: 1, explanation: "La balance commerciale ne concerne que les marchandises (exportations − importations). La balance des paiements est plus large." },
    { text: "Le crédit-bail (leasing) est :", options: ["une vente à crédit", "une location simple", "une location assortie d'une option d'achat à la fin du contrat", "un prêt bancaire classique"], answer: 2, explanation: "Le preneur loue le bien et peut l'acquérir à la fin pour une valeur résiduelle." },
    { text: "La modification des statuts d'une société anonyme relève de :", options: ["l'assemblée générale ordinaire", "l'assemblée générale extraordinaire", "du conseil d'administration seul", "du commissaire aux comptes"], answer: 1, explanation: "Toute modification des statuts (capital, objet, siège...) est de la compétence de l'AGE." },
    { text: "Dans une SARL, la responsabilité des associés est :", options: ["illimitée et solidaire", "limitée au montant de leurs apports", "limitée au double de leurs apports", "inexistante"], answer: 1, explanation: "SARL et SA : responsabilité limitée aux apports. SNC : responsabilité indéfinie et solidaire." },
    { text: "Les OPCVM regroupent :", options: ["les banques et les assurances", "les SICAV et les FCP", "les sociétés de bourse", "les caisses de retraite"], answer: 1, explanation: "Organismes de placement collectif en valeurs mobilières : SICAV (sociétés) et FCP (fonds communs de placement)." },
    { text: "Le régime de retraite de la Caisse marocaine des retraites (CMR) fonctionne principalement par :", options: ["capitalisation", "répartition", "épargne individuelle", "assurance privée"], answer: 1, explanation: "Répartition : les cotisations des actifs financent les pensions des retraités." },
    { text: "Le Conseil économique, social et environnemental (CESE) est un organe :", options: ["exécutif", "législatif", "consultatif", "judiciaire"], answer: 2, explanation: "Le CESE (articles 151 à 153 de la Constitution) donne des avis au gouvernement et au parlement." },
    { text: "L'endossement d'un effet de commerce sert à :", options: ["annuler l'effet", "transmettre l'effet (et la créance) à une autre personne", "le payer en espèces", "prolonger son échéance"], answer: 1, explanation: "Par l'endossement, le porteur transfère la propriété de l'effet à un nouveau bénéficiaire (endossataire)." },
    { text: "Le chèque est un moyen de paiement :", options: ["à vue", "à terme", "à 30 jours fin de mois", "uniquement électronique"], answer: 0, explanation: "Le chèque est payable à vue (dès sa présentation). La lettre de change est un instrument de paiement à terme." },
  ],
};

/* ───────────── IT development (21 posts) ───────────── */

export const finDevInfo: ExamDef = {
  title: "Développement informatique : SQL, Merise, algorithmique et Java (modèle 2014)",
  lang: "fr",
  durationMin: 25,
  questions: [
    { text: "La requête « CREATE TABLE copie AS SELECT * FROM employe WHERE 1 = 0; » :", options: ["provoque une erreur", "crée la table copie avec toutes les lignes de employe", "crée la table copie avec la même structure mais vide", "supprime la table employe"], answer: 2, explanation: "La condition 1 = 0 est toujours fausse : aucune ligne n'est copiée, seule la structure l'est." },
    { text: "Avec une clé étrangère définie « ON DELETE CASCADE » de COMMANDE vers CLIENT, supprimer un client :", options: ["est refusé s'il a des commandes", "supprime aussi automatiquement ses commandes", "met ses commandes à NULL", "supprime toutes les commandes de la base"], answer: 1, explanation: "CASCADE propage la suppression aux lignes qui référencent la ligne supprimée (et en chaîne aux tables qui les référencent)." },
    { text: "Que retourne : SELECT nom FROM livre WHERE id NOT IN (SELECT id_livre FROM emprunt); ?", options: ["les livres empruntés plusieurs fois", "les livres jamais empruntés", "tous les livres", "les emprunts en retard"], answer: 1, explanation: "On garde les livres dont l'identifiant n'apparaît dans aucun emprunt." },
    { text: "Que retourne : SELECT e.nom FROM etudiant e WHERE NOT EXISTS (SELECT * FROM absence a WHERE a.id_etu = e.id); ?", options: ["les étudiants absents au moins une fois", "les étudiants qui n'ont aucune absence", "le nombre d'absences", "une erreur de syntaxe"], answer: 1, explanation: "NOT EXISTS est vrai quand la sous-requête ne renvoie aucune ligne : l'étudiant n'a aucune absence." },
    { text: "Pour obtenir le salaire moyen par service, uniquement pour les services dont la moyenne dépasse 8 000, on écrit :", options: ["SELECT service, AVG(salaire) FROM emp WHERE AVG(salaire) > 8000 GROUP BY service", "SELECT service, AVG(salaire) FROM emp GROUP BY service HAVING AVG(salaire) > 8000", "SELECT service, salaire FROM emp WHERE salaire > 8000", "SELECT AVG(salaire) FROM emp HAVING service > 8000"], answer: 1, explanation: "Une fonction d'agrégat ne peut pas être dans WHERE : le filtre sur les groupes se fait avec HAVING après GROUP BY." },
    { text: "Pour lister TOUS les employeurs, y compris ceux qui n'ont aucun employé, on utilise :", options: ["une jointure interne (INNER JOIN)", "une jointure externe gauche depuis la table des employeurs (LEFT JOIN)", "un produit cartésien", "UNION ALL"], answer: 1, explanation: "employeur LEFT JOIN employe conserve tous les employeurs ; les colonnes de l'employé valent NULL quand il n'y en a pas. (En syntaxe Oracle ancienne : le (+) se place du côté de la table facultative.)" },
    { text: "Dans un MCD, « un véhicule peut être loué par zéro, un ou plusieurs clients » se traduit côté VÉHICULE par la cardinalité :", options: ["(1,1)", "(1,n)", "(0,n)", "(0,1)"], answer: 2, explanation: "Minimum 0 (jamais loué), maximum n (plusieurs clients)." },
    { text: "Au niveau physique (MPD), une entité du MCD devient :", options: ["une association", "une table", "un index", "une vue"], answer: 1, explanation: "Entité → table ; identifiant → clé primaire ; association (n,n) → table de liaison." },
    { text: "La normalisation d'un modèle de données a pour but de :", options: ["le rendre conforme à une norme ISO", "minimiser la redondance et garantir la cohérence des données", "augmenter le nombre de tables", "accélérer toutes les requêtes"], answer: 1, explanation: "Les formes normales (1FN, 2FN, 3FN...) éliminent les redondances et les anomalies de mise à jour." },
    { text: "Un TRIGGER est :", options: ["un index sur une colonne", "un traitement exécuté automatiquement lors d'un événement (INSERT, UPDATE, DELETE) sur une table", "une vue matérialisée", "un utilisateur de la base"], answer: 1, explanation: "Le déclencheur est associé à une table et s'exécute avant ou après l'événement." },
    { text: "Soit l'algorithme : s ← 0 ; Pour i de 1 à 5 faire Si i mod 2 = 1 alors s ← s + i FinSi FinPour ; Écrire(s). Le résultat affiché est :", options: ["15", "9", "6", "5"], answer: 1, explanation: "On additionne les i impairs : 1 + 3 + 5 = 9." },
    { text: "Que produit ce code Java ? char[] t = {'a','b','c','d'}; for (int i = 0, j = 3; i < j; i++, j--) { char c = t[i]; t[i] = t[j]; t[j] = c; } System.out.println(new String(t));", options: ["abcd", "dcba", "badc", "acbd"], answer: 1, explanation: "On échange les extrémités en se rapprochant du centre : le tableau est inversé → dcba." },
    { text: "En Java, dans quel ordre s'exécutent le bloc static d'une classe et sa méthode main ?", options: ["main d'abord, puis le bloc static", "le bloc static d'abord, au chargement de la classe, puis main", "le bloc static n'est jamais exécuté", "les deux en parallèle"], answer: 1, explanation: "Le bloc static s'exécute une seule fois au chargement de la classe, avant main." },
    { text: "Lancé sans argument, que fait : public static void main(String[] args) { if (args.length > 0) System.out.println(args.length); } ?", options: ["affiche 0", "n'affiche rien", "lève une exception", "affiche 1"], answer: 1, explanation: "Sans argument, args est un tableau vide (length = 0) : la condition est fausse, rien n'est affiché." },
    { text: "Lequel de ces concepts n'est PAS un concept de la programmation orientée objet ?", options: ["Encapsulation", "Héritage", "Polymorphisme", "Compilation séparée"], answer: 3, explanation: "Les piliers de la POO : encapsulation, héritage, polymorphisme (et abstraction). L'agrégation est aussi une relation objet." },
    { text: "Un document XML est dit « valide » s'il :", options: ["est simplement bien formé", "respecte les règles de sa DTD ou de son schéma XSD", "s'affiche dans un navigateur", "respecte la syntaxe HTML"], answer: 1, explanation: "Bien formé = syntaxe XML correcte. Valide = bien formé ET conforme à sa DTD/XSD." },
    { text: "Le port par défaut du protocole HTTPS est :", options: ["21", "80", "443", "8080"], answer: 2, explanation: "HTTP : 80, HTTPS : 443, FTP : 21, SSH : 22." },
    { text: "Le phishing (hameçonnage) consiste à :", options: ["saturer un serveur de requêtes", "usurper l'identité d'un organisme de confiance pour voler des données personnelles", "installer une porte dérobée", "envoyer de la publicité non sollicitée"], answer: 1, explanation: "Faux e-mail ou faux site imitant une banque ou une administration pour obtenir identifiants et coordonnées." },
  ],
};

/* ───────────── Networks (26 posts) ───────────── */

export const finReseaux: ExamDef = {
  title: "Réseaux informatiques et sécurité",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "Combien d'adresses d'hôtes utilisables offre un sous-réseau en /26 ?", options: ["30", "62", "64", "126"], answer: 1, explanation: "/26 laisse 32 − 26 = 6 bits d'hôte : 2⁶ = 64 adresses, moins l'adresse réseau et le broadcast = 62." },
    { text: "Le masque par défaut d'une adresse de classe C est :", options: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "255.255.255.255"], answer: 2, explanation: "Classe A /8, classe B /16, classe C /24." },
    { text: "Le protocole qui associe une adresse IP à une adresse MAC sur un réseau local est :", options: ["DNS", "ARP", "DHCP", "ICMP"], answer: 1, explanation: "ARP (Address Resolution Protocol) trouve l'adresse MAC correspondant à une IP. DNS traduit un nom en IP." },
    { text: "La commande ping utilise le protocole :", options: ["TCP", "UDP", "ICMP", "SNMP"], answer: 2, explanation: "ping envoie des messages ICMP Echo Request et attend des Echo Reply." },
    { text: "Le service DNS utilise principalement le port :", options: ["25", "53", "110", "443"], answer: 1, explanation: "DNS : port 53. SMTP 25, POP3 110, HTTPS 443." },
    { text: "Un VLAN permet de :", options: ["augmenter le débit d'un câble", "segmenter logiquement un réseau physique en plusieurs réseaux", "chiffrer les données", "remplacer un routeur par un hub"], answer: 1, explanation: "Virtual LAN (norme 802.1Q) : plusieurs domaines de diffusion sur le même commutateur." },
    { text: "Le NAT sert à :", options: ["attribuer automatiquement des adresses IP", "traduire des adresses privées en adresse publique pour accéder à Internet", "résoudre les noms de domaine", "détecter les virus"], answer: 1, explanation: "Network Address Translation : plusieurs machines en adressage privé partagent une adresse publique." },
    { text: "Une adresse IPv6 est codée sur :", options: ["32 bits", "64 bits", "128 bits", "256 bits"], answer: 2, explanation: "IPv4 : 32 bits ; IPv6 : 128 bits, notés en hexadécimal." },
    { text: "Le RAID 1 correspond à :", options: ["l'agrégation de disques sans redondance", "la mise en miroir des données sur deux disques", "la parité répartie sur trois disques minimum", "la compression des données"], answer: 1, explanation: "RAID 0 : striping sans tolérance de panne ; RAID 1 : miroir ; RAID 5 : parité répartie." },
    { text: "Parmi ces affirmations sur un pare-feu (firewall), laquelle est FAUSSE ?", options: ["Il filtre le trafic selon des règles", "Il peut bloquer l'accès à certains sites ou ports", "Il remplace complètement un antivirus", "Il protège contre certaines intrusions"], answer: 2, explanation: "Le pare-feu filtre les flux réseau ; il ne détecte pas les virus contenus dans les fichiers : un antivirus reste nécessaire." },
    { text: "Le contrôle de parité est une technique de :", options: ["compression", "détection d'erreurs", "cryptage", "routage"], answer: 1, explanation: "Un bit de parité permet de détecter une erreur de transmission sur un bit." },
    { text: "Pour administrer un serveur à distance de façon sécurisée, on utilise :", options: ["Telnet (port 23)", "SSH (port 22)", "FTP (port 21)", "HTTP (port 80)"], answer: 1, explanation: "SSH chiffre la session ; Telnet transmet tout, y compris le mot de passe, en clair." },
  ],
};

/* ───────────── Topography (12 posts) ───────────── */

export const finTopo: ExamDef = {
  title: "Topographie : instruments, nivellement et calculs",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "Le théodolite sert principalement à mesurer :", options: ["des distances", "des angles horizontaux et verticaux", "des altitudes uniquement", "des surfaces"], answer: 1, explanation: "Le théodolite mesure les angles. La station totale y ajoute la mesure électronique des distances." },
    { text: "Un tour complet d'horizon vaut, en grades (gons) :", options: ["360 gr", "400 gr", "200 gr", "100 gr"], answer: 1, explanation: "400 grades = 360°, donc 100 gr = 90° et 1 gr = 0,9°." },
    { text: "En nivellement direct, lecture arrière sur A = 1,850 m et lecture avant sur B = 1,230 m. La dénivelée de A vers B est :", options: ["−0,620 m", "+0,620 m", "+3,080 m", "+1,230 m"], answer: 1, explanation: "Dénivelée = lecture arrière − lecture avant = 1,850 − 1,230 = +0,620 m : B est plus haut que A." },
    { text: "Avec les données précédentes et une altitude de A de 100,000 m, l'altitude de B est :", options: ["99,380 m", "100,620 m", "101,850 m", "98,770 m"], answer: 1, explanation: "Z(B) = Z(A) + dénivelée = 100,000 + 0,620 = 100,620 m." },
    { text: "Sur un plan à l'échelle 1/500, une longueur de 4 cm représente sur le terrain :", options: ["2 m", "20 m", "200 m", "125 m"], answer: 1, explanation: "4 cm × 500 = 2 000 cm = 20 m." },
    { text: "Une route monte de 3 m sur une distance horizontale de 60 m. Sa pente est de :", options: ["3 %", "5 %", "20 %", "0,5 %"], answer: 1, explanation: "Pente = dénivelée / distance horizontale = 3 / 60 = 0,05 = 5 %." },
    { text: "Les courbes de niveau relient des points :", options: ["de même distance à l'origine", "de même altitude", "de même pente", "de même gisement"], answer: 1, explanation: "Plus elles sont rapprochées, plus le terrain est pentu." },
    { text: "Le gisement d'une direction est l'angle mesuré :", options: ["depuis l'est, dans le sens trigonométrique", "depuis le nord (axe des Y) dans le sens des aiguilles d'une montre", "depuis l'horizontale vers le haut", "entre deux stations quelconques"], answer: 1, explanation: "Gisement : angle horizontal compté à partir du nord du quadrillage, dans le sens horaire, de 0 à 400 gr." },
    { text: "Un cheminement fermé permet de :", options: ["supprimer toute erreur de mesure", "contrôler et compenser les erreurs de fermeture angulaire et linéaire", "mesurer uniquement des altitudes", "remplacer le levé de détails"], answer: 1, explanation: "En revenant au point de départ (ou sur un point connu), on calcule l'erreur de fermeture et on la répartit." },
    { text: "Le système de projection cartographique officiellement utilisé au Maroc est :", options: ["Mercator", "Lambert conique conforme", "UTM uniquement", "Projection stéréographique polaire"], answer: 1, explanation: "Le Maroc utilise la projection Lambert conique conforme, avec plusieurs zones (I à IV)." },
    { text: "Un levé de détails consiste à :", options: ["déterminer la position des éléments du terrain (bâtiments, routes, limites...) pour établir un plan", "calculer le volume d'un ouvrage", "vérifier un instrument", "tracer un ouvrage sur le terrain"], answer: 0, explanation: "Le levé relève l'existant ; l'implantation fait l'inverse : elle reporte le projet sur le terrain." },
    { text: "Le GNSS (dont le GPS) permet de déterminer :", options: ["uniquement l'heure", "la position (coordonnées et altitude) grâce aux signaux de satellites", "la nature du sol", "la résistance du béton"], answer: 1, explanation: "Le récepteur calcule sa position à partir des signaux d'au moins 4 satellites ; le mode RTK donne une précision centimétrique." },
  ],
};

/* ───────────── Executive assistant (59 posts) ───────────── */

export const finSecretariat: ExamDef = {
  title: "سكرتارية الإدارة : المراسلات، الأرشيف والتنظيم",
  lang: "ar",
  durationMin: 15,
  questions: [
    { text: "الوثيقة التي ترافق إرسال مستندات إلى إدارة أخرى وتحدد عددها وموضوعها تسمى:", options: ["المحضر", "ورقة الإرسال (البوردرو)", "التقرير", "المذكرة المصلحية"], answer: 1, explanation: "ورقة الإرسال (bordereau d'envoi) تلخص الوثائق المرسلة وعددها والغرض من إرسالها، دون عبارات مجاملة." },
    { text: "الوثيقة التي تسجل بأمانة ما جرى في اجتماع وما اتخذ فيه من قرارات، ويوقعها الحاضرون عند الاقتضاء، هي:", options: ["المحضر", "الإعلان", "الدورية", "الشهادة الإدارية"], answer: 0, explanation: "المحضر (procès-verbal) وثيقة رسمية ذات حجية. أما التقرير فيحلل ويقترح، والعرض (compte rendu) يلخص دون حجية." },
    { text: "في الرسالة الإدارية المغربية، يأتي «الموضوع» و«المرجع»:", options: ["في آخر الرسالة بعد التوقيع", "بعد بيان المرسِل والمرسَل إليه وقبل صلب الرسالة", "في الهامش الأيسر بعد الخاتمة", "لا يُكتبان في المراسلات الرسمية"], answer: 1, explanation: "الترتيب: الترويسة، المكان والتاريخ، من... إلى...، الموضوع، المرجع، ثم صلب الرسالة والخاتمة والتوقيع." },
    { text: "الوثيقة التي يوجهها رئيس الإدارة إلى مرؤوسيه لشرح نص أو توحيد طريقة العمل تسمى:", options: ["الدورية (المنشور)", "ورقة الإرسال", "الطلب", "الفاتورة"], answer: 0, explanation: "الدورية (circulaire) تعليمات تفسيرية موجهة إلى مجموعة من المصالح." },
    { text: "ينظم الأرشيف بالمغرب القانون رقم:", options: ["31.13", "69.99", "55.19", "09.08"], answer: 1, explanation: "القانون 69.99 المتعلق بالأرشيف (2007)، وقد أحدث مؤسسة «أرشيف المغرب»." },
    { text: "تُقسم الأرشيفات حسب دورة حياتها إلى:", options: ["عادية وسرية", "جارية، وسيطة، ونهائية", "ورقية ورقمية فقط", "عامة وخاصة فقط"], answer: 1, explanation: "الجارية تُستعمل يوميا في المكتب، والوسيطة تُحفظ لمدة قبل الفرز، والنهائية تُحفظ بصفة دائمة لقيمتها التاريخية." },
    { text: "عند وصول بريد إلى الإدارة، أول إجراء هو:", options: ["إتلافه بعد قراءته", "تسجيله في سجل البريد الوارد مع رقم وتاريخ الوصول", "إرجاعه إلى المرسِل", "حفظه في الأرشيف النهائي"], answer: 1, explanation: "التسجيل يضمن التتبع: رقم الترتيب، التاريخ، المرسِل، الموضوع، المصلحة المحال إليها." },
    { text: "En français, la formule « Je vous prie d'agréer, Monsieur le Directeur, l'expression de ma haute considération » se place :", options: ["en objet de la lettre", "à la fin de la lettre, comme formule de politesse", "dans l'en-tête", "dans la pièce jointe"], answer: 1, explanation: "C'est la formule de politesse finale, avant la signature." },
    { text: "Dans Word, la fonction qui permet d'envoyer une même lettre personnalisée à une liste de destinataires est :", options: ["le suivi des modifications", "le publipostage", "la table des matières", "le mode plan"], answer: 1, explanation: "Le publipostage (mailing) fusionne un modèle de lettre avec une source de données (Excel, Outlook...)." },
    { text: "Dans Excel, la formule qui calcule la moyenne des cellules B2 à B10 est :", options: ["=SOMME(B2:B10)", "=MOYENNE(B2:B10)", "=NB(B2:B10)", "=MAX(B2:B10)"], answer: 1, explanation: "MOYENNE fait la moyenne ; SOMME additionne ; NB compte les cellules numériques ; MAX donne la plus grande valeur." },
    { text: "Un classement des dossiers selon l'ordre des dates s'appelle un classement :", options: ["alphabétique", "chronologique", "numérique", "géographique"], answer: 1, explanation: "Chronologique : par date. Alphabétique : par nom. Numérique : par numéro. Géographique : par lieu." },
    { text: "Lors d'un accueil téléphonique professionnel, l'assistante doit d'abord :", options: ["demander directement le motif sans se présenter", "annoncer le nom de l'organisme ou du service, se présenter et saluer", "transférer l'appel immédiatement", "laisser sonner jusqu'à la messagerie"], answer: 1, explanation: "Formule d'accueil : nom de l'organisme ou du service, salutation, prénom, puis « que puis-je pour vous ? »." },
  ],
};

/* ───────────── General test common to all specialties ───────────── */

export const finCultureEco: ExamDef = {
  common: true,
  title: "الثقافة الاقتصادية والمالية العامة (اختبار مشترك)",
  lang: "ar",
  durationMin: 12,
  questions: [
    { text: "الوزارة المكلفة بإعداد مشروع قانون المالية بالمغرب هي:", options: ["وزارة الداخلية", "وزارة الاقتصاد والمالية", "المندوبية السامية للتخطيط", "بنك المغرب"], answer: 1, explanation: "تعده وزارة الاقتصاد والمالية (مديرية الميزانية) تحت سلطة رئيس الحكومة، ثم يُعرض على البرلمان." },
    { text: "ينظم قانون المالية القانون التنظيمي رقم:", options: ["130.13", "113.14", "31.13", "62.17"], answer: 0, explanation: "القانون التنظيمي 130.13 لقانون المالية (2015)." },
    { text: "الخزينة العامة للمملكة مكلفة أساسا بـ:", options: ["إصدار النقود", "تحصيل المداخيل العمومية وأداء النفقات ومسك حسابات الدولة", "تحديد سعر الفائدة", "مراقبة الشركات المدرجة في البورصة"], answer: 1, explanation: "تتولى الخزينة العامة التحصيل والأداء ومسك المحاسبة العمومية، كما تقدم خدماتها للجماعات الترابية." },
    { text: "المديرية العامة للضرائب مكلفة بـ:", options: ["الرسوم الجمركية", "وعاء الضرائب المباشرة والرسوم المماثلة وتحصيلها ومراقبتها، مثل الضريبة على الشركات والضريبة على الدخل والضريبة على القيمة المضافة الداخلية", "صرف أجور الموظفين", "تدبير الدين الخارجي فقط"], answer: 1, explanation: "أما الرسوم الجمركية والضريبة على القيمة المضافة عند الاستيراد فهي من اختصاص إدارة الجمارك والضرائب غير المباشرة." },
    { text: "مؤسسة إصدار النقود بالمغرب هي:", options: ["الخزينة العامة للمملكة", "بنك المغرب", "صندوق الإيداع والتدبير", "وزارة الاقتصاد والمالية"], answer: 1, explanation: "بنك المغرب هو البنك المركزي: يصدر النقود ويضمن استقرار الأسعار والنظام المالي." },
    { text: "المجلس الأعلى للحسابات هو:", options: ["الهيئة العليا لمراقبة المالية العمومية", "مجلس استشاري تابع للحكومة", "محكمة جنائية", "مديرية بوزارة المالية"], answer: 0, explanation: "الفصل 147 من الدستور: يتولى ممارسة المراقبة العليا على تنفيذ قوانين المالية، ويساعد البرلمان والحكومة." },
    { text: "عملية الإحصاء العام للسكان هي بحث:", options: ["بالعينة", "شامل يغطي جميع السكان", "حول رضا المرتفقين", "خاص بالمقاولات"], answer: 1, explanation: "الإحصاء العام شامل (exhaustif)، بخلاف البحث بالعينة. وقد أنجزت المندوبية السامية للتخطيط آخر إحصاء سنة 2024." },
    { text: "ينتمي إلى القطاع الأولي نشاط:", options: ["نقل المنتجات الفلاحية", "تربية الماشية", "الأبناك", "صناعة السيارات"], answer: 1, explanation: "القطاع الأولي: الفلاحة والصيد والغابات. الثانوي: الصناعة. الثالث: الخدمات، ومنها النقل والأبناك." },
    { text: "الساكنة النشيطة تضم:", options: ["الأشخاص المشتغلين فقط", "الأشخاص المشتغلين والعاطلين الباحثين عن عمل", "جميع الأشخاص في سن العمل", "المتقاعدين"], answer: 1, explanation: "الساكنة النشيطة = النشيطون المشتغلون + العاطلون. ومعدل البطالة = العاطلون / الساكنة النشيطة." },
    { text: "الحماية الاجتماعية المعممة بالمغرب أطلقت بموجب القانون الإطار رقم:", options: ["09.21", "51.17", "65.00", "103.12"], answer: 0, explanation: "القانون الإطار 09.21 المتعلق بالحماية الاجتماعية (2021): تعميم التأمين الإجباري عن المرض، والتعويضات العائلية، والتقاعد، والتعويض عن فقدان الشغل." },
  ],
};

/* ───────────── Revision lessons ───────────── */

export const lessonFinCompta: LessonDef = {
  title: "Comptabilité et fiscalité : l'essentiel pour le concours",
  lang: "fr",
  content: `# Le plan comptable marocain (CGNC)
Classe 1 : financement permanent (capital, réserves, dettes de financement)
Classe 2 : actif immobilisé · Classe 3 : actif circulant · Classe 4 : passif circulant
Classe 5 : trésorerie · Classe 6 : charges · Classe 7 : produits · Classe 8 : résultats
! Avance versée à un fournisseur : débit 3411. Avance reçue d'un client : crédit 4421.
! TVA récupérable : 3455 (débit). TVA facturée : 4455 (crédit).

# Les 7 principes du CGNC
Continuité d'exploitation, permanence des méthodes, coût historique, spécialisation des exercices, prudence, clarté, importance significative.
! La « rentabilité » ou la « régularité » ne font pas partie de la liste : piège fréquent.

# Les 5 documents de synthèse (modèle normal)
Bilan, CPC, ESG, Tableau de financement, ETIC.
EBE: VA + subventions d'exploitation − impôts et taxes − charges de personnel

# Équilibre financier
FR: financement permanent − actif immobilisé
BFG: actif circulant − passif circulant
Trésorerie nette: FR − BFG (négative = découvert, en trésorerie-passif)

# Amortissements
Linéaire: base / durée, au prorata temporis la 1re année
Dégressif: coefficients 1,5 (3–4 ans), 2 (5–6 ans), 3 (plus de 6 ans)
! Pertes sur créances irrécouvrables = charges non courantes. Gain de change = produit financier.

# Fiscalité
Résultat fiscal: résultat comptable + réintégrations − déductions
Déclaration IS: dans les 3 mois suivant la clôture
! TVA : taux normal 20 %, impôt sur la dépense ; au moins 30 % de son produit va aux collectivités territoriales.
! Voiture de tourisme : amortissement déductible jusqu'à 300 000 DH TTC, au taux de 20 %. Documents conservés 10 ans.
! Cotisation minimale : 0,25 % (taux normal depuis la LF 2023).`,
};

export const lessonFinTopo: LessonDef = {
  title: "Topographie : formules et notions à retenir",
  lang: "fr",
  content: `# Instruments
Théodolite: mesure des angles horizontaux et verticaux
Station totale: angles et distances, enregistrement électronique
Niveau: nivellement direct (lectures sur mire)
GNSS / GPS: positionnement par satellites ; RTK = précision centimétrique

# Angles et échelles
! 400 gr = 360° ; 100 gr = 90° ; 1 gr = 0,9°.
Gisement: angle depuis le nord, sens horaire, de 0 à 400 gr
Échelle 1/500: 1 cm sur le plan = 5 m sur le terrain

# Nivellement
Dénivelée: lecture arrière − lecture avant
Altitude: Z(B) = Z(A) + dénivelée
Pente: dénivelée / distance horizontale × 100
! Exemple : 3 m sur 60 m → pente de 5 %.

# Levés et cheminements
Levé de détails: relever l'existant pour faire un plan
Implantation: reporter un projet sur le terrain
Cheminement fermé: permet de calculer et compenser les erreurs de fermeture
! Projection officielle au Maroc : Lambert conique conforme (zones I à IV).`,
};

export const lessonFinSecretariat: LessonDef = {
  title: "سكرتارية الإدارة: المراسلات والأرشيف",
  lang: "ar",
  content: `# الوثائق الإدارية
ورقة الإرسال: ترافق وثائق مرسلة وتحدد عددها، دون عبارات مجاملة
المحضر: يسجل ما جرى في اجتماع والقرارات المتخذة، وله حجية
التقرير: يعرض الوقائع ويحللها ويقترح حلولا
الدورية: تعليمات تفسيرية من الرئيس إلى المصالح
! ترتيب الرسالة الإدارية: الترويسة، المكان والتاريخ، من... إلى...، الموضوع، المرجع، الصلب، الخاتمة، التوقيع.

# البريد
البريد الوارد: يسجَّل في سجل الوارد (رقم، تاريخ، مرسِل، موضوع، مصلحة)
البريد الصادر: يسجَّل في سجل الصادر وتُحفظ نسخة منه
! أول إجراء عند وصول البريد هو التسجيل، لا الحفظ.

# الأرشيف
القانون 69.99: ينظم الأرشيف وأحدث مؤسسة أرشيف المغرب
الأرشيف الجاري: يُستعمل يوميا بالمكتب
الأرشيف الوسيط: يُحفظ مؤقتا قبل الفرز
الأرشيف النهائي: يُحفظ بصفة دائمة لقيمته التاريخية

# المكتبيات
Publipostage: رسالة واحدة مشخصة لعدة مرسَل إليهم
MOYENNE / SOMME / NB: المعدل / المجموع / عدد الخلايا الرقمية
! أنواع الترتيب: أبجدي، زمني (chronologique)، رقمي، جغرافي.`,
};
