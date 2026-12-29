/**
 * Computer science track: revision lessons and question banks for the IT specialties
 * (technicians 3rd/4th grade, state engineers). Original questions on the usual programme of
 * the notices: Merise/UML, operating systems, web, Java, networks, security.
 */
import type { ExamDef, LessonDef } from "./content";

// ───────────────────────── Exams ─────────────────────────

export const infoMeriseUml: ExamDef = {
  title: "Merise, UML et bases de données relationnelles",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "Dans un MCD Merise, une association « Commander » entre CLIENT (0,n) et PRODUIT (0,n) devient au niveau logique :", options: ["Une clé étrangère dans CLIENT", "Une clé étrangère dans PRODUIT", "Une table COMMANDER dont la clé primaire est composée des deux identifiants", "Rien : elle disparaît"], answer: 2, explanation: "Une association n:n (cardinalités maximales n des deux côtés) devient une table ; ses propriétés (quantité...) en deviennent les colonnes." },
    { text: "Une association de cardinalités EMPLOYÉ (1,1) — SERVICE (0,n) « Travailler dans » se traduit par :", options: ["Une table TRAVAILLER", "Une clé étrangère id_service dans la table EMPLOYÉ", "Une clé étrangère id_employe dans SERVICE", "La fusion des deux tables"], answer: 1, explanation: "La clé étrangère migre du côté de la cardinalité maximale 1 (l'employé travaille dans un seul service)." },
    { text: "Une relation est en 2e forme normale si elle est en 1FN et :", options: ["Elle n'a aucune valeur nulle", "Tout attribut non clé dépend de toute la clé, et pas d'une partie seulement", "Elle n'a qu'un seul attribut", "Elle n'a pas de clé étrangère"], answer: 1, explanation: "La 2FN élimine les dépendances partielles ; la 3FN élimine en plus les dépendances transitives entre attributs non clés." },
    { text: "La table COMMANDE(num_cde, date, code_client, nom_client) n'est pas en 3FN parce que :", options: ["date dépend de num_cde", "nom_client dépend de code_client, qui n'est pas la clé (dépendance transitive)", "num_cde est la clé", "Il y a 4 colonnes"], answer: 1, explanation: "Il faut créer CLIENT(code_client, nom_client) et ne garder que code_client comme clé étrangère dans COMMANDE." },
    { text: "Dans Merise, le modèle qui décrit les traitements indépendamment de l'organisation est :", options: ["Le MCD", "Le MCT", "Le MLD", "Le MPD"], answer: 1, explanation: "Niveau conceptuel : MCD (données) et MCT (traitements) ; niveau organisationnel : MOT ; niveau logique : MLD ; physique : MPD." },
    { text: "Les commandes CREATE, ALTER et DROP appartiennent au :", options: ["LMD (manipulation)", "LDD (définition)", "LCD (contrôle)", "Langage de transaction"], answer: 1, explanation: "LMD : SELECT, INSERT, UPDATE, DELETE ; LCD : GRANT, REVOKE ; transactions : COMMIT, ROLLBACK." },
    { text: "Pour filtrer les groupes obtenus par GROUP BY (par exemple les clients ayant plus de 5 commandes), on utilise :", options: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"], answer: 1, explanation: "WHERE filtre les lignes avant le regroupement ; HAVING filtre les groupes après." },
    { text: "Une jointure LEFT JOIN entre CLIENT et COMMANDE renvoie :", options: ["Uniquement les clients ayant au moins une commande", "Tous les clients, avec NULL pour les colonnes de COMMANDE quand ils n'ont pas de commande", "Uniquement les commandes sans client", "Le produit cartésien"], answer: 1, explanation: "INNER JOIN ne garde que les correspondances ; LEFT JOIN garde toutes les lignes de la table de gauche." },
    { text: "La propriété ACID qui garantit qu'une transaction s'exécute entièrement ou pas du tout est :", options: ["L'atomicité", "La cohérence", "L'isolation", "La durabilité"], answer: 0, explanation: "Atomicité, Cohérence, Isolation, Durabilité." },
    { text: "Combien de diagrammes compte UML 2.5 ?", options: ["7", "9", "14", "21"], answer: 2, explanation: "14 diagrammes : 7 de structure (classes, objets, composants, déploiement, paquetages, structure composite, profils) et 7 de comportement (cas d'utilisation, activité, états, séquence, communication, global d'interaction, temps)." },
    { text: "En UML, le losange plein sur une association entre classes représente :", options: ["Une agrégation", "Une composition (la partie n'existe pas sans le tout)", "Un héritage", "Une dépendance"], answer: 1, explanation: "Losange vide : agrégation ; losange plein : composition ; flèche à triangle vide : généralisation (héritage)." },
    { text: "Dans un diagramme de cas d'utilisation, la relation « include » signifie que :", options: ["Le cas inclus est exécuté obligatoirement à chaque exécution du cas de base", "Le cas inclus est optionnel", "Les deux cas sont identiques", "L'acteur hérite du cas"], answer: 0, explanation: "« extend » exprime au contraire un comportement optionnel, déclenché sous condition." },
    { text: "Le diagramme UML qui montre l'ordre chronologique des messages échangés entre objets est :", options: ["Le diagramme de classes", "Le diagramme de séquence", "Le diagramme de déploiement", "Le diagramme de paquetages"], answer: 1, explanation: "Les lignes de vie sont verticales et le temps s'écoule de haut en bas." },
    { text: "Une clé étrangère sert à :", options: ["Accélérer l'affichage", "Garantir l'intégrité référentielle entre deux tables", "Chiffrer les données", "Remplacer la clé primaire"], answer: 1, explanation: "Elle ne peut contenir que des valeurs existant dans la clé primaire référencée (ou NULL si autorisé)." },
    { text: "La requête SELECT COUNT(*) FROM employe WHERE salaire > (SELECT AVG(salaire) FROM employe) renvoie :", options: ["Le salaire moyen", "Le nombre d'employés payés au-dessus de la moyenne", "La liste des employés", "Le salaire maximum"], answer: 1, explanation: "La sous-requête calcule la moyenne, la requête principale compte ceux qui la dépassent." },
    { text: "Un index sur une colonne permet principalement :", options: ["D'accélérer les recherches sur cette colonne", "De supprimer les doublons automatiquement", "De chiffrer la colonne", "D'empêcher les valeurs NULL"], answer: 0, explanation: "Contrepartie : les insertions et mises à jour sont un peu plus lentes et l'index occupe de l'espace." },
  ],
};

