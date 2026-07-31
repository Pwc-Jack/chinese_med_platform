// ============================================================
// ★ 宣告式研究專案 Stage 定義
// 新增 / 刪除 / 排序步驟，或把某步設為 optional，都只改這個陣列。
// pipelineDetail.js 會依 type 決定渲染方式：
//   indication → 先選模式：AI 協助（走 docstage + 候選清單擇一）或自行輸入
//   docstage → Plan → 確認 → 逐步核對 → Result（可編輯文件 + 審計）
//   filter   → 讀入上一步候選 → 模擬篩選 → 縮小數量
//   approval → 可編輯提案文件 → 安排審核者 → 送審 → 核准後進下一步（只在提案送出時審核）
//   analysis → 上傳結果 → Agent 分析產出（提案表 / PKPD 報告）
// ============================================================

export const STAGES = [
  {
    key: 'indication',
    title: '適應症設定',
    short: '適應症',
    subtitle: '決定本研究專案要探討的適應症：可讓 Agent 從配方化合物反推適應症潛能（反向 pipeline，產出分級候選清單供擇一），或直接自行輸入；後續致病機轉、作用機轉、初步假設皆以此為研究範疇',
    icon: 'bulb',
    type: 'indication',
    storeKey: 'indication',
    figures: [],
  },
  {
    key: 'pathogenesis',
    title: '致病機轉研究',
    short: '致病機轉',
    subtitle: 'Agent 從 Batch 0–6 重跑疾病致病機轉：多資料庫靶點骨架、通路分層、六維排序，到 PMID 可追溯機轉表（內容可編輯）',
    icon: 'target',
    type: 'docstage',
    storeKey: 'pathogenesis',
    figures: ['scatter', 'network'],
  },
  {
    key: 'moa',
    title: '作用機轉研究',
    short: '作用機轉',
    subtitle: 'Agent 以標準 /research 管線（search→screen→export→sota→機轉表→recall）推導候選化合物的作用機轉（Mechanism of Action）',
    icon: 'dna',
    type: 'docstage',
    storeKey: 'moa',
    figures: [],
  },
  {
    key: 'hypothesis',
    title: '初步假設',
    short: '初步假設',
    subtitle: '交叉「致病機轉（AD 靶點/通路/機轉圖）× 作用機轉（六味藥化合物 MoA）」列出圍繞 AD 的可檢驗初步假設',
    icon: 'layers',
    type: 'filter',
    keepTo: 100,
  },
  {
    key: 'wetlab_proposal',
    title: 'Wet Lab 提案與審核',
    short: 'Wet Lab 提案',
    subtitle: '產出研究報告與 Wet Lab 需求書，送交專案負責人審核',
    icon: 'doc',
    type: 'approval',
    storeKey: 'wetlabProposal',
    figures: [],
  },
];

// 為新 pipeline 建立各 stage 的初始執行狀態
export function makeStageInstances() {
  return STAGES.map((s, i) => ({
    key: s.key,
    status: i === 0 ? 'active' : 'locked', // 第一步啟用，其餘鎖定
    enabled: true,       // optional 步驟可切成 false
    plan: null,          // hitl 用
    mode: null,          // indication：null=未選 | 'ai'（Agent 協助）| 'manual'（自行輸入）
    indicationPick: null, // indication：AI 模式下從候選清單選定的 id
    steps: [],           // docstage 逐步產出
    activeStep: 0,       // docstage 目前步
    thinking: false,     // 模擬 loading 旗標
    output: null,        // filter/proposal/report 產出
    uploads: [],         // 上傳的檔案（mock）
    result: null,        // docstage 最終 Result
    // 簽核步驟：版本化的簽核狀態
    approval: s.type === 'approval'
      ? { status: 'draft', versionNo: 1, chain: [], currentIndex: 0, submittedBy: null, submittedByName: null, submittedAt: null, versions: [] }
      : null,
  }));
}

export function stageConfig(key) {
  return STAGES.find((s) => s.key === key);
}

export function stageByStore(store) {
  return STAGES.find((s) => s.storeKey === store);
}
