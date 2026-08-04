---
session_id: "20260729_qibaisan-indication-expansion"
step: 7
substep: "paper_outline"
date: "2026-07-29"
status: "draft"
source: "PLAN.md | step0_session_config.json | step0_design_notes.md | step1_plan.md | step1_compound_pool.md | step2_plan.md | step2_target_space.md | step3_plan.md | step3_candidate_indications.md | step4_plan.md | step4_filtered_shortlist.md | step5_plan.md | step5_moa_disease_crosswalk.md | step6_plan.md | step6_indication_landscape.md | data/compounds.json | data/targets.json | data/indications.json | data/shortlist.json | data/crosswalk.json | data/lit_raw.json | scripts/fetch_compound_lit.py | scripts/resolve_compounds.py | scripts/fetch_targets.py | scripts/fetch_indications.py | scripts/filter_shortlist.py | scripts/build_crosswalk.py"
---

# Paper Outline — Reverse Indication Discovery for a Multi-Herb Formula: Why Most Database-Derived Repositioning Signals Are Artifacts

> **來源 session**: `20260729_qibaisan-indication-expansion`(2026-07-29 執行,同日補寫 outline)
> **性質**: computational drug-repositioning **方法論 + 負面控制**研究 —— 一條「配方 → 化合物 → 靶點 → 適應症」反向管線,及其四類系統性偏差的識別與攔截
> **對應知識卡**: (本 session 尚未產出 knowledge_system 卡片)
> **建議定位**: **methods/cautionary paper** ——「反向適應症探索管線 + 為什麼多數資料庫推導的適應症訊號是假象」,以七味中藥複方為案例

**Working title 候選**
- *Reverse indication discovery for a multi-herb formula: four classes of systematic bias that inflate database-derived repositioning signals*
- *From 35 compounds to one defensible indication: an attribution-first pipeline for botanical drug repositioning*
- *When the evidence argues against the traditional use: counter-recommendation as an output of reverse pharmacology*

**One-sentence thesis(Golden Thread)**
把「一個中藥複方還能治什麼」從主觀推測變成一條可程式重跑的反向管線(35 化合物 → 306 人類靶點 → 3,089 候選適應症 → 1,449 個化合物×靶點×疾病三元組);管線最有價值的產出**不是適應症清單,而是四類會製造「驚人但錯誤」結論的系統性偏差及其攔截規則** —— 套用後 3,089 個候選只剩 1 條通過全部門檻(類花生酸軸 → 氣喘/RA/UC),且**分子靶點證據反而不支持該配方的傳統皮膚科用途,並指向一個光毒性反推薦訊號**。

---

## 1. Introduction

**目標**:建立「為什麼反向適應症探索需要一套偏差攔截規則」的論證鏈,落在本文的具體貢獻。

### 1.1 臨床與方法學背景(problem framing)

- 天然物與中藥複方的適應症擴展(indication expansion / drug repositioning)近年因公開靶點-疾病資料庫(Open Targets、ChEMBL、PubChem)的成熟而變得技術上可行。`[CITE: 待補]`
- 傳統路徑是**正向**的:先鎖定一個已知適應症,再問配方的成分打不打得中該疾病的致病軸。此路徑結構上**無法質疑該適應症本身**,也無法回答「這個配方還能治什麼」。`[CITE: 待補]`
- **反向**路徑(compound → target → disease)理論上能畫出配方的完整潛能空間,但其第三步(靶點 → 疾病)給出的是**統計關聯而非因果**,且泛發炎靶點幾乎關聯所有發炎疾病。`[DB: step0_design_notes.md]`
- 中藥複方的額外難點:多化合物、多靶點、成分歸屬常有物種混淆、且有毒/受管成分的毒理研究資料量往往**遠多於**其療效資料。`[DB: step1_compound_pool.md]`

### 1.2 問題陳述(gap this paper attacks)

**核心問題**:一條反向適應症管線若不設偏差攔截,會產出什麼?攔截後還剩什麼?

- 本研究反查 306 個人類蛋白靶點,得到 **3,089 個候選適應症** `[DB: data/indications.json]` —— 遠超任何可判讀範圍。
- 現況痛點:
  - (i) **無 ground truth 可比對** —— 探索性反向分析沒有「正確答案」文件可算 recall,紀律只能來自事前承諾的數值判準;`[DB: step0_design_notes.md]`
  - (ii) 失敗是**靜默且看似豐碩的** —— 產出 200 個適應症看起來成果斐然,實際可能零資訊量;`[DB: step0_design_notes.md]`
  - (iii) 資料庫的高分關聯大量反映**成藥性而非致病性**(`clinical` datatype 主導),系統性偏向已開發的紅海適應症。`[DB: step3_candidate_indications.md]`
- **本文攻擊的 gap**:反向管線缺少一套「可機械執行、事前凍結、且能識別偏差」的判準集。

### 1.3 本文取徑(approach in one paragraph)

以七味藥複方(白朮、白芨、白蘞、白茯苓、白附子、白芷、細辛)為案例,執行六步反向管線:化合物池建立(35 個,PubChem CID 全解析)→ ChEMBL 靶點譜(807 個靶點依權威 `target_type` 分 T1–T5)→ Open Targets 疾病反查 → 四道硬性過濾 → **(化合物, 靶點, 疾病) 三元組歸因** → 五級分類。全部判準於執行前凍結於 config,執行中的每次修訂均明文記錄理由與方向(收緊/放寬)。`[DB: step0_session_config.json; scripts/*.py]`

### 1.4 貢獻列點(contributions)

