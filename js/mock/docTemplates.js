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
import { PSORIASIS_DOC_TEMPLATE } from './psoriasisDocs.js';
import { ACNE_DOC_TEMPLATE } from './acneDocs.js';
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

export const DOC_KEYS = Object.keys(DOC_TEMPLATES);

// ---- 語料變體（corpus）----
// 同一個 storeKey 可以有多套語料：致病機轉除了預設的異位性皮膚炎，還有乾癬與痤瘡。
// 刻意與 DOC_TEMPLATES 分開放，否則加一筆變體就會多出一個 DOC_KEY，
// 連帶讓 store.js 的 migrate 去替一個不存在的 store 補文件。
//
// 「這份文件屬於哪套語料」的唯一真相是文件自己的 corpus 欄位（模板烘焙時寫入）。
// docStage 的檔案清單 / 執行旁白、docLinks 的連結解析都靠它查表，
// 存在 pipeline 上另立一份反而會與文件本身分歧。
export const DOC_CORPORA = {
  psoriasis: { store: 'pathogenesis', tpl: PSORIASIS_DOC_TEMPLATE },
  acne: { store: 'pathogenesis', tpl: ACNE_DOC_TEMPLATE },
};
const CORPORA = DOC_CORPORA;

// store === storeKey 這道守衛不能省：沒有它，一個壞掉的 corpus 值
// 會把別的環節的文件整份塞進這個 slot。
export function templateFor(storeKey, corpus) {
  const v = corpus && CORPORA[corpus];
  return (v && v.store === storeKey ? v.tpl : DOC_TEMPLATES[storeKey]) || DOC_TEMPLATES.moa;
}

export function cloneDocSet(storeKey, corpus = null) {
  return clone(templateFor(storeKey, corpus));
}

// 建立一條 Pipeline 的所有可編輯文件（各自獨立副本）
// corpora：{ pathogenesis: 'psoriasis' } 這種指定；未指定的環節走預設模板。
export function buildDocs(corpora = null) {
  const out = {};
  for (const k of DOC_KEYS) out[k] = cloneDocSet(k, corpora && corpora[k]);
  return out;
}
