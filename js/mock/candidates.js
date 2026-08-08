// ============================================================
// 初步假設 — 七白散 × 異位性皮膚炎 候選假說
//
// 資料：「七白散_假說總表_0804.xlsx」正向 MoA 工作表全部 23 條，欄位由
//   tools/build_hypotheses.py 烘焙為 hypothesisRows.js（只搬總表既有欄位，不新增數值）。
//   反向適應症那 17 條也一起烘了，供適應症相關畫面取用。
//
// 綜合分數 = 7 維加權（致病機轉側 0.50 + 作用機轉側 0.50）。
//   每一維都「讀總表的某一欄位」，用固定的文字規則換算 0–1（規則見 HYP_DIMS 的 hint），
//   不是逐條手填的分數 —— 所以每條假說的分數都能回溯到它在總表裡的分類 / 作用方向 /
//   證據等級 / 致病軸。改總表重跑烘焙，分數會自己跟著變。
// ============================================================
import { HYP_ROWS } from './hypothesisRows.js';

const has = (re, ...s) => re.test(s.filter(Boolean).join(' '));

// ---- 7 維：每維讀哪一欄 + 換算規則（讀總表欄位文字，first-match）----
// 規則用的詞彙全部取自這份總表實際出現的值，不是通用模板：
//   分類/優先級：直接AD證據 tier1 / 跨藥材收斂 / 抗發炎(非皮膚外推) / 跨組織外推 ⚠️ / 方向警示·毒性 ⚠️
//   作用方向：抑制(治療) / 抑制(治療·收斂) / 抑制-再平衡 / 誘導耐受 / ⚠️促發炎(反治療) / ⚠️毒性 / 抑制但⚠️⚠️毒性
export const HYP_DIMS = [
  {
    key: 'P1', side: 'patho', weight: 0.20, field: 'axis', label: '致病軸核心度',
    hint: '讀「對應 AD 致病軸」：Th2／JAK-STAT／Alarmin 這些 AD 核心引擎軸給最高；屏障、搔癢次之；'
      + '純泛發炎（NF-κB／巨噬細胞）再次；查無對應最低。',
    score: (h) => (has(/Th2|JAK-STAT|STAT[36]|Alarmin|TSLP|IL-4|IL-13|IL-31/, h.axis) ? 1.0
      : has(/屏障|filaggrin|角質/, h.axis) ? 0.85
        : has(/肥大細胞|IgE|過敏/, h.axis) ? 0.8
          : has(/搔癢|癢覺|神經/, h.axis) ? 0.75
            : has(/NF-κB|發炎|巨噬|氧化/, h.axis) ? 0.6
              : has(/無|查無|未/, h.axis) ? 0.15 : 0.5),
  },
  {
    key: 'P2', side: 'patho', weight: 0.15, field: 'axis', label: '致病端佐證',
    hint: '讀「對應 AD 致病軸」有沒有附致病端 PMID：有 → 高分；只有軸名沒有出處 → 低分。',
    score: (h) => (has(/PMID|\d{7,8}/, h.axis) ? 1.0 : 0.3),
  },
  {
    key: 'P3', side: 'patho', weight: 0.15, field: 'evidence', label: '模型貼近度',
    hint: '讀「證據等級/命中強度」用的是什麼模型：直接 AD 模型／tier 1 最高；皮膚模型次之；'
      + '非皮膚（巨噬細胞、軟骨、肺、微膠細胞）打折；跨組織外推 ⚠️⚠️ 最低。',
    score: (h) => (has(/直接 ?AD|tier ?1|逐字命中/, h.evidence) ? 1.0
      : has(/直接皮膚|皮膚模型/, h.evidence) ? 0.85
        : has(/⚠️⚠️|跨組織外推|心肌/, h.evidence) ? 0.25
          : has(/近緣種|品種|複方證據/, h.evidence) ? 0.45
            : has(/非皮膚|軟骨|肺|微膠細胞|巨噬細胞/, h.evidence) ? 0.4 : 0.55),
  },
  {
    key: 'M1', side: 'moa', weight: 0.20, field: 'tier', label: '優先級分類',
    hint: '讀「分類/優先級」：直接AD證據 tier1 最高；跨藥材收斂（多味藥獨立收斂到同一軸）次高；'
      + '抗發炎但非皮膚外推再次；跨組織外推 ⚠️ 更低；方向警示·毒性 ⚠️ 最低。',
    score: (h) => (has(/直接AD證據|tier ?1/, h.tier) ? 1.0
      : has(/跨藥材收斂/, h.tier) ? 0.85
        : has(/抗發炎/, h.tier) ? 0.6
          : has(/跨組織外推/, h.tier) ? 0.4
            : has(/方向警示|毒性/, h.tier) ? 0.15 : 0.5),
  },
  {
    key: 'M2', side: 'moa', weight: 0.15, field: 'direction', label: '作用方向',
    hint: '讀「作用方向」：治療向（抑制／誘導耐受／再平衡）最高；帶毒性但書打折；'
      + '⚠️促發炎（反治療方向）與 ⚠️毒性（安全性警示）最低。',
    score: (h) => (has(/促發炎|反治療/, h.direction) ? 0.1
      : has(/⚠️⚠️毒性|毒性\(安全性警示\)/, h.direction) ? 0.15
        : has(/但.*毒性/, h.direction) ? 0.4
          : has(/收斂/, h.direction) ? 1.0
            : has(/抑制|誘導耐受|再平衡|促修復/, h.direction) ? 0.95 : 0.5),
  },
  {
    key: 'M3', side: 'moa', weight: 0.10, field: 'evidence', label: '證據強度',
    hint: '讀「證據等級/命中強度」的證據品質：逐字命中 GT／全文確認／結構化佐證最高；'
      + '一般直接模型次之；萃取層級、單體分離物、僅載於綜述更低；毒性反證最低。',
    score: (h) => (has(/逐字命中|全文確認|全文補足|結構化佐證|全數命中/, h.evidence) ? 1.0
      : has(/直接 ?AD|tier ?1/, h.evidence) ? 0.85
        : has(/互補|呼應/, h.evidence) ? 0.7
          : has(/萃取層級|單體分離物|載於綜述/, h.evidence) ? 0.5
            : has(/毒性|反證/, h.evidence) ? 0.3 : 0.55),
  },
  {
    key: 'M4', side: 'moa', weight: 0.05, field: 'direction', label: '安全性（毒性扣分）',
    hint: '讀「作用方向」與「證據等級」的安全訊號：無毒性訊號滿分；帶但書打折；'
      + '明確毒性（神經毒／致癌／腎毒／促發炎／細胞毒）接近零。此維為否決型，權重小但拉得開。',
    score: (h) => (has(/神經毒|致癌|腎毒|促發炎|細胞毒/, h.direction, h.evidence) ? 0.05
      : has(/⚠️⚠️/, h.direction, h.evidence) ? 0.2
        : has(/毒性|減毒|但書/, h.direction, h.evidence) ? 0.45 : 1.0),
  },
];

