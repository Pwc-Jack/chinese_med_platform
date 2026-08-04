---
session_id: "20260729"
step: "3 — 候選適應症生成(執行完成)"
date: "2026-07-29"
status: "完成 — 含兩個必須在 Step 4 處理的結構性問題"
counts: {candidates: 3089, targets_queried: 299, pan_targets: 64, cancer_share: "27%"}
---

# Step 3 — 候選適應症清單(靶點 → 疾病反查)

> **執行依據**: [step3_plan.md](step3_plan.md) · **輸入**: [step2_target_space.md](step2_target_space.md) 的 299 個人類 T1 靶點
> **方法**: UniProt REST → Ensembl 映射 → Open Targets GraphQL `associatedDiseases` → promiscuity 標記 → 疾病層級聚合
> **腳本**: [scripts/fetch_indications.py](scripts/fetch_indications.py) · **產物**: [data/indications.json](data/indications.json)
> **⚠️ 本步不做存活判定** —— S1/S2/S3 是 Step 4 的職責。**產物含大量雜訊,這是預期的。**

---

## 一、執行結果總覽

| 項目 | 數字 |
|---|---|
| UniProt → Ensembl 映射 | **299 / 299 = 100%**(零失敗) |
| Open Targets 反查成功 | 299 / 299 |
| **候選適應症(去重疾病)** | **3,089** |
| 泛靶點(雙軌判定) | **64 / 299 = 21%** |
| 癌症類佔比(R9 檢查) | **27%** |
| `driven_by_pan_compound` 旗標 | 441 / 3,089 |

### 泛靶點雙軌判定實效

| 軌 | 判準 | 命中 |
|---|---|---|
| track_A(校正後) | score ≥ 0.3 的關聯疾病數 > 40 | **58** |
| track_B(先驗名單) | 13 個預設泛發炎節點 | **6**(AKT1, MAPK1, MAPK3, NFKB1, PTGS2, TP53) |

> **M11 校正證明有效**:校正後 64/299(21%)被判為泛靶點 —— 這是**有鑑別力的比例**。
> 若照 Step 0 原判準(總關聯數 > 300),**299 個靶點會全部被判泛靶點,候選歸零** —— 見 [step3_plan.md §六](step3_plan.md) 的 M11 說明。
> **track_B 接住了 A 軌漏掉的**:PTGS2(COX-2)、NFKB1 等的高分關聯數未達 40,但先驗名單正確捕獲。雙軌設計兌現。
> ⚠️ 先驗名單 13 個中僅 6 個實際出現在池中 —— **TNF / IL6 / IL1B / STAT3 / NOS2 / RELA / CASP3 並未被七白散化合物直接命中**。這修正了一個隱含預期:母 session 的 cytokine 軸(TNF-α/IL-6)是**細胞層級表現型讀出**,不是分子靶點結合 —— 呼應 [Step 2 §五](step2_target_space.md)「表現型 vs 機制型 MoA」的資料層證據。

---

## 二、✅ 內部效度檢查 —— 通過(3/3)

config `internal_validity_check` 的三個對照適應症(母 session 已證有 MoA 理據)**全部自行浮現**:

| 對照適應症 | 排名 | 特異高分靶點 | 命中藥材數 | 最高分 | 證據性質 |
|---|---|---|---|---|---|
| **psoriasis 乾癬** | **73** / 3,089 | 6 | 4 | 0.64 | clinical_driven |
| **atopic eczema 異位性皮膚炎** | **149** / 3,089 | 4 | 3 | 0.61 | clinical_driven |
| psoriasis vulgaris | 150 | 4 | 3 | 0.61 | clinical_driven |
| **acne 痤瘡** | **389** / 3,089 | 1 | **5** | 0.61 | clinical_driven |

**依 config 門檻:3/3 進入候選 → `pass` → 正常繼續。**

> **這個檢查的價值**:反向流程(完全不預設疾病、從 35 個化合物的 306 個靶點出發)**獨立重新發現了母 session 正向流程確認的三個適應症**。方法論的內部一致性成立。
> **但要誠實看排名**:乾癬 73 名、痤瘡 389 名 —— **它們不在前列**。這不是方法失效(門檻是「進入 A/B 級」不是「排前 10」),但揭示了下一節的問題。

---

## 三、🔴 問題一:排序被「傘狀泛稱」霸佔

依 `n_specific_hi_target_hits` 排序的前 20 名:

| 排名 | 特異高分靶點 | 藥材數 | 疾病 | 問題 |
|---|---|---|---|---|
| 1 | **93** | 6 | neurodegenerative disease | ⚠️ 傘狀泛稱 |
| 2 | 30 | 6 | Alzheimer disease | |
| 3 | 30 | 6 | Parkinson disease | |
| 4 | 29 | 7 | **hereditary disease** | ⚠️ 傘狀泛稱(且無意義) |
| 5 | 25 | 7 | type 2 diabetes mellitus | |
| 6 | 22 | 6 | **neoplasm** | ⚠️ 傘狀泛稱 |
| 7 | 20 | 6 | major depressive disorder | |
| 8 | 19 | 5 | **cancer** | ⚠️ 傘狀泛稱 |
| 9 | 19 | 5 | asthma | |
| 10 | 18 | 6 | **cardiovascular disorder** | ⚠️ 傘狀泛稱 |
| 13 | 18 | 5 | COVID-19 | ⚠️ 見下 |