export const infoSystemes: ExamDef = {
  title: "Systèmes d'exploitation et administration Linux",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "La commande chmod 755 fichier.sh donne les droits :", options: ["rwxr-xr-x", "rw-r--r--", "rwxrwxrwx", "r-xr-xr-x"], answer: 0, explanation: "7 = rwx (4+2+1) pour le propriétaire, 5 = r-x (4+1) pour le groupe et les autres." },
    { text: "Sous Linux, l'utilisateur root a pour UID :", options: ["0", "1", "100", "1000"], answer: 0, explanation: "Les comptes utilisateurs ordinaires commencent généralement à 1000." },
    { text: "Le fichier qui contient les mots de passe chiffrés (hachés) des utilisateurs est :", options: ["/etc/passwd", "/etc/shadow", "/etc/group", "/etc/hosts"], answer: 1, explanation: "/etc/passwd liste les comptes (lisible par tous) ; /etc/shadow, lisible par root seulement, contient les empreintes." },
    { text: "Quelle commande affiche les processus en cours avec leur consommation en temps réel ?", options: ["ls", "top", "df", "cat"], answer: 1, explanation: "ps donne une photo instantanée ; kill PID envoie un signal à un processus." },
    { text: "La commande df -h affiche :", options: ["L'espace disque utilisé et disponible par système de fichiers", "La liste des utilisateurs connectés", "Les processus", "L'historique des commandes"], answer: 0, explanation: "du -sh dossier donne la taille d'un dossier." },
    { text: "Pour planifier l'exécution automatique d'un script chaque nuit à 2 h, on utilise :", options: ["cron (crontab -e)", "chmod", "grep", "mount"], answer: 0, explanation: "Ligne crontab : 0 2 * * * /chemin/script.sh (minute, heure, jour, mois, jour de semaine)." },
    { text: "La commande grep -i \"erreur\" app.log :", options: ["Supprime les lignes contenant erreur", "Affiche les lignes contenant erreur, sans tenir compte de la casse", "Compte les fichiers", "Renomme le fichier"], answer: 1, explanation: "-i : insensible à la casse ; -r : récursif ; -c : compte les lignes." },
    { text: "Le fichier /etc/fstab sert à :", options: ["Définir les systèmes de fichiers montés au démarrage", "Stocker les mots de passe", "Configurer le pare-feu", "Lister les paquets installés"], answer: 0, explanation: "Chaque ligne : périphérique, point de montage, type, options, dump, ordre de vérification." },
    { text: "Les quatre conditions nécessaires à un interblocage (Coffman) sont :", options: ["Exclusion mutuelle, détention et attente, pas de préemption, attente circulaire", "Pagination, segmentation, swap, cache", "Lecture, écriture, exécution, suppression", "FIFO, LIFO, SJF, RR"], answer: 0, explanation: "Il suffit de casser l'une d'elles pour empêcher l'interblocage." },
    { text: "L'algorithme d'ordonnancement qui attribue à chaque processus un quantum de temps à tour de rôle est :", options: ["FIFO", "SJF", "Round Robin (tourniquet)", "Priorité fixe"], answer: 2, explanation: "Round Robin est équitable et adapté aux systèmes interactifs." },
    { text: "La différence principale entre un processus et un thread est que :", options: ["Les threads d'un même processus partagent la même mémoire", "Un thread a toujours sa propre mémoire", "Un processus ne peut pas contenir de thread", "Un thread est plus lent à créer qu'un processus"], answer: 0, explanation: "Les threads partagent l'espace d'adressage du processus : création rapide, mais synchronisation nécessaire." },
    { text: "La mémoire virtuelle permet :", options: ["D'exécuter des programmes plus grands que la mémoire physique disponible, grâce au disque (pagination)", "D'augmenter la fréquence du processeur", "De remplacer le disque dur", "De chiffrer la RAM"], answer: 0, explanation: "Les pages non utilisées sont placées dans l'espace d'échange (swap)." },
    { text: "Quelle commande permet de se connecter à distance de manière chiffrée à un serveur Linux ?", options: ["telnet", "ssh", "ftp", "ping"], answer: 1, explanation: "SSH utilise le port 22 ; telnet (23) transmet en clair." },
    { text: "Sous Windows Server, le service d'annuaire qui centralise les comptes et les stratégies de groupe est :", options: ["Active Directory", "DHCP", "IIS", "Hyper-V"], answer: 0, explanation: "Les stratégies de groupe (GPO) s'appliquent aux utilisateurs et ordinateurs du domaine." },
    { text: "Le premier processus lancé au démarrage d'un Linux moderne (PID 1) est généralement :", options: ["bash", "systemd", "cron", "sshd"], answer: 1, explanation: "On gère les services avec systemctl start|stop|enable nom_service." },
    { text: "Pour créer une archive compressée de /home/doc, on utilise :", options: ["tar -czvf doc.tar.gz /home/doc", "rm -rf /home/doc", "ls -la /home/doc", "cp /home/doc"], answer: 0, explanation: "c : créer, z : gzip, v : verbeux, f : fichier ; tar -xzvf pour extraire." },
  ],
};

