---
session_id: "20260729"
step: "2 — 靶點譜(執行完成)"
date: "2026-07-29"
status: "完成"
counts: {T1_human: 679, T1_unique_targets: 306, T2_cellline: 909, T3_admet: 66, T4_invalid: 97, T5_nonhuman: 212}
---

# Step 2 — 七白散靶點譜

> **執行依據**: [step2_plan.md](step2_plan.md) · 判準凍結於 [step0_session_config.json](step0_session_config.json)
> **輸入**: [step1_compound_pool.md](step1_compound_pool.md) 的 35 個化合物(33 個有 ChEMBL ID)
> **方法**: ChEMBL `/activity`(limit 1000)→ 抽 807 個不重複靶點 → 逐一查 `/target/{id}` 取**權威 `target_type`** → T1–T5 分類 → pchembl 分 E1–E4
> **腳本**: [scripts/fetch_targets.py](scripts/fetch_targets.py) · **產物**: [data/targets.json](data/targets.json)

---

## 一、總覽 —— 分類擋掉了什麼

| 類別 | 化合物-靶點對 | 送 Step 3? | 說明 |
|---|---|---|---|
| **T1 治療性靶點(人類)** | **679**(306 個不重複靶點) | ✅ **是** | 唯一輸入 |
| **T2 細胞株/表現型** | **909** | ❌ 否 | 細胞毒性篩選,**非靶點** |
| **T5 非人類物種** | **212** | ❌ 否 | 大鼠/小鼠/細菌/寄生蟲,無法映射人類疾病 |
| **T4 非蛋白/未確認** | 97 | ❌ 否 | NON-PROTEIN TARGET / Unchecked |
| **T3 ADMET/代謝** | 66 | ❌ 否 | CYP450/ABCB1,是交互作用非適應症 |

> 🔴 **關鍵數字:1,284 / 1,963 = 65% 的「活性紀錄」被擋在 Step 3 之外。**
> 若照 PLAN.md 原訂「逐化合物查 ChEMBL 實測活性」直接送 Step 3,**三分之二是雜訊**,且雜訊會在 Step 3 一對多展開成假適應症。

### T1 證據等級分布

| 等級 | 條件 | 數量 | 佔比 |
|---|---|---|---|
| E1 強 | pchembl ≥ 6(IC50 ≤ 1μM) | 32 | 5% |
| E2 中 | 5 ≤ pchembl < 6 | 75 | 11% |
| E3 弱 | pchembl < 5 | 87 | 13% |
| **E4 無效價** | 無 pchembl | **485** | **71%** |

> **71% 的 T1 靶點只知「有測過」不知「多強」。** 這是天然物研究的常態,誠實標記(config `evidence_separation` 精神)。**E4 不等於無效,但也絕不能當強證據** —— Step 4 的 S1 判定須依此降權。

---

## 二、🚨 T2 攔截 —— 本 Step 最重要的產出

`target_type == CELL-LINE / ORGANISM / TISSUE`,共 **909 對**。前 15 名:

| 次數 | 「靶點」 | 真實身分 | 若誤讀會產生的假適應症 |
|---|---|---|---|
| 17 | HepG2 | 肝癌細胞株 | **肝癌** |
| 13 | A549 | 肺癌細胞株 | **肺癌** |
| 13 | Mus musculus | 整隻小鼠 | (無意義) |
| 12 | Staphylococcus aureus | 金黃色葡萄球菌 | 感染症(方向不同) |
| 11 | MCF7 | 乳癌細胞株 | **乳癌** |
| 11 | MDA-MB-231 | 三陰性乳癌細胞株 | **三陰性乳癌** |
| 11 | HL-60 | 白血病細胞株 | **白血病** |
| 10 | RAW264.7 | 小鼠巨噬細胞株 | (發炎,但非人類靶點) |
| 9 | K562 / CCRF-CEM | 白血病細胞株 | **白血病** |
| 8 | NCI-H460 | 肺癌細胞株 | **肺癌** |