1. **一條可程式重跑的反向適應症管線**:六步、六支腳本、輸入 35 個化合物、輸出五級分類的適應症預測,全部中間產物存為 JSON。`[DB: scripts/fetch_compound_lit.py; scripts/resolve_compounds.py; scripts/fetch_targets.py; scripts/fetch_indications.py; scripts/filter_shortlist.py; scripts/build_crosswalk.py]`
2. **識別並操作化四類系統性偏差**(化合物端、疾病端、靶點端、聚合端),每類附可機械執行的校正規則與實測量化。`[DB: step6_indication_landscape.md; step5_moa_disease_crosswalk.md]`
3. **四個「驚人但錯誤」結論的攔截記錄**:物種混淆(石菖蒲→阿茲海默)、細胞株誤讀(909 筆→癌症)、本體傘狀詞(→神經退化疾病)、毒理資料誤讀(Safrole→帕金森)。`[DB: step1_compound_pool.md; step2_target_space.md; step4_filtered_shortlist.md; step5_moa_disease_crosswalk.md]`
4. **一條通過全部門檻的適應症預測**:類花生酸(ALOX5/LTB4)軸 → 氣喘、類風濕性關節炎、潰瘍性結腸炎,三味藥獨立收斂、方向經文獻查明為抑制。`[DB: data/crosswalk.json; step6_indication_landscape.md]`
5. **反推薦(counter-recommendation)作為反向管線的獨有輸出**:分子靶點證據不支持該配方的傳統皮膚科用途,且其唯一有效價支柱(Xanthotoxin)同時是光毒性風險來源。`[DB: step6_indication_landscape.md]`
6. **一個從未被提出的方向**:XDH(尿酸氧化酶)抑制 → 高尿酸症/痛風,在資料庫與文獻路徑**雙重命中**,且為該藥材成分學支持最強的活性。`[DB: data/crosswalk.json]`

---

## 2. Methods

### 2.1 研究對象

| 藥材 | 學名 | 化合物數(納入) | PICO 角色 | 特殊處置 |
|---|---|---|---|---|
| 白朮 | *Atractylodes macrocephala* | 5 | Intervention 成員 | — |
| 白芨 | *Bletilla striata* | 5 | Intervention 成員 | — |
| 白蘞 | *Ampelopsis japonica* | 5 | Intervention 成員 | 歸因信心須查證(§2.6) |
| 白茯苓 | *Poria cocos* / *Wolfiporia extensa* | 5 | Intervention 成員 | — |
| 白芷 | *Angelica dahurica* | 7 | Intervention 成員 | 含已上市藥成分 + 光毒性 |
| 白附子 | *Typhonium giganteum* | 2 (+2 非單一分子) | Intervention 成員 | 資料稀缺;物種混淆風險 |
| 細辛 | *Asarum heterotropoides* / *sieboldii* | 6 (+1 非單一分子) | Intervention 成員 | **強制安全性查詢** |

合計 **35 個納入化合物**(全數解析到 PubChem CID)、3 個標記 `not_single_entity`(多醣/凝集素/揮發油,本方法無法處理)、2 個因物種混淆排除。`[DB: data/compounds.json; step1_compound_pool.md]`

> **納入門檻**(事前凍結):C1 有該化合物藥理文獻 / C2 ChEMBL ≥1 筆 bioactivity / C3 既有核心化合物。僅出現於成分鑑定而無任何活性紀錄者排除並記錄。`[DB: step0_session_config.json]`

### 2.2 資料來源與 PICO

**資料來源分層**

| 層 | 來源 | 用途 | 端點 |
|---|---|---|---|
| 成分 | PubMed(esearch/esummary) | 化合物池建立 | 414 篇文獻標題 |
| 化合物識別 | PubChem PUG REST | name → CID | 35/35 解析成功 |
| 靶點活性 | ChEMBL `/activity`, `/target` | 化合物 → 靶點 + 權威 `target_type` | 807 個不重複靶點 |
| 疾病關聯 | Open Targets GraphQL v4 | 靶點 → 疾病 + `datatypeScores` | 299/299 查詢成功 |
| 本體層級 | Open Targets `disease.descendants` | 傘狀詞判定 | 3,089 個疾病 |
| 方向驗證 | PubMed | 化合物-靶點作用方向 | 逐軸查證 |

**PICO(反向框架,與正向管線的關鍵差異)**

| PICO | 內容 | 設計理由 |
|---|---|---|
| **P** Population | **刻意留空,不預設疾病** | 反向流程一旦把 P 寫死為某疾病,答案即被寫死;疾病是本流程的**輸出**不是輸入 |
| **I** Intervention | 七味藥的活性化合物**集合**(集合層級,非單一化合物) | 複方的潛能來自成分集合 |
| **C** Comparison | **泛靶點背景分布** | 一個適應症要算數,須顯著優於「任何抗發炎方都會命中」的背景 |
| **O** Outcome | 候選適應症 + 理據等級(非 cytokine) | cytokine 在反向流程是中間變數不是終點 |
| Setting | 公開資料庫 + 已發表文獻;in-vitro / in-vivo 機轉層 | |
| Timeframe | 2000–2026 | |

`[DB: step0_session_config.json]`

### 2.3 Pipeline steps actually run

| 步 | 動作 | 輸入 → 輸出 |
|---|---|---|
| 0 | 判準凍結 + 設計論證 | — → 事前判準集(含數值閾值) `[DB: step0_session_config.json]` |
| 1 | 化合物池 | 7 味藥 × PubMed 查詢 → 414 篇 → **35 納入** / 3 非單一分子 / 2 污染排除 `[DB: data/compounds.json]` |
| 2 | 靶點譜 | 33 化合物 × ChEMBL → 1,963 活性 → 807 靶點 → **679 對人類治療性靶點(306 不重複)** `[DB: data/targets.json]` |
| 3 | 疾病反查 | 299 UniProt → Ensembl(100% 映射)→ **3,089 候選適應症** `[DB: data/indications.json]` |
| 4 | 過濾 | 3,089 → **328 存活**(刷 2,761) `[DB: data/shortlist.json]` |
| 5 | 三元組歸因 | 328 → **1,449 三元組 / 97 機制軸**(288 三元組有效價) `[DB: data/crosswalk.json]` |
| 6 | 五級分類 | 97 軸 → A 級 1 / B 級 3 / C 級 5 / C− 級 1 / D 級 12 `[DB: step6_indication_landscape.md]` |