export const infoWeb: ExamDef = {
  title: "Développement web : HTTP, HTML, CSS, JavaScript et PHP",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "Le code de statut HTTP 404 signifie :", options: ["Succès", "Ressource introuvable", "Erreur interne du serveur", "Accès interdit"], answer: 1, explanation: "200 : OK ; 301 : redirection permanente ; 403 : interdit ; 404 : introuvable ; 500 : erreur serveur." },
    { text: "Le port par défaut de HTTPS est :", options: ["80", "443", "8080", "21"], answer: 1, explanation: "HTTP : 80 ; HTTPS (HTTP + TLS) : 443." },
    { text: "Pour envoyer les données d'un formulaire de connexion (mot de passe), la méthode adaptée est :", options: ["GET", "POST", "HEAD", "Peu importe"], answer: 1, explanation: "Avec GET, les données apparaissent dans l'URL, l'historique et les journaux du serveur." },
    { text: "Dans le modèle de boîte CSS, de l'intérieur vers l'extérieur on trouve :", options: ["content, padding, border, margin", "margin, border, padding, content", "content, margin, border, padding", "padding, content, margin, border"], answer: 0, explanation: "box-sizing: border-box inclut padding et border dans la largeur déclarée." },
    { text: "En JavaScript, l'expression 5 === \"5\" vaut :", options: ["true", "false", "undefined", "Une erreur"], answer: 1, explanation: "=== compare aussi le type ; 5 == \"5\" vaut true après conversion." },
    { text: "Le DOM (Document Object Model) est :", options: ["Un langage serveur", "La représentation en arbre d'une page HTML manipulable par JavaScript", "Un format d'image", "Une base de données"], answer: 1, explanation: "Exemple : document.getElementById(\"titre\").textContent = \"Bonjour\"." },
    { text: "Pour se protéger des injections SQL en PHP, il faut :", options: ["Utiliser des requêtes préparées (PDO avec paramètres liés)", "Masquer les erreurs", "Utiliser GET", "Concaténer les variables dans la requête"], answer: 0, explanation: "Les valeurs ne sont jamais interprétées comme du code SQL." },
    { text: "Une faille XSS consiste à :", options: ["Injecter du JavaScript malveillant dans une page vue par d'autres utilisateurs", "Saturer le serveur de requêtes", "Deviner un mot de passe", "Intercepter le Wi-Fi"], answer: 0, explanation: "Parade : échapper les sorties (htmlspecialchars en PHP), politique CSP." },
    { text: "En PHP, la variable superglobale qui permet de conserver des informations d'une page à l'autre pour un utilisateur est :", options: ["$_GET", "$_POST", "$_SESSION", "$_FILES"], answer: 2, explanation: "session_start() doit être appelé avant tout envoi de contenu." },
    { text: "Le patron d'architecture MVC sépare :", options: ["Modèle (données), Vue (affichage), Contrôleur (logique des requêtes)", "Mémoire, Vidéo, Calcul", "Module, Version, Code", "Méthode, Variable, Classe"], answer: 0, explanation: "Utilisé par Laravel, Symfony, Spring MVC, ASP.NET MVC..." },
    { text: "Une API REST est caractérisée notamment par :", options: ["Des échanges sans état, des ressources identifiées par des URL et l'usage des méthodes HTTP", "L'obligation d'utiliser XML", "Une connexion permanente", "L'absence d'URL"], answer: 0, explanation: "GET lire, POST créer, PUT/PATCH modifier, DELETE supprimer ; format courant : JSON." },
    { text: "La balise HTML sémantique pour le contenu principal d'une page est :", options: ["<div>", "<main>", "<span>", "<b>"], answer: 1, explanation: "Autres balises sémantiques : <header>, <nav>, <article>, <section>, <footer>." },
    { text: "Le format JSON représente un objet ainsi :", options: ["{\"nom\": \"Amina\", \"age\": 25}", "<nom>Amina</nom>", "nom=Amina;age=25", "[nom: Amina]"], answer: 0, explanation: "Clés entre guillemets doubles ; valeurs : chaînes, nombres, booléens, null, tableaux, objets." },
    { text: "Un cookie est :", options: ["Un petit fichier stocké par le navigateur et renvoyé au serveur à chaque requête", "Un virus", "Une base de données côté serveur", "Un langage de style"], answer: 0, explanation: "Attributs de sécurité : HttpOnly, Secure, SameSite." },
    { text: "Le rôle du protocole TLS dans HTTPS est :", options: ["Chiffrer et authentifier les échanges entre navigateur et serveur", "Compresser les images", "Résoudre les noms de domaine", "Attribuer les adresses IP"], answer: 0, explanation: "Le certificat du serveur est signé par une autorité de certification." },
    { text: "Le site responsive s'adapte à la taille de l'écran grâce principalement :", options: ["Aux media queries CSS (@media)", "Aux cookies", "Au protocole FTP", "Aux requêtes SQL"], answer: 0, explanation: "Exemple : @media (max-width: 768px) { ... } ; avec des grilles flexbox ou grid." },
  ],
};