**兩個獨立的問題**:

**(a) 傘狀泛稱(umbrella terms)**:`neurodegenerative disease`、`cancer`、`neoplasm`、`hereditary disease`、`cardiovascular disorder` 不是可操作的適應症 —— 它們是**疾病本體論(ontology)的上層節點**,自然聚集最多靶點關聯。「七白散可治神經退化性疾病」是**無法驗證也無法開發的陳述**。
→ **Step 4 須新增傘狀詞過濾**(依 EFO 本體層級或黑名單)。

**(b) 靶點數多 ≠ 有理據**:`neurodegenerative disease` 有 93 個特異高分靶點,是因為神經退化領域**被研究得極廣**,任何有數百個靶點的化合物集合都會命中。這是 **R10 研究強度偏差的疾病端版本** —— 我在 Step 2 只防了化合物端(`driven_by_pan_compound`),**沒防疾病端**。
→ **Step 4 須新增疾病端偏差校正**(如以該疾病的總靶點基數做正規化)。

> **誠實評估**:`n_specific_hi_target_hits` 這個排序指標,我在 [step3_plan.md §4.2](step3_plan.md) 設計時認為「最抗偏差」。**實測證明它抗了化合物端偏差,但完全沒抗疾病端偏差。** 這是本步的設計缺陷,已記為 M16。

---

## 四、🔴 問題二:癌症佔比 27% —— R9 檢查需判讀

[Step 2 §九](step2_target_space.md) 交接:「Step 3 若發現癌症類適應症大量湧現,代表 T2 攔截漏了」。

**實測:855 / 3,089 = 27% 為癌症類。** 需要判斷這是攔截失敗還是真實訊號。

**判讀結論:不是 T2 攔截失敗,原因有三**

1. **T2 已確實攔下** —— [data/targets.json](data/targets.json) 中 909 筆細胞株(HepG2/A549/MCF7/HL-60)標記 `tier=T2`,**未進入本步輸入**。本步 299 個輸入全部是 `SINGLE PROTEIN` 人類蛋白。
2. **癌症在 Open Targets 本體中佔比本就極高** —— 疾病本體裡癌症亞型數量龐大(各器官 × 各組織型),27% 接近該資料庫的基礎比率,非異常富集。
3. **`somatic_mutation` datatype 貢獻 432 筆** —— 這些關聯來自體細胞突變資料(癌症基因體學),與化合物活性無關,是 Open Targets 對「該基因在癌症中突變」的紀錄。

> **但仍有一個真實風險必須標記**:`skin basal cell carcinoma`、`skin squamous cell carcinoma`、`cutaneous melanoma` 出現在皮膚類候選前列(各 5 / 5 / 3 個特異高分靶點)。
> ⚠️ **這些極可能由白芷的 Xanthotoxin / Bergapten 驅動 —— 而那兩個化合物是光敏物質,PUVA 療法的已知風險正是「增加皮膚癌風險」。**
> **方向完全相反:它們是致癌風險,不是治療適應症。** Step 4/5 必須反轉解讀。這是 [Step 1 §二](step1_compound_pool.md) 標記「Xanthotoxin 有光毒性」的具體兌現。

---

## 五、皮膚類候選(與配方原用途最相關)

211 筆皮膚類候選,前列:

| 特異高分靶點 | 藥材數 | 最高分 | 疾病 | 判讀 |
|---|---|---|---|---|
| 13 | 4 | 0.58 | duodenal ulcer | (誤歸皮膚類,實為消化道) |
| **6** | **4** | **0.64** | **psoriasis 乾癬** | ✅ 對照組,已知 |
| 6 | 3 | 0.59 | edema 水腫 | 🟡 值得看 |
| 5 | 5 | 0.39 | skin basal cell carcinoma | ⚠️ **光毒性風險,非適應症** |
| 5 | 5 | 0.39 | skin squamous cell carcinoma | ⚠️ **同上** |
| **4** | **3** | **0.61** | **atopic eczema 異位性皮膚炎** | ✅ 對照組,已知 |
| 3 | 5 | 0.54 | cutaneous melanoma | ⚠️ **同上** |
| 2 | 4 | 0.57 | primary cutaneous T-cell lymphoma | ⚠️ **但 PUVA 確實用於治 CTCL —— 見下** |

> 🎯 **一條值得深追的線索**:**primary cutaneous T-cell lymphoma(CTCL,皮膚 T 細胞淋巴瘤)**。
> PUVA(psoralen + UVA)**是 CTCL 的標準治療之一**,而白芷的 Xanthotoxin(methoxsalen)**正是 PUVA 的光敏劑本體**。
> 這與其他癌症候選**性質不同**:不是細胞毒性誤讀,而是**有真實臨床先例的適應症**。Step 5 應優先驗證。
> ⚠️ 但必須誠實:這條的「發現」成分有限 —— methoxsalen 治 CTCL 是既有藥物知識,反向鏈的貢獻是**指出白芷含此成分**,而非發現新用途。

