// ============================================================
// 候選化合物清單（情境 B：適應症 → 化合物，正向探索的核心交付物）
//   由「AD 六維靶點排序 → 31 個可打靶點 → ChEMBL/天然物庫反查(284)
//   → 核心軸命中(41) → 方向判定 → 泛活性與安全過濾(存活 9) → 跨藥材收斂」分級而來。
//
//   候選分兩層：
//     kind:'formula'  = 配方組合 —— ≥2 味藥從彼此無關的化合物收斂到同一條機制軸。
//                       天然物的效價天花板在 E2–E3，單一化合物永遠贏不了合成小分子；
//                       真正的判別訊號是「收斂」，所以配方級才是本流程的 A 級。
//     kind:'compound' = 單一化合物。
//
//   分級 A / B / C / C− 可供勾選（複選）；D 級為已刷除 / 紅海移出（culled），唯讀並附理由。
//   綜合分數 = Step 6 的四道門檻加權合成，見 CMP_WEIGHTS / composite()。
// ============================================================

// 四道門檻 → 權重（合計 1.00）。以效價與方向為 backbone，安全為反向扣分維度。
export const CMP_WEIGHTS = [
  { k: 'G1', gate: '① 效價', dim: 'ChEMBL 實測 pchembl ≥ 5（E1–E3）', w: 0.30, src: 'Step 3 效價分層' },
  { k: 'G2', gate: '② 方向', dim: '抑制 / 活化方向與治療需求一致（PMID）', w: 0.25, src: 'Step 3 方向判定' },
  { k: 'G3', gate: '③ 靶點契合', dim: '命中六維排序的核心軸 / 白地；配方級另計跨藥材收斂', w: 0.25, src: 'Step 1 靶點清單 + Step 5 收斂' },
  { k: 'G4', gate: '④ 安全', dim: '無毒性 / 光毒 / 禁藥旗標（反向計分）', w: 0.20, src: 'Step 4 安全過濾' },
];

// 綜合分數 = Σ 權重 × 門檻得分
export function composite(scores) {
  return CMP_WEIGHTS.reduce((s, d) => s + d.w * (scores[d.k] ?? 0), 0);
}

// 分級 → 標籤 class
export function gradeTag(g) {
  return { A: 'tag--success', B: 'tag--info', C: 'tag--warning', 'C−': 'tag--warning' }[g] || '';
}

