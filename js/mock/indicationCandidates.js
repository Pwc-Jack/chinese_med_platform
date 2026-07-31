// ============================================================
// 適應症候選清單（七白散反向適應症探索的核心交付物）
//   由「配方 → 化合物池(35) → 人類蛋白靶點(306) → Open Targets 疾病反查(3,089)
//   → 過濾(328) → (化合物×靶點×疾病)三元組歸因(1,449) → 97 條機制軸」分級而來。
//   每筆候選 = 一條「機制軸」而非一個疾病名 —— 因為「13 個疾病名」常常不是
//   13 個預測，而是 1 條機制的 13 種臨床表現，用疾病名列舉會系統性虛報潛能。
//   分級 A / B / C / C− 可供挑選；D 級為已刷除（culled），唯讀並附刷除理由。
//   綜合分數 = Step 6 的四道門檻加權合成，見 IND_WEIGHTS / composite()。
// ============================================================

// 四道門檻 → 權重（合計 1.00）。以效價與方向為 backbone，安全為反向扣分維度。
export const IND_WEIGHTS = [
  { k: 'G1', gate: '① 效價', dim: 'ChEMBL 實測 pchembl ≥ 5（E1/E2）', w: 0.30, src: 'Step 2 靶點譜' },
  { k: 'G2', gate: '② 方向', dim: '抑制 / 活化經文獻查明（PMID）', w: 0.25, src: 'Step 5 三元組歸因' },
  { k: 'G3', gate: '③ 跨藥材', dim: '≥2 味藥材有效價命中同一機制軸', w: 0.25, src: 'Step 5 收斂分析' },
  { k: 'G4', gate: '④ 安全', dim: '驅動成分無毒性 / 光毒 / 禁藥旗標（反向計分）', w: 0.20, src: 'Step 6 §九 安全性' },
];

// 綜合分數 = Σ 權重 × 門檻得分
export function composite(scores) {
  return IND_WEIGHTS.reduce((s, d) => s + d.w * (scores[d.k] ?? 0), 0);
}

// 分級 → 標籤 class
export function gradeTag(g) {
  return { A: 'tag--success', B: 'tag--info', C: 'tag--warning', 'C−': 'tag--warning' }[g] || '';
}

