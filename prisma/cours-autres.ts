/**
 * Other thin specialties: administrative secretariat, civil engineering and public works,
 * biomedical engineering, industrial engineering and quality. Original questions.
 */
import type { ExamDef, LessonDef } from "./content";

// ───────────────────────── Secretariat ─────────────────────────

export const secBureautique: ExamDef = {
  title: "Bureautique et techniques de secrétariat",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "Dans Excel, la formule qui additionne les cellules A1 à A10 est :", options: ["=SOMME(A1:A10)", "=AJOUTER(A1-A10)", "SOMME A1+A10", "=TOTAL(A1;A10)"], answer: 0, explanation: "Les deux-points désignent une plage ; le point-virgule sépare des arguments." },
    { text: "Dans Excel, $A$1 est une référence :", options: ["Absolue", "Relative", "Mixte", "Circulaire"], answer: 0, explanation: "Elle ne change pas quand on recopie la formule ; A$1 ou $A1 sont des références mixtes." },
    { text: "La fonction Excel qui renvoie une valeur selon une condition est :", options: ["SI", "RECHERCHEV", "NB", "CONCATENER"], answer: 0, explanation: "=SI(B2>=10;\"Admis\";\"Ajourné\") ; RECHERCHEV cherche une valeur dans la première colonne d'un tableau." },
    { text: "Dans Word, le publipostage sert à :", options: ["Produire des lettres personnalisées à partir d'une liste de destinataires", "Corriger l'orthographe", "Insérer un tableau", "Protéger un document"], answer: 0, explanation: "Il fusionne un document principal et une source de données (Excel, Outlook...)." },
    { text: "Pour générer automatiquement une table des matières dans Word, il faut d'abord :", options: ["Appliquer les styles de titre (Titre 1, Titre 2...)", "Mettre les titres en gras", "Numéroter les pages à la main", "Insérer des sauts de colonne"], answer: 0, explanation: "La table se met à jour à partir des styles." },
    { text: "Dans un courriel, le champ « Cci » permet :", options: ["D'envoyer une copie à des destinataires invisibles des autres", "D'envoyer une copie visible", "De chiffrer le message", "De programmer l'envoi"], answer: 0, explanation: "Utile pour un envoi groupé sans divulguer les adresses." },
    { text: "Le classement chronologique consiste à ranger les documents :", options: ["Par date", "Par ordre alphabétique", "Par numéro de dossier", "Par sujet"], answer: 0, explanation: "Autres modes : alphabétique, numérique, géographique, thématique (idéologique), alphanumérique." },
    { text: "Au Maroc, la loi relative aux archives est la loi :", options: ["69.99", "31.13", "09.08", "54.19"], answer: 0, explanation: "Elle a créé Archives du Maroc ; on distingue archives courantes, intermédiaires et définitives." },
    { text: "Les archives courantes sont :", options: ["Les documents d'usage fréquent conservés dans les bureaux", "Les documents historiques conservés définitivement", "Les documents détruits", "Les documents publiés au Bulletin officiel"], answer: 0, explanation: "Archives intermédiaires : usage occasionnel, conservées en préarchivage ; définitives : valeur historique." },
    { text: "Le procès-verbal d'une réunion :", options: ["Relate fidèlement les débats et les décisions, sans avis personnel du rédacteur", "Donne l'avis du rédacteur", "Convoque les participants", "Remplace l'ordre du jour"], answer: 0, explanation: "Le compte rendu peut être plus synthétique ; le rapport analyse et propose." },
    { text: "L'ordre du jour d'une réunion est envoyé :", options: ["Avec la convocation, avant la réunion", "Après la réunion", "Uniquement au président", "Jamais"], answer: 0, explanation: "Il liste les points à traiter et permet aux participants de se préparer." },
    { text: "Lors d'un accueil téléphonique professionnel, il faut d'abord :", options: ["Saluer et identifier le service (et soi-même)", "Demander directement le motif sans se présenter", "Mettre l'appelant en attente", "Raccrocher si le responsable est absent"], answer: 0, explanation: "Puis écouter, reformuler, noter le message (nom, objet, coordonnées, date et heure)." },
    { text: "Le parapheur est utilisé pour :", options: ["Présenter les documents à la signature du responsable", "Archiver les documents définitivement", "Envoyer les colis", "Calculer les salaires"], answer: 0, explanation: "Le chrono garde une copie de tous les courriers départ, classés par ordre chronologique." },
    { text: "L'enregistrement du courrier arrivée consiste à noter notamment :", options: ["Le numéro d'ordre, la date d'arrivée, l'expéditeur, l'objet et le service destinataire", "Seulement le nom de l'expéditeur", "Le prix du timbre", "L'avis du secrétaire"], answer: 0, explanation: "Le registre (ou logiciel) du bureau d'ordre assure la traçabilité." },
  ],
};