export const infoJava: ExamDef = {
  title: "Java et programmation orientée objet",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "Le compilateur Java (javac) produit :", options: ["Du code machine natif", "Du bytecode exécuté par la JVM", "Du code C", "Un fichier HTML"], answer: 1, explanation: "D'où la portabilité : « write once, run anywhere »." },
    { text: "La signature correcte de la méthode principale est :", options: ["public static void main(String[] args)", "void main()", "public main(String args)", "static int main()"], answer: 0, explanation: "Elle est static car appelée sans créer d'objet." },
    { text: "En Java, une classe peut :", options: ["Hériter de plusieurs classes", "Hériter d'une seule classe (extends) et implémenter plusieurs interfaces (implements)", "N'implémenter aucune interface", "Hériter uniquement d'interfaces"], answer: 1, explanation: "L'héritage multiple de classes n'existe pas en Java." },
    { text: "Une classe abstraite :", options: ["Ne peut pas être instanciée directement", "Ne peut pas avoir de constructeur", "Ne peut contenir que des méthodes abstraites", "Est obligatoirement finale"], answer: 0, explanation: "Elle peut contenir des méthodes concrètes ; ses sous-classes concrètes doivent implémenter les méthodes abstraites." },
    { text: "L'encapsulation consiste à :", options: ["Déclarer les attributs private et y accéder par des méthodes (getters/setters)", "Mettre tout le code dans main", "Utiliser uniquement des variables static", "Copier les classes"], answer: 0, explanation: "On protège l'état de l'objet et on contrôle les modifications." },
    { text: "La surcharge (overloading) consiste à :", options: ["Définir plusieurs méthodes de même nom avec des paramètres différents dans la même classe", "Redéfinir une méthode héritée avec la même signature", "Supprimer une méthode", "Rendre une méthode privée"], answer: 0, explanation: "La redéfinition (overriding, @Override) réécrit une méthode héritée avec la même signature : c'est la base du polymorphisme." },
    { text: "Que vaut l'expression int x = 7 / 2; ?", options: ["3.5", "3", "4", "Erreur de compilation"], answer: 1, explanation: "Division entière entre deux int ; 7 % 2 vaut 1 ; 7 / 2.0 vaut 3.5." },
    { text: "Pour comparer le contenu de deux chaînes s1 et s2, on écrit :", options: ["s1 == s2", "s1.equals(s2)", "s1 = s2", "s1.compare(s2) == true"], answer: 1, explanation: "== compare les références (adresses), pas le contenu." },
    { text: "Le mot-clé final appliqué à une variable signifie :", options: ["Sa valeur ne peut plus être modifiée après initialisation", "Elle est supprimée à la fin du programme", "Elle est publique", "Elle est partagée par tous les objets"], answer: 0, explanation: "Une classe final ne peut pas être héritée ; une méthode final ne peut pas être redéfinie." },
    { text: "Un attribut static :", options: ["Est propre à chaque objet", "Est partagé par toutes les instances de la classe", "Ne peut pas être modifié", "Est obligatoirement privé"], answer: 1, explanation: "Exemple : un compteur du nombre d'objets créés." },
    { text: "Quelle collection permet un tableau dynamique dont la taille change automatiquement ?", options: ["int[]", "ArrayList", "String", "final"], answer: 1, explanation: "HashMap : clé-valeur ; HashSet : sans doublons ; LinkedList : liste chaînée." },
    { text: "Le bloc finally d'un try/catch :", options: ["S'exécute uniquement s'il y a une exception", "S'exécute dans tous les cas (exception ou non)", "Ne s'exécute jamais", "Remplace le catch"], answer: 1, explanation: "On y libère les ressources (fichiers, connexions) ; ou on utilise try-with-resources." },
    { text: "La mémoire occupée par les objets qui ne sont plus référencés est libérée par :", options: ["Le programmeur avec free()", "Le ramasse-miettes (garbage collector)", "Le compilateur", "Le système de fichiers"], answer: 1, explanation: "Java n'a pas de free() ni de delete explicite." },
    { text: "Le polymorphisme permet :", options: ["D'appeler la même méthode sur des objets de classes différentes, chacun exécutant sa propre version", "D'avoir plusieurs main", "D'éviter les classes", "De compiler plus vite"], answer: 0, explanation: "Exemple : Forme f = new Cercle(); f.aire(); appelle aire() de Cercle." },
    { text: "Après for (int i = 0; i < 5; i++) { s += i; } avec s = 0 au départ, s vaut :", options: ["10", "15", "5", "4"], answer: 0, explanation: "0 + 1 + 2 + 3 + 4 = 10." },
    { text: "Une exception de type « checked » (comme IOException) :", options: ["Doit être capturée ou déclarée avec throws", "Ne peut jamais se produire", "Est ignorée par le compilateur", "Arrête toujours la JVM"], answer: 0, explanation: "Les RuntimeException (NullPointerException, ArithmeticException...) sont « unchecked »." },
  ],
};