> **若不擋,Step 3 的頭號輸出會是「七白散可治肝癌、肺癌、乳癌、白血病」** —— 一個**極具賣點但完全錯誤**的結論。
> 這些數據的真實含義是「該化合物在高濃度下對培養細胞有毒性」,**與「治療該癌症」在藥理學上毫無關係**。
>
> 這與 [Step 1 §五](step1_compound_pool.md) 擋下的「石菖蒲 → 阿茲海默」是**同一類錯誤的規模化重演**:資料本身正確,錯在**語義誤讀**。Step 1 擋了 2 筆,Step 2 擋了 909 筆。

**T2 不是垃圾**:它證明化合物有生物活性,只是**不能回答「治什麼病」**。保留於 [data/targets.json](data/targets.json) 標記 `tier=T2`,不靜默丟棄。

---

## 三、T5 攔截 —— 非人類物種(規劃時未預見)

執行中發現的**新問題,step2_plan.md 未涵蓋**:891 個「T1 蛋白靶點」中,**212 個不是人類蛋白**。

| 物種 | 數量 |
|---|---|
| Rattus norvegicus(大鼠) | 49 |
| Mus musculus(小鼠) | 30 |
| Bos taurus(牛) | 11 |
| Oryctolagus cuniculus(兔) | 8 |
| *Agaricus bisporus*(蘑菇酪胺酸酶) | 7 |
| *Trypanosoma brucei*(錐蟲) | 6 |
| *E. coli* / 流感病毒 | 12 |

> **為何必須擋**:Open Targets 反查的鍵是**人類基因**。餵入大鼠或蘑菇的 UniProt,要嘛查無、要嘛**錯誤映射到同源人類基因**,製造假關聯。
> **一個具體例子**:蘑菇酪胺酸酶(*Agaricus bisporus*)是美白研究的標準體外試驗酵素 —— [Step 1](step1_compound_pool.md) 檢索到白蘞大量美白文獻正是用它測的。但它**不是人類 TYR**,不能直接當「白蘞打人類酪胺酸酶」的證據。
> **處置**:新增 `tier=T5`,不進 Step 3。**這是收緊,依 R6 明文記錄(修訂 M9)。**

---

## 四、T3 ADMET —— 不是適應症,但是真實臨床警訊

66 對,全為藥物代謝相關:

| 靶點 | 對數 |
|---|---|
| CYP3A4 | 10 |
| CYP1A1 / CYP2D6 | 7 / 7 |
| CYP1A2 / CYP2C19 / CYP2C9 | 6 / 6 / 6 |
| ABCB1(P-gp) | 5 |
| CYP1B1 / CYP2A6 / CYP2E1 | 5 / 4 / 3 |
| ABCG2 / CYP2B6 | 2 / 2 |

> **這不是適應症,但值得單獨報告**:七白散(尤其白芷的呋喃香豆素類)**廣泛抑制 CYP450** —— 這是**真實的中西藥交互作用風險**(與葡萄柚汁抑制 CYP3A4 同機制)。
> **CYP3A4 代謝約 50% 的臨床用藥。** 若此配方口服併用西藥,是實務上必須知道的資訊。
> **歸類為 ADMET 而非適應症**,但建議在 Step 6 以獨立安全性條目呈現(與細辛毒性節並列)。

---

## 五、T1 人類靶點 —— 送進 Step 3 的資料

### 每味藥的人類 T1 靶點數(不重複)

| 藥材 | 不重複人類靶點 | 主要貢獻化合物 |
|---|---|---|
| 白蘞 | **216** | Quercetin, Resveratrol, Gallic acid |
| 白芷 | **145** | Xanthotoxin, Bergapten, Imperatorin |
| 細辛 | **112** | Safrole, Methyleugenol, AA-I |
| 白附子 | 15 | beta-Sitosterol |
| 白朮 | 7 | Atractylenolide I/II/III |
| 白芨 | 4 | Batatasin III |
| 白茯苓 | **1** | Ergosterol peroxide |