export const lessonBureautique: LessonDef = {
  title: "Bureautique : Word, Excel et messagerie pour le concours",
  lang: "fr",
  content: `# Word
Styles de titre, table des matières automatique, en-têtes et pieds de page, sauts de section
Publipostage : document principal + source de données (liste des destinataires)
Suivi des modifications et commentaires pour la relecture
# Excel
Références : relative (A1), absolue ($A$1), mixte (A$1)
Fonctions clés : SOMME, MOYENNE, MAX, MIN, NB, NB.SI, SI, RECHERCHEV, ARRONDI
Mise en forme conditionnelle, tri et filtres, tableaux croisés dynamiques, graphiques
# Messagerie
À, Cc (copie visible), Cci (copie cachée) ; objet clair ; signature ; pièces jointes nommées clairement
# Raccourcis utiles
@flow Gagner du temps
- Ctrl+C, Ctrl+V, Ctrl+X : copier, coller, couper
- Ctrl+Z / Ctrl+Y : annuler / rétablir
- Ctrl+S : enregistrer ; Ctrl+P : imprimer
- Ctrl+F : rechercher ; Ctrl+H : remplacer
@end
! Une question pratique fréquente : écrire la formule Excel d'une moyenne ou d'une mention selon une note.`,
};

export const lessonClassement: LessonDef = {
  title: "Classement, courrier et archivage (loi 69.99)",
  lang: "fr",
  content: `# Le circuit du courrier
@flow Courrier arrivée
- Réception et tri
- Ouverture (sauf mention « confidentiel » ou « personnel »)
- Enregistrement au bureau d'ordre : numéro, date, expéditeur, objet
- Visa du responsable et indication du service
- Distribution et suivi de la réponse
@end
Courrier départ : préparation, parapheur, signature, enregistrement, copie au chrono, expédition
# Modes de classement
Alphabétique, numérique, chronologique, géographique, thématique (idéologique), alphanumérique
# Les trois âges des archives
@pyramid Cycle de vie
- Archives définitives : valeur historique, conservées sans limite
- Archives intermédiaires : usage occasionnel, préarchivage
- Archives courantes : usage quotidien, dans les bureaux
@end
Loi 69.99 relative aux archives ; institution Archives du Maroc ; calendrier de conservation (durées et sort final)
# Archivage électronique
Nommage des fichiers, arborescence partagée, sauvegardes, droits d'accès, dématérialisation (signature électronique, loi 43.20)
! Retenez la différence : courantes, intermédiaires, définitives.`,
};

export const lessonAccueilReunion: LessonDef = {
  title: "Accueil, agenda et organisation des réunions",
  lang: "fr",
  content: `# L'accueil
Physique : sourire, saluer, identifier la demande, orienter ou faire patienter
Téléphonique : saluer, se présenter, écouter, reformuler, prendre un message complet
Fiche message : nom, organisme, objet, coordonnées, date et heure, suite à donner
# Gestion de l'agenda
Prioriser (urgent et important : matrice d'Eisenhower), prévoir des marges, confirmer les rendez-vous, agenda partagé
# Organiser une réunion
@flow Avant, pendant, après
- Avant : objectif, participants, date, salle, convocation avec ordre du jour, documents
- Pendant : accueil, feuille de présence, prise de notes
- Après : procès-verbal ou compte rendu, diffusion, suivi des décisions
@end
# Qualités attendues
Discrétion et secret professionnel, sens de l'organisation, courtoisie, réactivité
! Question d'oral : « Deux responsables vous demandent un travail urgent en même temps : que faites-vous ? »`,
};

