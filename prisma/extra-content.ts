/**
 * Extra lessons and exams added to existing specialties by slug (IT, management, finance).
 * The seed adds each item once: an item whose title already exists in the specialty is skipped.
 */
import type { ExamDef, LessonDef } from "./content";
import { infoJava, infoMeriseUml, infoSystemes, infoWeb, lessonAlgo, lessonCyberMaroc, lessonJava, lessonLinux, lessonMerise, lessonReseauxOsi, lessonUml, lessonWeb } from "./cours-info";
import { maeDroitDiplo, maeEcoInternationale, maeOnu, maePolitiqueEtrangere, lessonDroitDiplo, lessonOnu, lessonOrgRegionales, lessonPolitiqueEtrangere, lessonRedactionDiplo, lessonTheoriesRi } from "./cours-mae";
import { eduCompetencesNmou, eduGestionClasse, lessonCompetences, lessonDidaAmazigh, lessonDidaAnglais, lessonDidaArabe, lessonDidaEps, lessonDidaFrancais, lessonDidaHg, lessonDidaInfo, lessonDidaIslam, lessonDidaMaths, lessonDidaPhilo, lessonDidaSciences, lessonGestionClasse, lessonLegislationEdu, lessonMethodeEcritEdu, lessonNmou } from "./cours-edu";
import { gcRdmMarches, lessonAccueilReunion, lessonArchivage, secArchivage, lessonBiomed, lessonBureautique, lessonChantier, lessonClassement, lessonLeanQualite, lessonMarchesPublics, lessonRdm, secBureautique } from "./cours-autres";
import { gesAnalyseFinanciere, gesComptaAnalytique, gesComptaCourante, gesGrh, gesMathsFin, gesStatistiques, lessonAnalyseFinanciere, lessonComptaAnalytique, lessonComptaCourante, lessonGrh, lessonInventaire, lessonMathsFin, lessonRedactionAdmin, lessonStats, lessonSujetsMefGeneral, lessonSujetsMefSpecial } from "./cours-gestion";

type Pack = { exams: ExamDef[]; lessons: LessonDef[] };
const merge = (...packs: Pack[]): Pack => ({ exams: packs.flatMap((p) => p.exams), lessons: packs.flatMap((p) => p.lessons) });

// Building blocks
const DEV: Pack = { exams: [infoMeriseUml, infoJava, infoWeb, infoSystemes], lessons: [lessonMerise, lessonAlgo, lessonJava, lessonWeb, lessonUml, lessonLinux] };
const DEV_TECH: Pack = { exams: [infoMeriseUml, infoSystemes, infoWeb], lessons: [lessonMerise, lessonAlgo, lessonWeb, lessonLinux, lessonReseauxOsi] };
const NET: Pack = { exams: [infoSystemes], lessons: [lessonReseauxOsi, lessonLinux, lessonCyberMaroc] };
const COMPTA: Pack = { exams: [gesComptaCourante, gesAnalyseFinanciere], lessons: [lessonComptaCourante, lessonInventaire, lessonAnalyseFinanciere] };
const GESTION: Pack = { exams: [gesComptaAnalytique, gesMathsFin], lessons: [lessonComptaAnalytique, lessonMathsFin] };
const RH: Pack = { exams: [gesGrh], lessons: [lessonGrh] };
const STATS: Pack = { exams: [gesStatistiques], lessons: [lessonStats] };
const SEC: Pack = { exams: [secBureautique, secArchivage], lessons: [lessonRedactionAdmin, lessonBureautique, lessonClassement, lessonArchivage, lessonAccueilReunion] };
const MAE_RI: Pack = { exams: [maeOnu, maeDroitDiplo, maePolitiqueEtrangere], lessons: [lessonOnu, lessonDroitDiplo, lessonPolitiqueEtrangere, lessonOrgRegionales, lessonTheoriesRi, lessonRedactionDiplo] };
const MAE_ECO: Pack = { exams: [maeEcoInternationale, maePolitiqueEtrangere, maeOnu], lessons: [lessonPolitiqueEtrangere, lessonOrgRegionales, lessonOnu, lessonRedactionDiplo] };
const MAE_DROIT: Pack = { exams: [maeDroitDiplo, maeOnu, maePolitiqueEtrangere], lessons: [lessonDroitDiplo, lessonOnu, lessonPolitiqueEtrangere, lessonOrgRegionales, lessonRedactionDiplo] };
const EDU: Pack = { exams: [eduCompetencesNmou, eduGestionClasse], lessons: [lessonCompetences, lessonNmou, lessonGestionClasse, lessonLegislationEdu, lessonMethodeEcritEdu] };
const dida = (...l: LessonDef[]): Pack => merge(EDU, { exams: [], lessons: l });
const GC: Pack = { exams: [gcRdmMarches], lessons: [lessonRdm, lessonMarchesPublics, lessonChantier] };
const BIOMED: Pack = { exams: [], lessons: [lessonBiomed, lessonLeanQualite, lessonMarchesPublics] };
const INDUS: Pack = { exams: [gesStatistiques], lessons: [lessonLeanQualite, lessonStats] };
const MEF_GEN: Pack = { exams: [], lessons: [lessonSujetsMefGeneral] };
const MEF_SPE: Pack = { exams: [], lessons: [lessonSujetsMefSpecial] };