export function hypDimScore(h, dim) { return dim.score(h); }
export function hypContribution(h, dim) { return dim.weight * dim.score(h); }
export function hypScore(h) { return HYP_DIMS.reduce((s, d) => s + hypContribution(h, d), 0); }
export function hypSideScore(h, side) {
  return HYP_DIMS.filter((d) => d.side === side).reduce((s, d) => s + hypContribution(h, d), 0);
}

const FIELD_LABEL = {
  axis: '對應 AD 致病軸', evidence: '證據等級 / 命中強度',
  tier: '分類 / 優先級', direction: '作用方向', description: '假說詳細描述',
};
export function dimSourceLabel(dim) { return FIELD_LABEL[dim.field] || dim.field; }

// 舊介面：權重表與 composite() 仍被 UI 引用，改成由 HYP_DIMS 導出，只有一份真相
export const HYP_WEIGHTS = HYP_DIMS.map((d) => ({
  k: d.key,
  side: d.side === 'patho' ? '致病機轉' : '作用機轉',
  dim: d.label,
  w: d.weight,
  src: `總表「${dimSourceLabel(d)}」欄`,
}));
export function composite(scores) {
  return HYP_DIMS.reduce((s, d) => s + d.weight * (scores[d.key] ?? 0), 0);
}

export function confOf(score) { return score >= 0.75 ? '高' : score >= 0.6 ? '中' : '低'; }
export function confTag(conf) {
  return { 高: 'tag--success', 中: 'tag--warning', 低: '' }[conf] || '';
}

// 一句話版本的假說：取詳細描述的第一句
const shortHyp = (desc) => {
  const s = String(desc || '').split(/。/)[0];
  return s ? `${s}。` : String(desc || '');
};
// 「白朮 / Atractylenolide III (ATL III)」→「Atractylenolide III (ATL III)」
const compoundOf = (cargo) => {
  const parts = String(cargo || '').split('/');
  return parts.length > 1 ? parts.slice(1).join('/').trim() : String(cargo || '').trim();
};
const isWarn = (h) => has(/⚠️|方向警示|毒性/, h.tier, h.direction, h.evidence);

// 把總表的一列，補上計算欄位與 UI／下游提案要用的別名
function enrich(row) {
  const scores = Object.fromEntries(HYP_DIMS.map((d) => [d.key, d.score(row)]));
  const score = Math.round(hypScore(row) * 1000) / 1000;
  return {
    ...row,
    id: `qbs-${row.ref.toLowerCase()}`,
    // 下游 buildWetlabProposal() 的契約：hyp / patho / moa / compound / score / wet
    hyp: shortHyp(row.description),
    patho: row.axis,
    moa: row.cargo,
    compound: compoundOf(row.cargo),
    wet: { readout: row.target, model: row.tissue },
    scores,
    score,
    conf: confOf(score),
    warn: isWarn(row),
    // 詳細描述在 UI 另有專區；這裡保留分段以相容既有的 detail 渲染
    detail: [row.description, row.mechanism].filter(Boolean),
  };
}

// 依綜合分數排序；預設勾選分數最高且不帶警示的前 3 條
const ranked = HYP_ROWS.forward.map(enrich).sort((a, b) => b.score - a.score);
let picked = 0;
export const CANDIDATES = ranked.map((h) => {
  const pick = !h.warn && picked < 3;
  if (pick) picked += 1;
  return { ...h, pick };
});

// 反向適應症（A/B/C/D 分級）—— 同一份總表的第二個工作表
export const REVERSE_HYPOTHESES = HYP_ROWS.reverse.map((row) => ({
  ...row,
  id: `qbs-${row.ref.toLowerCase()}`,
  grade: (row.tier.match(/^([A-D]−?)\s*級/) || [, '—'])[1],
  warn: /⚠️|風險|假象/.test(`${row.tier} ${row.direction} ${row.evidence}`),
}));

// filter 步驟的產出設定：可見代表列數 + 名目總數 + 說明
export const FILTER_VIEW = {
  hypothesis: {
    total: CANDIDATES.length,
    showRows: CANDIDATES.length,
    note: '交叉「致病機轉（靶點/通路/機轉圖）× 作用機轉（七味藥化合物 MoA）」生成可檢驗假說，'
      + '依綜合分數排序。點各列可展開總表原始欄位與分數計算拆解。',
  },
};
