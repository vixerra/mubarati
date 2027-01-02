/**
 * Oral questions by specialty, in French for the concours held in French.
 * Source: the oral preparation booklet for the Ministry of Economy and Finance technicians (3rd grade,
 * 443 posts, written test on 27 December 2026), checked and corrected:
 *  - VAT: since 1 January 2026 the rates are 20 % and 10 % (7 % and 14 % were removed),
 *  - CGNC accounts: sales of goods 7111 (not 7121), depreciation 6193 / 2833 (not the French 6811),
 *    class 8 = results and class 9 = analytical accounting,
 *  - the commitment control of expenditure belongs to the Trésorerie générale du Royaume, not the Budget directorate.
 * Then more French questions for the other French-language specialties (cybersecurity, HR, audit, economics, trade).
 *
 * Scope of each group: ministry + specialties. Specialties shared by several ministries make a question shared.
 * Idempotent: matched on the question text.
 *   npx tsx --env-file=.env prisma/scripts/seed-oral-specialties.ts
 */
import { PrismaClient } from "../../generated/prisma";

const db = new PrismaClient();

type K = "motivation" | "ministry" | "situation" | "personality" | "technical";
type Q = [kind: K, question: string, tips: string];
type Group = { name: string; ministry?: string; cats?: string[]; lang: "ar" | "fr"; qs: Q[] };

const FIN3 = ["fin-tech3-info", "fin-tech3-compta", "fin-tech3-res", "fin-tech3-topo", "fin-tech3-gc", "fin-tech3-sec"];
const COMPTA = ["fin-tech3-compta", "hab-tech3-gestion", "hab-adm2-compta", "sante-tech3-compta", "sante-tech4-compta", "ind-adm2-audit", "fin-adm3-eco"];
const SEC = ["fin-tech3-sec", "hab-tech3-sec", "sante-tech3-sec", "jus-red4-sec"];
const RES = ["fin-tech3-res", "int-tech3-res", "ind-tech3-res", "jus-greffe-info", "jus-tech3-info", "hab-tech3-info", "sante-tech3-info", "fin-ing-res", "fin-ing-secu", "ind-ing-cyber", "sante-tech4-gestinfo"];
const DEV = ["fin-tech3-info", "int-ing-dev", "hab-tech3-info", "jus-tech3-info", "jus-greffe-info", "sante-tech3-info", "sante-ing-si", "hab-ing-si", "fin-ing-info", "fin-ing-data", "sante-tech4-gestinfo"];
const TOPO = ["fin-tech3-topo", "hab-ing-sig", "hab-tech3-gc"];
const GC = ["fin-tech3-gc", "int-tech3-bat", "int-tech2-gc", "int-tech1-gc", "int-ing-gc", "hab-tech3-gc", "hab-ing-bat", "fin-ing-gc", "ind-ing-gc", "jus-red3-gc", "sante-tech4-tp"];
const CYBER = ["fin-ing-secu", "ind-ing-cyber", "fin-ing-res", "fin-tech3-res", "int-tech3-res", "ind-tech3-res"];
const RH = ["ind-adm2-rh", "sante-adm2-rh"];
const AUDIT = ["ind-adm2-audit", "hab-adm2-compta", "sante-adm2-gestion", "fin-adm3-eco"];
const ECO = ["fin-ing-eco", "fin-adm3-eco", "mae-cons-eco", "sante-adm2-gestion"];
const COM = ["ind-tech3-com", "sante-tech4-mkt"];

