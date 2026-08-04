---
session_id: "20260729"
step: "1 — 化合物池(執行完成)"
date: "2026-07-29"
status: "完成,待 CP1 核准"
counts: {included: 35, not_single_entity: 3, herbs_covered: 7}
---

# Step 1 — 七白散化合物池

> **執行依據**: [step1_plan.md](step1_plan.md) · 判準凍結於 [step0_session_config.json](step0_session_config.json)
> **資料來源**: PubMed(esearch/esummary,414 篇文獻標題)→ 候選化合物萃取 → PubChem name→CID → ChEMBL 活性筆數
> **腳本**(可重跑): [scripts/fetch_compound_lit.py](scripts/fetch_compound_lit.py) · [scripts/resolve_compounds.py](scripts/resolve_compounds.py)
> **產物**: [data/compounds.json](data/compounds.json) · [data/lit_raw.json](data/lit_raw.json)

---

## 一、總覽

| 狀態 | 數量 | 說明 |
|---|---|---|
| ✅ included | **35** | 進入 Step 2 靶點譜 |
| ⚠️ not_single_entity | **3** | 真實活性成分但非單一分子,Step 2 無法處理(見 §四) |
| ❌ 污染排除 | 2 | 物種混淆,明文記錄(見 §五) |
| **七味藥覆蓋** | **7/7** | 含母 session 從未跑過的白附子、細辛 |

**全部 35 個 included 化合物都成功解析到 PubChem CID**(無 `no_cid` 情形),33 個有 ChEMBL ID。

### 每味藥產出

| 藥材 | 母 session | 本次池子 | 新增 | ChEMBL 活性總筆數 |
|---|---|---|---|---|
| 白朮 | 1 | 5 | +4 | 92 |
| 白芨 | 2 | 5 | +3 | 111 |
| 白蘞 | 1 | 5 | +4 | 6,692 |
| 白茯苓 | 1 | 5 | +4 | 169 |
| 白芷 | 2 | 7 | +5 | 1,508 |
| **白附子** | **0(從未跑)** | **2** (+2 non-single) | **+2** | 338 |
| **細辛** | **0(從未跑)** | **6** (+1 non-single) | **+6** | 865 |

> 母 session 共 7 個化合物(只需覆蓋 Word GT 提到的);本次 **35 個,5 倍擴充**。這正是 [step1_plan.md §一](step1_plan.md) 說的:反向流程問「潛能上限」,池子窄一分答案上限就低一分。

---

## 二、化合物池全表

### 白朮 Atractylodes macrocephala

| 化合物 | CID | ChEMBL | 活性筆數 | 納入 | 證據 PMID |
|---|---|---|---|---|---|
| Atractylenolide III | 155948 | CHEMBL486961 | 39 | C3 繼承 | 35114907 |
| Atractylenolide I | 5321018 | CHEMBL449520 | 39 | C1 | 42409589; 41599296 |
| Atractylenolide II | 14448070 | CHEMBL485805 | 12 | C1 | 41992343 |
| Atractylodin | 5321047 | CHEMBL5564895 | 2 | C1 | 40807315 |
| Biatractylolide | 11225032 | — | — | C1 | 41151544 |

### 白芨 Bletilla striata

| 化合物 | CID | ChEMBL | 活性筆數 | 納入 | 證據 PMID |
|---|---|---|---|---|---|
| Coelonin | 11390848 | CHEMBL254600 | 10 | C3 繼承 | 31500401 |
| Militarine | 171638 | CHEMBL3902831 | 4 | C3 繼承 | 38293334 |
| Batatasin III | 10466989 | CHEMBL450788 | **93** | C1 | — |
| Dactylorhin A | 10819499 | CHEMBL4869805 | 2 | C1 | — |
| Gymnoside | 11641120 | CHEMBL4853629 | 2 | C1 | — |

### 白蘞 Ampelopsis japonica