---

## 六、證據性質分布(M12)

| evidence_flavor | 數量 | 意義 |
|---|---|---|
| clinical_driven | 1,136 | ⚠️ 反映**成藥性**,可能是紅海 |
| **genetic_driven** | **1,095** | 🎯 **致病證據較硬,白地價值高** |
| somatic_mutation | 432 | 癌症基因體學,與化合物無關 |
| genetic_literature | 184 | |
| literature_driven | 151 | 需 Step 5 文獻背書 |
| animal_model | 60 | |
| affected_pathway | 31 | |

> **`clinical_driven` 佔 37%,證實了 [step3_plan.md 實測 4](step3_plan.md) 的擔憂**:Open Targets 的高分關聯大量來自「該靶點已有藥做過臨床試驗」,不是「該靶點驅動疾病」。
> 這正是 [mechanism-mapper](../../.claude/skills/mechanism-mapper/SKILL.md) 的紅線「databases rank by druggability, not mechanistic importance」與母 session [結案報告 §六-1](../FINAL_ground_truth_reconstruction_report.md) 的實測重現。
> **對「潛能」問題的直接影響**:使用者問的是「還能治什麼」(白地);`clinical_driven` 的高分項多半是**已被開發的紅海**。**Step 4 應優先看 `genetic_driven`。**

---

## 七、Step 4 存活判定預備

以 config 凍結的存活條件粗篩(**Step 4 才做正式判定**):

| 條件 | 符合數 |
|---|---|
| S1 預備(≥1 特異靶點 score ≥ 0.3) | 1,055 |
| S3 預備(≥2 味藥材 且 ≥1 特異高分靶點) | 843 |
| `driven_by_pan_compound`(僅 Quercetin/Resveratrol/Gallic acid 貢獻) | 441 |

> **R1 觸發判定**:config R1 定「Step 3 候選 > 100 個」即觸發泛靶點淹沒風險 → **3,089 遠超,R1 正式觸發**。
> config 的 R1 應對是「若仍 >100,收緊 S1 閾值至 0.5 並記錄」。**Step 4 執行時將照此收緊**,並疊加本步發現的兩個新過濾(傘狀詞、疾病端偏差)。

---

## 八、對 config 的修訂(依 R6 明文記錄)

| # | 修訂 | 依據 | 性質 |
|---|---|---|---|
| M11 | track_A 改「score≥0.3 關聯數 > 40」 | 原判準會全殺(299/299 皆 >300) | **指標校正**(見 [step3_plan.md §六](step3_plan.md)) |
| M12 | 新增 `evidence_flavor` | clinical 主導 = 成藥性偏差 | 新增誠實度 |
| M13 | 新增 `driven_by_pan_compound` | R10 化合物端偏差 | 新增更嚴限制 |
| M14 | 癌症佔比檢查關卡 | R9 驗證 | 新增檢查 |
| M15 | R4 解除(OT API 可用) | 實測 299/299 成功 | 依實測下修風險 |
| **M16** | **新增「傘狀泛稱過濾」+「疾病端偏差校正」** | **本步實測:排序被 umbrella terms 霸佔;`n_specific_hi_target_hits` 未防疾病端偏差(我的設計缺陷)** | **新增更嚴限制** |
| **M17** | **新增 R11「光毒性適應症反轉」** | 皮膚癌候選極可能是 Xanthotoxin/Bergapten 光毒性**風險**而非適應症 | **新增風險** |

> 七條全部收緊、校正或增加誠實度,**無一放寬過濾標準**。符合 R6。

---

## 九、Step 4 交接:五個必須處理的事

1. **R1 已觸發(3,089 » 100)** —— 照 config 收緊 S1 至 0.5,並疊加 M16 兩項新過濾。
2. **必須過濾傘狀泛稱** —— `neurodegenerative disease` / `cancer` / `neoplasm` / `hereditary disease` / `cardiovascular disorder` 等本體上層節點不是適應症。
3. **必須做疾病端偏差校正** —— 靶點數多可能只反映該疾病研究得廣(M16)。
4. **皮膚癌候選須反轉解讀**(R11)—— Xanthotoxin/Bergapten 的光毒性**風險**,不是治療適應症。唯一例外是 **CTCL**(PUVA 有真實臨床先例)。
5. **優先看 `genetic_driven` 而非 `clinical_driven`** —— 後者偏向已開發的紅海,前者才接近使用者問的「白地潛能」。

**已浮現值得深追的非傘狀線索**(Step 4 驗證後交 Step 5):
- **CTCL**(白芷 Xanthotoxin = PUVA 光敏劑,有臨床先例)
- **edema 水腫**(6 特異高分靶點 / 3 藥材)
- **type 2 diabetes / obesity**(25 / 17 特異高分靶點,7 味藥全命中 —— 但須先過傘狀詞與偏差校正)
- **asthma**(19 / 5 藥材;呼應 [Step 1](step1_compound_pool.md) 檢索到的細辛過敏性鼻炎/氣喘文獻,且 ALOX5 是氣喘標靶)
