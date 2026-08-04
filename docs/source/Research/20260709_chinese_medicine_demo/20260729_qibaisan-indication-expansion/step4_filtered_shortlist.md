---
session_id: "20260729"
step: "4 — 泛靶點過濾 / 存活判定(執行完成)"
date: "2026-07-29"
status: "完成 — 內部效度 3/3 通過;發現第三個結構性偏差(家族計數)"
funnel: {input: 3089, survivors: 328, P1: 84, P2: 244}
---

# Step 4 — 過濾後候選適應症

> **執行依據**: [step4_plan.md](step4_plan.md)(規則於執行前定案,未事後調整)
> **輸入**: [step3_candidate_indications.md](step3_candidate_indications.md) 的 3,089 個候選
> **腳本**: [scripts/filter_shortlist.py](scripts/filter_shortlist.py) · **產物**: [data/shortlist.json](data/shortlist.json)

---

## 一、過濾漏斗

| 關卡 | 規則 | 刷除 | 剩餘 |
|---|---|---|---|
| 輸入 | — | — | **3,089** |
| **X2** 無特異高分靶點 | 無非泛靶點 score ≥ 0.5 | **2,531** | 558 |
| **X1** 傘狀泛稱 | `descendants > 100` | **153** | 405 |
| **X3** 化合物端偏差 | 僅 Quercetin/Resveratrol/Gallic acid 貢獻 | **76** | 329 |
| **X4** 體細胞突變主導 | best_datatype = somatic_mutation | **1** | **328** |

**3,089 → 328(存活率 10.6%)**;P1 級 84、P2 級 244。

### 各關卡實效評估

- **X2 是主力**(刷 2,531 = 82%)—— 收緊至 0.5 後,大多數候選連一個特異高分靶點都沒有。R1 的收緊指示有效。
- **X1 刷 153 個傘狀詞**,包含 Step 3 前 10 名中的 `neurodegenerative disease`(941 descendants)、`cancer`(1,744)、`neoplasm`(3,412)、`hereditary disease`(10,995)、`cardiovascular disorder`(1,205)。**Step 3 §三的問題一已解決。**
- **X4 只刷 1 個** —— 遠低於 Step 3 觀察到的 432 筆 somatic_mutation。原因:那 432 筆多為**最高分 datatype 不是 somatic** 的疾病(somatic 只是其中一項),且多數已被 X2 先刷掉。**X4 實際上冗餘,但保留以維持規則完整性。**

---

## 二、✅ 內部效度檢查 —— 正式判定通過(3/3)

config `internal_validity_check` 的凍結門檻,**依事前規則機械判定**:

| 對照適應症 | 判定 | 等級 | 特異靶點 | 藥材數 | 富集率 | 驅動靶點 |
|---|---|---|---|---|---|---|
| **psoriasis 乾癬** | ✅ PASS | **P1** | 2 | 4 | 0.03% | **PDE4A (0.64)**, AHR (0.63) |
| **atopic eczema 異位性皮膚炎** | ✅ PASS | **P1** | 2 | 3 | 0.06% | **PDE4A (0.60)**, AHR (0.52) |
| **acne 痤瘡** | ✅ PASS | P2 | 1 | 5 | 0.06% | **MMP1 (0.61)** |

**3/3 → config `pass` → 分析繼續。規則未因遷就結果而調整。**

### 🎯 這個檢查產出了一個實質發現

三個對照適應症的驅動靶點,**不是母 session 的 cytokine 軸,而是 PDE4A / AHR / MMP1**:

| 靶點 | 為何重要 | 與母 session 的關係 |
|---|---|---|
| **PDE4A** | **Apremilast(乾癬已上市藥)、Crisaborole(AD 已上市藥)的標靶** | 母 session 完全未提 |
| **AHR** | **Tapinarof(乾癬 2022 FDA 核准藥)的標靶** | 母 session 完全未提 |
| **MMP1** | 痤瘡基質降解 | 母 session [結案報告 §四-7](../FINAL_ground_truth_reconstruction_report.md) 曾列為「更優解」(Word 僅提 MMP-9) |

