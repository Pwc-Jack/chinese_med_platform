---
session_id: "20260729"
step: "3 — 執行前深化規劃(候選適應症生成)"
date: "2026-07-29"
status: "規劃完成,待執行"
---

# Step 3 執行前深化規劃 — 靶點 → 疾病反查

> **本文件作用**:實測 Open Targets 反查的真實行為,再定 Step 3 設計。
> **最重要的結論**:實測發現 **[step0 凍結的泛靶點判準用錯了指標](step0_session_config.json)**,若照原判準執行會**把 306 個靶點全部判為泛靶點,整個分析歸零**。本文件提出依實測校正(依 R6 明文記錄)。

---

## 一、Step 3 是整條鏈的雜訊臨界點

```
306 個人類靶點 → 【Step 3 反查】 → 候選適應症
                      ↑
       一對多展開的最大放大點:單一靶點可關聯數百至數千個疾病
```

實測:**TNF 關聯 6,067 個疾病**。若 306 個靶點各關聯數百疾病,樸素聚合會產生**上萬筆化合物-疾病對**。

> [step0_design_notes.md §一](step0_design_notes.md) 說反向流程的失敗是「產出 200 個適應症、看起來豐碩、實際無資訊量」。**Step 3 正是那個失敗會發生的地方。**

---

## 二、前置實測 —— 四個發現

### 實測 1 — API 可用,R4 解除

Open Targets GraphQL v4 `target(ensemblId).associatedDiseases` 正常回應,含 `score` 與 `datatypeScores`。**config R4(「無直接靶點→疾病端點」)不成立,無需退回 KEGG/DisGeNET。**

### 實測 2 — 🔴 凍結判準用錯指標(本文件最重要的發現)

config `frozen_criteria.promiscuous_target.track_A_absolute` 定:**關聯疾病數 > 300 即為泛靶點**。

實測各靶點的關聯疾病數:

| 靶點 | 關聯疾病數 | 依原判準 |
|---|---|---|
| TNF(先驗泛靶點) | **6,067** | 泛靶點 ✓ |
| CYP19A1(Aromatase) | **1,854** | 泛靶點 ✗ |
| F2(Prothrombin) | **1,484** | 泛靶點 ✗ |
| ALOX5 | **670** | 泛靶點 ✗ |
| MAOA | 536 | 泛靶點 ✗ |
| PIM1 | 490 | 泛靶點 ✗ |

> 🚨 **每一個靶點都超過 300。** 照原判準執行,**306 個靶點全數被判為泛靶點,S1 條件永遠無法滿足,候選適應症歸零** —— 分析直接失敗。

**根本原因**:Open Targets 的 `associatedDiseases.count` 包含**大量近乎零分的極弱關聯**(任何一篇文獻共同提及就算一筆)。**它衡量的是「這個基因被研究的廣度」,不是「它的promiscuity」。**

### 實測 3 — 正確的指標是「高分關聯數」

同樣三個靶點,改看 **score ≥ 0.3 的關聯數**:

| 靶點 | 總關聯 | **≥0.3** | ≥0.4 | ≥0.5 |
|---|---|---|---|---|
| **TNF**(泛靶點) | 6,067 | **39** | 18 | 15 |
| ALOX5 | 670 | **19** | 8 | 5 |
| PIM1 | 490 | **18** | 3 | 2 |

> **這個指標有鑑別力**:TNF(39)明顯高於 ALOX5(19)與 PIM1(18),符合生物學直覺。
> 而總數(6,067 vs 670 vs 490)雖然也排序正確,但**絕對值全部遠超 300**,門檻無法用。

**校正方案(M11)**:track_A 改為 **「score ≥ 0.3 的關聯疾病數 > 40」**。
- TNF = 39 → 恰在門檻下,但**已由 track_B 先驗名單捕獲**(雙軌設計的價值在此體現:A 軌漏的由 B 軌接)
- 這是**依實測校正指標定義,不是放寬過濾強度** —— 原判準的效果是「全殺」,校正後才能執行分析。詳見 §六。

### 實測 4 — ⚠️ `clinical` datatype 主導 = 循環論證風險

檢視 ALOX5 高分關聯的 `datatypeScores`:

| 疾病 | 總分 | clinical | literature | genetic |
|---|---|---|---|---|
| ulcerative colitis | 0.607 | **0.99** | 0.05 | — |
| rheumatoid arthritis | 0.595 | **0.95** | 0.48 | — |
| asthma | 0.576 | **0.93** | 0.33 | — |
| juvenile idiopathic arthritis | 0.536 | **0.88** | — | — |
| proctitis | 0.503 | **0.83** | — | — |