// ───────────────────────── Lessons ─────────────────────────

export const lessonMerise: LessonDef = {
  title: "Merise : du MCD au MLD et normalisation",
  lang: "fr",
  content: `# La démarche Merise
@pyramid Les niveaux de Merise
- Conceptuel : MCD (données) et MCT (traitements) : que veut-on ?
- Organisationnel : MOT et MLD : qui fait quoi, où, quand ?
- Physique : MPD : comment l'implanter dans un SGBD ?
@end
# Le MCD
Entité : objet du domaine (CLIENT, PRODUIT) avec un identifiant souligné
Association : lien entre entités (Commander), peut porter des propriétés (quantité)
Cardinalités : minimum et maximum de participations (0,1 / 1,1 / 0,n / 1,n)
# Règles de passage au MLD
@flow MCD → MLD
- Chaque entité devient une table ; l'identifiant devient clé primaire
- Association (x,1)-(x,n) : la clé du côté n migre comme clé étrangère du côté 1
- Association (x,n)-(x,n) : nouvelle table, clé primaire composée des deux identifiants
- Association (0,1)-(1,1) : clé étrangère du côté (1,1)
@end
# Normalisation
1FN : attributs atomiques, pas de groupes répétitifs
2FN : 1FN + aucun attribut non clé ne dépend d'une partie de la clé
3FN : 2FN + aucune dépendance transitive entre attributs non clés
# SQL en résumé
LDD : CREATE, ALTER, DROP ; LMD : SELECT, INSERT, UPDATE, DELETE ; LCD : GRANT, REVOKE
WHERE filtre les lignes ; GROUP BY regroupe ; HAVING filtre les groupes ; ORDER BY trie
! Sujet classique d'écrit : un énoncé de gestion (bibliothèque, commandes, stages) → MCD → MLD → 3 à 5 requêtes SQL.`,
};

