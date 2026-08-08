// ============================================================
// ★ 宣告式研究情境（Scenario）與 Stage 定義
//
// 三種研究情境 —— 差別不只在順序，更在「使用者手上已知什麼」：
//   A 化合物 → 適應症    已知配方，要反推它還能治什麼（得先推出適應症才有對象研究致病機轉）
//   B 適應症 → 化合物    已知疾病，要找打得中的化合物（得先跑致病機轉建立靶點空間才有東西反查）
//   C 化合物＋適應症 → 機轉  兩端都已定案，交付物就是機轉層的交叉定位本身（沒有探索步驟）
//
// DEF      = 所有可能出現的 stage 目錄，key 全域唯一（stageConfig / stageByStore 靠它查表）
// SCENARIOS= 各情境只引用 DEF 的 key 決定順序，overrides 用來換情境專屬文案
//
// pipelineDetail.js 依 type 決定渲染方式：
//   scope     → 依 cfg.fields 渲染 1–2 個欄位（化合物 / 適應症），寫入研究標的
//   discovery → docstage 跑完 → 尾端接候選清單（依 cfg.pickerKind 決定適應症 / 化合物 picker）
//   docstage  → Plan → 確認 → 逐步核對 → Result（可編輯文件 + 審計）
//   filter    → 讀入上一步候選 → 模擬篩選 → 縮小數量
//   approval  → 可編輯提案文件 → 安排審核者 → 送審 → 核准後進下一步
//   analysis  → 上傳結果 → Agent 分析產出（提案表 / PKPD 報告）
// ============================================================

const DEF = {
  // ---- 研究標的設定（scope）：三個情境各一份，因為要填的欄位不同 ----
  scope_compound: {
    key: 'scope_compound',
    title: '研究標的設定',
    short: '研究標的',
    subtitle: '輸入本研究已知的配方或化合物；Agent 會由此化合物池反推靶點譜，再反查它可能的適應症',
    icon: 'flask',
    type: 'scope',
    fields: ['compound'],
    figures: [],
  },
  scope_indication: {
    key: 'scope_indication',
    title: '研究標的設定',
    short: '研究標的',
    subtitle: '輸入本研究要治療的適應症；Agent 會先建立該疾病的致病機轉與靶點空間，再據此反查候選化合物',
    icon: 'target',
    type: 'scope',
    fields: ['indication'],
    figures: [],
  },
  scope_both: {
    key: 'scope_both',
    title: '研究標的設定',
    short: '研究標的',
    subtitle: '化合物與適應症皆已知，兩者一併輸入；本流程不做探索，直接由兩端各自跑機轉再交叉定位',
    icon: 'layers',
    type: 'scope',
    fields: ['compound', 'indication'],
    figures: [],
  },

  // ---- 探索步驟（discovery）：docstage + 分級候選清單擇一 ----
  indication_discovery: {
    key: 'indication_discovery',
    title: '適應症探索',
    short: '適應症探索',
    subtitle: 'Agent 跑反向 pipeline（化合物池 → 靶點譜 → 疾病反查 → 泛靶點過濾 → 機轉背書 → 分級總表），最後從候選清單擇一作為本研究的適應症',
    icon: 'bulb',
    type: 'discovery',
    storeKey: 'indication',
    pickerKind: 'indication',
    figures: [],
  },
  compound_discovery: {
    key: 'compound_discovery',
    title: '化合物探索',
    short: '化合物探索',
    subtitle: 'Agent 由上一步的核心致病軸靶點反查化合物（靶點 → 化合物 → 效價方向 → 泛活性過濾 → 藥材歸屬與跨藥材收斂 → 分級總表），最後從候選清單選定要往下驗證的化合物或配方組合',
    icon: 'flask',
    type: 'discovery',
    storeKey: 'compound',
    pickerKind: 'compound',
    figures: [],
  },

  // ---- 三個情境共用 ----
  pathogenesis: {
    key: 'pathogenesis',
    title: '致病機轉研究',
    short: '致病機轉',
    // 不寫死批次編號：同一個環節在不同疾病用的是不同語料，步數也不同
    //（異位性皮膚炎 Batch 0–6、痤瘡 Batch 1–5、乾癬只有頭尾兩步），寫死就會與畫面矛盾
    subtitle: 'Agent 重跑疾病致病機轉：多資料庫靶點骨架、通路分層、證據增補與排序，到 PMID 可追溯機轉表（內容可編輯）',
    icon: 'target',
    type: 'docstage',
    storeKey: 'pathogenesis',
    figures: ['scatter', 'network'],
  },
  moa: {
    key: 'moa',
    title: '作用機轉研究',
    short: '作用機轉',
    subtitle: 'Agent 以標準 /research 管線（search→screen→export→sota→機轉表→recall）推導候選化合物的作用機轉（Mechanism of Action）',
    icon: 'dna',
    type: 'docstage',
    storeKey: 'moa',
    figures: [],
  },
  hypothesis: {
    key: 'hypothesis',
    title: '初步假設',
    short: '初步假設',
    subtitle: '交叉「致病機轉 × 作用機轉」列出可檢驗的初步假設',
    icon: 'layers',
    type: 'filter',
    keepTo: 100,
  },
  wetlab_proposal: {
    key: 'wetlab_proposal',
    title: 'Wet Lab 提案與審核',
    short: 'Wet Lab 提案',
    subtitle: '產出研究報告與 Wet Lab 需求書，送交專案負責人審核',
    icon: 'doc',
    type: 'approval',
    storeKey: 'wetlabProposal',
    figures: [],
  },
};