> 🔴 **這個分布極度不均,且必須誠實解讀**:
> 白蘞的 216 個靶點**不代表它藥效最強**,而是因為 Quercetin / Resveratrol 是**被研究最多的天然物之一**(各約 2,900 筆活性)。這是**研究強度偏差(research bias),不是藥理重要性**。
> 反之白茯苓只有 1 個靶點,**不代表它無效** —— 是它的三萜類乏人研究。
>
> ⚠️ **Step 3–4 必須內建此偏差校正**:若照靶點數排序,結論會退化成「被研究最多的化合物 = 最有潛能」,那是同義反覆,不是發現。

### 零人類 T1 靶點的化合物(10 個,誠實申報)

`Atractylodin`、`Cerebroside B`、`Coelonin`、`Dactylorhin A`、`Dehydropachymic acid`、`Dehydrotumulosic acid`、`Gymnoside`、`Militarine`、`Pachymic acid`、`Poricoic acid A`

> ⚠️ **含母 session 的三個核心化合物:Coelonin(白芨)、Militarine(白芨)、Pachymic acid(白茯苓)。**
> 母 session 有**文獻證據**(coelonin 抑 IL-1β/IL-6/TNF-α, PMID 31500401),但 **ChEMBL 沒有對應的人類蛋白靶點紀錄** —— 因為那些是**細胞層級的 cytokine 讀出(表現型 MoA),不是分子靶點結合實驗**。
> **這正是 [PLAN_taskAB_execution.md](../PLAN_taskAB_execution.md) 說的「表現型 MoA vs 機制型 MoA」的差別**,在資料層具體浮現。
> **處置**:這些化合物在 Step 3 的靶點路徑上是空的,但**Step 5 的文獻背書仍可救回**。**不得因此判定它們無潛能。**

### E1 強證據靶點樣本(pchembl ≥ 6)

| pchembl | 藥材 | 化合物 | 靶點 | UniProt |
|---|---|---|---|---|
| 8.30 | 白蘞 | Resveratrol | Prelamin-A/C | P02545 |
| 8.00 | 白蘞 | Quercetin | Amine oxidase A (MAO-A) | P21398 |
| 7.92 | 白蘞 | Quercetin | **Aromatase (CYP19A1)** | P11511 |
| 7.83 | 白蘞 | Quercetin | Aldo-keto reductase 1B1 | P15121 |
| 7.60 | 白蘞 | Quercetin | **PIM1 kinase** | P11309 |
| 7.34 | 白蘞 | Quercetin | 5'-nucleotidase | P21588 |
| 7.30 | 白蘞 | Gallic acid | 3-hydroxyacyl-CoA dehydrogenase 2 | Q99714 |
| 7.15 | 細辛 | Safrole | **Tau (MAPT)** | P10636 |
| 6.70 | 白蘞 | Quercetin | **5-lipoxygenase (ALOX5)** | P12527 |
| 6.57 | **白附子** | beta-Sitosterol | **Prothrombin (F2)** | P00734 |
| 6.42 | 白蘞 | Resveratrol | **COX-1 (PTGS1)** | P05979 |
| 6.37/6.36 | 白蘞 | Quercetin | ALOX12 / ALOX15 | P12530 / P18054 |

> 🎯 **值得注意的線索**(Step 3 會驗證):
> - **ALOX5 / ALOX12 / ALOX15 + COX-1** —— 白蘞打**類花生酸(eicosanoid)全軸**。這與母 session 白茯苓 Pachymic acid 抑 **LTB4** 是**同一條脂質介質軸**(LTB4 正是 ALOX5 產物)。**兩味藥收斂到同一軸,符合 config 的 S3 跨藥材判準。**
> - **Aromatase (CYP19A1)** —— 雌激素合成關鍵酵素,指向內分泌適應症(呼應 [Step 1](step1_compound_pool.md) 檢索到的白蘞 PCOS 文獻 PMID 38159378)。
> - **Safrole → Tau** —— ⚠️ 但 Safrole 是**致癌物**,此關聯屬毒理,**不可解讀為阿茲海默適應症**(R8/M4 的具體實例)。