| 化合物 | CID | ChEMBL | 活性筆數 | 納入 | 證據 PMID |
|---|---|---|---|---|---|
| Gallic acid | 370 | CHEMBL288114 | **632** | C3 繼承 | 33212373 |
| Sitogluside | 5742590 | CHEMBL506678 | 109 | C1 | 34603597 |
| Momordin I | 14162549 | CHEMBL1608255 | 41 | C1 | 12168888 |
| Resveratrol | 445154 | CHEMBL165 | **2,932** | C1 | 34278895 |
| Quercetin | 5280343 | CHEMBL50 | **2,978** | C1 | 35883719 |

> ⚠️ Resveratrol / Quercetin 活性筆數極高 —— 它們是**泛研究化合物**,Step 2–3 會帶進大量靶點。這是 R1(泛靶點淹沒)的主要來源之一,Step 4 須留意。

### 白茯苓 Poria cocos / Wolfiporia extensa

| 化合物 | CID | ChEMBL | 活性筆數 | 納入 | 證據 PMID |
|---|---|---|---|---|---|
| Pachymic acid | 5484385 | CHEMBL468034 | 7 | C3 繼承 | — |
| Dehydropachymic acid | 12133289 | CHEMBL226527 | 5 | C1 | — |
| Poricoic acid A | 5471851 | CHEMBL461483 | 79 | C1 | — |
| Dehydrotumulosic acid | 15225964 | CHEMBL517584 | 11 | C1 | — |
| Ergosterol peroxide | 5351516 | CHEMBL434750 | 67 | C1 | — |

### 白芷 Angelica dahurica

| 化合物 | CID | ChEMBL | 活性筆數 | 納入 | 證據 PMID |
|---|---|---|---|---|---|
| Phellopterin | 98608 | CHEMBL452751 | 59 | C3 繼承 | 36179418 |
| Imperatorin | 10212 | CHEMBL453805 | 160 | C3 繼承 | — |
| Isoimperatorin | 68081 | CHEMBL448060 | 53 | C1 | — |
| Byakangelicin | 10211 | CHEMBL508648 | 17 | C1 | — |
| Oxypeucedanin | 33306 | CHEMBL510120 | 17 | C1 | — |
| **Xanthotoxin** | 4114 | CHEMBL416 | **967** | C1 | — |
| **Bergapten** | 2355 | CHEMBL24171 | 235 | C1 | — |

> 🎯 **Step 1 最重要的單一發現**:Xanthotoxin = **methoxsalen(甲氧沙林)**,Bergapten = **5-MOP** —— 這兩個是**已上市的光化學治療藥(PUVA)**,適應症為**白斑症(vitiligo)與乾癬**。
> 白芷含有已核准藥物的活性成分,意味著這條反向鏈可能直接命中一個**有臨床先例**的適應症。母 session 只建了 Phellopterin/Imperatorin,完全沒碰到這條。**這正是擴充化合物池的價值。**
> ⚠️ 同時它們是**光敏物質**,有光毒性,Step 6 須併列安全性。

### 白附子 Typhonium giganteum ⚠️ 資料最薄

| 化合物 | CID | ChEMBL | 活性筆數 | 納入 | 證據 PMID |
|---|---|---|---|---|---|
| Cerebroside B | 11498616 | CHEMBL4212166 | 3 | C1 | 28394604; 21190430 |
| beta-Sitosterol | 222284 | CHEMBL221542 | 335 | C1 | 11783581 |
| Typhonium giganteum lectin | — | — | — | ⚠️ not_single_entity | 28880234; 26617695 |
| Typhonium mannogalactan | — | — | — | ⚠️ not_single_entity | 40163911 |

### 細辛 Asarum heterotropoides / sieboldii

