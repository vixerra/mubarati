/**
 * Ministry of the Interior · Ingénieurs d'État 1er grade · Génie biomédical (notice of 2026:
 * written test = general subject or QCM on the post, the ministry's remit or the specialty).
 * No past paper is published: original questions on the usual programme of the field.
 */
import type { ExamDef, LessonDef } from "./content";

export const intBiomedInstrum: ExamDef = {
  title: "Instrumentation biomédicale et mesures physiologiques",
  lang: "fr",
  durationMin: 20,
  questions: [
    { text: "Un électrocardiogramme (ECG) standard comporte :", options: ["3 dérivations", "6 dérivations", "12 dérivations", "16 dérivations"], answer: 2, explanation: "3 bipolaires (DI, DII, DIII), 3 unipolaires augmentées (aVR, aVL, aVF) et 6 précordiales (V1 à V6)." },
    { text: "L'amplitude typique du signal ECG recueilli à la surface de la peau est de l'ordre de :", options: ["1 µV", "1 mV", "1 V", "10 V"], answer: 1, explanation: "Environ 0,5 à 4 mV : d'où le besoin d'une amplification importante et d'un bon rejet du bruit." },
    { text: "L'amplitude d'un signal EEG est de l'ordre de :", options: ["10 à 100 µV", "1 à 5 mV", "0,1 à 1 V", "5 à 10 V"], answer: 0, explanation: "L'EEG est environ 10 à 100 fois plus faible que l'ECG, donc très sensible aux artefacts." },
    { text: "Le parasite le plus fréquent sur un tracé ECG au Maroc est dû au secteur, à la fréquence de :", options: ["16 Hz", "50 Hz", "60 Hz", "400 Hz"], answer: 1, explanation: "Le réseau marocain est à 50 Hz ; on utilise un filtre réjecteur (notch) à 50 Hz et un amplificateur à fort taux de réjection du mode commun." },
    { text: "La qualité essentielle d'un amplificateur d'instrumentation biomédical est :", options: ["une faible impédance d'entrée", "un taux de réjection du mode commun (CMRR) élevé", "un gain unitaire", "une bande passante de plusieurs MHz"], answer: 1, explanation: "Le CMRR élevé élimine les tensions communes aux deux électrodes (parasites secteur) tout en amplifiant la différence utile. L'impédance d'entrée doit être élevée." },
    { text: "D'après le théorème de Shannon, un signal dont la fréquence maximale utile est 150 Hz doit être échantillonné à au moins :", options: ["75 Hz", "150 Hz", "300 Hz", "1 500 Hz"], answer: 2, explanation: "fe ≥ 2 × fmax. En pratique on échantillonne plus vite et on place un filtre passe-bas anti-repliement avant le convertisseur." },
    { text: "Le filtre placé avant le convertisseur analogique-numérique pour éviter le repliement de spectre est un filtre :", options: ["passe-haut", "passe-bas", "coupe-bande à 50 Hz", "passe-tout"], answer: 1, explanation: "Le filtre anti-repliement supprime les composantes au-delà de fe/2." },
    { text: "Un rapport signal/bruit de 100 en amplitude correspond à :", options: ["20 dB", "40 dB", "100 dB", "200 dB"], answer: 1, explanation: "En amplitude : 20 × log10(100) = 40 dB." },
    { text: "L'oxymètre de pouls (SpO₂) repose sur :", options: ["la mesure de la pression partielle d'oxygène par électrode", "l'absorption différentielle de deux longueurs d'onde, rouge et infrarouge, par l'hémoglobine oxygénée et réduite", "la conductivité électrique du sang", "l'effet Doppler"], answer: 1, explanation: "Typiquement 660 nm (rouge) et 940 nm (infrarouge), sur la composante pulsatile du signal." },
    { text: "La plupart des tensiomètres automatiques (pression non invasive) utilisent la méthode :", options: ["auscultatoire de Korotkoff", "oscillométrique", "par cathéter artériel", "par ultrasons Doppler"], answer: 1, explanation: "Le brassard analyse les oscillations de pression ; la pression moyenne correspond à l'amplitude maximale des oscillations." },
    { text: "Pour une mesure de pression invasive, le zéro du capteur doit être fait au niveau :", options: ["du poignet", "de l'oreillette droite (axe phlébostatique)", "du front", "du sol"], answer: 1, explanation: "Environ au 4e espace intercostal, sur la ligne axillaire moyenne. Un capteur mal positionné fausse la mesure (environ 0,74 mmHg par cm)." },
    { text: "Les électrodes ECG à usage unique sont le plus souvent en :", options: ["cuivre nu", "argent / chlorure d'argent (Ag/AgCl)", "aluminium", "platine"], answer: 1, explanation: "Électrodes quasi non polarisables, au potentiel stable et au faible bruit." },
    { text: "Selon la norme IEC 60601-1, une partie appliquée de type CF est destinée :", options: ["aux appareils sans contact avec le patient", "aux applications cardiaques directes, avec la protection la plus élevée contre les chocs", "uniquement aux appareils sur batterie", "aux appareils de laboratoire"], answer: 1, explanation: "Les types sont B, BF et CF ; CF (Cardiac Floating) est le plus exigeant." },
    { text: "En condition normale, le courant de fuite patient admissible pour une partie appliquée de type CF est de :", options: ["10 µA", "100 µA", "500 µA", "5 mA"], answer: 0, explanation: "10 µA en condition normale, 50 µA en condition de premier défaut : un courant appliqué directement au cœur peut provoquer une fibrillation (microchoc)." },
    { text: "Un bistouri électrique travaille à haute fréquence (plusieurs centaines de kHz) afin :", options: ["de réduire le prix de l'appareil", "d'éviter la stimulation des nerfs et des muscles", "d'augmenter le saignement", "de se synchroniser avec le secteur"], answer: 1, explanation: "Au-delà d'environ 100 kHz, le courant ne stimule plus les tissus excitables ; il produit l'effet thermique de coupe ou de coagulation." },
    { text: "En électrochirurgie monopolaire, une plaque neutre mal collée peut provoquer :", options: ["une panne du secteur", "une brûlure du patient à l'endroit de la plaque", "une coupe plus nette", "un arrêt du respirateur"], answer: 1, explanation: "La densité de courant augmente si la surface de contact diminue. Les générateurs modernes surveillent le contact (système à plaque double)." },
    { text: "L'énergie délivrée par un défibrillateur s'exprime en :", options: ["watts", "joules", "volts", "ampères"], answer: 1, explanation: "Les défibrillateurs biphasiques modernes délivrent typiquement 120 à 200 J chez l'adulte." },
    { text: "Sur un pousse-seringue, l'alarme d'occlusion signale :", options: ["une batterie déchargée", "une montée anormale de pression dans la ligne de perfusion", "une seringue vide", "une coupure du secteur"], answer: 1, explanation: "Ligne clampée, cathéter bouché... la pompe détecte la surpression et arrête la perfusion." },
  ],
};