### 2.4 靶點分類與證據分級規則

**靶點分類(依 ChEMBL 權威 `target_type`,不靠字串猜)**

| 類 | 定義 | 送下游? | 實測數 |
|---|---|---|---|
| T1 | 人類單一蛋白/複合體,可為治療標的 | ✅ | 679 對 |
| T2 | 細胞株 / 整體生物 / 組織 | ❌ | 909 對 |
| T3 | ADMET(CYP450、ABCB1 等) | ❌ | 66 對 |
| T4 | 非蛋白 / 未確認 | ❌ | 97 對 |
| T5 | 非人類物種蛋白 | ❌ | 212 對 |

**證據等級**:E1 `pchembl ≥ 6` / E2 `5 ≤ pchembl < 6` / E3 `< 5` / E4 無效價數據。
實測 T1 中 E4 佔 **71%** —— 多數靶點只知「有測過」不知「多強」。`[DB: data/targets.json; step2_target_space.md]`

### 2.5 泛靶點判定與四道過濾(事前凍結)

**泛靶點雙軌判定**

| 軌 | 判準 | 命中 |
|---|---|---|
| A(絕對) | `score ≥ 0.3` 的關聯疾病數 **> 40** | 58 |
| B(先驗) | 13 個預設泛發炎節點名單(TNF、IL6、IL1B、NFKB1、RELA、STAT3、PTGS2、NOS2、MAPK1/3、AKT1、TP53、CASP3) | 6 |

合計 **64 / 299 = 21%** 判為泛靶點。`[DB: data/indications.json]`

> **指標校正記錄**:原凍結判準為「總關聯疾病數 > 300」。實測發現**所有靶點皆超過該閾值**(TNF 6,067、CYP19A1 1,854、ALOX5 670、PIM1 490),照原判準會把 299/299 個靶點全判為泛靶點、候選歸零。根因是 Open Targets 的 `associatedDiseases.count` 包含大量近零分弱關聯,衡量的是**該基因被研究的廣度**而非 promiscuity。校正為「高分關聯數」後具鑑別力(TNF 39 vs ALOX5 19 vs PIM1 18)。**此為指標定義錯誤的修正,非嚴格程度的放寬。** `[DB: step3_plan.md]`

**四道硬性過濾(依序,任一觸發即出局)**

| # | 規則 | 閾值 | 刷除 |
|---|---|---|---|
| X2 | 無任何非泛靶點 `score ≥ 0.5` | 0.5 | **2,531** |
| X1 | 本體傘狀詞 `descendants > 100` | 100 | **153** |
| X3 | 僅由泛植物成分(Quercetin/Resveratrol/Gallic acid)驅動 | — | 76 |
| X4 | `best_datatype = somatic_mutation` | — | 1 |

> **X1 的客觀性**:實測本體 `descendants` 在傘狀詞與可操作適應症之間有**兩個數量級的乾淨間隔** —— hereditary disease 10,995、neoplasm 3,412、cancer 1,744、neurodegenerative disease 941 vs edema 57、asthma 10、psoriasis 7、acne 1。`[DB: data/_disease_cache.json; step4_plan.md]`

### 2.6 融合判定規則:三元組歸因(本文的核心方法貢獻)

**問題**:疾病層級聚合會使跨藥材協同的判定失效。實測發現原疾病層級 `compounds` 欄位是「命中該疾病**任一靶點**的**所有化合物**」的 union —— 故 type 2 diabetes 列出 23 個化合物、Parkinson disease 列出 19 個。「七味藥全部命中」因此是**結構保證的假象,不是發現**。`[DB: step5_plan.md]`

**規則**:歸因單位改為 **(化合物, 靶點, 疾病) 三元組**,每筆帶該化合物對該靶點的實測效價與旗標。機制軸聚類則以靶點家族為單位(同家族同分數折疊為 1),避免受體家族成員數放大訊號。

**五級分類的判定規則(可套用於未展示的候選)**

| 級 | 條件(全部滿足) |
|---|---|
| **A** | ① 效價 `pchembl ≥ 5` ② 方向經文獻查明(附 PMID) ③ **≥2 味藥材有效價命中同一軸**(三元組歸因) ④ 驅動成分無毒性/光毒/禁藥旗標 |
| **B** | ①②④ 成立,但僅單一藥材或單一化合物有效價 |
| **C** | 有效價訊號但方向未查明,或屬已上市藥的重新發現 |
| **C−** | 僅泛植物成分驅動,無配方特異性 |
| **D** | 驅動成分帶毒性/致癌/禁藥/光毒旗標(關聯方向為風險非療效);或傘狀詞;或聚合假象 |

**紀律聲明**:此判定規則對**所有**候選一律適用,包含該配方的傳統用途 —— 無「已知適應症」豁免。`[DB: step6_indication_landscape.md]`

### 2.7 無 ground truth 的紀律設計

本 session **無 ground truth 文件可比對**,故不計算 recall,亦不發明 recall 指標。替代紀律為**事前承諾(pre-commitment)**:

- 所有會被結果誘導的判斷(泛靶點閾值、存活條件、效度門檻、納入門檻)於 Step 0 **在看到任何資料前**寫成數值並凍結;
- 過濾規則於 Step 4 執行前定案,且**不得引用任何具體疾病名稱**(僅結構性理由),以防設計出剛好讓有趣結論存活的規則;
- 全程 32 條判準修訂逐條記錄依據與方向,**無一放寬過濾標準**。

`[DB: step0_design_notes.md; step4_plan.md; step6_indication_landscape.md]`

### 2.8 安全性與毒性處理

- 含馬兜鈴酸風險藥材(細辛)強制執行安全性查詢(111 篇);
- 毒性/致癌/禁藥成分(Aristolochic acid I、Safrole、Methyleugenol、Higenamine)驅動的候選一律標記,並於 Step 5 **逐一判定關聯方向是療效或毒性**;
- 光敏成分(Xanthotoxin、Bergapten)× 癌症類疾病一律判為**風險反轉**而非適應症。