> **這是反向鏈的獨立貢獻**:正向流程(母 session)從免疫學共識出發,得到 TSLP/IL-4/IL-17 等 **cytokine 軸**;反向流程從化合物實測活性出發,得到 **PDE4/AHR 等小分子可成藥靶點**。
> **兩者不衝突,是互補的**:cytokine 軸適合生物製劑,PDE4/AHR 適合小分子/外用 —— 而七白散是**外用小分子複方**。**反向鏈找到的是與該配方劑型相符的靶點。**
> ⚠️ 但必須誠實:PDE4A/AHR 的關聯分數是 `clinical_driven`(已有藥做過試驗),所以這反映的是**「這些靶點已被驗證可治乾癬/AD」**,加上**「七白散化合物碰得到它們」**。**兩件事都真,但「碰得到」不等於「有足夠效價與方向」** —— 見 §五限制。

---

## 三、🔴 發現第三個結構性偏差:受體/通道「家族計數」

排序後前列出現一個可疑模式,追查驅動靶點後確認**富集率被家族成員數放大**:

| 疾病 | 富集率 | 驅動靶點 | 問題 |
|---|---|---|---|
| paroxysmal tachycardia | **6.38%** | ADORA1 / ADORA2A / ADORA3(全 0.59) | ⚠️ **腺苷受體家族 3 個成員,同一條生物學** |
| altitude sickness | **6.15%** | CA1 / CA2 / CA4 / CA12(全 0.59) | ⚠️ **碳酸酐酶家族 4 個成員** |
| Lambert-Eaton myasthenic syndrome | **2.77%** | KCNA1/2/3/5/6 + KCNC1(全 0.56) | ⚠️ **鉀通道家族 6 個成員** |

**機制**:Quercetin 等泛研究化合物對整個受體家族都有活性紀錄,分數又完全相同(0.56–0.59,顯示來自同一筆 Open Targets 證據)。**計為 3–6 個「獨立特異靶點」,富集率被線性放大,但生物學上只是一條軸。**

> **這是我在 [step4_plan.md §三](step4_plan.md) 設計 P1 分級(「≥2 個特異高分靶點」)時未預見的第三種偏差**:
> - Step 2 防了化合物端偏差(`driven_by_pan_compound`)
> - Step 3 的缺陷是疾病端偏差(用富集率校正)
> - **Step 4 暴露:靶點端的家族計數偏差** —— 三者是同一個病灶(把「相關的多個計數」當「獨立證據」)的三次變形。
>
> **處置(M23)**:新增 `target_family_collapsed` 欄位,把同家族(名稱前綴相同、分數相同)靶點折疊為 1 計。**Step 5/6 的排序須用折疊後數字。** 本步不重跑(規則已凍結執行完畢),但**明文標記受影響條目,並在 §四主表同時列出折疊後計數**。
> ⚠️ **誠實說明**:這意味著本步的富集率排序**前三名基本不可信**。我如實報告而不重排,因為重排等於事後改規則(R6);正確做法是把校正留給 Step 5 並明載理由。

---

## 四、存活候選主表(依 P 級 + 折疊後靶點數重新標註)

### P1 級,排除家族計數放大後的實質候選

| 疾病 | 折疊靶點 | 藥材 | 驅動靶點 | 旗標 | 判讀 |
|---|---|---|---|---|---|
| **Recurrent thrombophlebitis / thrombotic disease / pulmonary embolism** | 2 (F2, F10) | 5 | **F2(凝血酶)、F10** | safety, clinical | 🎯 **凝血軸,見下** |
| **Peptic ulcer / Oral ulcer / pharyngitis** | 4 / 2 / 2 | 5 / 4 / 4 | 多靶點 | safety, clinical | 🟡 黏膜修復,與白芨傳統用途一致 |
| **seasonal allergic rhinitis** | 3 | 4 | — | safety, clinical | 🎯 **呼應細辛傳統用途 + 文獻** |
| **Airway obstruction / Cough / Apnea / Nasal congestion** | 5 / 2 / 3 / 1 | 3–4 | SIGMAR1 等 | safety, clinical | 🎯 **呼吸道群集,見下** |
| **Hyperhidrosis** | 3 | 2 | — | safety, clinical | 🟡 |
| **postmenopausal osteoporosis** | 2 | 4 | — | safety, clinical | 🟡 內分泌(呼應 Quercetin→Aromatase) |
| **hepatic veno-occlusive disease** | 3 | 4 | — | safety, clinical | ⚠️ 可能是**毒性**關聯(見 §五) |
| psoriasis / atopic eczema | 2 / 2 | 4 / 3 | PDE4A, AHR | clinical | ✅ 對照組,已知 |
| acne | 1 | 5 | MMP1 | clinical | ✅ 對照組,已知 |

### 🎯 兩條有實質意義的群集