| 化合物 | CID | ChEMBL | 活性筆數 | 納入 | 證據 PMID |
|---|---|---|---|---|---|
| Asarinin | 101612 | CHEMBL1572261 | 7 | C1 | 42069159; 37679587; 38335913 |
| Methyleugenol | 7127 | CHEMBL108861 | 91 | C1 | 34537281 |
| Safrole | 5144 | CHEMBL242273 | **598** | C1 | 34537281 |
| Higenamine | 114840 | CHEMBL19344 | 14 | C1 | 35161335 |
| beta-Eudesmol | 91457 | CHEMBL88244 | 33 | C1 | 33169364 |
| **Aristolochic acid I** | 2236 | CHEMBL93353 | 122 | ⚠️ C1_SAFETY | 38513720; 35342337 |
| Asarum essential oil | — | — | — | ⚠️ not_single_entity | 37284321 |

> ⚠️ **Aristolochic acid I 列入池子是「毒性標記」不是「療效候選」**。它在 Step 2–3 的靶點/疾病關聯必須標記為毒理,**絕不可解讀為適應症**。詳見 §六。

---

## 三、R2 觸發記錄 — 白附子資料缺口(誠實申報)

config `risk_register.R2` 觸發條件為「該味 < 3 個合格化合物」。**白附子 = 2 個單一分子化合物,R2 正式觸發。**

實測文獻量(這是規劃階段就量到的,不是事後發現):

| 查詢 | PubMed 命中 |
|---|---|
| `Typhonium giganteum`(正式學名) | 27 |
| `"Typhonii Rhizoma"`(藥材名) | 11 |
| `Typhonium giganteum anti-inflammatory` | **2** ← 藥理文獻幾乎不存在 |