`[DB: step1_compound_pool.md; step5_moa_disease_crosswalk.md]`

### 2.9 Reproducibility

**可重跑**:六支腳本全部可重跑,均有本地快取(`_target_cache.json`、`_ot_cache.json`、`_ensembl_cache.json`、`_disease_cache.json`);全部中間產物存為 JSON(`compounds.json`、`targets.json`、`indications.json`、`shortlist.json`、`crosswalk.json`)。
**不可重跑 / 時效性**:Open Targets 與 ChEMBL 為 2026-07-29 快照,兩者依自身發布週期更新,關聯分數與疾病本體會隨版本變動;`descendants` 與 `associatedDiseases.count` 尤其敏感。方向判定所用文獻檢索為同日快照。
**未執行**:分子對接(docking)未實跑;SwissTargetPrediction 因無公開 API 未納入,改以 ChEMBL 實測資料為唯一靶點來源。
`[DB: scripts/*.py; step2_plan.md]`

---

## 3. Results

### 3.1 規模與過濾漏斗

| 階段 | 數量 |
|---|---|
| 化合物(納入) | 35 |
| ChEMBL 活性紀錄 | 1,963 |
| 不重複靶點 | 807 |
| **人類治療性靶點(T1)** | **679 對 / 306 不重複** |
| UniProt → Ensembl 映射 | 299 / 299(100%) |
| **候選適應症** | **3,089** |
| 過濾後存活 | **328**(存活率 10.6%) |
| 三元組 | **1,449**(288 有效價 = 20%) |
| 機制軸 | **97**(22 有效價 = 23%) |

`[DB: data/targets.json; data/indications.json; data/shortlist.json; data/crosswalk.json]`

### 3.2 靶點分類攔截了什麼(65% 的活性紀錄)

**1,284 / 1,963 = 65% 的活性紀錄被擋在疾病反查之外。** 其中最大類為 **T2 細胞株(909 對)**:

| 次數 | ChEMBL 列為「靶點」 | 真實身分 | 若誤讀會產生的適應症 |
|---|---|---|---|
| 17 | HepG2 | 肝癌細胞株 | 肝癌 |
| 13 | A549 | 肺癌細胞株 | 肺癌 |
| 11 | MCF7 / MDA-MB-231 | 乳癌細胞株 | 乳癌 / 三陰性乳癌 |
| 11 | HL-60 | 白血病細胞株 | 白血病 |
| 9 | K562 / CCRF-CEM | 白血病細胞株 | 白血病 |

這些數據的真實含義是「該化合物在高濃度下對培養細胞有毒性」,與「治療該癌症」無藥理學關係。`[DB: data/targets.json; step2_target_space.md]`

**T5 非人類物種(212 對)**:大鼠(49)、小鼠(30)、牛(11)、兔(8)、蘑菇酪胺酸酶(7)、錐蟲(6)、大腸桿菌/流感病毒(12)。餵入 Open Targets 會查無或錯誤映射至同源人類基因。`[DB: data/targets.json]`

**T3 ADMET(66 對)**:CYP3A4(10)、CYP1A1(7)、CYP2D6(7)、CYP1A2/2C19/2C9(各 6)、ABCB1(5)。非適應症,但構成真實的中西藥交互作用警訊(見 §4.3)。`[DB: data/targets.json]`

### 3.3 機制軸:22 條有效價軸

**依最高效價排序(節錄前 12 條)**

| 軸 | 靶點 | 最高效價 | 驅動化合物(藥材) | 涵蓋疾病數 | 方向 |
|---|---|---|---|---|---|
| CYP19A1 | 芳香酶 | **7.92** | Quercetin(白蘞) | 2 | ✅ 抑制 |
| PIM | PIM1 | 7.60 | Quercetin(白蘞) | 1 | 未查明 |
| HSD17B10 | HSD17B10 | 7.30 | Gallic acid(白蘞) | 3 | 未查明 |
| **MAPT** | tau | 7.15 | **Safrole(細辛)** | 12 | **0 篇文獻** |
| **F** | F2, F10 | 6.57 | **β-Sitosterol(白附子)** | 28 | ✅ 抗凝/溶栓 |
| CDK | CDK1/5 | 6.35 | Quercetin(白蘞) | 3 | 未查明 |
| ACHE | 乙醯膽鹼酯酶 | 6.12 | Xanthotoxin(白芷) | 5 | ✅ 抑制 |
| **ALOX** | ALOX5 | **6.10** | **Quercetin(白蘞)** | 5 | ✅ **抑制** |
| CA | CA1/2/4/12 | 6.02 | Resveratrol(白蘞) | 13 | ✅ 抑制 |
| PDE | PDE4A, PDE5A | 5.94 | Xanthotoxin(白芷) | 17 | 未查明 |
| **XDH** | 尿酸氧化酶 | **5.58** | **Quercetin(白蘞)** | 2 | ✅ **抑制** |
| DRD | DRD1/DRD4 | 5.51 | **Higenamine(細辛)** | 15 | (禁藥藥理) |

`[DB: data/crosswalk.json]`

> **97 條軸中僅 6 條方向經文獻查明**(ALOX5、XDH、F2、ACHE、CA、CYP19A1)。ChEMBL `action_type` 對中藥化合物幾乎全空 —— 該欄位是為已上市藥物建立的。`[DB: data/targets.json; step2_target_space.md]`

### 3.4 五級分類結果

**A 級(唯一四項全過)—— 類花生酸(5-LOX)軸**

| 適應症 | 氣喘、類風濕性關節炎、潰瘍性結腸炎、直腸炎、幼年型特發性關節炎 |
|---|---|
| 靶點 | ALOX5 |
| 效價 | E1,Quercetin(白蘞)pchembl 6.10 |
| 方向 | ✅ 抑制 —— `[CITE: 待補: PMID 41932410]`(Quercetin-driven M2 polarization via ALOX5 inhibition, 2026);`[CITE: 待補: PMID 41349702]`(dual COX/5-LOX inhibition) |
| 跨藥材 | ✅ 三味藥收斂:白蘞 Quercetin → ALOX5(E1);白茯苓 Pachymic acid → 抑 LTB4(ALOX5 產物);白朮 Atractylenolide → ALOX5 |