// ───────────────────────── Civil engineering ─────────────────────────

export const gcRdmMarches: ExamDef = {
  title: "Résistance des matériaux, béton armé et marchés publics de travaux",
  lang: "fr",
  durationMin: 20,
  questions: [
    { text: "Le moment fléchissant maximal d'une poutre sur deux appuis simples, de portée L, sous une charge uniformément répartie q, vaut :", options: ["qL²/8", "qL²/2", "qL/4", "qL²/12"], answer: 0, explanation: "Il est atteint à mi-portée ; les réactions d'appui valent chacune qL/2." },
    { text: "Même poutre avec une charge ponctuelle P au milieu : le moment maximal vaut :", options: ["PL/4", "PL/8", "PL/2", "PL"], answer: 0, explanation: "Réactions P/2 ; M = (P/2) × (L/2)." },
    { text: "La flèche maximale d'une poutre isostatique sous charge répartie q est :", options: ["5qL⁴ / 384EI", "qL³ / 48EI", "qL⁴ / 8EI", "PL³ / 3EI"], answer: 0, explanation: "PL³/48EI correspond à une charge ponctuelle au milieu ; PL³/3EI à une console chargée en bout." },
    { text: "La contrainte normale dans une barre en traction simple est :", options: ["σ = N / S", "σ = N × S", "σ = M / I", "σ = E / ε"], answer: 0, explanation: "Loi de Hooke : σ = E × ε, avec E module d'Young et ε déformation relative." },
    { text: "Le module d'Young de l'acier est de l'ordre de :", options: ["200 000 MPa", "30 000 MPa", "2 000 MPa", "200 MPa"], answer: 0, explanation: "Le béton : environ 30 000 MPa selon sa classe." },
    { text: "Dans le béton armé, les aciers longitudinaux d'une poutre sont placés principalement :", options: ["Dans la zone tendue", "Dans la zone comprimée uniquement", "Au centre de gravité", "À l'extérieur du béton"], answer: 0, explanation: "Le béton résiste bien en compression et mal en traction ; les aciers reprennent la traction." },
    { text: "L'enrobage des armatures sert notamment à :", options: ["Protéger les aciers contre la corrosion et le feu et assurer l'adhérence", "Diminuer le poids du béton", "Accélérer la prise", "Remplacer les étriers"], answer: 0, explanation: "Sa valeur dépend de l'environnement (exposition à l'humidité, à la mer...)." },
    { text: "La résistance caractéristique du béton est mesurée en général à :", options: ["28 jours", "7 heures", "1 an", "3 jours"], answer: 0, explanation: "Notée fc28 (ou fck), sur éprouvettes normalisées." },
    { text: "Les marchés publics au Maroc sont régis, depuis septembre 2023, par le décret :", options: ["n° 2-22-431", "n° 2-12-349", "n° 2-05-1367", "n° 2-02-376"], answer: 0, explanation: "Il a remplacé le décret 2-12-349 de 2013." },
    { text: "Le mode de passation de principe des marchés publics est :", options: ["L'appel d'offres", "La procédure négociée", "Le bon de commande", "Le gré à gré systématique"], answer: 0, explanation: "Appel d'offres ouvert ou restreint ; concours ; procédure négociée dans des cas limitatifs." },
    { text: "L'ouverture des plis d'un appel d'offres se fait :", options: ["En séance publique par la commission d'appel d'offres", "En secret par le seul maître d'ouvrage", "Chez le soumissionnaire", "Après l'exécution des travaux"], answer: 0, explanation: "La commission examine les dossiers administratifs et techniques puis les offres financières." },
    { text: "L'ordre de service est :", options: ["Un document écrit par lequel le maître d'ouvrage notifie une décision à l'entrepreneur (par exemple le commencement des travaux)", "Un contrat de travail", "Une facture", "Un plan d'architecte"], answer: 0, explanation: "Le délai d'exécution court généralement à partir de l'ordre de service de commencer les travaux." },
    { text: "La réception provisoire des travaux marque :", options: ["Le début du délai de garantie", "La fin de toute responsabilité de l'entrepreneur", "Le lancement de l'appel d'offres", "La signature du marché"], answer: 0, explanation: "La réception définitive intervient à la fin du délai de garantie." },
    { text: "Le CCAG-Travaux applicable au Maroc a été approuvé par le décret :", options: ["n° 2-14-394 (2016)", "n° 2-22-431", "n° 2-99-1087", "n° 2-15-1"], answer: 0, explanation: "Il fixe les conditions administratives générales : ordres de service, délais, réception, pénalités..." },
  ],
};

