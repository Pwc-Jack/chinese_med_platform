// ============================================================
// 初步假設候選清單（AD 為中心）
//   由「致病機轉（AD pathogenesis）× 作用機轉（六味藥化合物 MoA）」交叉整理出的
//   AD 可檢驗假說。每條含：完整假說說明（detail）+ 六/七維子分數（scores）。
//   綜合分數 = 致病機轉面（0.50）+ 作用機轉面（0.50）加權合成，見 HYP_WEIGHTS / composite()。
// ============================================================

// 綜合分數維度：致病機轉面（P*）+ 作用機轉面（M*），權重合計 1.00
export const HYP_WEIGHTS = [
  { k: 'P1', side: '致病機轉', dim: '靶點遺傳 / 證據強度', w: 0.20, src: 'Open Targets genetic + GWAS' },
  { k: 'P2', side: '致病機轉', dim: '機轉圖 PMID 支持 × 通路中心性', w: 0.15, src: 'Batch 6 機轉圖 + STRING' },
  { k: 'P3', side: '致病機轉', dim: '競爭定位（白地 + / 紅海 −）', w: 0.15, src: '六維 ranking 區帶' },
  { k: 'M1', side: '作用機轉', dim: '化合物–節點機制契合', w: 0.20, src: '機轉表 direction' },
  { k: 'M2', side: '作用機轉', dim: '文獻 / 全文證據深度（recall）', w: 0.15, src: 'fulltext + recall 對照' },
  { k: 'M3', side: '作用機轉', dim: '皮膚特異性 / 直接 AD 模型', w: 0.10, src: 'AD 模型證據' },
  { k: 'M4', side: '作用機轉', dim: '安全性（反向：毒性扣分）', w: 0.05, src: '毒性證據' },
];

// 綜合分數 = Σ 權重 × 子分數
export function composite(scores) {
  return HYP_WEIGHTS.reduce((s, d) => s + d.w * (scores[d.k] ?? 0), 0);
}