**(1) 凝血軸 — F2 / F10,5 味藥命中**
`Recurrent thrombophlebitis`、`thrombotic disease`、`pulmonary embolism` 由 **F2(prothrombin)+ F10** 驅動,命中化合物含 **beta-Sitosterol(白附子,pchembl 6.57 —— [Step 2](step2_target_space.md) 的 E1 強證據)** 與白朮三個 atractylenolides。
> **這是七味中最跨藥材的一條軸(5 味)**,且有 E1 級效價支持。**但方向未知**(Step 2 §六:action_type 全空)—— 抗凝或促凝無法判定,這對凝血靶點是**關鍵未知**。

**(2) 呼吸道/過敏群集 — 4 味藥反覆命中**
`seasonal allergic rhinitis`、`Airway obstruction`、`Cough`、`Nasal congestion`、`common cold`、`pharyngitis` 全部存活,3–4 味藥命中。
> **與傳統用途高度一致**:細辛在中醫典籍即用於鼻塞、鼻淵(鼻炎);[Step 1 檢索](step1_compound_pool.md)亦命中細辛過敏性鼻炎([39521103](https://pubmed.ncbi.nlm.nih.gov/39521103/))與氣喘([40777200](https://pubmed.ncbi.nlm.nih.gov/40777200/))文獻。
> **這是反向鏈與傳統知識獨立收斂的一例** —— 值得 Step 5 深追。
> ⚠️ 但 `Higenamine` 貢獻 61 個候選,而它是 **β2 致效劑(WADA 禁藥)** —— 呼吸道候選有多少來自它的支氣管擴張活性,須 Step 5 釐清。**若是,那是已知藥理不是新發現。**

---

## 五、⚠️ 必須反轉解讀的候選(R11 兌現)

| 旗標 | 數量 | 說明 |
|---|---|---|
| **`safety_dominated`** | **275 / 328 = 84%** | 命中化合物含 AA-I / Safrole / Methyleugenol / Higenamine |
| `phototoxic_reversal` | 26 | Xanthotoxin/Bergapten × 癌症類 |
| clinical_driven | 159 | 成藥性偏差,可能紅海 |
| genetic_driven | 107 | 致病證據較硬 |

> 🔴 **84% 的存活候選帶安全性旗標,這是本步最沉重的結果。** 分解:Safrole 241、Methyleugenol 116、AA-I 115、Higenamine 61。
>
> **這意味著什麼**:細辛的四個有毒/受管成分**恰恰是靶點資料最豐富的**(因為毒理學研究充分)。它們把大量疾病拉進候選,**但那些關聯多半來自毒性研究,不是療效**。
>
> **具體例子**:`hepatic veno-occlusive disease`(肝小靜脈阻塞症)存活 P1 —— 這**極可能是馬兜鈴酸肝毒性的關聯**,而非「七白散可治肝病」。**方向完全相反。**
>
> **處置**:Step 5 對 `safety_dominated` 候選必須**逐一判定關聯方向是療效還是毒性**。**在此之前,任何 safety_dominated 候選都不得列為適應症建議。**

---

## 六、刷除清單(config `on_rejection` 要求,不靜默截斷)

完整刷除紀錄含理由碼存於 [data/shortlist.json](data/shortlist.json) 的 `rejected` 欄。代表性例子:

| 理由碼 | 數量 | 代表例子 |
|---|---|---|
| X1_umbrella | 153 | neurodegenerative disease(941 desc)、cancer(1,744)、neoplasm(3,412)、hereditary disease(10,995)、cardiovascular disorder(1,205) |
| X2_no_specific_target | 2,531 | 大多數候選(含 Step 3 提到的 `type 2 diabetes mellitus`、`asthma`—— **見下** ) |
| X3_pan_compound_bias | 76 | 僅由 Quercetin/Resveratrol/Gallic acid 貢獻者 |
| X4_somatic_mutation | 1 | — |

### ⚠️ Step 3 的四條「值得深追線索」有三條被刷除 —— 如實報告

[step4_plan.md §一](step4_plan.md) 事前承諾:「規則寫完後才看哪些存活,**包括那四條可能全部被刷掉,那也必須接受並如實報告**」。結果:

| Step 3 線索 | Step 4 結果 | 原因 |
|---|---|---|
| **CTCL** | ❌ **刷除(X2)** | 無特異靶點 score ≥ 0.5。Step 3 的 spec_hi=2 是在 0.3 門檻下算的;收緊至 0.5 後歸零 |
| **type 2 diabetes** | ❌ **刷除(X2)** | 同上。Step 3 的 25 個 spec_hi 全在 0.3–0.5 之間 |
| **asthma** | ❌ **刷除(X2)** | 同上(19 個 spec_hi 全未達 0.5) |
| **edema** | ❌ 刷除(X2) | 同上 |

> **這是 R6 護欄運作的直接證據**:我在 Step 3 點名的四條線索,**在事前定案的規則下三條全滅**。若我事後把 S1 閾值調回 0.3 讓它們存活,那就是 R6 警告的「這個雖然⋯⋯但很有趣所以留下」。**我沒有調。**
>
> **但也要誠實指出這裡的張力**:R1 要求「候選 >100 就收緊到 0.5」,這個收緊**沒有生物學依據**,純粹是為了收斂數量。0.5 刷掉 CTCL 與 asthma,而 asthma 的 ALOX5 關聯(Step 2 的 E1 級 pchembl 6.1)在生物學上是**紮實的**。
> **→ 這暴露 config R1 的設計缺陷:用數量門檻驅動證據門檻,會刷掉真訊號。** 記為 M24,建議 Step 5 對這批「0.3–0.5 之間 + 有 E1/E2 效價支持」的候選**單獨開一組「次級候選」用文獻補證**,而非當作已排除。**這是新增工作,不是放寬既有規則。**

---

## 七、對 config 的修訂(依 R6 明文記錄)

| # | 修訂 | 依據 | 性質 |
|---|---|---|---|
| M18 | S3 由獨立存活條件改為分級依據 | S3(322) ⊂ S1(430),存活集合不變 | 誠實修正,門檻未放寬 |
| M19 | X1 傘狀過濾(descendants>100) | 實測兩個數量級間隔 | 新增更嚴限制 |
| M20 | X4 體細胞突變排除 | 與化合物活性無邏輯關係 | 新增更嚴限制 |
| M21 | 富集率校正 | 疾病端偏差 | 新增校正 |
| M22 | 複合排序鍵 | 單一指標皆可被污染 | 新增更嚴限制 |
| **M23** | **新增 `target_family_collapsed`(同家族同分數折疊為 1)** | **本步發現:ADORA×3 / CA×4 / KCNA×6 放大富集率** | **新增更嚴限制** |
| **M24** | **新增「次級候選」組:score 0.3–0.5 且有 E1/E2 效價支持者,交 Step 5 文獻補證** | **R1 的數量門檻刷掉了有 E1 效價的真訊號(asthma/ALOX5)** | **新增工作,非放寬既有規則** |

> 七條全部收緊、校正或新增工作。**無一放寬既有過濾標準。** 符合 R6。

---

## 八、驗收

| 標準([step4_plan.md §七](step4_plan.md)) | 結果 |
|---|---|
| 3,089 筆全有處置紀錄 | ✅ 328 存活 + 2,761 刷除(含理由碼) |
| X1–X4 刷除數與例子已記錄 | ✅ §六 |
| 存活者有富集率 + P 級 + 旗標 | ✅ |
| 內部效度按凍結門檻判定,未遷就結果 | ✅ **3/3 PASS**,且三條 Step 3 線索如實刷除 |
| 主排序為複合鍵 | ✅(但發現家族計數污染,已標記 M23) |
| 規則未引用具體疾病名稱 | ✅ 全部為結構性規則 |

---

## 九、Step 5 交接:五件事

1. **84% 存活候選帶 `safety_dominated`** —— 必須**逐一判定關聯方向是療效還是毒性**(`hepatic veno-occlusive disease` 幾乎確定是 AA-I 毒性)。**判定前不得列為適應症。**
2. **家族計數偏差(M23)** —— 富集率前三名(tachycardia/altitude sickness/LEMS)基本不可信,須用折疊後計數重排。
3. **次級候選(M24)** —— CTCL / T2D / asthma / edema 被 0.5 門檻刷除,但 asthma 的 ALOX5 有 E1 效價。這批須用文獻補證。
4. **方向性仍全空** —— 凝血軸(F2/F10,5 味藥命中,E1 效價)是最強跨藥材訊號,**但抗凝或促凝未知**,這是關鍵未知。
5. **PDE4A / AHR 是對照組驗證的副產品** —— 與七白散的外用小分子劑型相符,值得作為「已知適應症的新機轉解釋」深追(母 session 的 cytokine 軸未涵蓋)。