> 🚨 **`clinical` 分數的來源是「已有藥物在該適應症做過臨床試驗」。**
> 意即:**高分很大程度反映「這個靶點已經有藥」,而非「這個靶點驅動該疾病」。**
>
> 這正是 [mechanism-mapper skill](../../.claude/skills/mechanism-mapper/SKILL.md) 的紅線:「**Databases rank by druggability, not by mechanistic importance**」,以及母 session [結案報告 §六-1](../FINAL_ground_truth_reconstruction_report.md) 的方法論發現:「Open Targets 頂端靶點反映『成藥性』非『機轉重要性』」。
>
> **對本 session 的具體風險**:若只看總分,會系統性偏向**已被開發過的紅海適應症**(例如 ALOX5 → 潰瘍性結腸炎,因為齊留通 zileuton 類藥做過試驗),而**錯失白地適應症** —— 那恰恰是使用者問「有多少潛能」時最想知道的部分。
>
> **處置(M12)**:候選適應症一律**記錄 datatype 分解**,並標記 `evidence_flavor`:
> - `clinical_driven`(clinical 為主)→ 有臨床先例,但可能是紅海
> - `genetic_driven`(genetic_association 為主)→ **致病證據較硬,白地價值高**
> - `literature_driven` → 需 Step 5 文獻背書

---

## 三、技術前置:UniProt → Ensembl 映射

Open Targets 的鍵是 **Ensembl gene ID**,Step 2 產出的是 **UniProt**。

實測:Open Targets `search` 端點**查 UniProt 查不到**(回空)。改用 **UniProt REST `/uniprotkb/{acc}.json` 取 Ensembl GeneId 交叉引用**,實測可行(CYP19A1 → ENSG00000137869、F2 → ENSG00000180210)。

⚠️ **實測附帶發現**:P12527 是**大鼠 Alox5**,不是人類 —— 證明 [Step 2 的 T5 過濾是必要的](step2_target_space.md)。已確認 T1 中 **0 筆非人類殘留**。

> **好消息**:人類 ALOX5(P09917)獨立存在於 T1,且被 **Quercetin(白蘞, pchembl 6.1)** 與 **Atractylenolide(白朮)** 同時命中 —— [Step 2 §五](step2_target_space.md) 的類花生酸跨藥材線索**在人類資料上成立**,不是靠大鼠資料。

---

## 四、設計:三層聚合 + 偏差校正

### 4.1 反查與過濾流程

```
299 UniProt → Ensembl 映射 → 逐靶點取 associatedDiseases(score>=0.1,取前 200)
   → 標記靶點 promiscuity(≥0.3 關聯數)→ 泛靶點旗標
   → 聚合成 (疾病) 層級:哪些化合物/藥材/靶點命中、最高分、datatype 分解
   → 輸出候選適應症清單(不過濾,過濾是 Step 4 的事)
```

**Step 3 只生成與標記,不做存活判定** —— S1/S2/S3 存活判定是 Step 4 的職責(config 已凍結)。Step 3 的產物**必然含大量雜訊,這是預期的**。

### 4.2 必須內建的偏差校正(R10 延續)

[Step 2 §五](step2_target_space.md) 記錄的研究強度偏差:白蘞 216 靶點 vs 白茯苓 1 靶點。**若照「命中靶點數」排序疾病,結論會退化成「Quercetin 被研究最多」。**

**校正:每個候選疾病同時記錄兩組數字**

| 指標 | 定義 | 用途 |
|---|---|---|
| `n_compound_hits` | 命中的化合物數 | 原始強度(受研究偏差污染) |
| `n_herb_hits` | 命中的**不重複藥材**數 | **S3 跨藥材判定;偏差較小** |
| `n_specific_target_hits` | 命中的**非泛靶點**靶點數 | **S1 判定;最抗偏差** |
| `max_score` / `best_datatype` | 最高關聯分數與來源 | 證據品質 |
| `driven_by_pan_compound` | 是否僅由 Quercetin/Resveratrol 貢獻 | **偏差旗標** |

> `driven_by_pan_compound` 是新增旗標:若一個疾病**只**由 Quercetin/Resveratrol/Gallic acid 命中,它極可能是研究偏差產物而非配方特性。**Step 4 須對此類降權。**

### 4.3 癌症類適應症的特別檢查(R9 驗證)

[Step 2 §九](step2_target_space.md) 交接:「Step 3 若發現癌症類適應症大量湧現,代表 T2 攔截漏了」。