const GROUPS: Group[] = [
  {
    name: "Concours des techniciens 3e grade (MEF, 27/12/2026)", ministry: "finances", cats: FIN3, lang: "fr",
    qs: [
      ["ministry", "Quel ministère organise ce concours ?", "Le ministère de l'Économie et des Finances et de la Performance publique (وزارة الاقتصاد والمالية والنجاعة العمومية)."],
      ["ministry", "Que signifie « technicien de 3e grade, échelle 9 » ?", "Un grade d'exécution technique, accessible avec un diplôme de technicien spécialisé ou équivalent, dans la spécialité demandée."],
      ["ministry", "Combien de postes compte ce concours ?", "443 postes : comptabilité et finance 320, secrétariat de direction 59, réseaux informatiques et télécoms 26, développement informatique 21, topographie 12, génie civil 5."],
      ["ministry", "Quelle note faut-il à l'écrit pour être admis à l'oral ?", "Une moyenne d'au moins 12 sur 20 à l'épreuve écrite."],
      ["ministry", "Où sont publiées les listes de candidats et les résultats ?", "Sur le portail de recrutement du ministère (e-recrutement.finances.gov.ma) et sur emploi-public.ma. La liste publiée vaut convocation."],
    ],
  },
  {
    name: "Tronc commun : ministère et finances publiques", ministry: "finances", lang: "fr",
    qs: [
      ["ministry", "Quelles sont les grandes missions du ministère de l'Économie et des Finances ?", "Préparer et exécuter le budget, recouvrer les impôts et les droits de douane, gérer la trésorerie et la dette, suivre les établissements et entreprises publics, produire des études et prévisions."],
      ["ministry", "À quoi sert la Direction générale des impôts ?", "Elle établit l'assiette, recouvre les impôts et contrôle les déclarations des contribuables."],
      ["ministry", "À quoi sert l'Administration des douanes et impôts indirects ?", "Elle contrôle les marchandises aux frontières, perçoit les droits de douane et certains impôts indirects, et lutte contre la fraude et la contrebande."],
      ["ministry", "À quoi sert la Trésorerie générale du Royaume ?", "Elle exécute les recettes et les dépenses publiques, tient la comptabilité de l'État, contrôle les engagements de dépenses et dirige le réseau des comptables publics."],
      ["ministry", "À quoi sert la Direction du budget ?", "Elle prépare le projet de loi de finances, négocie les budgets avec les ministères et suit l'exécution budgétaire. (Le contrôle des engagements relève de la TGR depuis sa fusion avec l'ancien CGED.)"],
      ["ministry", "Qu'est-ce que la loi de finances ?", "Le texte annuel qui prévoit et autorise, pour une année, l'ensemble des ressources et des charges de l'État."],
      ["ministry", "Qu'est-ce que la loi organique relative à la loi de finances ?", "La loi organique n° 130-13 : elle fixe le contenu de la loi de finances, ses principes (sincérité, performance), les délais, les documents joints et le contrôle."],
      ["ministry", "Quelles sont les quatre phases de la dépense publique ?", "L'engagement, la liquidation, l'ordonnancement (phases administratives, par l'ordonnateur) et le paiement (phase comptable, par le comptable public)."],
      ["ministry", "Quelle est la différence entre l'ordonnateur et le comptable public ?", "L'ordonnateur décide la dépense et émet l'ordre de payer. Le comptable vérifie la régularité, paie et tient les comptes."],
      ["ministry", "Pourquoi sépare-t-on l'ordonnateur et le comptable ?", "Pour protéger l'argent public : celui qui décide n'est pas celui qui paie, et le comptable peut suspendre une dépense irrégulière."],
      ["ministry", "Qu'est-ce que le Haut-Commissariat au Plan ?", "L'institution chargée de la statistique officielle et des études prospectives ; il réalise le recensement général de la population tous les dix ans (le dernier en 2024)."],
    ],
  },
  {
    name: "Questions générales en français", lang: "fr",
    qs: [
      ["motivation", "Présentez-vous en deux minutes.", "Formation, expériences (stages, projets), qualités utiles au poste, et pourquoi ce concours. Terminez par ce que vous apporterez au service."],
      ["motivation", "Pourquoi voulez-vous travailler dans la fonction publique ?", "Sens du service public, stabilité pour s'investir dans la durée, envie de contribuer aux grands chantiers. Évitez de ne citer que la sécurité de l'emploi."],
      ["motivation", "Pourquoi avez-vous choisi ce ministère ?", "Montrez que vous connaissez ses missions et un projet en cours, et reliez-les à votre spécialité."],
      ["motivation", "Où vous voyez-vous dans cinq ans ?", "Maîtriser le poste, avoir suivi des formations, prendre des responsabilités, préparer un examen d'aptitude professionnelle."],
      ["personality", "Quelles sont vos qualités et vos défauts ?", "Deux qualités prouvées par un exemple ; un défaut réel mais non rédhibitoire, avec ce que vous faites pour le corriger."],
      ["personality", "Comment réagissez-vous sous la pression ?", "Priorités, calme, communication avec la hiérarchie ; un exemple concret (examens, stage, projet)."],
      ["personality", "Acceptez-vous d'être affecté dans n'importe quelle région ?", "Répondez honnêtement ; montrez votre disponibilité et votre capacité d'adaptation, c'est une condition du service public."],
      ["situation", "Un usager mécontent élève la voix au guichet. Que faites-vous ?", "Rester calme, écouter, reformuler sa demande, expliquer la procédure, l'orienter vers le responsable si besoin ; ne jamais répondre sur le même ton."],
      ["personality", "Quels sont les principaux devoirs d'un fonctionnaire ?", "Servir avec régularité, respecter la hiérarchie, garder le secret professionnel, rester neutre et intègre, ne pas utiliser sa fonction à des fins personnelles (Statut général de la fonction publique, dahir 1958)."],
      ["situation", "Que faites-vous si un ordre vous semble contraire à la règle ?", "L'expliquer calmement, proposer une solution régulière, informer la hiérarchie et garder une trace écrite. Ne jamais signer un document que l'on sait faux."],
      ["personality", "Qu'est-ce que le principe de continuité du service public ?", "Le service doit fonctionner sans interruption : une absence sans relais bloque les dossiers des usagers. C'est une obligation professionnelle."],
      ["personality", "Qu'est-ce que le secret professionnel ?", "L'obligation de ne pas divulguer les informations connues dans le travail (dossiers, données personnelles, montants, documents internes). Elle continue après le départ du poste."],
      ["personality", "Que signifie « rendre compte » dans une administration ?", "Informer sa hiérarchie de ce qu'on a fait, dans les délais, en gardant les pièces qui le prouvent. C'est le lien entre responsabilité et reddition des comptes (article 1 de la Constitution)."],
    ],
  },
  {
    name: "Gestion des entreprises, finance et comptabilité", cats: COMPTA, lang: "fr",
    qs: [
      ["technical", "Qu'est-ce que le CGNC ?", "Le Code général de normalisation comptable : règles, plan des comptes et états de synthèse, obligatoire pour les commerçants en vertu de la loi 9-88."],
      ["technical", "Quels sont les états de synthèse prévus par le CGNC ?", "Le bilan, le compte de produits et charges (CPC), l'état des soldes de gestion (ESG), le tableau de financement (TF) et l'état des informations complémentaires (ETIC)."],
      ["technical", "Citez les classes de comptes du plan comptable marocain.", "1 financement permanent, 2 actif immobilisé, 3 actif circulant (hors trésorerie), 4 passif circulant, 5 trésorerie, 6 charges, 7 produits, 8 résultats, 9 comptabilité analytique (0 : comptes spéciaux)."],
      ["technical", "Qu'est-ce que le principe de la partie double ?", "Chaque opération touche au moins deux comptes, un débit et un crédit de même montant : le total des débits égale le total des crédits."],
      ["technical", "Décrivez le cycle comptable.", "Pièce justificative, journal, grand livre, balance, écritures d'inventaire (régularisations), états de synthèse."],
      ["technical", "Quelle est la différence entre une charge et une immobilisation ?", "L'immobilisation reste durablement (plus d'un exercice) et s'amortit ; la charge est consommée dans l'exercice. Le critère est la durée d'utilisation, pas seulement le montant."],
      ["technical", "Passez l'écriture d'un achat de marchandises de 20 000 DH HT, TVA 20 %, à crédit.", "Débit 6111 Achats de marchandises 20 000 ; Débit 34552 État, TVA récupérable sur charges 4 000 ; Crédit 4411 Fournisseurs 24 000."],
      ["technical", "Passez l'écriture d'une vente de marchandises de 30 000 DH HT, TVA 20 %, à crédit.", "Débit 3421 Clients 36 000 ; Crédit 7111 Ventes de marchandises au Maroc 30 000 ; Crédit 4455 État, TVA facturée 6 000."],
      ["technical", "Comment calcule-t-on la TVA due ?", "TVA facturée sur les ventes moins TVA récupérable sur les achats et immobilisations. Si la TVA récupérable dépasse, l'entreprise a un crédit de TVA."],
      ["technical", "Quels sont les taux de TVA au Maroc ?", "Depuis le 1er janvier 2026 : 20 % (taux normal) et 10 % (taux réduit) ; les taux de 7 % et 14 % ont été supprimés par la réforme des lois de finances 2024-2026. Les exportations sont exonérées avec droit à déduction."],
      ["technical", "Qu'est-ce que l'amortissement ?", "La constatation de la perte de valeur d'une immobilisation sur sa durée d'utilisation : une charge calculée, sans sortie d'argent."],
      ["technical", "Calculez l'amortissement linéaire d'une machine de 120 000 DH sur cinq ans.", "120 000 / 5 = 24 000 DH par an, soit un taux de 20 %."],
      ["technical", "Quelle est l'écriture de l'amortissement annuel de cette machine ?", "Débit 6193 Dotations d'exploitation aux amortissements des immobilisations corporelles 24 000 ; Crédit 2833 Amortissements des installations techniques, matériel et outillage 24 000."],
      ["technical", "Qu'est-ce qu'une provision ?", "La constatation d'une dépréciation ou d'un risque probable dont le montant ou l'échéance est incertain ; l'amortissement, lui, constate une usure certaine."],
      ["technical", "Qu'est-ce qu'un rapprochement bancaire et quelles sont les causes habituelles d'écart ?", "La comparaison du relevé bancaire et du compte banque de l'entreprise. Écarts : chèques émis non encaissés, frais et agios non comptabilisés, virements reçus non enregistrés, erreurs de saisie."],
      ["technical", "Qu'est-ce que le bilan et le compte de produits et charges ?", "Le bilan est la photographie du patrimoine à une date (emplois et ressources). Le CPC présente les produits et charges de l'exercice et donne le résultat."],
      ["technical", "Quelle est la différence entre résultat et trésorerie ?", "Le résultat mesure la performance d'une période ; la trésorerie, l'argent disponible à un moment. Une entreprise bénéficiaire peut manquer de trésorerie."],
      ["technical", "Définissez le fonds de roulement, le BFR et la trésorerie nette.", "FR = financement permanent − actif immobilisé. BFR = actif circulant hors trésorerie − passif circulant hors trésorerie. Trésorerie nette = FR − BFR."],
      ["technical", "Ressources permanentes 500 000, immobilisations 350 000 : calculez le fonds de roulement.", "500 000 − 350 000 = 150 000 DH."],
      ["technical", "Charges fixes 200 000 DH, taux de marge sur coût variable 40 % : calculez le seuil de rentabilité.", "200 000 / 0,40 = 500 000 DH de chiffre d'affaires : à ce niveau, la marge sur coût variable couvre les charges fixes et le résultat est nul."],
      ["technical", "Qu'est-ce que la retenue à la source ?", "Un impôt prélevé par celui qui paie, au moment du paiement, pour le compte de l'administration : salaires (IR), certains honoraires, revenus de capitaux."],
      ["technical", "Quels sont les taux de l'impôt sur les sociétés ?", "Depuis la réforme de la loi de finances 2023 (cible atteinte en 2026) : 20 % pour un bénéfice net inférieur à 100 millions de DH, 35 % à partir de 100 millions, 40 % pour les établissements de crédit et les assurances."],
      ["technical", "Quelles cotisations sociales sont retenues sur le salaire ?", "CNSS (prestations sociales) : 4,48 % du salaire plafonné à 6 000 DH par mois ; AMO : 2,26 % du salaire total. Le salaire net = brut − cotisations − IR retenu à la source."],
      ["technical", "Quelle est la différence entre comptabilité générale et comptabilité analytique ?", "La générale enregistre les relations avec l'extérieur et produit les états de synthèse (obligatoire) ; l'analytique calcule les coûts par produit, activité ou service pour décider (facultative)."],
      ["technical", "Qu'est-ce qu'une écriture de régularisation ?", "Une écriture d'inventaire qui rattache à l'exercice ce qui le concerne : charges et produits constatés d'avance, factures non parvenues, stocks, amortissements, provisions."],
    ],
  },
  {
    name: "Secrétariat de direction", cats: SEC, lang: "fr",
    qs: [
      ["technical", "Quelles sont les missions d'un assistant de direction ?", "Gérer le courrier, rédiger, tenir l'agenda, organiser les réunions, classer et archiver, accueillir et suivre les dossiers."],
      ["technical", "Comment traite-t-on le courrier entrant ?", "Enregistrement (date, numéro), orientation vers le service concerné, suivi du traitement, classement. Le registre indique : numéro d'ordre, date d'arrivée, expéditeur, objet, destinataire, date de réponse."],
      ["technical", "Qu'est-ce qu'une note de service et en quoi diffère-t-elle d'une circulaire ?", "La note de service transmet une instruction ou une information interne à un service précis, datée et signée. La circulaire donne une instruction générale à plusieurs services ou à tout le personnel."],
      ["technical", "Qu'est-ce qu'un bordereau d'envoi ?", "Le document qui accompagne des pièces transmises, en donne la liste et porte la date et la signature."],
      ["technical", "Quelles sont les parties d'une lettre administrative ?", "En-tête (timbre), références, lieu et date, suscription (destinataire), objet, corps, formule de politesse, signature, pièces jointes."],
      ["technical", "Quelle est la différence entre un compte rendu et un procès-verbal ?", "Le compte rendu résume les échanges et décisions ; le procès-verbal constate officiellement les faits, a une valeur juridique et est signé. Un compte rendu contient : date, participants, ordre du jour, points discutés, décisions, responsables, délais."],
      ["technical", "Comment classe-t-on les documents ? Qu'est-ce qu'un plan de classement ?", "Selon un plan stable (thématique, par service, chronologique) avec cote et index. Le plan de classement liste les rubriques et sous-rubriques avec leurs durées de conservation."],
      ["situation", "Peut-on détruire des documents quand on manque de place ?", "Non : on respecte les durées de conservation (loi 69-99 relative aux archives) ; une destruction prématurée peut faire perdre un droit ou une preuve. On demande l'avis des archives."],
      ["technical", "Comment gérez-vous un agenda chargé ?", "Noter durée et lieu de chaque rendez-vous, prévoir des marges, regrouper les tâches courtes, confirmer la veille, signaler les conflits au responsable."],
      ["technical", "Comment accueille-t-on un visiteur et traite-t-on un appel ?", "Saluer, se présenter, vérifier l'objet et le rendez-vous, faire patienter correctement, prévenir la personne. Au téléphone : noter nom, numéro, objet, transmettre et rappeler si nécessaire."],
      ["situation", "Un appelant demande des informations confidentielles. Que faites-vous ?", "Ne rien donner par téléphone ; vérifier l'identité et la qualité de l'appelant, l'orienter vers le responsable compétent."],
      ["technical", "Comment prépare-t-on une réunion ?", "Convocation avec ordre du jour, documents, salle et matériel, confirmation des participants ; après la réunion, compte rendu et suivi des décisions."],
      ["technical", "Quelles fonctions de tableur utilisez-vous et qu'est-ce qu'un publipostage ?", "SOMME, MOYENNE, SI, RECHERCHEV/RECHERCHEX, NB.SI, tableaux croisés dynamiques. Le publipostage fusionne un document type et une liste de données pour produire des lettres personnalisées."],
      ["technical", "Comment gère-t-on le stock de fournitures ?", "Inventaire initial, seuil d'alerte, registre des entrées et sorties, demande d'achat validée par le responsable."],
      ["situation", "Un dossier déposé est incomplet. Que faites-vous ?", "Vérifier la liste des pièces, indiquer par écrit ce qui manque, informer le responsable ; ne pas valider un dossier incomplet sans base réglementaire."],
      ["situation", "Comment vous organisez-vous quand tout semble urgent ?", "Lister les tâches, les classer par délai et impact, traiter d'abord ce qui bloque les autres, prévenir à temps si un délai ne peut pas être tenu."],
      ["technical", "Comment rédigez-vous un courriel professionnel ?", "Objet clair, formule d'appel, message court et structuré, pièces jointes annoncées, formule de clôture avec nom et fonction."],
    ],
  },
  {
    name: "Informatique : réseaux", cats: RES, lang: "fr",
    qs: [
      ["technical", "Qu'est-ce que le modèle OSI ?", "Un modèle en sept couches : physique, liaison, réseau, transport, session, présentation, application. La couche réseau gère l'adressage logique et le routage."],
      ["technical", "Quelle est la différence entre TCP et UDP ?", "TCP est orienté connexion et fiable (accusés, ordre, retransmission) : web, fichiers. UDP est sans connexion et rapide : voix, vidéo, DNS."],
      ["technical", "À quoi sert un masque de sous-réseau ? Combien d'hôtes dans 192.168.1.0/24 ?", "Il sépare la partie réseau de la partie hôte. Un /24 donne 256 adresses, dont 254 utilisables (adresse réseau et diffusion réservées)."],
      ["technical", "Que donne le découpage de 192.168.1.0/24 en /26 ?", "Quatre sous-réseaux de 64 adresses (62 hôtes utilisables chacun) : .0, .64, .128 et .192."],
      ["technical", "Qu'est-ce que la passerelle par défaut, le DHCP et le DNS ?", "La passerelle est le routeur qui fait sortir le poste de son réseau. Le DHCP attribue automatiquement IP, masque, passerelle et DNS. Le DNS traduit un nom de domaine en adresse IP."],
      ["technical", "Quelle est la différence entre un commutateur et un routeur ?", "Le commutateur relie les postes d'un même réseau (couche 2, adresses MAC) ; le routeur relie des réseaux différents (couche 3, adresses IP)."],
      ["technical", "Qu'est-ce qu'un VLAN et un port trunk ?", "Un VLAN est un réseau logique séparé sur la même infrastructure (sécurité, moins de diffusion). Un port trunk transporte plusieurs VLAN entre commutateurs (802.1Q) ; un port d'accès n'en sert qu'un."],
      ["technical", "Qu'est-ce que le NAT ?", "La traduction d'adresses : des postes en adresses privées partagent une ou plusieurs adresses publiques pour sortir sur Internet."],
      ["technical", "À quoi servent un pare-feu, une DMZ et un VPN ?", "Le pare-feu filtre le trafic selon adresses, ports et protocoles. La DMZ isole les serveurs exposés à Internet. Le VPN crée un tunnel chiffré vers un réseau distant."],
      ["technical", "Quelle différence entre WPA2 et WPA3 ?", "WPA3 protège mieux contre les attaques par dictionnaire sur le mot de passe (SAE) et renforce le chiffrement, notamment sur les réseaux ouverts."],
      ["technical", "Câble cuivre ou fibre optique ?", "Le cuivre (paire torsadée) suffit dans un bâtiment, jusqu'à environ 100 m par lien. La fibre va plus loin, plus vite, et ne craint pas les perturbations électromagnétiques."],
      ["situation", "Un poste n'a plus de réseau. Que vérifiez-vous ?", "Câble ou Wi-Fi, puis l'adresse IP (169.254.x.x : aucun DHCP n'a répondu), puis la passerelle (ping), puis le DNS. Méthode : de la couche physique vers les couches hautes."],
      ["situation", "Que se passe-t-il si le serveur DHCP tombe ?", "Les postes qui ont un bail continuent jusqu'à son expiration ; les nouveaux postes n'obtiennent pas d'adresse. D'où l'intérêt d'un DHCP redondant."],
      ["technical", "Que signifie la règle de sauvegarde 3-2-1 ?", "Trois copies des données, sur deux supports différents, dont une hors site ; et des restaurations testées régulièrement."],
      ["situation", "Quels réflexes face à un courriel d'hameçonnage ?", "Vérifier l'expéditeur, ne pas ouvrir les pièces jointes ni cliquer, ne saisir aucun identifiant, signaler le message au service informatique (ou au maCERT)."],
    ],
  },
  {
    name: "Informatique : développement", cats: DEV, lang: "fr",
    qs: [
      ["technical", "Qu'est-ce qu'un algorithme et quelles sont ses structures de base ?", "Une suite finie et ordonnée d'instructions qui résout un problème. Structures : séquence, choix conditionnel, répétition (boucles)."],
      ["technical", "Différence entre variable et constante ; citez les types usuels.", "Une variable change de valeur pendant l'exécution, une constante non. Types : entier, réel, chaîne, booléen, date, tableaux ou listes."],
      ["technical", "Quand utiliser une boucle « pour » ou « tant que » ?", "« Pour » quand le nombre de répétitions est connu ; « tant que » quand on répète jusqu'à ce qu'une condition change."],
      ["technical", "À quoi sert une fonction ?", "Regrouper un traitement réutilisable sous un nom, avec des paramètres et un résultat : code plus lisible, sans répétition."],
      ["technical", "Écrivez une requête qui liste les ventes de plus de 1 000 DH, les plus récentes d'abord.", "SELECT * FROM ventes WHERE montant > 1000 ORDER BY date_vente DESC;"],
      ["technical", "À quoi servent GROUP BY et HAVING ?", "GROUP BY regroupe les lignes pour calculer des agrégats (SUM, COUNT…). HAVING filtre après le regroupement, WHERE avant."],
      ["technical", "Quelle différence entre INNER JOIN et LEFT JOIN ?", "INNER JOIN ne garde que les lignes qui ont une correspondance des deux côtés ; LEFT JOIN garde toutes les lignes de la table de gauche, avec NULL s'il n'y a pas de correspondance."],
      ["technical", "Quelle différence entre clé primaire et clé étrangère ?", "La clé primaire identifie chaque ligne de façon unique ; la clé étrangère référence la clé primaire d'une autre table et garantit l'intégrité référentielle."],
      ["technical", "Comment passe-t-on d'un modèle conceptuel (MCD) aux tables ?", "Chaque entité devient une table avec un identifiant ; une relation 1-N devient une clé étrangère côté N ; une relation N-N devient une table de liaison."],
      ["technical", "Qu'est-ce qu'une classe, un objet, l'encapsulation et l'héritage ?", "La classe est le modèle (attributs, méthodes), l'objet une instance. L'encapsulation cache l'état interne derrière des méthodes. L'héritage permet à une classe de reprendre et spécialiser une autre."],
      ["technical", "Qu'est-ce qu'une API REST et quelles sont les méthodes HTTP principales ?", "Une interface qui expose des ressources par des URL et des appels HTTP : GET (lire), POST (créer), PUT/PATCH (modifier), DELETE (supprimer). Codes : 200 succès, 404 introuvable, 500 erreur serveur."],
      ["technical", "Qu'est-ce qu'une injection SQL et comment l'éviter ?", "L'insertion de code SQL via un champ de saisie. On l'évite par les requêtes préparées (paramétrées), la validation des entrées et des droits minimaux sur la base."],
      ["technical", "À quoi servent Git et les tests unitaires ?", "Git suit les versions du code, permet les branches et la collaboration sans écraser le travail des autres. Un test unitaire vérifie automatiquement une fonction isolée et détecte les régressions."],
      ["situation", "Une requête devient lente quand les données augmentent. Que faites-vous ?", "Lire le plan d'exécution (EXPLAIN), indexer les colonnes filtrées et jointes, éviter les fonctions sur les colonnes dans le WHERE, ne ramener que les colonnes utiles, paginer."],
      ["technical", "Quel est le rôle de HTML, CSS et JavaScript ?", "HTML porte la structure et le contenu, CSS la présentation, JavaScript le comportement et l'interaction."],
    ],
  },
  {
    name: "Topographie", cats: TOPO, lang: "fr",
    qs: [
      ["technical", "Qu'est-ce que la topographie et en quoi diffère-t-elle de la géodésie ?", "La topographie mesure et représente une portion limitée du terrain, considérée plane. La géodésie étudie la forme de la Terre et les grandes étendues."],
      ["technical", "Que mesure une station totale ?", "Les angles horizontaux et verticaux et les distances ; elle calcule ensuite coordonnées et altitudes."],
      ["technical", "Qu'est-ce qu'un levé topographique et un canevas d'appui ?", "Le levé relève les points d'un terrain pour en faire un plan. Le canevas est l'ensemble des points de référence connus en coordonnées, sur lesquels on rattache les mesures."],
      ["technical", "Quel est le principe du nivellement direct ?", "Mesurer la différence de hauteur entre deux points avec un niveau et une mire (lecture arrière moins lecture avant), et cumuler les dénivelées le long du parcours."],
      ["technical", "Pourquoi ferme-t-on un cheminement ?", "Pour contrôler l'erreur : on revient sur un point connu, et l'écart de fermeture doit rester dans la tolérance avant compensation."],
      ["technical", "Comment fonctionne le GNSS et qu'est-ce que le mode RTK ?", "Le récepteur calcule sa position à partir des signaux de plusieurs satellites. Le RTK corrige en temps réel grâce à une station de référence et atteint le centimètre."],
      ["technical", "Sur une carte au 1/2000, vous mesurez 4,5 cm. Quelle est la distance réelle ?", "4,5 × 2000 = 9 000 cm, soit 90 m."],
      ["technical", "Une pente de 2 % sur 150 m : quel est le dénivelé ?", "150 × 0,02 = 3 m."],
      ["technical", "Comment calcule-t-on la surface d'un polygone ?", "Par les coordonnées des sommets (formule de Gauss, somme des produits croisés / 2) ou en découpant le polygone en figures simples."],
      ["technical", "Qu'est-ce qu'une courbe de niveau ?", "La ligne qui relie les points de même altitude ; des courbes serrées indiquent une forte pente."],
      ["technical", "Quels types d'erreurs en topographie et comment les limiter ?", "Erreurs grossières (lecture, saisie), systématiques (instrument, méthode) et accidentelles. On les limite par l'étalonnage, la répétition des mesures, les contrôles de fermeture et le respect des tolérances."],
      ["technical", "Qu'est-ce qu'un SIG et une couche ?", "Un système d'information géographique associe des données cartographiques et descriptives pour les analyser. Une couche est un thème superposable : bâtiments, routes, réseaux, limites."],
      ["technical", "Quel est le rôle de la topographie dans le cadastre et l'immatriculation foncière ?", "Elle délimite les parcelles et en calcule la surface ; le plan sert de base à l'immatriculation à la Conservation foncière (ANCFCC)."],
      ["situation", "L'écart de fermeture dépasse la tolérance. Que faites-vous ?", "Ne pas masquer l'écart : vérifier les calculs, contrôler les points d'appui et l'instrument, puis refaire les mesures concernées."],
      ["situation", "Quelles précautions de sécurité sur le terrain ?", "Signaler le chantier, porter une tenue visible, respecter la circulation, protéger l'instrument, éviter de travailler seul en zone isolée."],
    ],
  },
  {
    name: "Génie civil et bâtiment", cats: GC, lang: "fr",
    qs: [
      ["technical", "Quels sont les composants du béton armé et le rôle de chacun ?", "Ciment (liant), granulats (sable, gravier : le squelette), eau (déclenche la prise), adjuvants éventuels, et armatures en acier qui reprennent la traction ; le béton résiste surtout à la compression."],
      ["technical", "Pourquoi le rapport eau/ciment est-il important ?", "Trop d'eau diminue la résistance et augmente le retrait et la fissuration ; pas assez rend le béton difficile à mettre en œuvre."],
      ["technical", "À quoi servent le coffrage et le ferraillage ?", "Le coffrage donne sa forme au béton frais et le soutient jusqu'au durcissement. Le ferraillage reprend les efforts de traction, selon les plans : diamètre, nombre, espacement, enrobage."],
      ["technical", "Qu'est-ce que l'enrobage ?", "L'épaisseur de béton entre l'armature et la surface : elle protège l'acier de la corrosion et assure l'adhérence."],
      ["technical", "À quoi sert l'essai d'affaissement (cône d'Abrams) ?", "À mesurer la consistance du béton frais et vérifier qu'elle correspond à la formule prévue."],
      ["technical", "Pourquoi teste-t-on des éprouvettes à 7 et 28 jours ?", "À 7 jours pour un contrôle intermédiaire ; à 28 jours pour vérifier la résistance caractéristique exigée (fc28)."],
      ["technical", "Calculez le volume de béton d'une dalle de 6 m × 4 m × 15 cm.", "6 × 4 × 0,15 = 3,6 m³, plus une marge de pertes d'environ 5 %."],
      ["technical", "Comment lit-on un plan et qu'est-ce qu'un métré ?", "Vue d'ensemble, puis coupes, puis détails ; vérifier échelle, légende et indice de version. Le métré calcule les quantités d'ouvrages et de matériaux à partir des plans, pour le devis et le suivi."],
      ["technical", "Quelles sont les grandes étapes d'un chantier et le rôle des fondations ?", "Installation, terrassement et fondations, gros œuvre, second œuvre et réseaux, finitions, réception. Les fondations transmettent les charges au sol de façon stable, selon l'étude géotechnique."],
      ["technical", "Béton prêt à l'emploi ou béton de chantier ?", "Le BPE a une formulation contrôlée mais dépend des livraisons ; le béton de chantier est plus souple mais plus exposé aux erreurs de dosage."],
      ["technical", "Quels documents assurent le suivi qualité d'un chantier ?", "Bons de livraison, résultats d'essais, procès-verbaux de réception, attachements, photos et journal (cahier) de chantier."],
      ["technical", "Que recouvrent les travaux de VRD ?", "Voirie et réseaux divers : chaussées, trottoirs, assainissement, eau potable, électricité, éclairage public, télécoms."],
      ["technical", "Quel est le rôle du technicien dans le suivi de chantier ?", "Relever les quantités réalisées, comparer au planning et aux plans, contrôler la qualité et la sécurité, signaler les écarts par écrit."],
      ["situation", "Le béton livré paraît trop liquide. Que faites-vous ?", "Contrôler l'affaissement et le bon de livraison ; refuser le béton non conforme et ne jamais ajouter d'eau pour l'arranger."],
      ["situation", "Vous constatez des fissures après décoffrage. Que faites-vous ?", "Les signaler immédiatement, les photographier et les situer sur le plan ; ne pas les reboucher avant l'avis du responsable technique."],
      ["situation", "Quand peut-on décoffrer et quelles protections individuelles exiger ?", "Quand le béton a atteint la résistance suffisante selon les délais prévus, pas à l'apparence. EPI : casque, chaussures de sécurité, gilet, gants, harnais pour le travail en hauteur."],
    ],
  },
  {
    name: "Cybersécurité", cats: CYBER, lang: "fr",
    qs: [
      ["technical", "Que signifie la triade CIA (DIC) ?", "Confidentialité, intégrité et disponibilité de l'information : les trois objectifs de la sécurité."],
      ["technical", "Quel est le cadre juridique de la cybersécurité au Maroc ?", "La loi 05-20 relative à la cybersécurité, la DGSSI (Direction générale de la sécurité des systèmes d'information) avec le maCERT, et la loi 09-08 sur la protection des données personnelles (CNDP)."],
      ["technical", "Qu'est-ce que l'authentification multifacteur ?", "Combiner au moins deux facteurs : ce que je sais (mot de passe), ce que je possède (téléphone, clé), ce que je suis (biométrie)."],
      ["technical", "Qu'est-ce qu'un rançongiciel et comment s'en protéger ?", "Un logiciel qui chiffre les données et exige une rançon. Protection : sauvegardes hors ligne testées, mises à jour, moindre privilège, filtrage des courriels, sensibilisation."],
      ["technical", "Différence entre chiffrement symétrique et asymétrique ?", "Symétrique : une même clé chiffre et déchiffre (AES), rapide. Asymétrique : une clé publique et une clé privée (RSA), utilisée pour l'échange de clés et la signature."],
      ["situation", "Vous découvrez qu'un serveur a été compromis. Quelles sont vos premières actions ?", "Isoler la machine sans l'éteindre (preuves), alerter le responsable sécurité, conserver les journaux, évaluer l'étendue, restaurer depuis une sauvegarde saine, déclarer l'incident selon la procédure (DGSSI)."],
    ],
  },
  {
    name: "Ressources humaines", cats: RH, lang: "fr",
    qs: [
      ["technical", "Qu'est-ce que la gestion prévisionnelle des emplois et des compétences (GPEEC) ?", "Anticiper les besoins en effectifs et compétences à moyen terme, les comparer aux ressources existantes, et planifier recrutements, formations et mobilités."],
      ["technical", "Quel est le texte de base de la fonction publique au Maroc ?", "Le dahir du 24 février 1958 portant statut général de la fonction publique, modifié à plusieurs reprises, et ses textes d'application."],
      ["technical", "Comment se déroule l'évaluation d'un fonctionnaire ?", "Par une notation et une évaluation annuelles selon des critères (rendement, compétences, comportement), avec un entretien ; elle compte pour l'avancement."],
      ["technical", "Qu'est-ce qu'un référentiel des emplois et des compétences (REC) ?", "L'outil qui décrit les emplois d'une administration, leurs activités et les compétences requises ; il sert au recrutement, à la formation et à la mobilité."],
      ["technical", "Comment construire un plan de formation ?", "Recenser les besoins (entretiens, objectifs du service), les prioriser, choisir les actions et le budget, réaliser, puis évaluer les effets."],
      ["situation", "Deux agents de votre service sont en conflit. Que faites-vous ?", "Écouter chacun séparément, rester neutre, chercher les faits et une solution, rappeler les règles, et informer la hiérarchie si le conflit persiste."],
    ],
  },
  {
    name: "Audit et contrôle de gestion", cats: AUDIT, lang: "fr",
    qs: [
      ["technical", "Différence entre audit interne et contrôle de gestion ?", "L'audit interne évalue de façon indépendante et ponctuelle les risques et le contrôle interne. Le contrôle de gestion pilote en continu la performance (budgets, coûts, tableaux de bord)."],
      ["technical", "Qu'est-ce que le contrôle interne ?", "L'ensemble des dispositifs qui assurent la maîtrise des opérations : séparation des tâches, autorisations, traçabilité, contrôles de cohérence, protection des actifs."],
      ["technical", "Qu'est-ce qu'un tableau de bord ?", "Un outil de pilotage avec un nombre limité d'indicateurs liés aux objectifs, comparés à des cibles, pour décider rapidement."],
      ["technical", "Qu'est-ce qu'une cartographie des risques ?", "L'identification et l'évaluation des risques (probabilité × impact), leur hiérarchisation et les actions de maîtrise prévues."],
      ["technical", "Qu'est-ce que l'analyse des écarts budgétaires ?", "Comparer le réalisé au budget, décomposer l'écart (volume, prix, rendement), en chercher les causes et proposer des actions correctives."],
      ["situation", "Lors d'un audit, vous découvrez une anomalie impliquant votre supérieur. Que faites-vous ?", "S'appuyer sur des faits documentés, respecter la procédure et l'indépendance de la mission, rendre compte par écrit au niveau prévu (responsable de l'audit), sans accusation ni divulgation."],
    ],
  },
  {
    name: "Économie et statistique", cats: ECO, lang: "fr",
    qs: [
      ["technical", "Qu'est-ce que le PIB et comment le mesure-t-on ?", "La valeur des biens et services finals produits sur le territoire en un an. Trois approches : production (somme des valeurs ajoutées), demande (consommation + investissement + exportations nettes), revenus."],
      ["technical", "Qu'est-ce que l'inflation et qui la mesure au Maroc ?", "La hausse générale et durable des prix ; le HCP la mesure par l'indice des prix à la consommation (IPC). Bank Al-Maghrib vise la stabilité des prix avec son taux directeur."],
      ["technical", "Différence entre politique budgétaire et politique monétaire ?", "La budgétaire utilise dépenses et impôts de l'État (gouvernement, loi de finances) ; la monétaire agit sur les taux et la liquidité (Bank Al-Maghrib)."],
      ["technical", "Qu'est-ce qu'un déficit budgétaire et comment se mesure la dette ?", "Les dépenses dépassent les recettes sur l'année ; le déficit et la dette du Trésor s'expriment en pourcentage du PIB."],
      ["technical", "Différence entre moyenne, médiane et écart-type ?", "La moyenne est la somme divisée par l'effectif ; la médiane partage la série en deux moitiés (peu sensible aux valeurs extrêmes) ; l'écart-type mesure la dispersion autour de la moyenne."],
      ["technical", "Qu'est-ce qu'un échantillon représentatif ?", "Un sous-ensemble dont la structure reproduit celle de la population (âge, sexe, milieu…), obtenu par tirage aléatoire ou par quotas, pour généraliser les résultats."],
    ],
  },
  {
    name: "Commerce et marketing", cats: COM, lang: "fr",
    qs: [
      ["technical", "Qu'est-ce que le marketing mix ?", "Les 4P : produit, prix, place (distribution) et promotion (communication), adaptés à la cible."],
      ["technical", "Qu'est-ce qu'une étude de marché ?", "L'analyse de la demande, de l'offre concurrente et de l'environnement pour décider : enquêtes, données secondaires, tests."],
      ["technical", "Que sont les Incoterms ?", "Des règles de la Chambre de commerce internationale (version 2020) qui répartissent frais, risques et formalités entre vendeur et acheteur : EXW, FOB, CIF, DAP, DDP…"],
      ["technical", "Qu'est-ce que la protection du consommateur au Maroc ?", "La loi 31-08 édictant des mesures de protection du consommateur : information sur les prix, clauses abusives, droit de rétractation pour la vente à distance, garanties."],
      ["technical", "Comment fidéliser un client ?", "Qualité constante, service après-vente, traitement rapide des réclamations, programmes de fidélité, écoute et suivi de la satisfaction."],
      ["situation", "Un client conteste une facture. Que faites-vous ?", "L'écouter, vérifier les pièces (commande, livraison, tarif), reconnaître l'erreur s'il y en a une et corriger rapidement, ou expliquer calmement avec les justificatifs."],
    ],
  },
];