// id          = 穩定識別碼（勾選後寫入 stage.compoundPicks）
// kind        = 'formula'（配方組合）| 'compound'（單一化合物）
// grade       = A / B / C / C− / D（D 一律 culled）
// name        = 勾選後組成本研究專案的化合物標的
// herb/herbs  = 來源藥材（單一 / 組合）
// members     = 配方組合的成分明細 [{ herb, compound, tier, pchembl, target }]
// axis/target = 機制軸與分子靶點
// potency     = { tier, pchembl, compound, assay }；無實測效價則為 null
// direction   = { dir, pmids, note }
// coverage    = { targets, note } 該候選命中的靶點與契合度說明
// promiscuity = { activeTargets, note } 泛活性檢查（Step 4 C4 判準）
// safety      = { flags, note }
// scores      = 四道門檻得分（G1–G4，各 0–1）
// culled      = true 表示已刷除或紅海移出（唯讀不可選）；reason = 理由
// recommended = Agent 最推薦
// detail      = 完整判讀 + 誠實限制
export const COMPOUND_CANDIDATES = [
  {
    id: 'CMP-A1', grade: 'A', kind: 'formula', recommended: true, culled: false,
    name: '七白散核心三味（白朮 ＋ 白蘞 ＋ 白茯苓）',
    herbs: ['白朮', '白蘞', '白茯苓'],
    members: [
      { herb: '白朮', compound: 'Atractylenolide I / III', tier: 'E3', pchembl: 5.41, target: 'ALOX5、STAT6 / TSLP' },
      { herb: '白蘞', compound: 'Quercetin / Gallic acid', tier: 'E2', pchembl: 6.10, target: 'ALOX5、SOCS3↑' },
      { herb: '白茯苓', compound: 'Pachymic acid', tier: '文獻', pchembl: null, target: 'LTB4（ALOX5 產物）' },
    ],
    axis: '類花生酸 ALOX5–LTB4 ＋ STAT / alarmin（雙軸）', target: 'ALOX5、LTB4、STAT6、SOCS3',
    potency: { tier: 'E2', pchembl: 6.10, compound: 'Quercetin（白蘞）', assay: 'ChEMBL IC50' },
    direction: { dir: '抑制（SOCS3 為上調）', pmids: ['41932410', '41349702'], note: '三味藥方向全部一致；Gallic acid 上調 SOCS3 是從負向調節端壓 STAT，方向仍相符' },
    coverage: { targets: ['ALOX5', 'LTB4', 'STAT6', 'SOCS3', 'TSLP'], note: '唯一同時滿足兩條收斂軸的組合：類花生酸軸 3/3 味、STAT 軸 2/3 味' },
    promiscuity: { activeTargets: null, note: '組合層不適用單一化合物的泛活性門檻；成員中 Quercetin 泛活性（312）僅作三分之一佐證' },
    safety: { flags: [], note: '三味藥皆無毒性 / 光毒 / 禁藥旗標' },
    scores: { G1: 0.90, G2: 1.00, G3: 1.00, G4: 1.00 },
    detail: [
      '這是全案唯一四道門檻全過的候選，也是唯一同時落在兩條收斂軸上的組合。三個驅動化合物在化學上彼此無關（黃酮 / 三萜 / 倍半萜內酯），來自三味不同藥材，卻獨立指向同一條脂質介質軸且方向一致——這種收斂不可能因為同一個偏差而同時出錯，是天然物研究裡比效價更有判別力的訊號。',
      '值得特別注意白茯苓 Pachymic acid：它在靶點資料庫裡查不到任何分子靶點，只有文獻記載它抑制 LTB4。若本流程只跑資料庫路徑，這條連結會整條漏掉，連帶讓整條收斂軸看不出來。',
      '★ 這條候選同時是本 session 的交叉對照結果：20260729 反向 session 從七白散推出 AD，本 session 從 AD 獨立推回七白散核心三味。兩次分析只共用公開資料庫，不共用任何中間結論。',
      '⚠️ 誠實限制：① Quercetin 是泛活性化合物（312 個活性靶點），在本組合中僅作三分之一佐證，不可單獨宣稱；② ALOX5 抑制劑 zileuton 已上市治氣喘，此軸的藥理本身不新，新意在於「同一配方含三味收斂到此軸的藥材」；③ 雙向閉環證明的是兩條分析鏈彼此一致，不是七白散對 AD 有效——兩個方向可能共享同一個資料庫層面的偏差；④ 全案未做 docking、未做劑量與配伍。',
    ],
  },
  {
    id: 'CMP-A2', grade: 'B', kind: 'formula', culled: false,
    name: '白朮 ＋ 白芷（STAT / alarmin 軸組合）',
    herbs: ['白朮', '白芷'],
    members: [
      { herb: '白朮', compound: 'Atractylenolide III', tier: 'E3', pchembl: 5.41, target: 'STAT6 / TSLP' },
      { herb: '白芷', compound: 'Phellopterin', tier: 'E3', pchembl: 5.82, target: 'STAT3 / TSLP·IL-33' },
    ],
    axis: 'STAT / alarmin', target: 'STAT3、STAT6、TSLP、IL-33',
    potency: { tier: 'E3', pchembl: 5.82, compound: 'Phellopterin（白芷）', assay: 'ChEMBL IC50' },
    direction: { dir: '抑制', pmids: [], note: '兩味皆為抑制方向，且機制互補：STAT6 打 Th2 主幹、STAT3 打 alarmin 下游' },
    coverage: { targets: ['STAT3', 'STAT6', 'TSLP', 'IL-33'], note: '覆蓋 alarmin 軸的上下游兩端，是機制最完整的一條 STAT 組合' },
    promiscuity: { activeTargets: null, note: '成員泛活性皆低（Phellopterin 23、ATL III 11）' },
    safety: { flags: ['白芷含呋喃香豆素'], note: 'Phellopterin 本身無光毒性紀錄，但白芷同時含 Xanthotoxin / Bergapten（＝methoxsalen 類），配方層有光毒風險，需標註' },
    scores: { G1: 0.75, G2: 1.00, G3: 0.85, G4: 0.55 },
    detail: [
      'STAT 軸上機制最完整的組合：白朮 ATL III 抑制 STAT6（IL-4/IL-13 訊號主幹、Th2 極化），白芷 Phellopterin 抑制 STAT3 與其上游的 TSLP / IL-33 alarmin。兩者不是重複佐證，而是打在同一條軸的不同位置。',
      '未達 A 級的唯一理由是安全門檻：白芷整味含呋喃香豆素（Xanthotoxin 即 methoxsalen，PUVA 療法的光敏劑），雖然 Phellopterin 本身無光毒性紀錄，但以藥材入方時無法只取單一成分。',
      '⚠️ 誠實限制：白芷的光毒性在皮膚適應症上是特別嚴重的問題——PUVA 的已知副作用即增加皮膚癌風險，用在 AD 這種需要長期外用的疾病上尤其需要毒理複核。',
    ],
  },
  {
    id: 'CMP-B1', grade: 'B', kind: 'compound', culled: false,
    name: 'Atractylenolide III（白朮）',
    herb: '白朮',
    axis: 'STAT / alarmin', target: 'STAT6、TSLP（肥大細胞軸）',
    potency: { tier: 'E3', pchembl: 5.41, compound: 'Atractylenolide III', assay: 'ChEMBL IC50' },
    direction: { dir: '抑制', pmids: [], note: '母 session 已建；抑制 STAT6 磷酸化並下調肥大細胞 TSLP 反應' },
    coverage: { targets: ['STAT6', 'TSLP'], note: 'STAT6 是 IL-4/IL-13 訊號主幹，屬 AD 核心軸' },
    promiscuity: { activeTargets: 11, note: '泛活性極低，選擇性佳' },
    safety: { flags: [], note: '無旗標' },
    scores: { G1: 0.70, G2: 1.00, G3: 0.85, G4: 1.00 },
    detail: [
      'STAT 軸上最強的單一化合物候選，也是本次泛活性最低的存活者之一（11 個活性靶點）。它同時出現在 20260729 反向 session 的機轉表與本 session 的正向反查中。',
      '未達 A 級是因為缺乏跨藥材收斂——這是單味藥候選的共同限制，不是它本身的弱點。若與白蘞、白茯苓合用即升為 CMP-A1。',
      '⚠️ 誠實限制：效價落在 E3（5.41），是天然物的典型區間，不足以單獨支撐強機轉宣稱。',
    ],
  },
  {
    id: 'CMP-B2', grade: 'B', kind: 'compound', culled: false,
    name: 'Phellopterin（白芷）',
    herb: '白芷',
    axis: 'STAT / alarmin', target: 'STAT3、TSLP、IL-33',
    potency: { tier: 'E3', pchembl: 5.82, compound: 'Phellopterin', assay: 'ChEMBL IC50' },
    direction: { dir: '抑制', pmids: [], note: '母 session POC 最深的一味，抑制 STAT3 並下調上皮 alarmin' },
    coverage: { targets: ['STAT3', 'TSLP', 'IL-33'], note: '一條 alarmin–STAT3 軸的三個位置（歸因時取聯集，不重複計數）' },
    promiscuity: { activeTargets: 23, note: '選擇性可接受' },
    safety: { flags: ['同藥材含光毒成分'], note: 'Phellopterin 本身無光毒性紀錄；但白芷整味含 Xanthotoxin / Bergapten' },
    scores: { G1: 0.80, G2: 1.00, G3: 0.85, G4: 0.60 },
    detail: [
      '全專案文獻深度最深的一味（20260708 白芷 POC session）。它同時關聯 STAT3、TSLP、IL-33 三個節點，但歸因時要注意這是「一條 alarmin–STAT3 軸的三個位置」，不是三條獨立證據——逐節點計數會把 1 條機制虛報成 3 條。',
      '⚠️ 誠實限制：以純化合物開發沒有光毒性問題，以藥材入方則有。這個區別要在提案時講清楚。',
    ],
  },
  {
    id: 'CMP-B3', grade: 'B', kind: 'compound', culled: false,
    name: 'Coelonin（白芨）',
    herb: '白芨',
    axis: 'NF-κB / PTEN-AKT', target: 'NF-κB (RELA)、PTEN-AKT',
    potency: { tier: 'E3', pchembl: 5.30, compound: 'Coelonin', assay: 'ChEMBL IC50' },
    direction: { dir: '抑制', pmids: [], note: '母 session 已建' },
    coverage: { targets: ['RELA', 'AKT1', 'PTEN'], note: 'NF-κB 是泛發炎樞紐，特異性不如 STAT 軸' },
    promiscuity: { activeTargets: 7, note: '泛活性最低的存活者' },
    safety: { flags: [], note: '無旗標' },
    scores: { G1: 0.65, G2: 1.00, G3: 0.55, G4: 1.00 },
    detail: [
      '泛活性最低的存活化合物（7 個活性靶點），選擇性是全案最好的。',
      '⚠️ 誠實限制：它打的 NF-κB 是泛發炎樞紐，不是 AD 特異的致病軸。靶點契合門檻因此只給 0.55——低泛活性的化合物打在高泛用的靶點上，兩者互相抵銷。這條若要往下做，需要先確認它在 AD 模型裡的表現型，而不只是分子活性。',
    ],
  },
  {
    id: 'CMP-C1', grade: 'C', kind: 'compound', culled: false,
    name: 'Gallic acid（白蘞）',
    herb: '白蘞',
    axis: 'STAT 負向調節', target: 'SOCS3（上調）→ STAT3（下調）',
    potency: null,
    direction: { dir: '上調（SOCS3）', pmids: [], note: '★ 全案唯一需要「活化」而非抑制的節點；若機械式套用「一律抑制」會誤判出局' },
    coverage: { targets: ['SOCS3', 'STAT3'], note: '從負向調節端壓 STAT，與直接抑制 STAT 互補' },
    promiscuity: { activeTargets: 88, note: '在泛活性門檻邊界；靠「對 SOCS3 有表現型專一性」條款保留' },
    safety: { flags: [], note: '無旗標' },
    scores: { G1: 0.35, G2: 1.00, G3: 0.70, G4: 1.00 },
    detail: [
      '本案在方法上最值得記錄的一條。Step 1 標記了 SOCS3 是清單裡唯一需要「上調」的節點；若 Step 3 的方向判定機械式套用「一律要抑制」，這條正確的候選會被判成方向衝突而出局。',
      '它同時在泛活性門檻的邊界上（88 個活性靶點），靠 C4 判準的第二條「有表現型專一性」保留，這個判斷已記錄在 Step 4。',
      '⚠️ 誠實限制：無分子層實測效價（G1 僅 0.35），全部證據是表現型。單獨看很弱，但它是 CMP-A1 組合裡白蘞的第二條佐證鏈。',
    ],
  },
  {
    id: 'CMP-C2', grade: 'C', kind: 'compound', culled: false,
    name: 'Pachymic acid（白茯苓）',
    herb: '白茯苓',
    axis: '類花生酸', target: 'LTB4（ALOX5 產物）',
    potency: null,
    direction: { dir: '抑制', pmids: [], note: '僅文獻證據；抑制 LTB4 生成' },
    coverage: { targets: ['LTB4'], note: '落在類花生酸軸的下游，與 ALOX5 抑制互補' },
    promiscuity: { activeTargets: 0, note: '★ 零分子靶點化合物：靶點資料庫查無任何紀錄' },
    safety: { flags: [], note: '無旗標' },
    scores: { G1: 0.30, G2: 0.85, G3: 0.75, G4: 1.00 },
    detail: [
      '這是「資料庫覆蓋稀疏 ≠ 機制不成立」的具體案例。它在 ChEMBL 等靶點資料庫裡查不到任何分子靶點，只有文獻記載它抑制 LTB4。若本流程只跑資料庫路徑，這條連結會整條漏掉。',
      '單獨看它是 C 級（無實測效價），但它是 CMP-A1 類花生酸收斂軸的第三個支點——少了它，那條軸只剩兩味藥、收斂訊號會明顯變弱。',
      '⚠️ 誠實限制：全部證據來自文獻的表現型觀察，沒有分子層的直接活性數據。',
    ],
  },
  {
    id: 'CMP-C3', grade: 'C−', kind: 'compound', culled: false,
    name: 'α-Asarone（細辛）',
    herb: '細辛',
    axis: 'Th2 / 肥大細胞', target: '—（表現型）',
    potency: null,
    direction: { dir: '抑制', pmids: [], note: '本案唯一具備直接 AD 動物模型證據的候選' },
    coverage: { targets: [], note: '無分子靶點；證據層級為疾病模型表現型' },
    promiscuity: { activeTargets: null, note: '無足夠資料判定' },
    safety: {
      flags: ['馬兜鈴酸類 AA-I', 'Safrole / Methyleugenol（IARC 列管）', 'α-Asarone 肝毒性', '物種來源混淆'],
      note: '安全性單獨列節。文獻中的 asarone 有相當比例實際來自石菖蒲，成分學證據需個別查核；任何建議必須併列毒性揭露，並經藥師 / 毒理專業複核',
    },
    scores: { G1: 0.20, G2: 0.80, G3: 0.55, G4: 0.10 },
    detail: [
      '本案唯一有直接 AD 動物模型證據的候選——這在證據層級上其實比分子活性更貼近臨床，所以沒有直接刷除。',
      '但它的安全旗標是全案最重：馬兜鈴酸類的腎毒性與致癌性屬實際監管議題，safrole / methyleugenol 為 IARC 列管，α-asarone 另有肝毒性。C4 安全門檻只給 0.10。',
      '⚠️ 誠實限制：另有一個成分學問題——文獻中的 asarone 有相當比例實際來自石菖蒲而非細辛，物種來源混淆會讓「細辛的活性成分」這個前提本身不成立。要往下做必須先做藥材基原鑑定。',
    ],
  },

  // ---- D 級：已刷除 / 紅海移出（唯讀，不可選）----
  {
    id: 'CMP-D1', grade: 'D', kind: 'compound', culled: true,
    name: 'Quercetin（白蘞）— 作為單獨候選',
    herb: '白蘞',
    reason: '泛活性偏差（單獨刷除、組合保留）',
    axis: '類花生酸', target: 'ALOX5',
    potency: { tier: 'E2', pchembl: 6.10, compound: 'Quercetin', assay: 'ChEMBL IC50' },
    promiscuity: { activeTargets: 312, note: '遠超 C4 門檻（≥50），且對 ALOX5 無 ≥1 log 選擇性' },
    detail: [
      '單看它自己是條很漂亮的候選：ALOX5 有 E2 效價（6.10）、方向明確、還有 2026 年的新 PMID。',
      '但它有 312 個活性靶點，而且在 20260729 反向 session 裡獨自貢獻了 59% 帶方向的機制軸。一個化合物解釋掉超過一半的結論，那不是發現，是偏差。',
      '★ 處理方式：作為「單獨候選」刷除，但**保留在 CMP-A1 配方組合的佐證裡**。理由是當白蘞 Quercetin、白茯苓 Pachymic acid、白朮 Atractylenolide 三個彼此無關的化合物獨立收斂到同一條軸時，收斂本身是訊號，此時它只是三分之一的佐證，不是唯一支柱。這個「單獨刷除、組合保留」的判定必須寫進報告，否則讀者無從判斷 A 級候選裡有沒有藏著泛活性。',
    ],
  },
  {
    id: 'CMP-D2', grade: 'D', kind: 'compound', culled: true,
    name: 'EGCG、Curcumin、Kaempferol、Luteolin 等泛多酚（共 17 條）',
    herb: '—',
    reason: '泛活性偏差',
    axis: '多條', target: 'NF-κB 等泛發炎樞紐',
    potency: { tier: 'E1', pchembl: 7.30, compound: 'Gallic acid → HSD17B10', assay: 'ChEMBL' },
    promiscuity: { activeTargets: 268, note: 'EGCG 268、Curcumin 241、Kaempferol 189、Luteolin 156，皆遠超門檻' },
    detail: [
      '這批是正向鏈最典型的失敗模式來源：泛多酚在 ChEMBL 對幾乎所有發炎靶點都有活性紀錄，照單全收就會得到一張「所有中藥都能治 AD」的表——看起來成果豐碩，實際毫無資訊量。與反向鏈的泛靶點問題完全對稱。',
      '其中效價最高的兩筆（E1）靶點還不對題：Gallic acid 對 HSD17B10 的 7.30 是全案最高效價，但 HSD17B10 對應的是單基因罕病，與 AD 無關。這正是「單看效價排序會翻車」的例子。',
      '17 條的完整理由碼保留於 data/candidates.json，不做靜默截斷。',
    ],
  },
  {
    id: 'CMP-D3', grade: 'D', kind: 'compound', culled: true,
    name: 'Xanthotoxin / Bergapten（白芷）',
    herb: '白芷',
    reason: '安全旗標：光毒性',
    axis: 'PDE4', target: 'PDE4A',
    potency: { tier: 'E2', pchembl: 6.31, compound: 'Xanthotoxin', assay: 'ChEMBL IC50' },
    promiscuity: { activeTargets: 41, note: '選擇性尚可，但被安全門檻攔下' },
    detail: [
      'Xanthotoxin 就是 methoxsalen——PUVA 療法用的光敏劑，呋喃香豆素，光毒性明確。PUVA 的已知副作用即增加皮膚癌風險。Bergapten 同類。',
      '效價其實不差（PDE4A 6.31，而 PDE4 正是 crisaborole 的靶點），這也是為什麼它一開始會上榜。但用在 AD 這種需要長期外用的皮膚疾病上，光毒性是不可接受的。',
      '註：白芷的 Phellopterin 是不同分子、無光毒性紀錄，保留為 CMP-B2。',
    ],
  },
  {
    id: 'CMP-D4', grade: 'D', kind: 'compound', culled: true,
    name: 'β-Sitosterol（白附子）',
    herb: '白附子',
    reason: '方向不利 ＋ 安全旗標',
    axis: '凝血 / 發炎', target: 'F2、F10',
    potency: { tier: 'E2', pchembl: 6.57, compound: 'β-Sitosterol', assay: 'ChEMBL IC50' },
    promiscuity: { activeTargets: 97, note: '—' },
    detail: [
      '效價不低（6.57），但文獻顯示它在發炎軸上是**促發炎**方向，與治療需求相反。依 Step 0 凍結的 C3 判準直接出局——方向錯的活性比沒有活性更糟，它會讓 wet lab 白跑一輪還得到反效果。',
      '白附子整味另有兩個問題：品種身分（禹白附 / 关白附為不同植物，文獻常混用）與心臟毒性（烏頭鹼類）。整味不建議納入。',
      '這與 20260729 反向 session 對白附子的判定一致（「不建議列入 documented MoA」）——兩個方向獨立得到同樣的否定結論。',
    ],
  },
  {
    id: 'CMP-D5', grade: 'D', kind: 'compound', culled: true,
    name: 'Dupilumab、Upadacitinib、Abrocitinib、Crisaborole（已上市 AD 藥物）',
    herb: '—',
    reason: '紅海移出（非刷除）—— 正對照留檔',
    axis: 'Th2 / JAK-STAT / PDE4', target: 'IL4R、JAK1、PDE4B',
    potency: { tier: 'E1', pchembl: 8.70, compound: 'Upadacitinib', assay: 'ChEMBL IC50' },
    promiscuity: { activeTargets: null, note: '—' },
    detail: [
      '★ 這一列是 Step 0 凍結的**正對照**，不是失敗案例。反查若有效，已上市 AD 藥物應該自己浮上來——結果 4/4 全數撈回（IL4R、JAK1 ×2、PDE4B），證明「靶點 → 化合物」這一段接線正確。',
      '它們已經上市，不在本案「找新東西」的射程內，因此移出候選清單。**這是移出，不是刷除**——兩者意義完全不同：刷除代表證據不成立，移出代表證據成立但不符本案標的。',
    ],
  },
  {
    id: 'CMP-D6', grade: 'D', kind: 'compound', culled: true,
    name: 'IL7R / IL18R1 / IL6R / CYP24A1 白地靶點 ＋ FLG 屏障軸',
    herb: '—',
    reason: '零天然物命中（modality 缺口）',
    axis: '白地 / 屏障', target: 'IL7R、IL18R1、IL6R、CYP24A1、FLG',
    potency: null,
    promiscuity: { activeTargets: null, note: '—' },
    detail: [
      '★ 這是本次調查最重要的否定結果。AD 最有價值的四個白地靶點加上遺傳訊號全庫最高的 FLG（genetic 0.925），天然物一個都沒填上：IL7R 零命中、IL18R1 零命中、IL6R 只有 1 個且 pchembl 4.30（E4，效價過低）、CYP24A1 2 個且方向未查明。',
      'FLG 在 Step 1 就依 C1 判準排除——它是結構蛋白，OVOL1 是轉錄因子，這兩個的缺口本質上是「小分子這個 modality 不適用」，不是「還沒找到分子」。IL7R 則需要抗體或蛋白降解等 modality。',
      '這不是搜尋做得不夠。白地之所以是白地，正因為它們難打。**一個化合物探索跑完卻明確回答「這條路走不通」，比硬湊出一個 C 級候選有價值得多。**',
    ],
  },
];

// 挑選清單的呈現設定
export const CMP_VIEW = {
  targetsIn: 3207, targetsShortlisted: 31, hitsRaw: 284, coreAxisHits: 41, survivors: 9, culled: 29,
  note: 'Agent 從上游致病機轉的 3,207 個靶點篩出 31 個可打靶點，反查得到 284 個化合物，經效價分層、方向判定、泛活性攔截與安全過濾後存活 9 個，再做跨藥材收斂分析。以下依 Step 6 的四道門檻分級，可複選要往下驗證作用機轉的化合物或配方組合。',
};