// ============================================================
// 三種研究情境
//   known / want  → 建立研究頁的情境卡文案（「你已知什麼」「你想得到什麼」）
//   stageKeys     → 該情境的步驟順序
//   overrides     → 情境專屬文案覆寫（只影響顯示，不影響 type / storeKey 等行為欄位）
//
// 註：「初步假設」三個情境共用同一個 key。除了它在三個情境裡確實是同一件事之外，
//     pipelineDetail 的 FILTER_VIEW[cfg.key] 與 traceFor(cfg.key) 都沒有 guard，
//     新增 filter key 而忘了補那兩張表就是當場白畫面。共用 key 只換 subtitle 最安全。
// ============================================================
export const SCENARIOS = {
  compound_to_indication: {
    key: 'compound_to_indication',
    label: '化合物 → 適應症',
    icon: 'flask',
    known: '配方 / 化合物',
    want: '候選適應症清單（藥物再定位）',
    desc: '從配方的化合物池反推靶點譜，再反查疾病，畫出這個配方的適應症潛能空間。',
    stageKeys: ['scope_compound', 'indication_discovery', 'pathogenesis', 'moa', 'hypothesis', 'wetlab_proposal'],
    overrides: {
      hypothesis: { subtitle: '交叉「致病機轉 × 作用機轉」，列出圍繞選定適應症的可檢驗初步假設' },
    },
  },
  indication_to_compound: {
    key: 'indication_to_compound',
    label: '適應症 → 化合物',
    icon: 'target',
    known: '要治療的適應症',
    want: '候選化合物 / 配方組合',
    desc: '先建立疾病的致病機轉與靶點空間，再以靶點反查化合物，最後驗證選定化合物的作用機轉。',
    stageKeys: ['scope_indication', 'pathogenesis', 'compound_discovery', 'moa', 'hypothesis', 'wetlab_proposal'],
    overrides: {
      hypothesis: { subtitle: '交叉「致病機轉 × 選定化合物的作用機轉」，列出可檢驗的初步假設' },
    },
  },
  mechanism_elucidation: {
    key: 'mechanism_elucidation',
    label: '化合物 ＋ 適應症 → 機轉',
    icon: 'dna',
    known: '化合物與適應症皆已知',
    want: '致病機轉 × 作用機轉的交叉定位',
    desc: '兩端都已定案，不需探索；本流程的交付物就是機轉層的交叉定位本身。',
    stageKeys: ['scope_both', 'pathogenesis', 'moa', 'hypothesis', 'wetlab_proposal'],
    overrides: {
      hypothesis: { subtitle: '交叉「致病機轉 × 作用機轉」定位機制收斂點——本情境的核心交付物' },
    },
  },
};

export const SCENARIO_LIST = Object.values(SCENARIOS);
export const DEFAULT_SCENARIO = 'compound_to_indication';

export function scenarioOf(pipeline) {
  return SCENARIOS[pipeline && pipeline.scenarioKey] || SCENARIOS[DEFAULT_SCENARIO];
}

// 某情境的完整 stage 定義陣列（已套用該情境的 overrides）
export function stagesOfScenario(key) {
  const sc = SCENARIOS[key] || SCENARIOS[DEFAULT_SCENARIO];
  return sc.stageKeys.map((k) => ({ ...DEF[k], ...((sc.overrides || {})[k] || {}) }));
}

export function stagesOf(pipeline) {
  return stagesOfScenario(pipeline && pipeline.scenarioKey);
}

// 以「已存的 stage.key」優先解析 config，位置只當 fallback。
// 即使 scenarioKey 與 stages 陣列不同步（開發期改 SCENARIOS、手動搬資料），也不會渲染到錯的 config。
// 注意：走 stageConfig 這條路拿到的是「未套 overrides」的原始定義；
// 需要情境專屬文案（title / subtitle）時請改用 stagesOf(pipeline)[i]。
export function stageCfgAt(pipeline, i) {
  const st = pipeline.stages[i];
  return (st && stageConfig(st.key)) || stagesOf(pipeline)[i] || null;
}

export function stageCfgs(pipeline) {
  return pipeline.stages.map((_, i) => stageCfgAt(pipeline, i));
}

// 為新 pipeline 建立各 stage 的初始執行狀態
export function makeStageInstances(scenarioKey = DEFAULT_SCENARIO) {
  return stagesOfScenario(scenarioKey).map((s, i) => ({
    key: s.key,
    status: i === 0 ? 'active' : 'locked', // 第一步啟用，其餘鎖定
    enabled: true,       // optional 步驟可切成 false
    plan: null,          // hitl 用
    indicationPick: null, // 適應症探索：從候選清單選定的 id
    compoundPicks: [],   // 化合物探索：從候選清單勾選的 id（可複選）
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

const ALL = Object.values(DEF);

export function stageConfig(key) {
  return ALL.find((s) => s.key === key);
}

export function stageByStore(store) {
  return ALL.find((s) => s.storeKey === store);
}

// 依已存的 stage key 集合反推情境（給沒有 scenarioKey 的舊資料用）
export function inferScenarioKey(pipeline) {
  const keys = new Set((pipeline.stages || []).map((s) => s.key));
  const hit = SCENARIO_LIST.find((sc) => sc.stageKeys.every((k) => keys.has(k)) && keys.size === sc.stageKeys.length);
  return hit ? hit.key : DEFAULT_SCENARIO;
}

// 儀表板「階段分佈」的固定顯示順序（跨情境彙總用）
export const STAGE_DISPLAY_ORDER = [
  'scope_compound', 'scope_indication', 'scope_both',
  'indication_discovery', 'pathogenesis', 'compound_discovery',
  'moa', 'hypothesis', 'wetlab_proposal',
];