export const EXTRA_CONTENT: Record<string, Pack> = {
  // Informatique / développement
  "fin-tech3-info": DEV_TECH,
  "fin-ing-info": merge(DEV, { exams: [], lessons: [lessonCyberMaroc] }),
  "int-ing-dev": merge(DEV, { exams: [], lessons: [lessonCyberMaroc] }),
  "jus-greffe-info": merge(DEV_TECH, { exams: [], lessons: [lessonCyberMaroc] }),
  "jus-tech3-info": DEV_TECH,
  "hab-tech3-info": merge(DEV_TECH, NET),
  "hab-ing-si": DEV,
  "sante-tech3-info": DEV_TECH,
  "sante-tech4-gestinfo": merge(DEV_TECH, { exams: [], lessons: [lessonRedactionAdmin] }),
  "sante-ing-si": DEV,
  // Réseaux et sécurité
  "fin-tech3-res": NET,
  "fin-ing-res": NET,
  "fin-ing-secu": NET,
  "int-tech3-res": NET,
  "ind-tech3-res": NET,
  "ind-ing-cyber": NET,
  // Comptabilité, gestion, finance
  "fin-tech3-compta": merge(COMPTA, GESTION, SEC),
  "fin-adm3-eco": merge(COMPTA, GESTION, STATS, MEF_GEN, MEF_SPE),
  "fin-insp": merge(MEF_GEN, MEF_SPE),
  "fin-adm3-finpub": merge({ exams: [gesMathsFin], lessons: [lessonMathsFin] }, MEF_GEN, MEF_SPE),
  "fin-ing-eco": merge(STATS, { exams: [gesMathsFin], lessons: [lessonMathsFin] }, MEF_SPE),
  "fin-ing-data": STATS,
  "hab-ing-sig": STATS,
  "hab-tech3-gestion": merge(COMPTA, GESTION),
  "hab-adm2-compta": merge(COMPTA, GESTION, MEF_GEN),
  "sante-tech4-compta": merge(COMPTA, SEC),
  "sante-tech3-compta": merge(COMPTA, GESTION),
  "ind-adm2-audit": merge(COMPTA, GESTION, MEF_GEN),
  "sante-adm2-gestion": merge(GESTION, { exams: [gesAnalyseFinanciere], lessons: [lessonAnalyseFinanciere] }, RH, MEF_GEN),
  "ind-tech3-com": merge({ exams: [gesComptaCourante], lessons: [lessonComptaCourante] }, { exams: [], lessons: [lessonRedactionAdmin] }),
  "mae-cons-eco": merge(MAE_ECO, STATS, MEF_SPE),
  "sante-tech4-mkt": merge(STATS, SEC),
  // Affaires étrangères
  "mae-cons-ri": MAE_RI,
  "mae-sec-ri": MAE_RI,
  "mae-sec-droit": MAE_DROIT,
  // Éducation nationale
  "edu-prim-bil": dida(lessonDidaMaths, lessonDidaArabe, lessonDidaFrancais, lessonDidaSciences),
  "edu-prim-amz": dida(lessonDidaAmazigh, lessonDidaMaths, lessonDidaArabe, lessonDidaSciences),
  "edu-col-maths": dida(lessonDidaMaths), "edu-lyc-maths": dida(lessonDidaMaths),
  "edu-col-pc": dida(lessonDidaSciences), "edu-lyc-pc": dida(lessonDidaSciences),
  "edu-col-svt": dida(lessonDidaSciences), "edu-lyc-svt": dida(lessonDidaSciences),
  "edu-col-ar": dida(lessonDidaArabe), "edu-lyc-ar": dida(lessonDidaArabe),
  "edu-col-fr": dida(lessonDidaFrancais), "edu-lyc-fr": dida(lessonDidaFrancais),
  "edu-col-en": dida(lessonDidaAnglais), "edu-lyc-en": dida(lessonDidaAnglais),
  "edu-col-hg": dida(lessonDidaHg), "edu-lyc-hg": dida(lessonDidaHg),
  "edu-col-islam": dida(lessonDidaIslam), "edu-lyc-islam": dida(lessonDidaIslam),
  "edu-col-eps": dida(lessonDidaEps), "edu-lyc-eps": dida(lessonDidaEps),
  "edu-lyc-philo": dida(lessonDidaPhilo),
  "edu-lyc-info": dida(lessonDidaInfo, lessonAlgo),
  // Génie civil, travaux publics, topographie
  "fin-ing-gc": GC, "fin-tech3-gc": GC, "fin-tech3-topo": GC, "hab-ing-bat": GC, "hab-tech3-gc": GC,
  "int-tech3-bat": GC, "int-tech1-gc": GC, "int-tech2-gc": GC, "int-ing-gc": GC, "ind-ing-gc": GC, "sante-tech4-tp": GC,
  // Biomédical, industriel, qualité
  "sante-ing-biomed": BIOMED,
  "int-ing-biomed": BIOMED,
  "ind-ing-indus": INDUS,
  "ind-ing-agro": STATS,
  // Ressources humaines
  "ind-adm2-rh": merge(RH, MEF_GEN),
  "sante-adm2-rh": merge(RH, MEF_GEN),
  // Secrétariat
  "fin-tech3-sec": SEC,
  "hab-tech3-sec": SEC,
  "sante-tech3-sec": SEC,
  // Autres administrateurs : sujets réels
  "sante-adm3": MEF_GEN,
  "int-adm2-droit": merge(MEF_GEN, MEF_SPE),
  "ind-adm3-droit": merge(MEF_GEN, MEF_SPE),
  "ind-adm2-droit": merge(MEF_GEN, MEF_SPE),
  "hab-adm2-droit": merge(MEF_GEN, MEF_SPE),
  "jus-greffe-droit": MEF_SPE,
  "ind-adm2-metro": merge(MEF_GEN, INDUS),
};