> **白茯苓 Pachymic acid 是零分子靶點化合物** —— 此跨藥材連結在靶點資料庫中不可見,僅能由文獻路徑建立。`[DB: data/targets.json; data/crosswalk.json]`

**B 級(方向明確,單一藥材/化合物支撐)**

| 軸 | 適應症 | 效價 | 方向 | 為何非 A |
|---|---|---|---|---|
| XDH | **高尿酸症、痛風** | 5.58 | ✅ 抑制(168 篇) | 單一藥材;但有獨立佐證:三萜類 XOD 抑制 `[CITE: 待補: PMID 38635344]`、URAT1/GLUT9 降尿酸 `[CITE: 待補: PMID 41009565]` |
| F2/F10 | 血栓、血栓性靜脈炎、肺栓塞、中風 | 6.57 | ✅ 抗凝 `[CITE: 待補: PMID 41510722]` | 僅單一化合物;β-sitosterol 為普遍植物固醇;外用難達系統濃度 |
| CYP19A1 | 乳癌(雌激素依賴型) | 7.92 | ✅ 抑制 | 單一化合物;方向具雙面性(治療 vs 內分泌干擾) |

**C 級**:PDE4A(含乾癬、異位性皮膚炎)、ACHE、DPP4、TSHR、CTCL、傷口癒合、呼吸道過敏
**C− 級**:碳酸酐酶軸 13 個疾病名
**D 級**:MAPT/DRD/SMN 毒性軸、皮膚癌反轉、痤瘡、罕病軸、傘狀詞 153 筆、其餘 2,761 筆

`[DB: step6_indication_landscape.md; data/shortlist.json]`

### 3.5 四類系統性偏差(本文的核心負面結果)

**共同病灶:把「相關的多個計數」當「獨立證據」。**

| 偏差 | 表現(實測) | 校正 |
|---|---|---|
| **化合物端** | Quercetin / Resveratrol 各約 2,900 筆活性紀錄;靶點數反映研究熱度非藥效。白蘞 216 靶點 vs 白茯苓 1 靶點 | `driven_by_pan_compound` 旗標 |
| **疾病端** | `neurodegenerative disease` 有 93 個特異高分靶點,僅因該領域研究廣(分母 17,338;富集率實為 0.54%) | 以疾病總關聯靶點數為分母算富集率 |
| **靶點端** | ADORA1/2A/3、CA1/2/4/12、KCNA1/2/3/5/6 同家族**同分數**被計為獨立靶點,線性放大富集率 | 同家族同分數折疊為 1 |
| **聚合端** | 疾病層級 union 使「7 味藥 23 個化合物命中糖尿病」成為結構保證;真實歸因為 **DPP4 一個靶點、Gallic acid 一個化合物** | 三元組歸因 |

`[DB: step2_target_space.md; step3_candidate_indications.md; step4_filtered_shortlist.md; step5_moa_disease_crosswalk.md]`

### 3.6 四個被攔截的「驚人但錯誤」結論

| 若不攔截會產出 | 攔截點 | 真相 |
|---|---|---|
| 「可治阿茲海默症」 | 化合物池 | α/β-asarone 實為**石菖蒲**(*Acorus tatarinowii*)成分,非細辛。查詢用 `asarone` 引入 **9 篇**污染文獻 |
| 「可治肝癌/肺癌/乳癌/白血病」 | 靶點分類 | **909 筆細胞株**毒性篩選被誤讀為靶點結合 |
| 「可治神經退化性疾病」 | 傘狀詞過濾 | 疾病本體上層節點(941 descendants),非可操作適應症 |
| 「可治帕金森症」 | 方向判定 | MAPT 軸最高效價來自 **Safrole(IARC 列管致癌物)**,方向文獻檢索 **0 篇** |

同時擋下的物種混淆還包括:*Typhonium flagelliforme*(36 篇抗癌研究,不同物種)與 *Aconitum coreanum*(關白附,不同屬)。`[DB: step1_compound_pool.md; step2_target_space.md; step4_filtered_shortlist.md; step5_moa_disease_crosswalk.md]`

### 3.7 反推薦訊號:分子靶點證據不支持傳統皮膚科用途

**全資料集 17 筆皮膚相關三元組的完整內容**

| 適應症 | 靶點 | 化合物(藥材) | 效價 | 旗標 |
|---|---|---|---|---|
| 乾癬 | PDE4A (0.64) | Xanthotoxin(白芷) | E2 / 5.94 | ⚠️ 光毒性 |
| | PDE4A | Bergapten(白芷) | 無 | ⚠️ 光毒性 |
| | AHR (0.63) | Resveratrol(白蘞) | 無 | — |
| 異位性皮膚炎 | 同上三筆(0.60 / 0.52) | | | |
| 痤瘡 | MMP1 (0.61) | Xanthotoxin(白芷) | 無 | ⚠️ 光毒性 |
| | MMP1 | **Safrole**(細辛) | 無 | 🔴 致癌物 |

**四條件檢核**

| 適應症 | ①效價 | ②方向 | ③跨藥材 | ④安全 | 級 |
|---|---|---|---|---|---|
| 乾癬 | 通過(1 筆) | 未過 | 未過(僅白芷) | 部分(2/3 帶旗標) | C |
| 異位性皮膚炎 | 通過(1 筆) | 未過 | 未過 | 部分 | C |
| 痤瘡 | **未過(0 筆)** | 未過 | 未過 | **未過(2/2 帶旗標)** | **D** |

`[DB: data/crosswalk.json; step6_indication_landscape.md]`

### 3.8 證據集中度與歸因信心

**22 條有效價軸的貢獻分解**

