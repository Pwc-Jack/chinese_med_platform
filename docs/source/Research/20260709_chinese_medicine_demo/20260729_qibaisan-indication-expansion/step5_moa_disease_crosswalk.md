---
session_id: "20260729"
step: "5 — 機轉背書 / 交叉定位(執行完成)"
date: "2026-07-29"
status: "完成 — 三元組歸因取代疾病層級聚合;機制軸聚類;方向判定"
counts: {triples: 1449, axes: 97, triples_with_potency: 288, diseases: 328}
---

# Step 5 — MoA × 疾病交叉定位

> **執行依據**: [step5_plan.md](step5_plan.md) · **輸入**: [step4_filtered_shortlist.md](step4_filtered_shortlist.md) 328 存活候選
> **腳本**: [scripts/build_crosswalk.py](scripts/build_crosswalk.py) · **產物**: [data/crosswalk.json](data/crosswalk.json)
> **核心變更(M25/M26)**:歸因單位由「疾病」改為 **(化合物, 靶點, 疾病) 三元組**;候選按**機制軸**聚類而非疾病名列舉。

---

## 一、M25 的直接後果 —— 否證 Step 4 的「跨藥材」指標

**1,449 個三元組**取代 328 個疾病層級聚合。歸因後,Step 4 的 `n_herb_hits`(5–7 味藥命中)被證實為**聚合假象**:

| 疾病 | Step 4 聲稱 | Step 5 真實歸因 |
|---|---|---|
| type 2 diabetes | 「7 味藥、23 個化合物命中」 | **DPP4 一個靶點,Gallic acid 一個化合物(E2)** |
| Parkinson disease | 「6 味藥、19 個化合物」 | ACHE(Xanthotoxin, E1)+ SNCA(Gallic acid, E2)+ MAPT(Safrole, E1)+ DRD4(Higenamine, E2) |
| asthma | 「5 味藥、16 個化合物」 | **ALOX5(Quercetin, E1)+ PDE4A(Xanthotoxin, E2)** |

> **原因**([step5_plan.md 實測 1](step5_plan.md)):Step 3 聚合時把「命中該疾病任一靶點的所有化合物」union 起來,所以只要池中任一化合物碰到任一靶點,整池都進清單。
> **這使 config 的 S2/S3(多化合物/跨藥材協同)判定失去意義** —— 幾乎所有候選都「跨藥材」是結構保證的,不是發現。
> **1,449 個三元組中只有 288 個(20%)有 E1/E2 效價**。其餘 80% 是「知道有測、不知多強」。

---

## 二、機制軸聚類(M26)—— 97 條軸,取代 328 個疾病名

依有效價證據的化合物數排序,前列機制軸:

| 機制軸 | 靶點 | 涵蓋疾病數 | 最佳效價 | 有效價化合物(藥材) | 判讀 |
|---|---|---|---|---|---|
| **MAPT** | MAPT(tau) | 12 | E1 / 7.15 | Gallic acid(白蘞) 5.9、Quercetin 5.6、Resveratrol 5.25;**Safrole(細辛) 7.15** | ⚠️ **見 §四-1** |
| **CA** 碳酸酐酶 | CA1/2/4/12 | 13 | E1 / 6.02 | Resveratrol(白蘞) 6.02、Gallic acid 5.65、Quercetin 5.59 | ⚠️ **已知藥理重新發現,見 §三-1** |
| **DRD** 多巴胺受體 | DRD1/DRD4 | 15 | E2 / 5.51 | **Higenamine(細辛) 5.51**、Quercetin 5.11 | ⚠️ **禁藥藥理,見 §四-2** |
| **F** 凝血因子 | F2, F10 | 28 | E1 / 6.57 | **beta-Sitosterol(白附子) 6.57** | 🎯 **最跨疾病,方向已查明,見 §三-2** |
| **PDE** | PDE4A, PDE5A | 17 | E2 / 5.94 | **Xanthotoxin(白芷) 5.94** | 🎯 **與已知適應症相符,見 §三-3** |
| **ACHE** | ACHE | 5 | E1 / 6.12 | **Xanthotoxin(白芷) 6.12** | 🟡 方向明確但屬已知藥理 |
| **ALOX** | ALOX5 | 5 | E1 / 6.10 | **Quercetin(白蘞) 6.10** | 🎯 **本 session 最紮實的新線索,見 §三-4** |
| CYP19A1 芳香酶 | CYP19A1 | 2 | E1 / 7.92 | Quercetin(白蘞) 7.92 | 🟡 內分泌,單藥材單化合物 |
| GSK | GSK3A/3B | 6 | E2 / 5.68 | Quercetin(白蘞) 5.68 | 🟡 |
| HSD17B10 | HSD17B10 | 3 | E1 / 7.30 | Gallic acid 7.3、Quercetin 6.9 | ⚠️ 對應罕見遺傳病(HSD10),非可及適應症 |
| TSHR | TSHR | 7 | E2 / 5.40 | Bergapten(白芷) 5.4、Quercetin 5.0 | 🟡 甲狀腺,方向未知 |
| SMN | SMN1/2 | 9 | E2 / 5.05 | Resveratrol 5.05、**AA-I 5.0** | ⚠️ 含毒性化合物 |

> **97 條軸中,只有 12 條有 E1/E2 效價支持。** 其餘 85 條全為 E4。

---

## 三、任務 B —— 四條軸的深度判定

### 1. ⚠️ CA 碳酸酐酶軸 = 已知藥理的重新發現,**不是新適應症**

CA1/2/4/12 撐起 **13 個疾病名**:glaucoma、angle-closure glaucoma、edema、altitude sickness、Seizure、Lennox-Gastaut syndrome、migraine、alcohol dependence…