async function main() {
  const ministries = new Map((await db.ministry.findMany({ select: { id: true, slug: true } })).map((m) => [m.slug, m.id]));
  const cats = new Map((await db.category.findMany({ select: { id: true, slug: true } })).map((c) => [c.slug, c.id]));
  let created = 0, total = 0;
  for (const [g, group] of GROUPS.entries()) {
    const ministryId = group.ministry ? ministries.get(group.ministry) : null;
    if (group.ministry && !ministryId) throw new Error(`unknown ministry ${group.ministry}`);
    const ids = (group.cats ?? []).map((s) => { const id = cats.get(s); if (!id) console.warn(`  unknown specialty ${s} (${group.name})`); return id; }).filter(Boolean) as string[];
    for (const [i, [kind, question, tips]] of group.qs.entries()) {
      const data = { kind, question, tips, sample: "", lang: group.lang, ministryId: ministryId ?? null, order: 100 + g * 50 + i, published: true };
      const found = await db.oralQuestion.findFirst({ where: { question }, select: { id: true } });
      if (found) await db.oralQuestion.update({ where: { id: found.id }, data: { ...data, categories: { set: ids.map((id) => ({ id })) } } });
      else { await db.oralQuestion.create({ data: { ...data, categories: { connect: ids.map((id) => ({ id })) } } }); created++; }
      total++;
    }
    console.log(`${group.name}: ${group.qs.length} (${ids.length} specialties)`);
  }
  console.log(`oral by specialty: ${total} (${created} new)`);
}

main().finally(() => db.$disconnect());