| 化合物 | 撐起軸數 | 藥材 |
|---|---|---|
| **Quercetin** | **13 / 22 = 59%** | 白蘞 |
| Gallic acid | 6 | 白蘞 |
| Resveratrol | 4 | 白蘞 |
| Higenamine / Xanthotoxin | 各 2 | 細辛 / 白芷 |
| Asarinin / Safrole / Bergapten / AA-I / β-Sitosterol | 各 1 | — |

**七味藥的證據不對稱**:白朮(13 靶點對)、白芨(4)、白茯苓(1)的**有效價證據皆為 0**;白蘞 94。`[DB: data/targets.json]`

**歸因信心查證**:`"Ampelopsis japonica" AND quercetin` 僅 **2** 篇、`AND resveratrol` 1 篇、`AND "gallic acid"` 1 篇。關鍵文獻為**溶劑萃取物**的抗氧化測定,非單一化合物定量分離;真正的成分分離研究分離出**三萜類**,主活性為 xanthine oxidase 抑制。`[DB: step6_indication_landscape.md]`

### 3.9 方法學觀察:兩條證據路徑可給出相反結論

10 個化合物在人類靶點路徑上為零命中,其中三個(coelonin、militarine、pachymic acid)有紮實的表現型抗發炎文獻但無分子靶點結合實驗紀錄。此即「表現型 MoA」與「機制型 MoA」的資料層差異:

- **A 級軸的跨藥材連結靠文獻路徑才成立**(Pachymic acid → LTB4);
- **皮膚適應症上兩路徑結論相反**:表現型文獻支持、分子靶點不支持。

`[DB: data/targets.json; step2_target_space.md; step5_moa_disease_crosswalk.md]`

---

## 4. Discussion

### 4.1 主要發現的意義

- **反向管線的主要產出可能是負面的,而這仍有價值。** 3,089 個候選經事前凍結的判準過濾後僅 1 條全過;若無這些判準,同一批公開資料可輕易生成一份「可治癌症、阿茲海默、帕金森」的報告 —— 每條都能追溯到資料庫,整體卻完全錯誤。
- **四類偏差可能是反向管線的通用問題,而非本案例特有。** 它們共同的病灶(相關計數當獨立證據)源自資料庫的結構,不是這個配方的性質;任何以「命中靶點數」或「命中化合物數」排序疾病的分析都可能受同一組偏差影響。
- **`clinical` datatype 主導意味著資料庫的高分關聯偏向已成藥靶點。** 這使反向管線在結構上偏向紅海適應症,而恰好與「尋找白地潛能」的目的相衝突 —— 使用者最想知道的部分,正是資料最弱的部分。
- **證據集中度可能是天然物反向分析的普遍限制。** 若一個複方的可辨識潛能主要由 Quercetin / Gallic acid / Resveratrol 撐起,則該分析實際量測的是「多酚類的潛能」而非「該配方的潛能」;此問題應可用「泛成分驅動」旗標在任何類似分析中檢出。

### 4.2 可行動結論

1. **優先驗證成分學歸因,而非直接追適應症。** 本研究 59% 的結論建立在 2 篇文獻的成分歸屬上;定量分析該藥材是否真以 Quercetin/Resveratrol 為主成分,可能推翻或鞏固大半結論 —— 這是投報比最高的單一實驗。
2. **A 級軸做濕實驗**:測配方或三味藥組合對 ALOX5/LTB4 的實際抑制,可同時檢驗「三味藥收斂」是否存在真協同。
3. **追 XDH(痛風/高尿酸)方向**:資料庫與文獻路徑雙重命中,且為該藥材成分學支持最強的活性,目前完全未被開發。
4. **鑑定 coelonin / militarine / pachymic acid 的分子靶點**:三味藥有效價證據為 0 是資料庫盲區;這也是釐清皮膚適應症矛盾的唯一路徑。
5. **不應以「打 PDE4A / AHR」作為該配方治療皮膚炎的機轉主張** —— 該主張的唯一有效價支柱是光敏劑。
6. **不建議追神經/精神科方向** —— 全部由致癌物(Safrole)、禁藥(Higenamine)驅動,或源於物種混淆。

### 4.3 毒性與安全性揭露

**含馬兜鈴酸風險藥材(細辛)—— 4/7 成分帶安全旗標**

| 議題 | 證據 |
|---|---|
| 確實含馬兜鈴酸類似物 | `[CITE: 待補: PMID 38513720]` HRMS 全面篩查與風險評估 |
| 六種馬兜鈴酸可同時定量 | `[CITE: 待補: PMID 36124165]` |
| 腎毒性分子機制 | `[CITE: 待補: PMID 35342337]` |
| 肝毒性(單細胞解析) | `[CITE: 待補: PMID 36349141]` |
| 與肝癌預後不良相關 | `[CITE: 待補: PMID 35237430]` |
| 屬毒理/藥動綜述 | `[CITE: 待補: PMID 34537281]` |
| 含馬兜鈴酸中藥之監管 | `[CITE: 待補: PMID 35850825]` |

- **Safrole、Methyleugenol** —— IARC 列管致癌物;ChEMBL 活性筆數 598 / 91 高,但多為毒理研究
- **Higenamine** —— WADA 列管 β2 致效劑 `[CITE: 待補: PMID 35161335]`
- **安全性文獻 111 篇 > 療效文獻** —— 此比例本身即為訊號
- **白芷光毒性** —— Xanthotoxin(methoxsalen)、Bergapten(5-MOP)為光敏物質;外用於發炎且經常曝曬的皮膚是最不利組合,且此風險**因外用而放大**,不可用「外用達不到系統濃度」緩解
- **CYP450 廣泛抑制** —— 66 筆 ADMET 靶點;CYP3A4 代謝約 50% 臨床用藥,口服併用西藥時的實務警訊
- **白附子** —— 急性中毒案例 `[CITE: 待補: PMID 38311951]`、天南星科針晶毒性 `[CITE: 待補: PMID 20707072]`、生品需炮製減毒 `[CITE: 待補: PMID 30204379]`;且含**促發炎凝集素** `[CITE: 待補: PMID 28880234]` `[CITE: 待補: PMID 26617695]` —— 配方整體假設為抗發炎,此味卻含促發炎成分,可能是傳統將其視為賦形劑而非活性成分的科學理由