export const intBiomedImagerie: ExamDef = {
  title: "Imagerie médicale et radioprotection",
  lang: "fr",
  durationMin: 18,
  questions: [
    { text: "Le scanner (tomodensitométrie) produit des images à partir :", options: ["d'ultrasons", "de rayons X", "d'un champ magnétique", "de rayons gamma émis par le patient"], answer: 1, explanation: "Un tube à rayons X tourne autour du patient ; les coupes sont reconstruites par calcul." },
    { text: "L'IRM exploite :", options: ["les rayons X", "un champ magnétique intense et des ondes radiofréquence agissant sur les protons de l'hydrogène", "les ultrasons", "un traceur radioactif"], answer: 1, explanation: "Pas de rayonnement ionisant : c'est la résonance magnétique nucléaire des noyaux d'hydrogène." },
    { text: "Les IRM cliniques courantes fonctionnent à :", options: ["0,01 T", "1,5 T ou 3 T", "30 T", "300 T"], answer: 1, explanation: "Le champ terrestre est d'environ 50 µT : 1,5 T est donc environ 30 000 fois plus intense." },
    { text: "Le « quench » d'une IRM supraconductrice correspond à :", options: ["une mise à jour du logiciel", "l'évaporation brutale de l'hélium liquide et la perte du champ magnétique", "le refroidissement normal de l'aimant", "une coupure de la radiofréquence"], answer: 1, explanation: "Il est déclenché en urgence (personne bloquée par un objet ferromagnétique) ; l'hélium doit être évacué par un conduit dédié." },
    { text: "Une contre-indication classique à l'IRM est :", options: ["un plombage dentaire en céramique", "un stimulateur cardiaque non compatible IRM", "le port de lunettes", "une grossesse à terme dans tous les cas"], answer: 1, explanation: "Ainsi que certains corps étrangers ferromagnétiques (éclats métalliques intraoculaires, clips anciens)." },
    { text: "En échographie, augmenter la fréquence de la sonde :", options: ["augmente la profondeur explorée", "améliore la résolution mais diminue la pénétration", "n'a aucun effet", "rend l'examen irradiant"], answer: 1, explanation: "Sondes hautes fréquences (7 à 15 MHz) pour les structures superficielles ; basses fréquences (2 à 5 MHz) pour l'abdomen." },
    { text: "L'effet Doppler en échographie sert surtout à :", options: ["mesurer la densité osseuse", "mesurer la vitesse et le sens des flux sanguins", "colorer les tissus", "mesurer la température"], answer: 1, explanation: "Le décalage de fréquence entre onde émise et onde réfléchie dépend de la vitesse des globules rouges." },
    { text: "Dans un tube à rayons X, les électrons sont émis par :", options: ["l'anode", "la cathode (filament chauffé)", "le collimateur", "le détecteur"], answer: 1, explanation: "Ils sont accélérés par la haute tension (kV) et freinés sur l'anode (cible souvent en tungstène), où naissent les rayons X." },
    { text: "En radiologie, la tension du tube (kV) agit principalement sur :", options: ["la quantité de photons", "l'énergie des photons, donc leur pénétration", "la durée de l'examen uniquement", "la couleur de l'image"], answer: 1, explanation: "Les mAs règlent la quantité de photons ; les kV leur énergie (qualité du faisceau)." },
    { text: "L'unité de la dose efficace est :", options: ["le gray (Gy)", "le sievert (Sv)", "le becquerel (Bq)", "le tesla (T)"], answer: 1, explanation: "Le gray mesure la dose absorbée, le becquerel l'activité d'une source." },
    { text: "Les trois principes de la radioprotection sont :", options: ["vitesse, précision, coût", "justification, optimisation, limitation des doses", "prévention, détection, réparation", "temps, argent, qualité"], answer: 1, explanation: "L'optimisation est souvent résumée par ALARA : aussi bas que raisonnablement possible." },
    { text: "Si l'on double la distance à une source ponctuelle de rayonnement, le débit de dose est :", options: ["divisé par 2", "divisé par 4", "inchangé", "multiplié par 2"], answer: 1, explanation: "Loi de l'inverse du carré de la distance : avec le temps et l'écran, la distance est l'un des trois moyens de protection." },
    { text: "Au Maroc, l'autorité de contrôle de la sûreté nucléaire et de la radioprotection est :", options: ["l'ONEE", "l'AMSSNuR (Agence marocaine de sûreté et de sécurité nucléaires et radiologiques)", "la CNSS", "l'ANRT"], answer: 1, explanation: "Créée par la loi n° 142-12 ; elle délivre les autorisations des installations utilisant des rayonnements ionisants." },
    { text: "Le traceur le plus utilisé en scintigraphie conventionnelle est :", options: ["l'iode 131", "le technétium 99m", "le fluor 18", "le cobalt 60"], answer: 1, explanation: "Émetteur gamma de demi-vie d'environ 6 heures. Le fluor 18 (FDG) sert en TEP." },
    { text: "Le standard international d'échange et de stockage des images médicales est :", options: ["JPEG", "DICOM", "MP4", "HL7 v2 seulement"], answer: 1, explanation: "Les images DICOM sont archivées et diffusées par le PACS ; HL7 sert surtout aux échanges de données administratives et cliniques." },
    { text: "Le personnel exposé aux rayonnements ionisants doit porter :", options: ["un oxymètre", "un dosimètre individuel", "un casque antibruit", "un badge RFID seulement"], answer: 1, explanation: "Il mesure la dose reçue sur une période ; les résultats font l'objet d'un suivi médical." },
  ],
};

