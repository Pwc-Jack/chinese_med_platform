// ============================================================
// 各「文件式步驟」的內容模板（每條 Pipeline 會各自深拷貝一份可編輯副本）
//   適應症（indication）    ← 七白散反向適應症探索真實產出（Step 0–6）
//   化合物（compound）      ← AD 正向化合物探索（手寫示範素材，見 compoundDocs.js 檔頭）
//   致病機轉（pathogenesis）← AD pathogenesis batch 真實產出
//   作用機轉（moa）        ← 中藥六味藥 MoA 真實產出
// ============================================================
import { INDICATION_DOC_TEMPLATE } from './indicationDocs.js';
import { COMPOUND_DOC_TEMPLATE } from './compoundDocs.js';
import { PATHOGENESIS_DOC_TEMPLATE } from './pathogenesisDocs.js';
import { CHINESE_MOA_DOC_TEMPLATE } from './chineseMoaDocs.js';
import { WETLAB_PROPOSAL_TEMPLATE, RWD_TEMPLATE, CLINICAL_TEMPLATE } from './proposalDocs.js';

const clone = (o) => JSON.parse(JSON.stringify(o));

export const DOC_TEMPLATES = {
  moa: CHINESE_MOA_DOC_TEMPLATE, // 作用機轉：中藥六味藥 MoA
  indication: INDICATION_DOC_TEMPLATE, // 適應症探索：七白散反向（化合物 → 適應症）
  compound: COMPOUND_DOC_TEMPLATE, // 化合物探索：AD 正向（適應症 → 化合物）
  pathogenesis: PATHOGENESIS_DOC_TEMPLATE, // 致病機轉：AD pathogenesis batch
  wetlabProposal: WETLAB_PROPOSAL_TEMPLATE,
  rwd: RWD_TEMPLATE,
  clinical: CLINICAL_TEMPLATE,
};

// 建立一條 Pipeline 的所有可編輯文件（各自獨立副本）
export function buildDocs() {
  return {
    moa: clone(DOC_TEMPLATES.moa),
    indication: clone(DOC_TEMPLATES.indication),
    compound: clone(DOC_TEMPLATES.compound),
    pathogenesis: clone(DOC_TEMPLATES.pathogenesis),
    wetlabProposal: clone(DOC_TEMPLATES.wetlabProposal),
    rwd: clone(DOC_TEMPLATES.rwd),
    clinical: clone(DOC_TEMPLATES.clinical),
  };
}

export function cloneDocSet(storeKey) {
  return clone(DOC_TEMPLATES[storeKey] || DOC_TEMPLATES.moa);
}