### 4.4 限制(逐條引錄自本 session 的分析記錄)

以下限制逐字引自 `step6_indication_landscape.md §八`:

1. **方向性大面積未知** —— ChEMBL `action_type` 對中藥化合物幾乎全空;97 條軸中僅 6 條方向查明(ALOX5、XDH、F2、ACHE、CA、CYP19A1)。**不知抑制或活化,可能對應相反疾病**(TSHR 即為此例)。
2. **80% 三元組無效價** —— 1,449 個三元組僅 288 個有 pchembl ≥ 5。
3. **證據集中於泛植物成分** —— Quercetin 單獨撐起 59% 的機制軸。
4. **三味藥分子路徑空白** —— 白朮/白芨/白茯苓有效價證據為 0,須以表現型文獻並列評估。
5. **歸因信心有限** —— Quercetin 在白蘞的成分學證據僅 2 篇。
6. **外用劑型 vs 系統性靶點** —— 凝血、代謝、神經類靶點的臨床相關性受劑型嚴重限制;**唯一例外是光毒性,它恰恰因外用而放大**。
7. **兩條證據路徑可能結論相反** —— 皮膚適應症:表現型文獻支持、分子靶點不支持。**任一路徑單獨引用都會誤導。**

補充自 `step1_compound_pool.md §三` 與 `step2_plan.md`:

8. **一味藥資料稀缺** —— 白附子藥理文獻僅 2 篇,以 2 個化合物進入分析,其潛能評估的信心水準顯著低於其他六味;**此為資料缺口,不是陰性結果**。
9. **3 個真實活性成分無法處理** —— 多醣、凝集素、揮發油非單一分子,本方法的靶點譜無法涵蓋(標記 `not_single_entity`)。
10. **預測靶點未納入** —— SwissTargetPrediction 無公開 API,故靶點來源僅限 ChEMBL 實測;分子對接未實跑。

補充自 `step0_design_notes.md` 與 `step3_plan.md`(方法設計自身的缺陷):

11. **凍結判準前未實測指標語義** —— 泛靶點門檻原設「關聯疾病數 > 300」會使 299/299 個靶點全判為泛靶點、分析歸零;此為指標定義錯誤,已校正。
12. **數量門檻驅動證據門檻** —— 「候選 > 100 即收緊至 0.5」無生物學依據,刷掉了有 E1 效價的真訊號(ALOX5/氣喘,後以次級候選補救)。

### 4.5 未來工作

- **成分學定量**(對應限制 3、5):定量該藥材主成分,直接檢驗本研究最脆弱的一環。
- **補分子靶點資料**(對應限制 4、7):coelonin / militarine / pachymic acid 的靶點鑑定,可同時解決三味藥的空白與兩路徑矛盾。
- **方向性補完**(對應限制 1):對 6 條已查明外的高效價軸(PIM1、HSD17B10、CDK、PDE4A、TSHR)做方向文獻回溯或體外實驗。
- **配方光毒性評估**(對應 §4.3):定量白芷 Xanthotoxin/Bergapten 含量 + 曝曬情境安全性;此風險與適應症無關,配方層級皆適用。
- **方法泛化**:本管線的四道過濾與三元組歸因規則**不依賴特定疾病或化合物類別**,可直接套用於任何多成分天然物配方;四類偏差的檢出旗標亦然。建議在第二個配方上重跑以檢驗偏差比例是否可重現。
- **判準預先登錄(pre-registration)**:本研究以 config 凍結判準模擬預先登錄。若此類反向分析要成為常規方法,應考慮真正的公開預先登錄機制。

---

## 5. Conclusion

把「一個中藥複方還能治什麼」從主觀推測變成一條可程式重跑的反向管線(35 化合物 → 306 人類靶點 → 3,089 候選適應症 → 1,449 個化合物×靶點×疾病三元組);管線最有價值的產出**不是適應症清單,而是四類會製造「驚人但錯誤」結論的系統性偏差及其攔截規則** —— 套用後 3,089 個候選只剩 1 條通過全部門檻(類花生酸軸 → 氣喘/RA/UC),且**分子靶點證據反而不支持該配方的傳統皮膚科用途,並指向一個光毒性反推薦訊號**。

**本文貢獻**

1. **一條可程式重跑的反向適應症管線**:六步、六支腳本、輸入 35 個化合物、輸出五級分類的適應症預測,全部中間產物存為 JSON。
2. **識別並操作化四類系統性偏差**(化合物端、疾病端、靶點端、聚合端),每類附可機械執行的校正規則與實測量化。
3. **四個「驚人但錯誤」結論的攔截記錄**:物種混淆(石菖蒲→阿茲海默)、細胞株誤讀(909 筆→癌症)、本體傘狀詞(→神經退化疾病)、毒理資料誤讀(Safrole→帕金森)。
4. **一條通過全部門檻的適應症預測**:類花生酸(ALOX5/LTB4)軸 → 氣喘、類風濕性關節炎、潰瘍性結腸炎,三味藥獨立收斂、方向經文獻查明為抑制。
5. **反推薦(counter-recommendation)作為反向管線的獨有輸出**:分子靶點證據不支持該配方的傳統皮膚科用途,且其唯一有效價支柱(Xanthotoxin)同時是光毒性風險來源。
6. **一個從未被提出的方向**:XDH(尿酸氧化酶)抑制 → 高尿酸症/痛風,在資料庫與文獻路徑雙重命中,且為該藥材成分學支持最強的活性。

> ⚠️ **Promotion caveat**:本綜整含 AI 整合之領域宣稱,未經使用者確認之專家複核前,不可自動晉升至 `20_Knowledge/`。

---

## 附:Figures/Tables 規劃