export const intBiomedMaint: ExamDef = {
  title: "Maintenance biomédicale, normes et gestion des équipements",
  lang: "fr",
  durationMin: 18,
  questions: [
    { text: "La maintenance préventive :", options: ["intervient après la panne", "est réalisée selon un calendrier ou un état, avant la défaillance, pour la prévenir", "consiste à remplacer l'appareil", "est interdite pour les équipements médicaux"], answer: 1, explanation: "La maintenance corrective intervient après défaillance ; la préventive peut être systématique (calendrier) ou conditionnelle (selon l'état)." },
    { text: "Le MTBF désigne :", options: ["le temps moyen de réparation", "le temps moyen de bon fonctionnement entre deux défaillances", "le coût moyen d'une panne", "la durée de garantie"], answer: 1, explanation: "Mean Time Between Failures : indicateur de fiabilité." },
    { text: "Le MTTR désigne :", options: ["le temps moyen de réparation", "le taux de rentabilité", "le temps entre deux maintenances préventives", "la durée de vie totale"], answer: 0, explanation: "Mean Time To Repair : indicateur de maintenabilité." },
    { text: "Un appareil a un MTBF de 950 h et un MTTR de 50 h. Sa disponibilité est de :", options: ["90 %", "95 %", "97,5 %", "99 %"], answer: 1, explanation: "D = MTBF / (MTBF + MTTR) = 950 / 1 000 = 95 %." },
    { text: "Une GMAO est :", options: ["un appareil de mesure", "un logiciel de gestion de la maintenance : inventaire, interventions, historique, pièces, indicateurs", "un type de contrat de maintenance", "une norme de sécurité électrique"], answer: 1, explanation: "Gestion de la maintenance assistée par ordinateur ; base de la traçabilité du parc." },
    { text: "La norme ISO 13485 concerne :", options: ["la sécurité électrique", "le système de management de la qualité des dispositifs médicaux", "la radioprotection", "la gestion de l'énergie"], answer: 1, explanation: "Elle s'applique aux fabricants et aux organismes intervenant dans le cycle de vie des dispositifs médicaux." },
    { text: "La norme ISO 14971 traite :", options: ["de la gestion des risques des dispositifs médicaux", "de la stérilisation", "des gaz médicaux", "de l'archivage des images"], answer: 0, explanation: "Identification des dangers, estimation et maîtrise des risques sur tout le cycle de vie." },
    { text: "Les essais de sécurité électrique périodiques et après réparation des appareils électromédicaux suivent la norme :", options: ["IEC 62353", "ISO 9001", "ISO 15189", "IEC 61850"], answer: 0, explanation: "L'IEC 60601-1 fixe les exigences de conception ; l'IEC 62353 les essais en service." },
    { text: "Au Maroc, les dispositifs médicaux sont régis par :", options: ["la loi n° 84-12", "la loi n° 65-00", "la loi n° 12-90", "la loi n° 31-08"], answer: 0, explanation: "Loi n° 84-12 relative aux dispositifs médicaux (2013). La loi 65-00 porte sur l'assurance maladie obligatoire." },
    { text: "La matériovigilance a pour objet :", options: ["le contrôle des prix", "la surveillance et le signalement des incidents ou risques d'incidents liés aux dispositifs médicaux", "l'inventaire des bâtiments", "la formation des infirmiers"], answer: 1, explanation: "Tout incident grave doit être signalé à l'autorité compétente afin de prendre les mesures correctives." },
    { text: "Selon la classification européenne, les dispositifs médicaux au risque le plus élevé sont de classe :", options: ["I", "IIa", "IIb", "III"], answer: 3, explanation: "Exemples de classe III : valves cardiaques, implants actifs. La classification marocaine s'inspire de ce modèle." },
    { text: "La stérilisation à la vapeur des dispositifs réutilisables se fait couramment à :", options: ["60 °C", "100 °C", "134 °C", "250 °C"], answer: 2, explanation: "Autoclave à vapeur d'eau saturée : 134 °C pendant au moins 18 minutes dans le cycle dit « prion »." },
    { text: "L'AMDEC est une méthode :", options: ["d'achat groupé", "d'analyse des modes de défaillance, de leurs effets et de leur criticité", "de calcul de l'amortissement", "de nettoyage"], answer: 1, explanation: "Criticité = fréquence × gravité × détectabilité : elle aide à prioriser les actions de maintenance." },
    { text: "Dans un marché public d'acquisition d'équipements, les spécifications techniques figurent dans :", options: ["le CPS (cahier des prescriptions spéciales)", "le bulletin de paie", "le procès-verbal d'ouverture des plis", "le registre d'inventaire"], answer: 0, explanation: "Le CPS fixe les clauses propres au marché : caractéristiques techniques, réception, garantie, formation, maintenance." },
    { text: "La réception d'un équipement biomédical comprend notamment :", options: ["uniquement la signature de la facture", "la vérification de la conformité au CPS, les essais de fonctionnement et la formation des utilisateurs", "le paiement anticipé", "la mise au rebut de l'ancien appareil"], answer: 1, explanation: "Réception provisoire après installation et essais, puis réception définitive à la fin du délai de garantie." },
    { text: "Le coût global de possession (TCO) d'un équipement comprend :", options: ["seulement le prix d'achat", "l'achat, l'installation, les consommables, la maintenance, la formation et la fin de vie", "seulement la maintenance", "le salaire de l'ingénieur"], answer: 1, explanation: "Sur 10 ans, la maintenance et les consommables peuvent dépasser le prix d'achat : critère clé pour comparer les offres." },
  ],
};