---

## 六、方向性(action_type)—— 誠實的空白

`action_type` 在 679 個 T1 對中**幾乎全為 null**。

**原因**(規劃時實測預見):母 session 的 [fetch_moa_direction.py](../20260630_atopic-dermatitis-pathway-landscape/scripts/fetch_moa_direction.py) 讀 ChEMBL `/mechanism` 端點 —— **那是給「已上市藥物」建的**。中藥天然物沒有 mechanism 紀錄。

> **依母 session 的誠實原則(該腳本註解原文:「不偽造確定性」)標記為 unknown。**
> **例外**:Xanthotoxin(methoxsalen)是已上市藥,可能有 mechanism 紀錄,Step 5 單獨處理。
> **後果**:Step 3–4 只能判定「化合物碰這個靶點」,**不能判定「抑制還是活化」**。這對適應症推論是實質限制 —— 抑制與活化可能對應**相反**的疾病。**Step 6 必須明載此限制。**

---

## 七、對 config 的修訂(依 R6 明文記錄)

| # | 修訂 | 依據 | 性質 |
|---|---|---|---|
| M5 | 靶點分類 T1–T4 | 規劃時實測(細胞株/CYP 污染) | 新增更嚴限制 |
| M6 | 證據等級 E1–E4 | 天然物弱活性普遍 | 新增更嚴限制 |
| M7 | SwissTargetPrediction 降級選配 | 無公開 API,改用 ChEMBL 實測 | 收緊 |
| M8 | R9「細胞毒性誤讀為抗癌適應症」 | 實測 909 筆 T2 | 新增風險 |
| **M9** | **新增 T5 非人類物種** | **執行中發現 212 筆非人類 T1** | **新增更嚴限制** |
| **M10** | **新增 R10「研究強度偏差」** | 白蘞 216 vs 白茯苓 1,反映研究熱度非藥效 | **新增風險** |

> 六條全部收緊或增加誠實度,**無一放寬過濾標準**。符合 R6 護欄。

---

## 八、驗收

| 標準([step2_plan.md §七](step2_plan.md)) | 結果 |
|---|---|
| 35 化合物全有查詢紀錄(含零靶點) | ✅ 33 查詢 + 2 無 ChEMBL ID;10 個零 T1 已列名 |
| 靶點用權威 `target_type` 不靠字串猜 | ✅ 807 個逐一查 `/target/{id}` |
| T2/T3 明文分節,不靜默丟棄 | ✅ §二 / §四,全數保留於 targets.json |
| T1 有 UniProt | ✅ **679/679 = 100%** |
| 證據等級 E1–E4 完整 | ✅ |
| 方向性缺失標 unknown 不偽造 | ✅ §六 |

---

## 九、Step 3 交接:四個必須帶走的警訊

1. **T2 攔截是本 Step 的核心價值** —— 909 筆細胞毒性數據已擋下,Step 3 若發現「癌症」類適應症大量湧現,**代表攔截漏了,須回頭查**。
2. **R10 研究強度偏差** —— 白蘞 216 靶點 vs 白茯苓 1 靶點。**排序絕不可只看靶點數**,否則結論退化成「Quercetin 被研究最多」的同義反覆。
3. **10 個化合物零 T1 靶點**,含母 session 三個核心(Coelonin/Militarine/Pachymic acid)。它們有**表現型文獻證據**但無分子靶點紀錄 —— **Step 5 必須用文獻救回,不可判定無潛能**。
4. **方向性全空** —— 只知「碰到」不知「抑制或活化」。Step 4/6 的結論強度必須據此收斂。

**已知線索(Step 3 驗證)**:白蘞 ALOX5/12/15 + COX-1 與白茯苓 LTB4 收斂到**類花生酸軸**;Quercetin → Aromatase 指向內分泌軸。