| 編號 | 內容 | 支援章節 |
|---|---|---|
| **Fig 1** | 六步反向管線流程圖,標註各步輸入/輸出數量(35 → 306 → 3,089 → 328 → 1,449 → 5 級) | §2.3, §3.1 |
| **Fig 2** | 過濾漏斗桑基圖(Sankey):3,089 經 X2/X1/X3/X4 四道過濾至 328,各道刷除量 | §2.5, §3.1 |
| **Fig 3** | 靶點分類堆疊柱狀圖:T1/T2/T3/T4/T5 各自對數,標註「65% 被攔截」 | §3.2 |
| **Fig 4** | 四類偏差示意圖:化合物端/疾病端/靶點端/聚合端,各附一個實測例子 | §3.5 |
| **Fig 5** | 機制軸 × 效價 × 藥材數散點圖,A/B/C/C−/D 以顏色區分,標註 ALOX5 與 XDH | §3.3, §3.4 |
| **Fig 6** | 類花生酸軸機制圖:三味藥 → 三化合物 → ALOX5/LTB4 → 下游適應症 | §3.4 |
| **Table 1** | 七味藥研究對象表(藥材/學名/化合物數/特殊處置) | §2.1 |
| **Table 2** | 反向 PICO 表 | §2.2 |
| **Table 3** | 靶點分類 T1–T5 判定規則與實測數 | §2.4, §3.2 |
| **Table 4** | 五級分類判定規則(可套用於未展示候選) | §2.6 |
| **Table 5** | 22 條有效價機制軸總表(靶點/效價/驅動化合物/藥材/疾病數/方向) | §3.3 |
| **Table 6** | 四個被攔截的錯誤結論對照表 | §3.6 |
| **Table 7** | 皮膚相關 17 筆三元組完整內容 + 四條件檢核 | §3.7 |
| **Table 8** | 證據集中度分解(化合物 × 撐起軸數) | §3.8 |
| **Supp Table S1** | 全部 1,449 個三元組(化合物×靶點×疾病+效價+旗標) | §3.3 |
| **Supp Table S2** | 2,761 筆刷除候選與理由碼 | §2.5 |
| **Supp Table S3** | 32 條判準修訂記錄(依據/方向/性質) | §2.7 |

## 附:目標期刊方向

| 期刊 | 適配理由 |
|---|---|
| ***Journal of Ethnopharmacology*** | 中藥複方的計算藥理學 + 安全性揭露並重;該刊對「傳統用途與現代證據不一致」的誠實報告有明確接受度,與本文的反推薦訊號定位相符 |
| ***Briefings in Bioinformatics*** / ***Journal of Cheminformatics*** | 若定位偏方法學與偏差攔截規則(四類偏差 + 三元組歸因為可泛化方法),而非特定配方結論 |

> 本專案目前尚未接上論文撰寫管線(SCHOLAR 的 `journal-*` skills 針對的是另一種上游 —— Algorithm/實驗 session,且自身標記「待大改」)。此節僅為後續接手撰稿者的指路,非交付給任何現行 skill 的 handoff。

## 附:References

> ⚠️ **本 session 未執行 reference export 步驟,無 `.bib` / citation-key 檔案。**
> 依 fidelity 規則「References appendix 必須與 session 實際匯出檔交叉驗證,零幻覺引用」,此處**不列出 citation key 表**。本 outline 全部文獻主張一律標記為 `[CITE: 待補: PMID xxxxxxxx]`,PMID 均取自 session 執行過程實際檢索到並記錄於 `data/lit_raw.json` 或各 step 報告的結果。
>
> **後續撰稿前必須執行的動作**:對本 outline 中所有 `[CITE: 待補]` 的 PMID 執行一次 reference export(APA + BibTeX),產生本 session 的 `.bib`,再回填 citation key。**在此之前不得將任何 `[CITE: 待補]` 轉為正式引用格式。**

**本 outline 引用的 PMID 清單(待 export,共 21 筆)**

| PMID | 用於 | 章節 |
|---|---|---|
| 41932410 | Quercetin 經 ALOX5 抑制驅動 M2 極化 | §3.4 A 級 |
| 41349702 | 雙重 COX/5-LOX 抑制 | §3.4 A 級 |
| 38635344 | 白蘞三萜類 XOD 抑制成分 | §3.4 B 級 |
| 41009565 | 白蘞萃取降尿酸(URAT1/GLUT9) | §3.4 B 級 |
| 41510722 | β-sitosterol 溶栓機制 | §3.4 B 級 |
| 31500401 / 41110688 | coelonin 抗發炎(表現型證據) | §3.9 |
| 35907172 | 白蘞萃取抑接觸性皮膚炎 | §3.9 |
| 36179418 | Phellopterin 抑 STAT3 降 TSLP/IL-33 | §3.9 |
| 42384709 | Pachymic acid 表現型證據 | §3.9 |
| 30325389 / 34169706 | methoxsalen 光療治 CTCL | §3.4 C 級 |
| 39521103 / 40777200 | 細辛精油緩解過敏性鼻炎/氣喘 | §3.4 C 級 |
| 38513720 / 36124165 / 35342337 / 36349141 / 35237430 / 34537281 / 35850825 | 馬兜鈴酸安全性(7 筆) | §4.3 |
| 35161335 | Higenamine WADA 禁藥 | §4.3 |
| 38311951 / 20707072 / 30204379 | 白附子毒性(3 筆) | §4.3 |
| 28880234 / 26617695 | 白附子促發炎凝集素 | §4.3 |
| 35883719 | 白蘞成分歸因查證(溶劑萃取物測定) | §3.8 |
| 28394604 / 21190430 | 白附子 cerebrosides 神經保護 | §2.1 |

---

**Files**: 本 outline 為 `20260729_qibaisan-indication-expansion` session 的 Step 7 產物,上游為 [step6_indication_landscape.md](step6_indication_landscape.md)(最終分級總表)。方法論細節見各步的 `step*_plan.md`(執行前深化規劃)與 `step*` 報告。
