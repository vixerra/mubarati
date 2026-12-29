/**
 * Extra lessons and exams added to existing specialties by slug (IT, management, finance).
 * The seed adds each item once: an item whose title already exists in the specialty is skipped.
 */
import type { ExamDef, LessonDef } from "./content";
import { infoJava, infoMeriseUml, infoSystemes, infoWeb, lessonAlgo, lessonCyberMaroc, lessonJava, lessonLinux, lessonMerise, lessonReseauxOsi, lessonUml, lessonWeb } from "./cours-info";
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
const SEC: Pack = { exams: [], lessons: [lessonRedactionAdmin] };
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
  "mae-cons-eco": merge(STATS, MEF_SPE),
  "sante-tech4-mkt": merge(STATS, SEC),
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
  "ind-adm2-metro": MEF_GEN,
};