export const lessonUml: LessonDef = {
  title: "UML : les diagrammes à connaître",
  lang: "fr",
  content: `# Les 14 diagrammes d'UML 2.5
@mind UML
Diagrammes UML
- Structure
-- Classes
-- Objets
-- Composants
-- Déploiement
-- Paquetages
- Comportement
-- Cas d'utilisation
-- Activité
-- États-transitions
- Interaction
-- Séquence
-- Communication
@end
# Diagramme de cas d'utilisation
Acteur : rôle externe (agent, citoyen, système)
include : comportement toujours exécuté ; extend : comportement optionnel sous condition
# Diagramme de classes
Classe : nom, attributs (- privé, + public, # protégé), méthodes
Association avec multiplicités : 1, 0..1, *, 1..*
Agrégation : losange vide ; composition : losange plein (la partie meurt avec le tout)
Héritage : flèche à triangle vide vers la classe mère
# Diagramme de séquence
Lignes de vie verticales, messages horizontaux, temps de haut en bas
Fragments : alt (alternative), opt (option), loop (boucle)
# Merise ou UML ?
Merise : méthode française centrée sur les données, très demandée dans les concours de techniciens
UML : langage de modélisation orienté objet, souvent associé au processus unifié
! Piège : la multiplicité UML (1..*) s'écrit à l'opposé de la cardinalité Merise (1,n).`,
};

export const lessonReseauxOsi: LessonDef = {
  title: "Modèles OSI et TCP/IP : couches, protocoles et ports",
  lang: "fr",
  content: `# Le modèle OSI
@pyramid Les 7 couches (de haut en bas)
- 7 Application : HTTP, FTP, SMTP, DNS
- 6 Présentation : chiffrement, compression, encodage
- 5 Session : ouverture et fermeture des dialogues
- 4 Transport : TCP, UDP (segments, ports)
- 3 Réseau : IP, ICMP, routage (paquets) ; routeur
- 2 Liaison : Ethernet, adresses MAC (trames) ; commutateur
- 1 Physique : câbles, fibre, ondes (bits) ; concentrateur
@end
TCP/IP regroupe en 4 couches : accès réseau, Internet, transport, application
# TCP ou UDP
TCP : orienté connexion, fiable, ordonné ; poignée de main SYN, SYN-ACK, ACK
UDP : sans connexion, rapide ; DNS, streaming, VoIP
# Ports à connaître
FTP : 20/21 ; SSH : 22 ; Telnet : 23 ; SMTP : 25 ; DNS : 53
DHCP : 67/68 ; HTTP : 80 ; POP3 : 110 ; IMAP : 143 ; HTTPS : 443 ; RDP : 3389
# Adressage
IPv4 : 32 bits ; IPv6 : 128 bits ; MAC : 48 bits
Plages privées : 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16
Nombre d'hôtes d'un sous-réseau : 2^(32 − préfixe) − 2 (ex. /24 → 254)
@flow Ce qui se passe quand on tape une adresse web
- DHCP a fourni l'IP, le masque, la passerelle et le DNS
- Requête DNS : nom de domaine → adresse IP
- ARP : adresse IP de la passerelle → adresse MAC
- Connexion TCP (3 étapes) puis négociation TLS
- Requête HTTP GET, réponse 200 et affichage
@end
! Les QCM de techniciens réseaux demandent presque toujours : couches OSI, ports, classes d'adresses et calcul de sous-réseaux.`,
};