// hyp    = AD 假說（一句可檢驗陳述）
// patho  = 致病機轉面節點；moa = 作用機轉面化合物 / 藥材
// scores = 子分數（P1–P3 致病機轉、M1–M4 作用機轉，各 0–1）
// detail = 完整假說說明（MOA 假設式：H1 主鏈 / H2 替代 / 判別關鍵）
// conf   = 信心（高/中/低）
// pick   = 進 Wet Lab 提案的預設勾選；compound = 試劑化合物名（無則 null）
// wet    = { readout, model } Wet Lab 讀值指標與模型
export const CANDIDATES = [
  {
    hyp: 'Atractylenolide III 抑制 TSLP→肥大細胞→STAT6，減輕 AD 的 Th2 發炎',
    patho: 'TSLP–肥大細胞軸 / STAT6（IL-4·IL-13）', moa: '白朮 Atractylenolide III', conf: '高',
    pick: true, compound: 'Atractylenolide III',
    wet: { readout: 'pSTAT6、TSLP、IL-13 / IL-4、類胰蛋白酶', model: 'TSLP 刺激 HMC-1 肥大細胞' },
    scores: { P1: 0.90, P2: 0.90, P3: 0.80, M1: 0.95, M2: 0.92, M3: 0.85, M4: 0.95 },
    detail: [
      'H1（主鏈）：AD 病灶受損角質細胞釋放警報素 TSLP，活化真皮肥大細胞與 ILC2 的 STAT6，放大 IL-4/IL-13 驅動的 Th2 迴路；白朮活性成分 Atractylenolide III 在 TSLP 刺激的 HMC-1 肥大細胞中同時下調 pSTAT6 與 p-STAT3/5，等於在「警報素→肥大細胞→STAT」這一段把訊號掐斷，預期降低下游 IL-13、類胰蛋白酶與搔癢介質。',
      'H2（替代）：若 ATL III 的抗發炎主要來自 MDM2/p53 或一般性 NF-κB 抑制、而非 STAT6 特異，則療效不應隨 TSLP–STAT6 軸的強弱而變化——這條路線較不 AD 專一，也較難與現有 IL-4Rα 生物製劑區隔，是兩者中較不具診斷力的一支。',
      '判別關鍵：(a) 阻斷效應是否隨 TSLP 濃度 / STAT6 磷酸化程度呈劑量相依；(b) 在 STAT6 敲低的肥大細胞中效應是否消失。兩者皆是，H1 成立，此節點可作為天然物與生物製劑的橋接點。',
    ],
  },
  {
    hyp: 'Phellopterin 阻斷角質細胞 IL-4–STAT3–TSLP/IL-33 軸，抑制上游警報素釋放',
    patho: '角質細胞警報素（TSLP / IL-33）/ STAT3', moa: '白芷 Phellopterin / Imperatorin', conf: '高',
    pick: true, compound: 'Phellopterin / Imperatorin',
    wet: { readout: 'pSTAT3、TSLP、IL-33、TARC / CCL17', model: 'IL-4 刺激 HaCaT / NHEK 角質細胞' },
    scores: { P1: 0.88, P2: 0.90, P3: 0.82, M1: 0.92, M2: 0.85, M3: 0.88, M4: 0.90 },
    detail: [
      'H1（主鏈）：AD 角質細胞在 IL-4 刺激下經 STAT3 上調 TSLP 與 IL-33 兩支警報素，往上游放大 Th2/ILC2；白芷 phellopterin/imperatorin 阻斷角質細胞 IL-4–STAT3 訊號，預期同時壓低 TSLP 與 IL-33 的釋放，屬「上游關水龍頭」而非只擋單一下游細胞激素。',
      'H2（替代）：若 phellopterin 主要作用在 AhR 或抗氧化路徑、而 STAT3 抑制只是伴隨現象，則其效果會更像屏障 / 抗氧化調節，對 alarmin 的下修有限，與 H1「STAT3 為必要中介」相矛盾。',
      '判別關鍵：(a) STAT3 抑制與 TSLP/IL-33 下降是否共變、且可被 STAT3 過表現逆轉；(b) 效應在角質細胞 vs 免疫細胞哪一方為主。角質細胞主導才支持「上游 alarmin 阻斷」的定位。',
    ],
  },
  {
    hyp: '白蘞萃取抑 STAT3、gallic acid 上調 SOCS3，回復 AD 的 JAK-STAT 負回饋',
    patho: 'JAK-STAT / STAT3 過度活化', moa: '白蘞 Ampelopsis（gallic acid / EEAJ）', conf: '高',
    pick: true, compound: 'Gallic acid / EEAJ',
    wet: { readout: 'pSTAT3、SOCS3、IL-6', model: '角質細胞 + 3D 皮膚模型' },
    scores: { P1: 0.82, P2: 0.85, P3: 0.80, M1: 0.88, M2: 0.82, M3: 0.85, M4: 0.88 },
    detail: [
      'H1（主鏈）：AD 的 JAK-STAT 過度活化在紅海靶（JAK / IL-4Rα）之外仍可從負回饋端介入；白蘞（Ampelopsis japonica）萃取抑制 STAT3，且 gallic acid 上調 SOCS3——SOCS3 是 STAT3 的內生煞車，等於同時「減少油門」與「補強煞車」，預期在角質細胞降低 STAT3 依賴的發炎輸出。',
      'H2（替代）：若主要活性來自 gallic acid 的廣譜抗氧化 / NF-κB 抑制、而 SOCS3 上調只是次級效應，則療效不必然依賴 STAT3 軸，與 H1「SOCS3–STAT3 特異回饋」不同。',
      '判別關鍵：(a) SOCS3 敲低是否讓抑制效應消失；(b) 純化單體（gallic acid）與全萃取（EEAJ）的效力差距——差距大代表多成分協同，需先定義主效組分。',
    ],
  },
  {
    hyp: 'Coelonin 抑 NF-κB p65 並恢復 PTEN/AKT，降 AD 角質細胞 IL-1β/IL-6/TNF-α',
    patho: 'Cytokine 受體軸 / NF-κB', moa: '白芨 Coelonin / Militarine', conf: '高',
    pick: true, compound: 'Coelonin / Militarine',
    wet: { readout: 'NF-κB reporter、IL-1β / IL-6 / TNF-α、PTEN / pAKT', model: '角質細胞 / THP-1 巨噬細胞' },
    scores: { P1: 0.78, P2: 0.80, P3: 0.72, M1: 0.85, M2: 0.85, M3: 0.70, M4: 0.88 },
    detail: [
      'H1（主鏈）：AD 角質細胞的 IL-1β/IL-6/TNF-α 由 NF-κB p65 驅動，PTEN/AKT 失衡進一步放大存活與發炎；白芨 coelonin 抑制 p65 並恢復 PTEN/AKT，預期同時下修促發炎細胞激素與異常增生訊號，屬 NF-κB 主幹的抗發炎。',
      'H2（替代）：coelonin/militarine 的抗發炎可能是一般性 NF-κB 抑制、缺乏皮膚 / AD 專一性（單味大綱標題即點出 skin-specificity unproven）；若如此，它對 AD 的加成有限，較像背景抗發炎而非精準節點。',
      '判別關鍵：(a) 在角質細胞與 AD 皮膚模型是否重現、而非僅在巨噬細胞；(b) PTEN 恢復是否為效應必要條件。皮膚模型陽性且 PTEN 依賴，才把它從「泛抗發炎」升級為 AD 假說。',
    ],
  },
  {
    hyp: 'STAT3/STAT6 為跨藥材收斂節點，可作為 AD 天然物療法的共同藥效標記',
    patho: 'STAT3 / STAT6 收斂（Batch 6 機轉圖核心）', moa: '白芷＋白朮＋白蘞 三味收斂', conf: '中',
    pick: false, compound: null,
    wet: { readout: 'pSTAT3 ＋ pSTAT6 併用加成 / 封頂', model: '三化合物併用：角質細胞 ＋ 肥大細胞' },
    scores: { P1: 0.78, P2: 0.85, P3: 0.68, M1: 0.78, M2: 0.70, M3: 0.70, M4: 0.82 },
    detail: [
      'H1（主鏈）：白芷（STAT3）、白朮（STAT6/STAT3）、白蘞（STAT3+SOCS3）三味的機制在 Batch 6 機轉圖上獨立指向同一 STAT 樞紐；若 STAT3/STAT6 是 AD 天然物療法的共同瓶頸，則「抑 STAT 磷酸化程度」可作為跨藥材的統一藥效標記與配伍依據。',
      'H2（替代）：若各藥材其實走不同上游（TSLP vs IL-4 vs 氧化壓力）而只是殊途同歸到 STAT，則 STAT 只是下游匯流、非可操作的共同標的——收斂性在機制上是假象、只在讀值上成立。',
      '判別關鍵：(a) 三味併用對 pSTAT 是否加成或封頂（封頂支持共同瓶頸）；(b) STAT 過表現能否同時逆轉三者。能，則收斂為真且具配伍價值。',
    ],
  },
  {
    hyp: 'IL-33/ST2 為白地上游警報素靶；細辛複方提供天然 proof-of-mechanism（須毒性複核）',
    patho: 'IL1RL1 / ST2 警報素軸（GWAS 強、白地）', moa: '細辛複方（safrole 毒性但書）', conf: '中',
    pick: true, compound: '細辛複方（安全劑量）',
    wet: { readout: '皮膚炎評分、IgE、IL-4 / IL-17、肥大細胞浸潤', model: 'DNCB 誘導小鼠 AD 模型（併毒性監測）' },
    scores: { P1: 0.85, P2: 0.65, P3: 0.88, M1: 0.68, M2: 0.60, M3: 0.75, M4: 0.35 },
    detail: [
      'H1（主鏈）：GWAS 與六維排序把 IL1RL1/ST2（IL-33 受體）標為高遺傳、開發早的白地上游靶；細辛與桔梗 / 肉桂複方在 DNCB 小鼠 AD 模型降低皮膚炎評分、IgE、IL-4/IL-17 與 TSLP，提供「警報素軸可被天然物調節」的 proof-of-mechanism。',
      'H2（替代）：療效來自複方協同（桔梗 / 肉桂）而非細辛單體、且部分經全身性而非皮膚局部；若如此，細辛單獨的 AD 效應被高估，真正操作點可能不在 IL-33/ST2。',
      '判別關鍵：(a) 拆方後細辛單體是否保留效力；(b) 效應是否隨 ST2 阻斷而消失。此外 safrole 肝毒性使「有效劑量 vs 安全劑量」的窗口成為前提——安全維度在本假說權重雖小、卻是否決型。',
    ],
  },
  {
    hyp: 'Pachymic acid 對 AD 皮膚模型具抗發炎作用（須確認皮膚組織特異性）',
    patho: '免疫 / 發炎軸 cytokine', moa: '白茯苓 Pachymic acid', conf: '中',
    pick: false, compound: 'Pachymic acid',
    wet: { readout: 'NF-κB、促發炎細胞激素', model: '角質細胞 / 3D 皮膚（皮膚特異性確認）' },
    scores: { P1: 0.75, P2: 0.70, P3: 0.65, M1: 0.66, M2: 0.62, M3: 0.50, M4: 0.85 },
    detail: [
      'H1（主鏈）：白茯苓 Pachymic acid 具兩條抗發炎機制臂，預期在 AD 皮膚模型下修促發炎細胞激素。',
      'H2（替代）：既有證據多來自非皮膚組織（如代謝 / 心肌），單味大綱亦明列一處「誠實的跨組織下修」；若皮膚特異性不成立，其 AD 定位需下修為輔助抗發炎。',
      '判別關鍵：(a) 角質細胞 / 3D 皮膚是否重現；(b) 兩條機制臂何者在皮膚為主。皮膚模型陽性且主臂明確，才支持納入 AD 配伍。',
    ],
  },
  {
    hyp: 'IL7R 為最強白地靶（高遺傳＋高中心性、零 AD 藥），尚無對應天然物，建議先做 target validation',
    patho: 'IL7R（白地榜、STRING 中心性前段）', moa: '（無對應化合物，缺口）', conf: '中',
    pick: false, compound: null,
    wet: { readout: '單細胞病灶定位、pSTAT5、T 細胞增殖', model: '原代 T 細胞 ＋ 病灶 scRNA（靶點驗證，無化合物）' },
    scores: { P1: 0.92, P2: 0.85, P3: 0.98, M1: 0.20, M2: 0.30, M3: 0.20, M4: 0.90 },
    detail: [
      'H1（主鏈）：IL7R 同時具高遺傳關聯（OT genetic 0.90 級）、STRING 網路中心性全網前段、且零 AD 上市藥，是六維白地榜最強的「最值得驗證」節點；但目前六味藥中無任何化合物直接作用於 IL7R，故本項是靶點假說、非化合物假說。',
      'H2（替代）：IL7R 的遺傳訊號可能主要反映 T 細胞恆定、而非 AD 皮膚局部效應端；若病灶端無對應的細胞激素分泌事件，它就是「可成藥但未必 AD 皮膚驅動」的靶。',
      '判別關鍵：(a) 單細胞病灶定位 + 孟德爾隨機化是否支持皮膚局部因果；(b) 是否能找到 / 設計對應配體。作用機轉面近乎空白，正是本項綜合分被拉低、且不進本輪 Wet Lab 的原因。',
    ],
  },
  {
    hyp: '天然物在 IL-4Rα/IL-13→STAT6 下游只能做 me-better（紅海、差異化低）',
    patho: 'IL13 / IL4R（紅海，已上市藥密集）', moa: '天然物下游調節', conf: '低',
    pick: false, compound: null,
    wet: { readout: 'STAT6、與 dupilumab 加成 / 省劑量', model: '角質細胞 ＋ 生物製劑對照' },
    scores: { P1: 0.85, P2: 0.72, P3: 0.20, M1: 0.45, M2: 0.45, M3: 0.45, M4: 0.80 },
    detail: [
      'H1（主鏈）：IL-4Rα/IL-13→STAT6 是 AD 最硬證據軸，天然物若作用於此軸下游可作為低成本輔助；但這是紅海（dupilumab 等已上市），差異化空間有限。',
      'H2（替代）：天然物在此軸多為弱效、非專一，實務價值可能只在複方輔助或成本考量、而非獨立新機制。',
      '判別關鍵：能否在既有生物製劑之上顯示加成或省劑量。競爭定位（紅海）在致病機轉面被重扣，是本項分數不高的主因。',
    ],
  },
  {
    hyp: 'FLG 屏障修復需非傳統 modality（遞送平台），天然小分子僅能間接支持',
    patho: 'FLG 屏障軸（遺傳#1、難成藥）', moa: '（modality gap，非小分子）', conf: '低',
    pick: false, compound: null,
    wet: { readout: 'FLG 表現、TEWL 屏障完整性', model: '3D 皮膚屏障模型（遞送 modality 評估）' },
    scores: { P1: 0.95, P2: 0.60, P3: 0.55, M1: 0.15, M2: 0.20, M3: 0.30, M4: 0.85 },
    detail: [
      'H1（主鏈）：FLG 是 AD 遺傳證據全庫第一，但為細胞內結構蛋白、傳統小分子 / 抗體難成藥；真正缺口是「遞送 modality」而非找靶，天然小分子僅能間接支持屏障修復。',
      'H2（替代）：若屏障缺損主要繼發於發炎（inside-out），則優先修 STAT/alarmin 反而比直接補 FLG 更有效，FLG 假說退居下游。',
      '判別關鍵：(a) 補回 FLG / 屏障是否足以獨立改善病灶；(b) 是否需非傳統遞送。作用機轉面缺對應小分子，故分數受限、與化合物路線分開評估。',
    ],
  },
  {
    hyp: '白附子不建議納入 AD 配方：機制方向不利（促發炎凝集素）＋心臟毒性＋品種身分問題',
    patho: '（安全性否定訊號）', moa: '白附子 Typhonium / Aconitum', conf: '低',
    pick: false, compound: null,
    wet: { readout: '發炎方向、心肌毒性', model: '巨噬細胞 ＋ 毒性篩（釐清方向，不建議推進）' },
    scores: { P1: 0.35, P2: 0.30, P3: 0.45, M1: 0.20, M2: 0.30, M3: 0.20, M4: 0.10 },
    detail: [
      '結論為否定假說：藥典正品禹白附僅具一般性抗發炎、其凝集素成分在巨噬細胞反而促發炎（方向與 AD 治療相反）；关白附多醣雖抗發炎但屬另一品種，存在品種身分混淆；且白附子含烏頭鹼類心臟 / 神經毒性。',
      '判別關鍵：即使找到局部有效劑量，機制方向不利 + 毒性 + 品種不清三者疊加，使其不建議納入 AD 配伍；作用機轉面契合度低、安全維度為否決型，故綜合分墊底。',
    ],
  },
  {
    hyp: 'IL18R1 / OVOL1 / CYP24A1 於機轉層證據仍薄弱，列為待驗證缺口',
    patho: 'IL18R1 / OVOL1 / CYP24A1（誠實缺口）', moa: '（機轉層證據不足）', conf: '低',
    pick: false, compound: null,
    wet: { readout: '單細胞表現、機轉補證', model: '病灶 scRNA（待驗證缺口）' },
    scores: { P1: 0.45, P2: 0.25, P3: 0.35, M1: 0.10, M2: 0.10, M3: 0.20, M4: 0.70 },
    detail: [
      '本項為誠實缺口、而非成形假說：三者在 GWAS / 遺傳面有訊號，但 Batch 6 機轉圖對其「細胞×細胞激素」證據薄弱——IL18R1 證據指向配體與 IL18RAP locus 非受體鏈本身、OVOL1 落在評分窗口外、CYP24A1 因果方向未解。',
      '判別關鍵：需補單細胞病灶定位與直接機轉論文才能升級為可檢驗假說；在此之前致病機轉面的機轉支持與作用機轉面皆低，列為待驗證。',
    ],
  },
];

// 依信心產生標籤 class
export function confTag(conf) {
  return { 高: 'tag--success', 中: 'tag--warning', 低: '' }[conf] || '';
}

// filter 步驟的產出設定：可見代表列數 + 名目總數 + 說明
export const FILTER_VIEW = {
  hypothesis: { total: 100, showRows: 12, note: '交叉「致病機轉（AD 靶點/通路/機轉圖）× 作用機轉（六味藥化合物 MoA）」生成 AD 可檢驗假說，依綜合分數排序。點各列可展開完整假說與分數計算。' },
};