export const lessonRdm: LessonDef = {
  title: "Résistance des matériaux : formules essentielles",
  lang: "fr",
  content: `# Notions de base
Contrainte normale σ = N / S ; loi de Hooke σ = E × ε
Contrainte de flexion σ = M × y / I ; module de flexion I / v
Acier : E ≈ 200 000 MPa ; béton : E ≈ 30 000 MPa
# Poutre isostatique sur deux appuis
@flow Formules à connaître
- Charge répartie q : réactions qL/2, M max = qL²/8, flèche = 5qL⁴ / 384EI
- Charge ponctuelle P au milieu : réactions P/2, M max = PL/4, flèche = PL³ / 48EI
- Console (encastrée) avec P en bout : M max = PL à l'encastrement, flèche = PL³ / 3EI
@end
# Méthode pour un exercice
Isoler la structure, écrire les équations d'équilibre (ΣF = 0, ΣM = 0), tracer effort tranchant et moment fléchissant, vérifier la contrainte et la flèche
# Béton armé
Le béton reprend la compression, l'acier la traction ; armatures longitudinales et transversales (étriers, cadres)
Enrobage : protection contre la corrosion et le feu ; résistance du béton à 28 jours (fc28)
# Moments d'inertie usuels
Rectangle b × h : I = bh³/12 ; cercle de diamètre d : I = πd⁴/64
! Vérifiez toujours les unités : kN, m et MPa (1 MPa = 1 N/mm²).`,
};

export const lessonMarchesPublics: LessonDef = {
  title: "Marchés publics de travaux : décret 2-22-431 et CCAG-T",
  lang: "fr",
  content: `# Les textes
Décret n° 2-22-431 relatif aux marchés publics (en vigueur depuis le 1er septembre 2023)
CCAG-Travaux : décret n° 2-14-394 (2016)
# Les acteurs
Maître d'ouvrage, maître d'œuvre (bureau d'études, architecte), entrepreneur, bureau de contrôle, laboratoire
# Les modes de passation
@mind Passation
Modes
- Appel d'offres
-- ouvert
-- restreint
- Concours
-- conception et réalisation
- Procédure négociée
-- cas limitativement prévus
- Bons de commande
-- petites dépenses plafonnées
@end
# Le déroulement
@flow De l'avis à la réception
- Programme prévisionnel et dossier d'appel d'offres (CPS, RC, bordereau des prix)
- Publication de l'avis
- Ouverture des plis en séance publique
- Évaluation et attribution à l'offre la plus avantageuse
- Approbation et notification du marché
- Ordre de service de commencer les travaux
- Attachements, décomptes, paiements
- Réception provisoire, délai de garantie, réception définitive
@end
# Garanties
Cautionnement provisoire (soumission), cautionnement définitif (exécution), retenue de garantie
! Retenez l'ordre des étapes : c'est souvent une question de QCM.`,
};