> 🔴 **這 13 個不是 13 個發現,是 1 條機制的 13 種臨床表現。**
> **乙醯唑胺(acetazolamide)是已上市 CA 抑制劑,其核准適應症正好就是:青光眼、水腫、高山症、癲癇。**
> → 本 session「發現」七白散可能治這些病,實質上是**重新發現了碳酸酐酶抑制劑的已知適應症清單**。
> **驅動者是 Resveratrol / Gallic acid / Quercetin —— 三個泛研究多酚**,不是七白散的特徵成分。多酚類廣泛弱抑制 CA 是已知現象([42514574](https://pubmed.ncbi.nlm.nih.gov/42514574/), [42144431](https://pubmed.ncbi.nlm.nih.gov/42144431/) 等植物萃取酵素抑制研究)。
> **判定:降級為「已知藥理,非新適應症」。** 這是 [step5_plan.md 實測 3](step5_plan.md) 預判的 M26 情形,執行後確認。

### 2. 🎯 凝血軸 F2/F10 —— 方向已查明(Step 4 的關鍵未知已解)

Step 4 交接第 4 項:「凝血軸是最強跨藥材訊號,但抗凝或促凝未知」。

**文獻判定**:
- **beta-Sitosterol(白附子, E1 pchembl 6.57)方向 = 抗凝/溶栓傾向**
- 證據:[41510722](https://pubmed.ncbi.nlm.nih.gov/41510722/) *"Possible Thrombus-clearing Mechanism and Modification Suggestion of β-sitosterol"*(2026)—— 明確探討 β-sitosterol 的**清除血栓**機制
- 佐證:63 篇 `beta-sitosterol AND (platelet OR coagulation OR thrombosis)` 文獻

> **判定:方向為抗凝側,`direction_resolved`。** 涵蓋 28 個疾病(最多),含 Recurrent thrombophlebitis、Thromboembolism、Stroke。
> ⚠️ **但必須誠實三點**:
> 1. 驅動者是 **beta-Sitosterol —— 一個植物界普遍存在的植物固醇**,不是白附子特徵成分。任何含植物固醇的草藥都會命中。
> 2. Step 4 聲稱「5 味藥命中」是聚合假象;真實歸因**只有 beta-Sitosterol 一個化合物有效價**。
> 3. 這條軸對七白散(**外用**配方)的臨床意義有限 —— 外用不太可能達到系統性抗凝濃度。

### 3. 🎯 PDE 軸 —— 與已知適應症機轉相符(對照組的新機轉解釋)

**Xanthotoxin(白芷, E2 pchembl 5.94)→ PDE4A**,涵蓋 17 個疾病含 Airway obstruction、asthma、Oral ulcer、Behcet disease。

> **這條軸與 [Step 4 §二](step4_filtered_shortlist.md) 的內部效度發現接上**:乾癬/AD 的驅動靶點正是 **PDE4A**,而 **Apremilast(乾癬)與 Crisaborole(AD)都是 PDE4 抑制劑已上市藥**。
> **意義**:反向鏈為配方的**已知用途**(皮膚發炎)找到了母 session 未涵蓋的**小分子可成藥機轉**(PDE4),且與外用劑型相符。
> ⚠️ **限制**:furanocoumarin × PDE 的直接文獻極少(僅 8 篇,且多不相關 —— [28629211](https://pubmed.ncbi.nlm.nih.gov/28629211/) 是鈣恆定、[8293553](https://pubmed.ncbi.nlm.nih.gov/8293553/) 是 DNA adduct)。**ChEMBL 有活性紀錄但缺乏機轉文獻背書 → 標 `direction_unknown`**,依 M27 **不得進 B 級**。

### 4. 🎯 ALOX5 軸 —— 本 session 最紮實的新線索

**Quercetin(白蘞, E1 pchembl 6.10)→ ALOX5**,涵蓋 asthma、rheumatoid arthritis、ulcerative colitis、proctitis、juvenile idiopathic arthritis。

**方向已查明 = 抑制**:
- [41932410](https://pubmed.ncbi.nlm.nih.gov/41932410/) (2026) *"Quercetin-driven M2 polarization of macrophages via **ALOX5 inhibition** in kupffer cells"* —— 方向明確為抑制
- [41349702](https://pubmed.ncbi.nlm.nih.gov/41349702/) 雙重 COX/5-LOX 抑制(類黃酮類共通機轉)
- 60 篇相關文獻

> 🎯 **這條軸兌現了 [Step 2 §五](step2_target_space.md) 預告的跨藥材線索**:
> - 白蘞 Quercetin → **ALOX5 抑制**(E1, PMID 41932410)
> - 白茯苓 Pachymic acid → **抑制 LTB4**(母 session Word §2;**LTB4 正是 ALOX5 的產物**)
> - 白朮 Atractylenolide → ALOX5(E4,無效價)
> **三味藥獨立收斂到類花生酸(eicosanoid)軸,且方向一致(抑制),符合 config S3 跨藥材判準。**
> **這是本 session 唯一同時滿足:E1 效價 + 方向查明 + 真實跨藥材(非聚合假象)+ 母 session 獨立佐證 的軸。**
> ⚠️ 誠實限制:Quercetin 仍是泛研究化合物;ALOX5 抑制劑(zileuton)已上市治氣喘,故 asthma 亦屬「已知藥理」範疇。**真正的新意在於「此配方含收斂到同一軸的三味藥」,而非 ALOX5 本身。**

---

## 四、任務 A —— 方向判定:療效 vs 毒性

### 1. 🔴 `TOXICITY_NOT_INDICATION` —— MAPT(tau)軸須反轉

MAPT 軸涵蓋 12 個疾病(Parkinson、progressive supranuclear palsy、Pick disease…),最佳效價 **E1 7.15 來自 Safrole(細辛)**。

> **Safrole 是 IARC 列管致癌物**([Step 1 §六](step1_compound_pool.md))。
> 「Safrole 結合 tau 蛋白」的 ChEMBL 活性紀錄來自**毒理/篩選研究**,不是治療研究。
> 檢索 `(safrole OR aristolochic acid) AND (tau OR MAPT) AND (neurotox OR toxicity)` → **0 篇**,即**無文獻支持任何方向**。
> **判定:`TOXICITY_NOT_INDICATION` + `direction_unknown`。永久排除適應症資格。**
> **絕不可宣稱「七白散可治帕金森/tau 蛋白病」。**

### 2. ⚠️ `known_doping_pharmacology` —— DRD 軸降級

DRD1/DRD4 軸涵蓋 15 個疾病(bipolar、schizophrenia、major depressive disorder、Tourette…),驅動者 **Higenamine(細辛, E2 5.51)**。

> **Higenamine 是 WADA 列管禁藥(β2 致效劑)**([35161335](https://pubmed.ncbi.nlm.nih.gov/35161335/))。
> 其精神科靶點活性屬**已知藥理與安全性研究**,非治療開發。
> **判定:降級為「已知藥理,非新發現」。** 所有精神科候選(15 個疾病)不進 B 級。

### 3. ⚠️ AA-I 相關軸 —— 全數反轉

SMN 軸含 **Aristolochic acid I(E2 5.0)**。AA-I 的疾病關聯來自**腎毒性/致癌性研究**(859 篇 `aristolochic acid AND (urothelial carcinoma OR nephropathy)`)。

> **判定:所有 AA-I 驅動的候選一律 `TOXICITY_NOT_INDICATION`。**

### 4. 統計

| 判定 | 涵蓋機制軸 | 說明 |
|---|---|---|
| `TOXICITY_NOT_INDICATION` | MAPT、SMN(AA-I 部分)及所有 tox 化合物驅動者 | 永久排除 |
| `known_doping_pharmacology` | DRD | 降級 |
| `direction_unknown`(M27 → 不進 B 級) | PDE、TSHR、CYP19A1、GSK、HSD17B10 等 | 待文獻 |
| **`direction_resolved`** | **ALOX(抑制)、F(抗凝)、ACHE(抑制)、CA(抑制)** | 4 條 |

---

## 五、任務 C —— 次級候選補證(M24)

Step 4 因 0.5 閾值刷除但有 E1/E2 效價者:

| 候選 | Step 4 刷除原因 | Step 5 文獻補證 | 判定 |
|---|---|---|---|
| **CTCL** | X2(無靶點 ≥0.5) | **[30325389](https://pubmed.ncbi.nlm.nih.gov/30325389/) 光療治 CTCL;[34169706](https://pubmed.ncbi.nlm.nih.gov/34169706/) mycosis fungoides 以口服+外用 methoxsalen 成功治療;66 篇** | ✅ **有真實臨床先例,但屬已知藥物用途** —— 白芷含 methoxsalen 是成分事實,非新適應症發現 |
| **asthma** | 存活(P1) | ALOX5 抑制已查明(§三-4) | ✅ 進 §三-4 |
| type 2 diabetes | 存活(P2) | DPP4 僅 Gallic acid E2,無方向文獻 | ⚠️ `direction_unknown`,不進 B 級 |
| edema | 存活 | CA 軸(§三-1) | ⚠️ 已知藥理 |

---

## 六、任務 D —— 表現型化合物文獻救回(Step 2 §五)

10 個零 T1 靶點化合物(含母 session 三個核心)在靶點路徑完全缺席。**文獻救回結果**:

| 化合物 | 藥材 | 靶點路徑 | 文獻證據 | 救回判定 |
|---|---|---|---|---|
| **Coelonin** | 白芨 | ❌ 零 T1 | **[41110688](https://pubmed.ncbi.nlm.nih.gov/41110688/)(2025)Coelonin 緩解 LPS 誘導發炎;[42495333](https://pubmed.ncbi.nlm.nih.gov/42495333/) 抗神經發炎;母 session PMID 31500401 抑 IL-1β/IL-6/TNF-α** | ✅ **救回:表現型抗發炎證據紮實** |
| **Pachymic acid** | 白茯苓 | ❌ 零 T1 | **[42384709](https://pubmed.ncbi.nlm.nih.gov/42384709/) 改善高脂飲食晝夜節律障礙;43 篇;母 session 抑 LTB4** | ✅ **救回,且 LTB4 與 ALOX5 軸接通** |
| Militarine | 白芨 | ❌ 零 T1 | 母 session PMID 38293334 抗發炎綜述 | ✅ 救回(表現型) |
| Poricoic acid A / Dehydro- 系列 | 白茯苓 | ❌ 零 T1 | 三萜類,文獻多為腎纖維化 | 🟡 部分救回 |
| Cerebroside B | 白附子 | ❌ 零 T1 | Step 1 記錄:神經保護 / BKCa 通道([28394604](https://pubmed.ncbi.nlm.nih.gov/28394604/), [21190430](https://pubmed.ncbi.nlm.nih.gov/21190430/)) | 🟡 表現型,但**白附子唯一方向**(神經)|
| Atractylodin / Dactylorhin A / Gymnoside | 白朮/白芨 | ❌ 零 T1 | 稀少 | ❌ 未救回 |

> 🎯 **任務 D 的最重要收穫**:**Pachymic acid(白茯苓)抑 LTB4** 與 **Quercetin(白蘞)抑 ALOX5** 在機制上直接接通(LTB4 是 ALOX5 產物)。
> 這條連結**在靶點路徑上看不到**(Pachymic acid 零 T1 靶點),**只有文獻路徑能建立** —— 證明 [Step 2 §九](step2_target_space.md) 交接第 3 項「不可因零靶點判定無潛能」是正確的判斷。

---

## 七、對 config 的修訂(依 R6)

| # | 修訂 | 性質 |
|---|---|---|
| M25 | 歸因改三元組,廢除疾病層級聚合 | **收緊 —— 且否證 Step 4 的 `n_herb_hits`** |
| M26 | 按機制軸聚類 | 收緊(13 個疾病名 → 1 條 CA 軸) |
| M27 | `direction_unknown` 不進 B 級 | 收緊 |
| M28 | `TOXICITY_NOT_INDICATION` 永久排除 | 收緊 |

> 四條全部收緊。**M25 否證了自己前一步的核心指標**,如實記錄。

---

## 八、Step 6 交接 —— 分級預判

依 config 的 A/B/C/D 定義,Step 5 的判定結果:

| 級 | 內容 |
|---|---|
| **A 已知適應症** | 乾癬 / AD / 痤瘡(內部效度 3/3 通過);**新機轉解釋 = PDE4A / AHR / MMP1** |
| **B 有機轉理據的擴展** | **僅 1 條穩健:類花生酸軸(ALOX5 抑制 + LTB4)**— E1 效價 + 方向查明 + 真實跨三藥材 + 母 session 佐證 → 對應 asthma / RA / UC / proctitis |
| **C in-silico / 待驗證** | 凝血軸(F2/F10,方向已查明但單一化合物、外用劑型疑慮)、CA 軸(已知藥理)、CTCL(已知藥物用途)、PDE 軸(direction_unknown) |
| **D 已刷除 / 反轉** | MAPT 軸(Safrole 毒性)、DRD 軸(Higenamine 禁藥)、AA-I 全部、皮膚癌(光毒性)、2,761 個 Step 4 刷除、CA 軸 13 疾病降級 |

> **誠實的總結預告**:跑完 5 步,**真正站得住的「新」適應症線索只有一條(類花生酸軸)**,且它也部分屬於已知藥理(zileuton 治氣喘)。**其餘大多是已知藥理的重新發現、毒性反轉、或聚合假象。**
> 這個結果本身**回答了使用者的問題**——「這個配方到底有多少潛能」:潛能的**上限受限於其化合物的實測靶點資料品質**,而七白散的化合物中,證據最紮實的幾個(Quercetin/Resveratrol/Gallic acid/beta-Sitosterol)恰恰是**植物界普遍成分**,不是它的特徵成分。