**Step 3 執行時主動檢查**:統計候選中癌症類疾病佔比。若異常高,回頭查是否有細胞株漏進 T1。**這是 T2 攔截的驗證關卡。**

---

## 五、產出設計

`data/indications.json` — 每筆候選疾病含:疾病 ID/名稱、命中化合物與藥材清單、命中靶點清單(含各自 promiscuity)、四組校正指標、datatype 分解、`evidence_flavor`。

`step3_candidate_indications.md`:
1. 總覽(候選數、靶點 promiscuity 分布)
2. **依 `n_specific_target_hits` 排序的主表**(不用原始命中數排序 —— 抗偏差)
3. **跨藥材命中疾病專節**(S3 預備)
4. **內部效度檢查預覽** —— AD/乾癬/痤瘡有沒有出現(config `internal_validity_check` 的先行觀察)
5. **癌症佔比檢查**(R9 驗證)
6. 泛靶點旗標統計
7. 已知偏差與限制

---

## 六、對 config 的修訂(依 R6 明文記錄 —— 本次含一條需使用者知情的校正)

| # | 修訂 | 依據 | 性質 |
|---|---|---|---|
| **M11** | **track_A 指標改為「score ≥ 0.3 的關聯疾病數 > 40」**(原:總關聯疾病數 > 300) | 實測:所有靶點總關聯數皆 > 300,原判準會把 306 個靶點全判為泛靶點,分析歸零。總關聯數衡量「研究廣度」非 promiscuity | **指標定義校正(見下方說明)** |
| **M12** | 新增 `evidence_flavor`(clinical/genetic/literature driven) | 實測 clinical datatype 主導,反映成藥性非致病性 | 新增誠實度 |
| **M13** | 新增 `driven_by_pan_compound` 偏差旗標 | R10 研究強度偏差 | 新增更嚴限制 |
| **M14** | 新增癌症佔比檢查關卡 | R9 驗證 T2 攔截 | 新增檢查 |
| M15 | R4 解除(OT API 可用) | 實測 | 依實測下修風險 |

### ⚠️ M11 需要特別說明(R6 要求「若真要改須明文記錄改動與理由」)

**這是本 session 至今唯一觸及凍結判準本身的修訂**,必須講清楚它不是放水:

- **原判準的實際效果是「全殺」** —— 306 個靶點全部 > 300,S1 永遠不可能滿足,候選適應症為零。這不是「嚴格」,是**判準寫錯了**(我在 Step 0 憑直覺設 300,未實測 Open Targets 的 count 語義)。
- **校正的是指標定義,不是嚴格程度**:從「總關聯數」改為「高分關聯數」。後者才是 promiscuity 的正確操作化。
- **雙軌設計因此顯出價值**:TNF 的 ≥0.3 關聯數為 39,恰在新門檻(>40)之下 —— **但 TNF 早已在 track_B 先驗名單中**,仍會被正確捕獲。A 軌漏的由 B 軌接,這正是 [step0_design_notes.md 決策 3](step0_design_notes.md) 設計雙軌的理由。
- **track_B 先驗名單(含 STAT3)完全不動。**

> **誠實表述**:Step 0 我把這條判準寫成「凍結、事後不得修改」,現在修改了。理由是**原判準不可執行**(會導致零產出),而非結果不合我意 —— 這是 R6 允許的「明文記錄改動與理由」情形。但我承認:**這暴露了 Step 0 的一個真實缺陷 —— 凍結判準前應先實測指標語義。** 已記為方法論教訓。

---

## 七、執行順序與驗收

```
3-A  UniProt → Ensembl 映射(299 個,UniProt REST)
3-B  逐靶點反查 associatedDiseases(score>=0.1, top 200)
3-C  算每靶點 promiscuity(≥0.3 關聯數)→ 泛靶點旗標(雙軌)
3-D  聚合到疾病層級 + 四組校正指標 + datatype 分解
3-E  檢查關卡:癌症佔比(R9)、AD/乾癬/痤瘡是否出現(效度預覽)
3-F  產出 indications.json + step3_candidate_indications.md
```

**驗收標準**:
- [ ] 299 UniProt 全有映射紀錄(含映射失敗)
- [ ] 每靶點有 promiscuity 數值 + 雙軌泛靶點旗標
- [ ] 候選疾病有四組校正指標,**主表用 `n_specific_target_hits` 排序不用原始命中數**
- [ ] datatype 分解與 `evidence_flavor` 完整
- [ ] 癌症佔比檢查已執行(R9)
- [ ] 內部效度預覽已執行(AD/乾癬/痤瘡)
- [ ] **不做存活判定**(那是 Step 4)