export const lessonAlgo: LessonDef = {
  title: "Algorithmique : structures de base, tris et recherche",
  lang: "fr",
  content: `# Les briques d'un algorithme
Variables et types : entier, réel, caractère, chaîne, booléen
Conditions : Si … Alors … Sinon … FinSi ; Selon (choix multiple)
Boucles : Pour (nombre connu d'itérations), TantQue (condition au début), Répéter … Jusqu'à (au moins une fois)
Tableaux : accès par indice ; matrices : tableaux à deux dimensions
Fonctions et procédures : paramètres par valeur ou par référence
# Exemple : maximum d'un tableau
max ← T[1] ; Pour i de 2 à n : Si T[i] > max Alors max ← T[i]
# Les tris
@pyramid Du plus lent au plus rapide (cas moyen)
- Tri à bulles, sélection, insertion : O(n²)
- Tri rapide (quicksort) : O(n log n) en moyenne, O(n²) au pire
- Tri fusion : O(n log n) dans tous les cas
@end
# La recherche
Séquentielle : O(n), tableau quelconque
Dichotomique : O(log n), tableau trié ; on compare au milieu et on garde une moitié
# Récursivité
Une fonction qui s'appelle elle-même avec un cas d'arrêt
Factorielle : fact(0) = 1 ; fact(n) = n × fact(n − 1)
@flow Méthode pour réussir un exercice d'algorithmique
- Lire l'énoncé : entrées, sorties, contraintes
- Écrire un petit exemple à la main
- Choisir la structure (boucle, tableau, fonction)
- Écrire l'algorithme, puis le dérouler sur l'exemple
- Vérifier les cas limites : tableau vide, un seul élément, valeurs égales
@end
! Écrivez lisiblement, indentez et déclarez toutes les variables : la forme est notée.`,
};

export const lessonJava: LessonDef = {
  title: "Java et POO : l'essentiel pour le concours",
  lang: "fr",
  content: `# Les 4 piliers de la POO
@mind Programmation orientée objet
POO
- Encapsulation
-- attributs private
-- getters et setters
- Héritage
-- extends : une seule classe mère
-- super() appelle le constructeur parent
- Polymorphisme
-- redéfinition (@Override)
-- surcharge
- Abstraction
-- classes abstraites
-- interfaces (implements, plusieurs possibles)
@end
# Syntaxe à connaître
public static void main(String[] args) : point d'entrée
Types primitifs : int, double, boolean, char, long ; objets : String, Integer...
7 / 2 = 3 (division entière) ; 7 % 2 = 1 ; 7 / 2.0 = 3.5
s1.equals(s2) compare le contenu ; s1 == s2 compare les références
final : constante ; static : partagé par la classe ; this : objet courant
# Collections et exceptions
ArrayList (liste dynamique), HashMap (clé-valeur), HashSet (sans doublon)
try / catch / finally ; checked (IOException) ou unchecked (RuntimeException)
# Exemple
class Compte { private double solde; public void deposer(double m) { if (m > 0) solde += m; } public double getSolde() { return solde; } }
! À l'écrit, on demande souvent d'écrire une classe avec constructeur, getters, toString() et une méthode métier.`,
};