export const intAttributions: ExamDef = {
  title: "اختصاصات وزارة الداخلية والتنظيم الترابي",
  lang: "ar",
  durationMin: 15,
  common: true,
  questions: [
    { text: "يمثل الولاة والعمال السلطة المركزية في الجماعات الترابية حسب الفصل:", options: ["135 من الدستور", "145 من الدستور", "89 من الدستور", "42 من الدستور"], answer: 1, explanation: "يعملون باسم الحكومة على تأمين تطبيق القانون، ويمارسون المراقبة الإدارية، ويساعدون رؤساء الجماعات الترابية." },
    { text: "الجماعات الترابية للمملكة هي:", options: ["الجهات والعمالات والأقاليم والجماعات", "الولايات والقيادات", "الجهات فقط", "الباشويات والملحقات الإدارية"], answer: 0, explanation: "الفصل 135 من الدستور، وهي أشخاص اعتبارية خاضعة للقانون العام تسير شؤونها بكيفية ديمقراطية." },
    { text: "القانون التنظيمي المتعلق بالجهات هو:", options: ["111.14", "112.14", "113.14", "130.13"], answer: 0, explanation: "112.14 للعمالات والأقاليم، و113.14 للجماعات، و130.13 لقانون المالية." },
    { text: "عدد جهات المملكة حسب التقسيم الجهوي لسنة 2015:", options: ["10", "12", "16", "18"], answer: 1, explanation: "انتقل العدد من 16 إلى 12 جهة." },
    { text: "تنتخب مجالس الجهات والجماعات:", options: ["بالتعيين من طرف الوزير", "بالاقتراع العام المباشر", "من طرف البرلمان", "من طرف الولاة"], answer: 1, explanation: "الفصل 135 من الدستور." },
    { text: "مبدأ التدبير الحر للجماعات الترابية منصوص عليه في الفصل:", options: ["136", "145", "1", "71"], answer: 0, explanation: "يرتكز التنظيم الجهوي والترابي على مبادئ التدبير الحر والتعاون والتضامن." },
    { text: "أعطى جلالة الملك انطلاقة المبادرة الوطنية للتنمية البشرية يوم:", options: ["18 ماي 2005", "30 يوليوز 1999", "9 مارس 2011", "1 يناير 2008"], answer: 0, explanation: "تشرف على تنسيقها وزارة الداخلية، وانطلقت مرحلتها الثالثة سنة 2019." },
    { text: "المديرية العامة للوقاية المدنية تابعة لـ:", options: ["وزارة الصحة", "وزارة الداخلية", "إدارة الدفاع الوطني", "وزارة التجهيز"], answer: 1, explanation: "تتولى الإسعاف ومكافحة الحرائق وتدبير الكوارث، وتجهيزاتها تشمل سيارات الإسعاف والمعدات الطبية الاستعجالية." },
    { text: "المراقبة الإدارية على شرعية مقررات مجالس الجماعات الترابية يمارسها:", options: ["البرلمان", "الولاة والعمال، مع اختصاص القضاء الإداري بالبت في المنازعات", "المجلس الأعلى للحسابات وحده", "رئيس الحكومة مباشرة"], answer: 1, explanation: "لم تعد هناك وصاية بالمعنى القديم: يحيل العامل المقررات غير الشرعية على المحكمة الإدارية." },
    { text: "المؤسسة العمومية المتخصصة في تمويل مشاريع الجماعات الترابية هي:", options: ["صندوق التجهيز الجماعي (FEC)", "صندوق الإيداع والتدبير وحده", "بنك المغرب", "الصندوق الوطني للضمان الاجتماعي"], answer: 0, explanation: "مؤسسة بنكية عمومية تحت وصاية وزارة الداخلية." },
    { text: "يتولى القائد:", options: ["رئاسة المجلس الجماعي", "تمثيل السلطة المحلية على رأس القيادة", "رئاسة المحكمة الابتدائية", "تسيير مستشفى إقليمي"], answer: 1, explanation: "رجال السلطة: الولاة، العمال، الباشوات، القياد، الخلفاء." },
    { text: "تتولى المفتشية العامة للإدارة الترابية:", options: ["تحصيل الضرائب", "تفتيش ومراقبة مصالح الوزارة والجماعات الترابية والقيام بالأبحاث الإدارية", "تنظيم المباريات الرياضية", "منح رخص السياقة"], answer: 1, explanation: "تابعة مباشرة لوزير الداخلية." },
    { text: "تشرف وزارة الداخلية على التنظيم المادي للانتخابات:", options: ["الجماعية والجهوية والتشريعية", "الجامعية فقط", "المهنية للأطباء فقط", "لا تشرف على أي انتخابات"], answer: 0, explanation: "تعد اللوائح الانتخابية وتنظم العمليات بتنسيق مع السلطات القضائية." },
    { text: "مهندس الدولة الموظف بوزارة الداخلية في تخصص الهندسة البيوطبية يمكن أن يساهم أساسا في:", options: ["إصدار الأحكام القضائية", "دراسة وتتبع صفقات اقتناء التجهيزات الطبية وصيانتها، خاصة لفائدة الوقاية المدنية والبرامج الترابية", "تحصيل الرسوم الجمركية", "تسيير البنوك"], answer: 1, explanation: "من مهامه إعداد دفاتر التحملات التقنية، والاستلام، والصيانة، وتتبع الحظيرة." },
  ],
};