// id          = 穩定識別碼（選定後寫入 stage.indicationPick）
// grade       = A / B / C / C− / D（D 一律 culled）
// name        = 選定後成為本研究專案的適應症名稱
// alsoFor     = 同一條機制軸涵蓋的其他疾病（不是額外的預測）
// axis/target = 機制軸與分子靶點
// potency     = { tier, pchembl, compound, herb }；無實測效價則為 null
// direction   = { dir, pmids, note }；方向未查明時 dir = '未查明'
// convergence = { herbs, note } 跨藥材收斂情形
// safety      = { flags, note } 驅動成分的毒性 / 光毒 / 禁藥旗標
// scores      = 四道門檻得分（G1–G4，各 0–1）
// culled      = true 表示已刷除（唯讀不可選）；reason = 刷除理由
// recommended = Agent 最推薦（僅 A 級）
// detail      = 完整判讀 + 誠實限制
export const INDICATION_CANDIDATES = [
  {
    id: 'IND-A1', grade: 'A', recommended: true, culled: false,
    name: '氣喘（類花生酸 5-LOX 軸）',
    alsoFor: ['類風濕性關節炎', '潰瘍性結腸炎', '直腸炎', '幼年型特發性關節炎'],
    axis: '類花生酸 / eicosanoid', target: 'ALOX5（5-lipoxygenase）',
    potency: { tier: 'E1', pchembl: 6.10, compound: 'Quercetin', herb: '白蘞' },
    direction: { dir: '抑制', pmids: ['41932410', '41349702'], note: '「Quercetin-driven M2 polarization via ALOX5 inhibition」(2026) + 雙重 COX/5-LOX 抑制' },
    convergence: { herbs: ['白蘞', '白茯苓', '白朮'], note: '三味藥從不同化合物獨立收斂到同一條脂質介質軸，方向一致（抑制）' },
    safety: { flags: [], note: '驅動成分無毒性 / 光毒 / 禁藥旗標' },
    scores: { G1: 1.00, G2: 1.00, G3: 1.00, G4: 1.00 },
    detail: [
      '這是全配方唯一四道門檻全過的機制軸。白蘞 Quercetin → ALOX5（實測 E1，pchembl 6.10）；白茯苓 Pachymic acid → 抑制 LTB4（LTB4 即 ALOX5 的產物）；白朮 Atractylenolide → ALOX5。三味藥的化合物彼此無關，卻獨立收斂到同一條脂質介質軸，且方向一致。',
      '值得注意的是白茯苓 Pachymic acid 是「零分子靶點化合物」——這條連結在靶點資料庫裡看不到，只能靠文獻建立。若只跑資料庫路徑會整條漏掉它。',
      '⚠️ 誠實限制：① Quercetin 是泛植物成分，其「為白蘞主成分」的成分學證據僅 2 篇；② ALOX5 抑制劑 zileuton 已上市治氣喘，故氣喘部分屬已知藥理；③ 新意在於「此配方含三味收斂到同一軸的藥材」，不是 ALOX5 本身。',
    ],
  },
  {
    id: 'IND-B1', grade: 'B', culled: false,
    name: '高尿酸症、痛風（XDH 軸）',
    alsoFor: [],
    axis: '尿酸生成', target: 'XDH（尿酸氧化酶 / xanthine oxidase）',
    potency: { tier: 'E1', pchembl: 5.58, compound: 'Quercetin', herb: '白蘞' },
    direction: { dir: '抑制', pmids: ['42305224', '38635344', '41009565'], note: '方向文獻 168 篇；白蘞另有獨立佐證：三萜類 XOD 抑制、URAT1/GLUT9 降尿酸' },
    convergence: { herbs: ['白蘞'], note: '僅單一藥材有效價 → 未達 A 級；但同一味藥有多條獨立成分學佐證' },
    safety: { flags: [], note: '驅動成分無旗標' },
    scores: { G1: 0.90, G2: 1.00, G3: 0.45, G4: 1.00 },
    detail: [
      '本次調查中最被低估的一條。它在資料庫路徑（ChEMBL 效價 → Open Targets 疾病反查）與文獻路徑（168 篇方向文獻）雙重命中，而且是白蘞成分學研究真正分離出主成分活性的方向。',
      '未達 A 級的唯一理由是「跨藥材」門檻——只有白蘞一味有效價命中。但白蘞內部有三條互相獨立的佐證鏈（Quercetin → XDH、三萜類 → XOD、URAT1/GLUT9 降尿酸轉運），成分學支持是全配方最強的。',
      '與傳統「白蘞清熱解毒」的用途也不衝突，且目前完全未被開發。若要挑一條「新方向」而非「重新發現」，這條的投報比最高。',
    ],
  },
  {
    id: 'IND-B2', grade: 'B', culled: false,
    name: '血栓性疾病（F2/F10 凝血軸）',
    alsoFor: ['血栓性靜脈炎', '肺栓塞', '中風', '（同軸共 28 個疾病名）'],
    axis: '凝血', target: 'F2（凝血酶）、F10',
    potency: { tier: 'E1', pchembl: 6.57, compound: 'β-Sitosterol', herb: '白附子' },
    direction: { dir: '抗凝 / 溶栓', pmids: ['41510722'], note: '方向已查明' },
    convergence: { herbs: ['白附子'], note: '僅單一化合物有效價；β-sitosterol 為植物固醇普遍成分' },
    safety: { flags: ['劑型疑慮'], note: '成分本身無毒性旗標，但外用難達系統性抗凝濃度' },
    scores: { G1: 1.00, G2: 1.00, G3: 0.30, G4: 0.70 },
    detail: [
      '涵蓋疾病數最多的一條軸（28 個疾病名），方向在 Step 5 已查明為抗凝 / 溶栓。驅動化合物 β-Sitosterol 效價 6.57（E1）來自白附子——母 session 因「僅作賦形劑」從未跑過這味藥，這條線索是本次全跑七味藥才浮現的。',
      '未達 A 級：只有單一化合物有效價，且 β-sitosterol 是植物固醇的普遍成分，配方特異性不足。',
      '⚠️ 劑型限制：七白散的使用情境是外用，外用難以達到系統性抗凝所需濃度。這條軸若要成立，需要先解決劑型 / 給藥途徑問題。',
    ],
  },
  {
    id: 'IND-B3', grade: 'B', culled: false,
    name: '乳癌（雌激素依賴型，CYP19A1 芳香酶軸）',
    alsoFor: [],
    axis: '雌激素合成', target: 'CYP19A1（芳香酶）',
    potency: { tier: 'E1', pchembl: 7.92, compound: 'Quercetin', herb: '白蘞' },
    direction: { dir: '抑制', pmids: [], note: '方向明確，文獻 34 篇' },
    convergence: { herbs: ['白蘞'], note: '單一藥材、單一化合物' },
    safety: { flags: ['方向雙面性'], note: '芳香酶抑制對乳癌是治療，對其他組織是內分泌干擾' },
    scores: { G1: 1.00, G2: 0.85, G3: 0.30, G4: 0.55 },
    detail: [
      '效價 7.92 是全配方最高的一筆（Quercetin → CYP19A1，E1）。方向明確為抑制，文獻 34 篇。',
      '未達 A 級：單一藥材、單一化合物有效價。',
      '⚠️ 方向雙面性須留意：同一個抑制作用，對雌激素依賴型乳癌是治療效果，對其他組織就是內分泌干擾。這條軸的風險不在毒性旗標，而在「同一個藥理作用在不同族群是相反的意義」。',
    ],
  },
  {
    id: 'IND-C1', grade: 'C', culled: false,
    name: '乾癬、異位性皮膚炎（PDE4A 軸）',
    alsoFor: ['氣道阻塞', '口腔潰瘍', 'Behcet 症'],
    axis: 'PDE 磷酸二酯酶', target: 'PDE4A',
    potency: { tier: 'E2', pchembl: 5.94, compound: 'Xanthotoxin', herb: '白芷' },
    direction: { dir: '未查明', pmids: [], note: 'furanocoumarin × PDE 機轉文獻僅 8 篇，方向無法判定' },
    convergence: { herbs: ['白芷'], note: '有效價者僅白芷一味；另兩筆（Bergapten → PDE4A、Resveratrol → AHR）皆無效價' },
    safety: { flags: ['光毒性'], note: 'Xanthotoxin 即 methoxsalen，一個光敏劑；3 筆皮膚證據中 2 筆帶光毒旗標' },
    scores: { G1: 0.70, G2: 0.15, G3: 0.20, G4: 0.25 },
    detail: [
      '這是配方傳統用途所對應的軸，也是內部效度檢查的對照組——它確實自己從 3,089 個候選裡浮上來了（乾癬第 73 名、異位性皮膚炎第 149 名），證明方法沒有失效。但套上同一套四道門檻後只到 C 級：效價通過（1 筆），方向未過，跨藥材未過，安全部分通過（2/3 帶旗標）。',
      '🔴 反推薦的實質理由是「風險與適應症同源於同一個成分」。支持這個適應症的唯一有效價成分是 Xanthotoxin＝methoxsalen，一個光敏劑；唯一無旗標的成分（Resveratrol → AHR）沒有效價數據。而 methoxsalen 是 PUVA 療法的光敏劑，PUVA 已知副作用即為增加皮膚癌風險——本清單 D 級的「皮膚癌反轉」與這條 C 級的支柱是同一個成分。',
      '⚠️ 而且劑型救不了：不像凝血軸可用「外用達不到系統濃度」降低關注，光毒性恰恰是外用加曝曬才觸發。外用於發炎、屏障受損、經常曝曬的皮膚，主要活性成分是光敏劑，是最不利的組合。',
      '實務含意：不應以「打 PDE4A / AHR」作為此配方治療皮膚炎的機轉主張。若要開發皮膚適應症，應優先鑑定 coelonin（白芨）、pachymic acid（白茯苓）的分子靶點，而非引用 PDE4/AHR。',
    ],
  },
  {
    id: 'IND-C2', grade: 'C', culled: false,
    name: '阿茲海默症（ACHE 軸）',
    alsoFor: ['肌無力症', '青光眼'],
    axis: '膽鹼酯酶', target: 'ACHE（乙醯膽鹼酯酶）',
    potency: { tier: 'E1', pchembl: 6.12, compound: 'Xanthotoxin', herb: '白芷' },
    direction: { dir: '抑制', pmids: [], note: '方向明確，但驅動成分本身即已上市藥' },
    convergence: { herbs: ['白芷'], note: '單一化合物' },
    safety: { flags: ['光毒性'], note: 'Xanthotoxin＝methoxsalen 帶光毒性旗標' },
    scores: { G1: 1.00, G2: 0.60, G3: 0.25, G4: 0.30 },
    detail: [
      '效價 6.12（E1）、方向明確為抑制，形式上看起來很像 B 級。不升級的理由是：驅動成分 Xanthotoxin 本身就是已上市藥 methoxsalen，屬已知藥理的重新發現，不是新預測。',
      '⚠️ 同時帶光毒性旗標，與 PDE4A 軸是同一個成分問題。',
    ],
  },
  {
    id: 'IND-C3', grade: 'C', culled: false,
    name: '第二型糖尿病（DPP4 軸）',
    alsoFor: [],
    axis: '腸泌素代謝', target: 'DPP4',
    potency: { tier: 'E2', pchembl: 5.33, compound: 'Gallic acid', herb: '白蘞' },
    direction: { dir: '未查明', pmids: [], note: '方向文獻僅 18 篇' },
    convergence: { herbs: ['白蘞'], note: '單一化合物' },
    safety: { flags: [], note: '驅動成分無旗標' },
    scores: { G1: 0.55, G2: 0.25, G3: 0.25, G4: 1.00 },
    detail: [
      'Step 4 曾聲稱 type 2 diabetes 是「7 味藥、23 個化合物命中」，Step 5 的三元組歸因把它打回原形：真實歸因只有 DPP4 一個靶點、Gallic acid 一個化合物（E2）。這是本次流程自我修正最典型的一例。',
      '不升級的理由：效價偏低（5.33）、方向文獻僅 18 篇，且 DPP4 抑制劑已多款上市。',
    ],
  },
  {
    id: 'IND-C4', grade: 'C', culled: false,
    name: '甲狀腺功能異常（TSHR 軸）',
    alsoFor: ['Graves 症', '甲狀腺功能低下'],
    axis: '甲狀腺荷爾蒙訊號', target: 'TSHR',
    potency: { tier: 'E2', pchembl: 5.40, compound: 'Bergapten', herb: '白芷' },
    direction: { dir: '未查明', pmids: [], note: '⚠️ 活化與抑制對應相反疾病，方向不明則完全無法判定' },
    convergence: { herbs: ['白芷'], note: '單一化合物（另有 Quercetin 5.0）' },
    safety: { flags: ['光毒性'], note: 'Bergapten 帶光毒性旗標' },
    scores: { G1: 0.55, G2: 0.05, G3: 0.25, G4: 0.30 },
    detail: [
      '這條軸的問題比「方向未查明」更嚴重：TSHR 的活化與抑制對應的是**相反的疾病**（活化 → Graves 症、抑制 → 甲狀腺功能低下）。方向不明的情況下，不能兩邊都算上，只能整條擱置。',
      '這也是本次流程刻意不做的事之一：把方向未知的軸同時掛在兩個相反適應症下，可以讓候選清單看起來更豐富，但那是虛報。',
    ],
  },
  {
    id: 'IND-C5', grade: 'C', culled: false,
    name: '皮膚 T 細胞淋巴瘤 CTCL',
    alsoFor: ['mycosis fungoides'],
    axis: '（methoxsalen 光化學療法）', target: '—',
    potency: null,
    direction: { dir: '有臨床先例', pmids: ['30325389', '34169706'], note: '口服 + 外用 methoxsalen 治癒案例' },
    convergence: { herbs: ['白芷'], note: '成分事實而非機制收斂' },
    safety: { flags: ['光毒性'], note: 'PUVA 療法本身即以光敏劑為機制' },
    scores: { G1: 0.20, G2: 0.70, G3: 0.20, G4: 0.35 },
    detail: [
      '有真實臨床先例：口服 + 外用 methoxsalen 治癒 CTCL / mycosis fungoides 的案例報告存在。這條在 Step 3 曾被列為「值得深追的線索」，Step 4 的 0.5 門檻把它刷掉了，Step 5 又以次級候選撈回來評估。',
      '⚠️ 但誠實地說：白芷含 methoxsalen 是**成分事實**，不是新的適應症預測。真正的臨床證據來自純化的 methoxsalen 加上受控的 UVA 照射，不是這個配方。',
    ],
  },
  {
    id: 'IND-C6', grade: 'C', culled: false,
    name: '傷口癒合 / 黏膜修復',
    alsoFor: ['創傷', '燙傷', '口腔黏膜損傷'],
    axis: '（純表現型，無分子靶點）', target: '—',
    potency: null,
    direction: { dir: '表現型證據', pmids: ['26152211'], note: '白芨 118 篇傷口癒合文獻、白蘞燙傷' },
    convergence: { herbs: ['白芨', '白蘞'], note: '兩味藥都有表現型證據，但無分子靶點可歸因' },
    safety: { flags: [], note: '無毒性旗標' },
    scores: { G1: 0.00, G2: 0.55, G3: 0.55, G4: 1.00 },
    detail: [
      '證據量最大卻最無法用本方法驗證的一條。白芨有 118 篇傷口癒合文獻、白蘞有燙傷應用文獻，兩味藥獨立支持，而且與傳統用途完全一致。',
      '⚠️ 但這是**純表現型證據，沒有分子靶點**。反向 pipeline 的整條鏈（化合物 → 靶點 → 疾病）在這裡斷了：白芨的 coelonin / militarine 在 ChEMBL 幾乎沒有活性紀錄。這是資料庫盲區，不是「機制不成立」——但也不能因此就給它效價分數。',
      '若要把這條軸拉到 A 級，唯一路徑是先鑑定 coelonin / militarine / pachymic acid 的分子靶點。這也是釐清皮膚適應症矛盾的同一條路。',
    ],
  },
  {
    id: 'IND-C7', grade: 'C', culled: false,
    name: '過敏性鼻炎 / 呼吸道',
    alsoFor: ['氣道阻塞', '鼻塞', '咳嗽'],
    axis: '（呼吸道 / 過敏，多重來源）', target: '—',
    potency: null,
    direction: { dir: '表現型證據', pmids: ['39521103', '40777200'], note: '細辛精油緩解過敏性鼻炎、氣喘' },
    convergence: { herbs: ['細辛'], note: '與傳統用途獨立收斂 ✅' },
    safety: { flags: ['禁藥成分待釐清'], note: '部分作用由 Higenamine（WADA 列管 β2 致效劑）貢獻' },
    scores: { G1: 0.00, G2: 0.55, G3: 0.35, G4: 0.40 },
    detail: [
      '細辛是母 session 完全沒跑過的一味藥，這次全跑七味才浮現的線索：精油緩解過敏性鼻炎、氣喘各有文獻，而且與傳統用途獨立收斂。',
      '⚠️ 但部分作用由 Higenamine 貢獻——WADA 列管的 β2 致效劑。必須先釐清貢獻比例：若主要來自已知的支氣管擴張作用，那就不是新發現，而是重新發現一個運動禁藥的藥理。',
      '細辛另有獨立的安全性議題（4/7 成分帶旗標，含馬兜鈴酸類風險與 asarone 肝毒性），任何細辛相關建議都必須併列安全性註記。',
    ],
  },
  {
    id: 'IND-CM1', grade: 'C−', culled: false,
    name: '青光眼 / 水腫（碳酸酐酶軸）',
    alsoFor: ['高山症', '癲癇', '偏頭痛', '酒精依賴', '（同軸共 13 個疾病名）'],
    axis: '碳酸酐酶', target: 'CA1 / CA2 / CA4 / CA12',
    potency: { tier: 'E1', pchembl: 6.02, compound: 'Resveratrol', herb: '白蘞' },
    direction: { dir: '抑制', pmids: [], note: '方向已查明' },
    convergence: { herbs: ['白蘞'], note: '⚠️ 僅由泛植物成分（Resveratrol / Gallic acid / Quercetin）驅動，無配方特異性' },
    safety: { flags: [], note: '無毒性旗標' },
    scores: { G1: 1.00, G2: 0.90, G3: 0.10, G4: 1.00 },
    detail: [
      '效價與方向都過關，卻只給 C− 級，理由是**無配方特異性**。這 13 個疾病名不是 13 個預測，是 1 條機制的 13 種臨床表現；而乙醯唑胺（acetazolamide）是已上市的 CA 抑制劑，核准適應症正好就是青光眼、水腫、高山症、癲癇。',
      '⚠️ 驅動者是 Resveratrol / Gallic acid / Quercetin——多酚廣泛弱抑制碳酸酐酶是已知現象。**任何富含多酚的植物都會命中**，與七白散沒有特異關係。',
      '這條軸的存在價值是當一個負向對照：它示範了「效價過、方向過」仍可能毫無資訊量。',
    ],
  },

  // ---- D 級：已刷除（唯讀，附刷除理由；刷除清單本身也是交付物，不做靜默截斷）----
  {
    id: 'IND-D1', grade: 'D', culled: true,
    name: 'MAPT（tau）軸 → 帕金森症、進行性上眼神經核麻痺、Pick 症',
    reason: '毒性關聯，非適應症',
    axis: 'tau 蛋白', target: 'MAPT',
    potency: { tier: 'E1', pchembl: 7.15, compound: 'Safrole', herb: '細辛' },
    detail: ['最高效價 E1 7.15 來自 Safrole —— IARC 列管致癌物；方向文獻檢索 0 篇。涵蓋 12 個疾病名，但一條都不能宣稱。這是「高效價 ≠ 適應症」最鮮明的一例：活性紀錄之所以存在，是因為有人在研究它的毒性。'],
  },
  {
    id: 'IND-D2', grade: 'D', culled: true,
    name: 'DRD 多巴胺受體軸 → 憂鬱症、雙極症、精神分裂、Tourette',
    reason: '已知禁藥藥理',
    axis: '多巴胺受體', target: 'DRD1 / DRD4',
    potency: { tier: 'E2', pchembl: 5.51, compound: 'Higenamine', herb: '細辛' },
    detail: ['涵蓋 15 個疾病名，全由 Higenamine（WADA 列管 β2 致效劑）驅動；其活性紀錄源於運動禁藥檢測與安全性研究，不是治療用途探索。不建議追神經 / 精神科方向。'],
  },
  {
    id: 'IND-D3', grade: 'D', culled: true,
    name: 'SMN 軸 → 脊髓性肌肉萎縮症',
    reason: '毒性關聯',
    axis: 'SMN', target: 'SMN1 / SMN2',
    potency: { tier: 'E2', pchembl: 5.05, compound: 'Aristolochic acid I', herb: '細辛' },
    detail: ['涵蓋 9 個疾病名，但驅動成分含 Aristolochic acid I（腎毒 / 致癌，859 篇毒理文獻）。同樣是「因為有毒才被大量研究」造成的假訊號。'],
  },
  {
    id: 'IND-D4', grade: 'D', culled: true,
    name: '肝小靜脈阻塞症',
    reason: '方向反轉',
    axis: '—', target: '—',
    potency: null,
    detail: ['幾乎確定是馬兜鈴酸肝毒性關聯，也就是說七白散若與這個疾病有關，方向是「造成」而不是「治療」。列為反轉而非適應症。'],
  },
  {
    id: 'IND-D5', grade: 'D', culled: true,
    name: '皮膚癌（基底細胞癌、鱗狀細胞癌、黑色素瘤）',
    reason: '方向反轉（光毒性）',
    axis: '—', target: '—',
    potency: null,
    detail: ['Xanthotoxin / Bergapten 的光毒性風險；PUVA 療法的已知副作用即為增加皮膚癌風險。與 C 級乾癬 / 異位性皮膚炎的支柱是**同一個成分**——這正是皮膚適應症反推薦訊號的核心。'],
  },
  {
    id: 'IND-D6', grade: 'D', culled: true,
    name: '痤瘡 acne',
    reason: '證據不成立',
    axis: 'MMP1', target: 'MMP1',
    potency: null,
    detail: ['全部反向鏈證據 = 2 個三元組、零效價，且兩者皆帶旗標：MMP1 ← Xanthotoxin（光毒性）、MMP1 ← Safrole（致癌物）。四道門檻全數未過，是三個對照適應症中唯一掉到 D 級的。'],
  },
  {
    id: 'IND-D7', grade: 'D', culled: true,
    name: 'HSD17B10 / RECQL / PIM / HTT / KDM 等罕病與癌症靶點軸',
    reason: '不可及',
    axis: '多條', target: '—',
    potency: { tier: 'E1', pchembl: 7.30, compound: 'Gallic acid', herb: '白蘞' },
    detail: ['效價不低（HSD17B10 達 7.30），但對應的是單基因罕病（HSD10 症、亨丁頓症）或需要極高選擇性的癌症靶點。天然物的弱活性在這類標的上沒有臨床意義。'],
  },
  {
    id: 'IND-D8', grade: 'D', culled: true,
    name: '本體傘狀詞（neurodegenerative disease、cancer、neoplasm、hereditary disease…）',
    reason: '非可操作適應症，刷除 153 筆',
    axis: '—', target: '—',
    potency: null,
    detail: ['疾病本體的上層節點（descendants 941–10,995），不是可操作的適應症。這批在 Step 3 原本霸佔排名前十，是反向流程最容易產生「看起來成果豐碩」錯覺的來源。另有 2,761 筆因無特異高分靶點等理由刷除，理由碼全部保留在 shortlist.json。'],
  },
];

// 挑選清單的呈現設定
export const IND_VIEW = {
  axesTotal: 97, withPotency: 22, triples: 1449, screened: 3089, survivors: 328,
  note: 'Agent 從 3,089 個候選過濾到 328 個，再以（化合物 × 靶點 × 疾病）三元組歸因聚成 97 條機制軸，其中 22 條有實測效價證據。以下依 Step 6 的四道門檻分級，請擇一作為本研究專案的適應症。',
};