export const lessonLinux: LessonDef = {
  title: "Linux et systèmes d'exploitation : aide-mémoire",
  lang: "fr",
  content: `# Commandes essentielles
Navigation : pwd, ls -la, cd, mkdir, rmdir
Fichiers : cp, mv, rm, cat, less, head, tail -f, touch
Recherche : find / -name "*.conf" ; grep -ri "motif" dossier
Processus : ps aux, top, kill PID, systemctl status service
Disques : df -h, du -sh, mount, /etc/fstab
Réseau : ip a, ping, ss -tulpn, ssh user@hôte, scp
Archives : tar -czvf archive.tar.gz dossier ; tar -xzvf archive.tar.gz
Paquets : apt install (Debian/Ubuntu), dnf install (Red Hat)
# Droits
@flow Lire rwxr-x---
- Propriétaire : rwx = 4+2+1 = 7
- Groupe : r-x = 4+1 = 5
- Autres : --- = 0
- Soit chmod 750 ; chown user:groupe fichier change le propriétaire
@end
# Fichiers système
/etc/passwd (comptes), /etc/shadow (empreintes des mots de passe), /etc/group, /etc/hosts, /var/log (journaux)
crontab : minute heure jour mois jour_semaine commande
# Notions de système d'exploitation
Processus vs thread : les threads partagent la mémoire du processus
Ordonnancement : FIFO, SJF, priorité, Round Robin
Interblocage : exclusion mutuelle, détention et attente, pas de préemption, attente circulaire
Mémoire virtuelle : pagination et espace d'échange (swap)
! root (UID 0) a tous les droits : on travaille avec un compte normal et sudo.`,
};

export const lessonWeb: LessonDef = {
  title: "Développement web : de la requête HTTP à la base de données",
  lang: "fr",
  content: `# Architecture
@flow Une page dynamique
- Le navigateur envoie une requête HTTP (GET ou POST)
- Le serveur web (Apache, Nginx) transmet au langage serveur (PHP, Java, Node.js)
- Le code interroge la base de données (MySQL, PostgreSQL) en SQL
- Le serveur renvoie du HTML ou du JSON avec un code de statut
- Le navigateur affiche la page (HTML + CSS) et exécute le JavaScript
@end
# HTTP
Méthodes : GET (lire), POST (créer), PUT/PATCH (modifier), DELETE (supprimer)
Codes : 200 OK, 201 créé, 301 redirection, 400 requête invalide, 401 non authentifié, 403 interdit, 404 introuvable, 500 erreur serveur
Ports : 80 (HTTP), 443 (HTTPS = HTTP + TLS)
# Front-end
HTML sémantique : header, nav, main, article, section, footer
CSS : modèle de boîte (content, padding, border, margin), flexbox, grid, media queries
JavaScript : === (égalité stricte), DOM, événements, fetch() pour appeler une API
# Back-end PHP
$_GET, $_POST, $_SESSION, $_COOKIE ; session_start()
PDO avec requêtes préparées ; password_hash() pour les mots de passe
# Sécurité (OWASP)
Injection SQL → requêtes préparées
XSS → échapper les sorties (htmlspecialchars), CSP
CSRF → jeton dans les formulaires
! MVC : Modèle (données), Vue (affichage), Contrôleur (traitement de la requête).`,
};

export const lessonCyberMaroc: LessonDef = {
  title: "Cybersécurité : notions et cadre marocain",
  lang: "fr",
  content: `# Les objectifs de la sécurité
@mind Sécurité de l'information
Sécurité
- Confidentialité
-- chiffrement
-- contrôle d'accès
- Intégrité
-- hachage (SHA-256)
-- signature
- Disponibilité
-- sauvegardes
-- redondance, PRA
- Traçabilité
-- journaux
@end
# Cryptographie
Symétrique : une seule clé partagée (AES) ; rapide
Asymétrique : clé publique et clé privée (RSA, ECC) ; échange de clés et signature
Hachage : empreinte à sens unique ; vérifie l'intégrité, stocke les mots de passe (avec sel)
Certificat : lie une clé publique à une identité, signé par une autorité
# Menaces
Hameçonnage (phishing), rançongiciel, DDoS, injection SQL, XSS, homme du milieu, ingénierie sociale
# Défenses
Pare-feu, IDS/IPS, VPN, authentification multifacteur, mises à jour, moindre privilège, sauvegardes 3-2-1
# Cadre marocain
Loi 05.20 relative à la cybersécurité (2020)
DGSSI : Direction générale de la sécurité des systèmes d'information ; maCERT : centre de réponse aux incidents
Loi 09.08 : protection des données personnelles ; autorité de contrôle : CNDP
Loi 43.20 : services de confiance pour les transactions électroniques (signature électronique)
! Une question d'oral fréquente : « Que faites-vous si un poste de l'administration est infecté par un rançongiciel ? » Isoler, prévenir, ne pas payer, restaurer, analyser.`,
};