**28 篇去重文獻中,實際可用於建化合物池的極少**:多數是植物病害(軟腐病)、土壤微生物、重金屬檢測、加工炮製、與半夏的偽品鑑別。真正報告成分的僅 [11783581](https://pubmed.ncbi.nlm.nih.gov/11783581/)(2001 成分研究)與 cerebroside 系列。

**處置(依 config R2,不用近緣種頂替)**:
- 白附子以 2 個化合物進入 Step 2,**其潛能評估的信心水準顯著低於其他六味**
- Step 6 必須明文標示此不對稱,**不得讓白附子的低命中數被誤讀為「它沒有潛能」——那是「我們不知道」**
- 這是**資料缺口,不是陰性結果**

> **反直覺的發現**:白附子文獻雖薄,兩個化合物的方向卻很明確 —— cerebrosides 是**神經保護 + 離子通道(BKCa / 鈣活化氯通道)**,與其他六味的抗發炎完全不同軸。薄歸薄,它可能是七味中**唯一指向神經系統**的一味。Step 3 值得特別留意。

---

## 四、`not_single_entity` 三筆(方法論限制的誠實標記)

[step1_plan.md §四](step1_plan.md) 新增的第三種狀態(config 原本只有納入/排除二元)。這三筆是**真實活性成分,但本方法論處理不了**:

| 成分 | 藥材 | 為何無法處理 | 已知活性(不進 Step 2,但記錄) |
|---|---|---|---|
| Typhonium giganteum lectin | 白附子 | 蛋白質,非小分子 | **促發炎**(ROS/NF-κB, RAW264.7)—— 方向與配方其餘成分相反,見下 |
| Typhonium mannogalactan | 白附子 | 多醣 | 腸上皮抗發炎([40163911](https://pubmed.ncbi.nlm.nih.gov/40163911/)) |
| Asarum essential oil | 細辛 | 揮發油總成分 | 抗發炎 / 神經毒性並存([37284321](https://pubmed.ncbi.nlm.nih.gov/37284321/)) |

> ⚠️ **白附子 lectin 是「促發炎」**([28880234](https://pubmed.ncbi.nlm.nih.gov/28880234/), [26617695](https://pubmed.ncbi.nlm.nih.gov/26617695/))。整個配方假設是抗發炎,這味卻含促發炎凝集素 —— 這**可能正是原方把白附子當「賦形劑」而非活性成分的實質理由**(母 session 記為 C3 配方決策,未給科學理由)。
> **這條不進 Step 2**(非小分子),但**必須寫進 Step 6**:它是對「白附子該不該算活性成分」的一個有 PMID 的答案。

---

## 五、R7 觸發 — 物種混淆排除(2 筆)

[step1_plan.md §二實測 4](step1_plan.md) 預警的陷阱,**執行時確實踩到**:

| 排除化合物 | 真實來源 | 為何排除 |
|---|---|---|
| alpha-Asarone | *Acorus tatarinowii*(石菖蒲) | 我的 query 用 `asarone` 誤引入 |
| beta-Asarone | 同上 | 文獻多為 Acorus 神經藥理,**不可歸給細辛** |

**實測污染量:細辛 104 篇檢索結果中,9 篇實為 *Acorus*(石菖蒲)文獻**,涵蓋阿茲海默、癲癇、腦缺血等神經適應症。

> **若不排除,後果是嚴重的**:α/β-asarone 的神經藥理文獻極豐富(阿茲海默、癲癇、抗憂鬱),會讓 Step 3 產出「七白散可治阿茲海默症」這種**看起來驚人、實際完全錯誤**的結論 —— 因為那是石菖蒲的成分,不是細辛的。
> 這是 [step0_design_notes.md §一](step0_design_notes.md) 說的「反向流程的失敗是靜默的」的具體實例。**污染排除本身就是 Step 1 的核心產出之一。**

**白附子側同樣守住**:*Typhonium flagelliforme*(36 篇,馬來西亞抗癌研究)與 *Aconitum coreanum*(關白附)**均未納入**,池子嚴格限定 *T. giganteum*。

---

## 六、細辛安全性專節(config `safety_flag: MANDATORY`)

**依 config 要求單獨成節,不埋入表格。**

### 事實

| 議題 | 證據 |
|---|---|
| 細辛(Asari Radix et Rhizoma)**確實含馬兜鈴酸類似物** | [38513720](https://pubmed.ncbi.nlm.nih.gov/38513720/) HRMS 全面篩查與風險評估 (J Agric Food Chem, 2024) |
| 可同時定量六種馬兜鈴酸 | [36124165](https://pubmed.ncbi.nlm.nih.gov/36124165/) |
| 馬兜鈴酸腎毒性分子機制 | [35342337](https://pubmed.ncbi.nlm.nih.gov/35342337/) |
| 馬兜鈴酸肝毒性(單細胞解析) | [36349141](https://pubmed.ncbi.nlm.nih.gov/36349141/) |
| 與肝癌預後不良相關 | [35237430](https://pubmed.ncbi.nlm.nih.gov/35237430/) |
| Asarum 屬毒理/藥動綜述 | [34537281](https://pubmed.ncbi.nlm.nih.gov/34537281/) (J Ethnopharmacol) |
| 含馬兜鈴酸中藥的風險評估與監管 | [35850825](https://pubmed.ncbi.nlm.nih.gov/35850825/) |

**檢索到 111 篇安全性相關文獻**,遠多於其療效文獻 —— 這個比例本身就是訊號。

### 對本 session 的約束

1. 細辛任何候選適應症,Step 6 **必須併列本節**;
2. Aristolochic acid I 在池中的角色是**毒性標記**,其靶點/疾病關聯一律標記毒理,**絕不可解讀為適應症**;
3. 另有 **Safrole(黃樟素)與 Methyleugenol(甲基丁香酚)——兩者均為已知致癌物**(IARC 列管),活性筆數 598/91 很高但**多為毒理研究**。Step 2 須辨明「活性筆數高 ≠ 療效證據強」;
4. **Higenamine 是運動禁藥**(WADA 列管 β2 致效劑,[35161335](https://pubmed.ncbi.nlm.nih.gov/35161335/))—— 若指向心血管/呼吸適應症,須標記。

> **誠實的結論**:細辛化合物池 7 個成分中,**4 個帶安全性旗標**(AA-I 腎毒/致癌、Safrole 致癌、Methyleugenol 致癌、Higenamine 禁藥)。這味藥的「潛能」評估**必然被安全性主導**,而非療效。

### 白附子安全性(併記)

- **急性中毒案例報告**:[38311951](https://pubmed.ncbi.nlm.nih.gov/38311951/) (2024)
- **針晶毒性**(天南星科共通):[20707072](https://pubmed.ncbi.nlm.nih.gov/20707072/)
- 生品有毒需炮製減毒:[30204379](https://pubmed.ncbi.nlm.nih.gov/30204379/), [6211277](https://pubmed.ncbi.nlm.nih.gov/6211277/)

---

## 七、對 config 的修訂(依 R6 明文記錄,不得靜默)

[step1_plan.md §七](step1_plan.md) 提出 M1–M3,執行後確認並新增 M4:

| # | 修訂 | 依據 | 性質 |
|---|---|---|---|
| M1 | **R3 降級為低風險** | 實測 ChEMBL 對中藥化合物覆蓋良好:33/35 有 ChEMBL ID,活性筆數 2–2,978。母 session 「furanocoumarin 很可能查無」的預警**未成立**(Phellopterin 59 筆) | 依實測下修風險 |
| M2 | **新增 R7 物種混淆** | 執行時實際踩到(細辛 9 篇 Acorus 污染) | **新增更嚴限制** |
| M3 | **新增 `not_single_entity` 狀態** | 3 筆命中,含關鍵的白附子促發炎 lectin | 增加誠實度 |
| M4 | **新增 R8「活性筆數 ≠ 療效證據」** | Safrole 598 筆、Xanthotoxin 967 筆,但前者是致癌物毒理、後者是光敏藥 —— Step 2 若把活性筆數當重要性排序會嚴重誤判 | **新增更嚴限制** |

> **四條全部是收緊或增加誠實度,沒有任何一條放寬過濾標準。** 符合 R6 護欄。

---

## 八、Step 1 驗收

| 驗收標準([step1_plan.md §六](step1_plan.md)) | 結果 |
|---|---|
| 七味藥全部有處理紀錄(含查無) | ✅ 7/7 |
| 每個納入化合物有 CID 或 PMID | ✅ 35/35 全有 CID |
| 排除清單有理由,不靜默丟棄 | ✅ §五 2 筆污染 + §四 3 筆 non-single |
| R2(白附子薄)/ R7(物種混淆)明文記錄 | ✅ §三 / §五 |
| 細辛安全性單獨成節 | ✅ §六 |
| 不用近緣種/屬級資料頂替 | ✅ *T. flagelliforme* / *Aconitum* / *Acorus* 全排除 |

---

## 九、Step 2 交接:三個必須帶走的警訊

1. **R1 前哨**:Resveratrol(2,932)、Quercetin(2,978)、Xanthotoxin(967)、Gallic acid(632)四個泛研究化合物會帶進大量靶點 —— 泛靶點淹沒的主要來源。
2. **R8**:活性筆數高可能來自毒理研究(Safrole 598)而非療效,**不可當重要性權重**。
3. **不對稱信心**:白附子 2 個化合物 vs 白芷 7 個,Step 6 解讀時**不可把「文獻少」誤讀為「潛能低」**。

---

## ⏸ Checkpoint 1 — 待你確認

| 項目 | 我的處置 | 需要你確認 |
|---|---|---|
| 化合物池 35 個,七味全覆蓋 | 完成 | 覆蓋度是否足夠 |
| **白芷含 Xanthotoxin/Bergapten(已上市 PUVA 藥)** | 納入 | 這是最有價值的新發現,是否同意深追 |
| **白附子僅 2 個化合物(R2 觸發)** | 誠實申報缺口,不頂替 | 是否接受「資料缺口」而非硬湊 |
| **細辛 7 個成分中 4 個帶安全旗標** | 全部納入池子但強制標記 | 是否仍要讓細辛進 Step 2 |
| **排除 α/β-asarone(石菖蒲污染)** | 排除 | 是否同意 |
| 白附子 lectin 促發炎 → 可能是「賦形劑」的真正科學理由 | 記錄於 §四 | 是否要在 Step 6 展開 |