export const lessonChantier: LessonDef = {
  title: "Organisation et sécurité de chantier, métré et topographie",
  lang: "fr",
  content: `# Organisation de chantier
Installation (clôture, base vie, stockage), planning (diagramme de Gantt, chemin critique), approvisionnement
Documents : plans d'exécution, journal de chantier, attachements, PV de réunion
# Métré et estimation
@flow Du plan au devis
- Avant-métré : quantités par ouvrage (m³ de béton, m² d'enduit, kg d'acier)
- Bordereau des prix unitaires
- Détail estimatif = quantités × prix
- Récapitulatif et TVA
@end
# Topographie
Nivellement (altitudes, niveau et mire), implantation des ouvrages, levé de plan
Instruments : niveau, théodolite, station totale, GPS (GNSS)
# Sécurité
Équipements de protection individuelle (casque, chaussures, gants, harnais), protection collective (garde-corps, filets), signalisation
Risques principaux : chutes de hauteur, ensevelissement, engins, électricité
! Un sujet de technicien demande souvent un métré simple : entraînez-vous sur une semelle, un poteau et une dalle.`,
};

// ───────────────────────── Biomedical ─────────────────────────

export const lessonBiomed: LessonDef = {
  title: "Génie biomédical : maintenance, imagerie et réglementation",
  lang: "fr",
  content: `# Maintenance des équipements médicaux
@mind Maintenance
Types de maintenance
- Préventive
-- systématique (calendrier)
-- conditionnelle (selon l'état)
- Corrective
-- palliative (dépannage)
-- curative (réparation durable)
- Outils
-- GMAO
-- inventaire et fiche de vie
-- contrôle qualité
@end
Indicateurs : MTBF (temps moyen entre pannes), MTTR (temps moyen de réparation), disponibilité
# Imagerie médicale
Radiologie et scanner : rayons X (rayonnements ionisants, radioprotection)
IRM : champ magnétique et ondes radio, pas de rayons X, contre-indications (pacemakers, objets métalliques)
Échographie : ultrasons, sans rayonnement ionisant
# Sécurité électrique
Classes de protection I et II ; parties appliquées de type B, BF, CF (CF pour un contact direct avec le cœur)
# Réglementation au Maroc
Loi n° 84-12 relative aux dispositifs médicaux ; matériovigilance (signalement des incidents)
Classes de risque des dispositifs : I, IIa, IIb, III
! Pour l'oral : savoir expliquer un plan de maintenance préventive pour un service de réanimation.`,
};

// ───────────────────────── Industrial / quality ─────────────────────────

export const lessonLeanQualite: LessonDef = {
  title: "Génie industriel : Lean, qualité et gestion des stocks",
  lang: "fr",
  content: `# Lean management
5S : trier, ranger, nettoyer, standardiser, maintenir
Juste-à-temps, Kanban, Kaizen (amélioration continue), VSM (cartographie de la chaîne de valeur)
Les 7 gaspillages (muda) : surproduction, attentes, transports, traitements inutiles, stocks, mouvements, défauts
# Qualité
@flow Roue de Deming (PDCA)
- Plan : planifier
- Do : réaliser
- Check : vérifier
- Act : agir, standardiser
@end
Outils : diagramme d'Ishikawa (5M : main-d'œuvre, matière, méthode, milieu, matériel), Pareto (80/20), 5 pourquoi, AMDEC
Normes : ISO 9001 (management de la qualité), ISO 14001 (environnement), ISO 45001 (santé et sécurité)
Au Maroc : IMANOR (Institut marocain de normalisation)
# Gestion des stocks
Quantité économique de Wilson : Q* = √(2 × D × Cc / Cp), avec D la demande annuelle, Cc le coût de passation d'une commande, Cp le coût de possession unitaire annuel
Stock de sécurité, point de commande = consommation pendant le délai + stock de sécurité
Classification ABC : peu d'articles représentent l'essentiel de la valeur
# Indicateurs
TRS (taux de rendement synthétique) = disponibilité × performance × qualité
! Sachez appliquer la formule de Wilson sur un exemple chiffré.`,
};