export const lessonIntBiomed: LessonDef = {
  title: "Génie biomédical : l'essentiel pour le concours",
  lang: "fr",
  content: `# Le cycle de vie d'un équipement
@flow Du besoin à la réforme
- Expression du besoin : service utilisateur, plan d'équipement
- Achat public : CPS, appel d'offres, jugement des offres (technique + TCO)
- Réception : conformité au CPS, essais, formation, réception provisoire puis définitive
- Exploitation : inventaire et GMAO, maintenance préventive et corrective, contrôles de sécurité
- Réforme : obsolescence, coût de maintenance trop élevé, sécurité ; mise au rebut tracée
@end
# Indicateurs de maintenance
MTBF : temps moyen de bon fonctionnement entre deux pannes (fiabilité)
MTTR : temps moyen de réparation (maintenabilité)
Disponibilité : MTBF / (MTBF + MTTR)
AMDEC : criticité = fréquence × gravité × détectabilité
! Calcul fréquent au QCM : MTBF 950 h et MTTR 50 h donnent une disponibilité de 95 %.
# Normes et textes à connaître
@mind Les références clés
Génie biomédical
- Sécurité électrique : IEC 60601-1 (conception), IEC 62353 (essais en service)
- Qualité : ISO 13485 (dispositifs médicaux)
- Risques : ISO 14971
- Maroc : loi 84-12 sur les dispositifs médicaux ; AMSSNuR (loi 142-12) pour les rayonnements
@end
Parties appliquées : B, BF, CF ; CF est réservé au contact cardiaque direct
Courant de fuite patient CF : 10 µA en condition normale, 50 µA au premier défaut
# Imagerie et radioprotection
Scanner et radiologie : rayons X (kV = énergie, mAs = quantité)
IRM : champ magnétique 1,5 T ou 3 T et radiofréquence, sans rayonnement ionisant
Échographie : ultrasons ; haute fréquence = meilleure résolution, moins de profondeur
Gray = dose absorbée ; sievert = dose efficace ; becquerel = activité
Principes : justification, optimisation (ALARA), limitation ; protection : temps, distance, écran
! Piège classique : doubler la distance divise la dose par 4, pas par 2.
# Signal et instrumentation
ECG : 12 dérivations, environ 1 mV ; EEG : 10 à 100 µV
Amplificateur d'instrumentation : impédance d'entrée élevée et CMRR élevé
Shannon : fe ≥ 2 fmax, avec filtre passe-bas anti-repliement
Parasite secteur au Maroc : 50 Hz
# À l'oral
! Préparez une réponse sur le rôle d'un ingénieur biomédical à l'Intérieur : équipements de la Protection civile, programmes territoriaux (INDH), cahiers des charges, réception et suivi du parc.`,
};
