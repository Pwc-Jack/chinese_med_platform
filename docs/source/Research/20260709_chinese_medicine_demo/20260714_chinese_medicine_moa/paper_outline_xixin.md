---
session_id: "20260714_taskB_herbs_moa"
batch: 7
subbatch: "per_herb_outline (6 of 6)"
herb: "細辛 Xixin — Asarum sieboldii / heterotropoides"
date: "2026-07-14"
status: "draft"
source: "batch6_mechanism_map.md (M19–M21) | batch6_recall_comparison.md §六 | batch6_sota_review.md Theme 3/4 | batch0_session_config.md | batch4_references_apa.md"
---

# Paper Outline — Xixin's Direct AD Evidence Is Real but Compound, and Its Active and Toxic Fractions Overlap

> **來源 session**: `20260714_taskB_herbs_moa`(2026-07-14),自六味合一版 `../paper_outline.md` 拆出的單味藥版本。
> **性質與框架差異**: 與白蘞、白朮等「證據支持納入」的論文不同,細辛需要「複方 vs. 單體」與「藥效 vs. 毒性同源」雙重但書框架——細辛是六味中唯一有**直接 AD 動物模型證據**的新增藥材,但這條證據來自三味複方而非細辛單獨,且其活性成分與已知肝/腎/神經毒性成分高度重疊,故骨架刻意把毒性揭露與機制證據並列同等篇幅,而非附屬於機制之後的補充說明。

**Working title 候選**
- *Xixin's direct atopic dermatitis evidence comes from a three-herb combination, not the single herb — and its active and toxic fractions cannot be cleanly separated*
- *The only newly-recovered herb with direct AD model evidence also carries the formula's heaviest toxicity burden: a conditional-inclusion case for Asarum*
- *Safrole, aristolochic acid, and TSLP suppression in the same essential oil: reassessing Xixin's candidacy with toxicity as a co-equal finding*

**One-sentence thesis（Golden Thread）**
細辛(*Asarum sieboldii/heterotropoides*)是 BHLA-18 六味中**唯一有直接 AD 動物模型證據**的「新增」藥材——外用複方 BS012(細辛+桔梗+肉桂)顯著降低 DNCB AD 小鼠皮膚炎評分、肥大細胞浸潤、IgE、IL-4、IL-17 與 TSLP,機制方向與配方抗發炎敘事高度一致——但這條證據**本質是複方而非細辛單獨**,且細辛的活性木酚素/精油單萜與已知的肝毒(safrole/methyleugenol)、腎毒(馬兜鈴酸類似物,細辛是藥典唯一保留的馬兜鈴科藥材)、神經毒(精油 PC12 細胞毒性)成分**高度重疊、難以純化切割**;傳統劑量上限「不過錢(~3g)」很可能是毒性考量而非藥效考量的結果。細辛因此適合**有條件納入**,但任何機制陳述都必須與毒性揭露同等篇幅並陳,不可分開呈現。

---

## 1. Introduction

### 1.1 背景
- 細辛(*Asarum sieboldii / heterotropoides*)為傳統溫肺化飲藥材,2026-07-08 曾與白附子一同被誤判為「純賦形劑、無藥理活性」而完全未查文獻。`[DB: batch0_session_config.md]`
- 細辛是馬兜鈴科(Aristolochiaceae)藥材,此科因馬兜鈴酸腎毒性/致癌性已在多國受到嚴格管制或禁用,細辛是中華藥典中**唯一保留**的馬兜鈴科藥材,這一身分本身就是文獻回顧不可迴避的背景。

### 1.2 問題陳述
- 本次重新查證推翻「純賦形劑」之說,發現細辛確有真實藥理文獻,其中一篇更是六味新增藥材中**唯一直接測試 AD 動物模型**的證據(BS012 複方)。
- 但這條證據的介入物是**細辛+桔梗+肉桂三味複方**,無法歸因於細辛單獨的貢獻;細辛單體的抗發炎證據(木酚素、精油單萜)則皆非皮膚模型。
- 更關鍵的是:細辛的抗發炎活性成分與其毒性成分**在化學結構上高度重疊**(如 methyleugenol 兼具部分活性報告與肝毒性),意味著「提高有效成分劑量」與「提高毒性暴露」很可能無法脫鉤。

### 1.3 本文取徑
- 對細辛執行 PICO 化合物層級的全文深度管線,並將**毒性文獻獨立保留、不併入機制篩選門檻**,確保安全性證據不因「不符機制篩選標準」而被系統性排除。`[DB: batch0_session_config.md §2.6]`

### 1.4 貢獻列點
1. 細辛的 **3 篇全文精讀機制記錄**(M19–M21),涵蓋直接 AD 複方模型、單體木酚素、精油單萜三個層級。`[DB: batch6_mechanism_map.md]`
2. 明確標註**複方 vs. 單體**的證據歸屬問題:唯一的直接 AD 證據不能歸給細辛單獨。
3. 明確的**活性/毒性成分重疊**揭露:safrole/methyleugenol、馬兜鈴酸類似物、精油神經毒性,與抗發炎活性成分部分重疊。
4. 一個「有條件納入」的立場判斷,並將劑量/製法(水煎劑降低 safrole)列為納入的前提條件,而非事後補充。`[DB: batch6_recall_comparison.md §六]`

> **溯源標籤**:`[DB: file]` 本 session 資料檔;`[CITE: 待補]` 需補真背景文獻。

---

## 2. Methods

### 2.1 研究對象
| 化合物/複方 | 機制軸 | 模型 | citation key | PMID/DOI |
|---|---|---|---|---|
| BS012(細辛+桔梗+肉桂,外用複方) | TSLP/IL-4/IL-17 抑制(**唯一直接 AD 證據**) | DNCB AD 小鼠 | GEtAl2024 | PMID 38790668 / doi 10.3390/antiox13050563 |
| 5'-O-methylpluviatilol(木酚素 cpd 7) | ERK+NF-κB 磷酸化抑制 | LPS-RAW264.7 巨噬細胞 | Tal.2022 | PMID 35502747 |
| 精油(safrole/methyleugenol/單萜) | ↓TNF-α/IL-6(輕質餾分最強) | LPS-RAW264.7 巨噬細胞 | YEtAl2023 | doi 10.3389/fphar.2023.1196137 |

### 2.2 PICO 模板(本篇調整版)
沿用六味共用模板,但 Intervention 欄位須明確標註**單體 vs. 複方**歸屬,因為細辛唯一的直接 AD 證據來自複方而非單獨介入。`[DB: batch0_session_config.md]`

### 2.3 安全性文獻獨立處理(本篇方法學重點)
- 細辛的毒性/安全性相關論文(神經毒性、safrole/methyleugenol 肝毒、馬兜鈴酸類似物腎毒)**獨立保留、不與機制論文一同計入篩選門檻**,避免因「不是機制論文」而被排除。`[DB: batch0_session_config.md §2.6]`
- 對每篇機制論文額外核對其活性成分與已知毒性成分的化學結構重疊程度(如精油餾分中,活性單萜與毒性 safrole/methyleugenol 是否可分離純化)。

### 2.4 立場評估設計(非 recall 驗證)
- 細辛不在 Word §2 原始範圍內,無 GT 可比 recall。改採「是否應納入配方 documented MoA」之質性立場評估,機制證據與毒性權衡並陳。`[DB: batch6_recall_comparison.md §六]`

---

## 3. Results

### 3.1 機制表(M19–M21,承 `batch6_mechanism_map.md`)

| # | 化合物/複方 | 機制 | 模型 | 出處 | 備註 |
|---|---|---|---|---|---|
| M19 | BS012(細辛+桔梗+肉桂) | ↓皮膚炎評分、肥大細胞浸潤、血清 IgE/IFN-γ/IL-4/IL-17/**TSLP**;↓n-6 PUFA/LOX 介質(HODE/HETE/HpETE/DiHOME);↑GSH/GSSG;細辛 N-isobutyl-dodecatetraenamide 經皮吸收 | DNCB AD 小鼠 | PMID 38790668 | ⚠️**複方證據(非細辛單獨)**;直接 AD 模型,細辛確有經皮吸收之活性成分 |
| M20 | Asarum heterotropoides 木酚素(5'-O-methylpluviatilol,cpd 7) | ↓NO/iNOS/COX-2 經 ERK + NF-κB 磷酸化抑制 | LPS-RAW264.7 巨噬細胞 | PMID 35502747 | 巨噬細胞模型,單體分離物,非皮膚 |
| M21 | Asarum 精油(safrole/methyleugenol/單萜) | ↓TNF-α/IL-6,輕質餾分(α/β-pinene)最強 | LPS-RAW264.7 巨噬細胞 | doi 10.3389/fphar.2023.1196137 | **⚠️⚠️毒性**:同一精油具神經毒(PC12 ROS/粒線體凋亡;LD50 ~1.89 g/kg);safrole/methyleugenol 為肝毒/致癌成分 |

### 3.2 立場評估:有條件納入,但毒性揭露是前提

**真實機制證據**:
- ✅ 有直接 AD 證據:外用複方 BS012 顯著降 DNCB AD 小鼠皮膚炎評分、肥大細胞浸潤、IgE/IL-4/IL-17/TSLP,且細辛之 N-isobutyl-dodecatetraenamide 確有經皮吸收(M19)。**但為複方,非細辛單獨**。
- ✅ 細辛木酚素抗發炎(↓NO/iNOS/COX-2 via ERK/NF-κB,M20)。
- ✅ 細辛精油單萜餾分抗發炎(↓TNF-α/IL-6,M21)。

**毒性權衡(嚴重且多重)**:
- **神經毒**:精油致 PC12 ROS/粒線體凋亡;LD50 ~1.89 g/kg(M21)。
- **safrole/methyleugenol**:肝毒/致癌;且抗發炎與毒性成分在 methyleugenol 上重疊,難以純化切割。
- **馬兜鈴酸類似物**:細辛是藥典唯一保留的馬兜鈴科藥材,檢出 AA-IVa/aristolactam I(腎毒性/致癌 class effect)。
- 減毒高度依賴製法:水煎劑可降 safrole >92%、且動物 13 週 NOAEL 2000 mg/kg 較安心;生藥/精油形式風險顯著較高。

**立場 / Verdict**:**有條件納入,但必須以毒性揭露為前提**。細辛是六味中唯一有直接 AD 皮膚模型證據的「新增」藥(雖為複方),機制方向與配方一致(降 TSLP/IL-4/IL-17 打在 AD 核心軸),證據強度高於白附子。但:(a) 單體/精油的抗發炎不可與其肝/腎/神經毒性脫鉤陳述;(b) 若納入,應明確為外用、水煎/低精油含量製法、傳統「不過錢(~3g)」劑量上限,並顯著標註 safrole/馬兜鈴酸顧慮。`[DB: batch6_recall_comparison.md §六]`

### 3.3 Beyond-GT 定位
細辛不在 Word §2 原始範圍,本次為新增探索(➕)。M19(BS012)之直接 AD 皮膚模型證據 + 經皮吸收活性成分鑑定,是六味新增藥材中證據強度最高的一條。`[DB: batch6_recall_comparison.md §七 +8]`

---

## 4. Discussion

### 4.1 主要發現的意義
- 細辛是六味「新增探索」藥材中**唯一有直接皮膚/AD 模型證據**的一味,這一點在傳統上不被強調(細辛傳統認識多聚焦其溫肺化飲功效與毒性顧慮,少見與 AD 直接連結)。
- 但「複方證據」與「單體證據」是文獻回顧中必須嚴格區分的兩個層級——BS012 的效果無法排除桔梗、肉桂的貢獻,甚至無法排除三者的協同效應大於任一單方,這使得「細辛對 AD 有直接證據」這句話需要謹慎措辭。

### 4.2 與臨床/跨藥材脈絡對照
- BS012 降低 TSLP 的方向與六味共通的 AD 核心警報素抑制邏輯一致(呼應白朮 ATL III 的 TSLP-肥大細胞軸,見 `../paper_outline_baizhu.md`),但細辛此處證據是複方層級,無法與白朮的單體證據直接類比。
- 細辛的木酚素 ERK+NF-κB 抑制(M20)與六味共通的 NF-κB 抑制骨幹方向一致,但為非皮膚模型。

### 4.3 毒性揭露(Toxicity disclosure — 與 Limitations 同等不可省略)

> ⚠️ **本節為 verbatim 保留段落,對外(業務簡報、任何衍生使用)使用本文結論時不可省略或改寫弱化。**

- 活性成分與毒性成分高度重疊:精油含 **safrole(肝毒性/致癌性)** 與 methyleugenol,且細辛是藥典中**唯一保留的馬兜鈴科藥材**,多批次檢出**馬兜鈴酸類似物**(腎毒性/致癌性 class effect);精油本身另有神經毒性(PC12 細胞 ROS/粒線體凋亡,LD50 約 1.89 g/kg)。
- 傳統劑量上限「不過錢(約 3g)」很可能是**毒性考量而非藥效考量**的結果——低劑量使用不代表藥效不重要,也**不代表可以放心提高劑量**。
- 水煎劑製法可大幅降低 safrole 含量(>92%),生藥/精油形式風險顯著較高。

### 4.4 限制(Limitations register)
- **細辛的 AD 證據本質為複方**:唯一的直接 AD 動物模型證據(BS012)是細辛+桔梗+肉桂三味複方,非細辛單獨成分的機轉證據;細辛單體(木酚素、精油單萜)的抗發炎證據皆非皮膚模型。
- 活性成分與毒性成分在化學結構上重疊,意味著任何「提高療效劑量」的建議都需同時評估毒性暴露增加的風險,現有文獻未提供可清楚切割兩者的劑量閾值。
- 无 Word §2 GT 可比,本文評估為質性立場評估,不可與其餘四味藥的 recall 數字並列比較。

### 4.5 未來工作
- 建議對 BS012 複方做拆解實驗(細辛單獨 vs. 桔梗單獨 vs. 肉桂單獨 vs. 兩兩組合),以釐清細辛在複方效果中的實際貢獻比例。
- 建議補做細辛水煎劑(而非精油/生藥)之 AD 動物模型直接驗證,以確認減毒製法下的抗發炎效果是否仍然成立。
- 細辛的立場評估建議請專業(藥師/毒理背景)人士複核,尤其是「是否納入配方」這個判斷不應只憑 pipeline 產出。`[DB: batch0_session_config.md]`

---

## 5. Conclusion
細辛是 BHLA-18 六味中唯一有直接 AD 動物模型證據的新增藥材,機制方向(降 TSLP/IL-4/IL-17)與配方敘事高度一致,但這條證據來自三味複方而非細辛單獨,且其活性成分與已知的肝毒(safrole/methyleugenol)、腎毒(馬兜鈴酸類似物)、神經毒(精油)成分高度重疊。細辛的機制證據是真實且不弱的,但它進配方的理由裡,「毒性下的劑量克制」與「藥效」同等重要——本文的結論是有條件納入,前提是任何機制陳述都必須與毒性揭露同等篇幅並陳,不可只呈現正面機制而隱藏安全性疑慮。

> ⚠️ **Promotion caveat(承 batch6_sota_review 標準但書)**:本綜整含 AI 整合之領域宣稱,未經使用者確認之專家複核前,不可自動晉升至 `20_Knowledge/`,尤其涉及對外使用(業務簡報、患者衛教材料等)時。

---

## 附:Figures/Tables 規劃
- **Table 1**:細辛 3 篇論文基本資料(化合物/複方、模型、出處)。
- **Table 2**:機制證據 × 毒性證據並陳表(不可省略毒性欄)。
- **Fig 1**:BS012 複方拆解示意圖(細辛/桔梗/肉桂各自已知貢獻 vs. 未拆解之複方效果),標註「證據歸屬未明」警示。
- **Fig 2**:活性成分與毒性成分結構重疊示意圖(methyleugenol/safrole vs. 抗發炎單萜)。

## 附:建議投稿方向
- 若強調 AD 直接證據角度:*Journal of Ethnopharmacology*、*Antioxidants*(GEtAl2024 原刊登期刊)相關徵稿方向。
- 若強調毒理學/劑量安全角度:可考慮以 correspondence/short report 形式投遞毒理學期刊,聚焦「活性/毒性成分不可分割」的用藥風險。

## 附:References(本篇正文引用,皆核對存在於 `batch4_references_apa.md`)
| citation key | 出處 | 支撐 claim |
|---|---|---|
| `GEtAl2024` | Lee, G. et al. (2024). Exploring the metabolic effects of a herbal remedy of asarum sieboldii, platycodon grandiflorum, and cinnamomum cassia extracts: Unraveling its therapeutic potential as a topical application for atopic dermatitis treatment. *Antioxidants (Basel)*. https://doi.org/10.3390/antiox13050563 | M19(§3.1, 3.2) |
| `Tal.2022` | Thanh Le, T. et al. (2022). Anti-inflammatory lignans from the roots of asarum heterotropoides var. mandshuricum and their mechanism of action. *Chemistry & Biodiversity*. https://doi.org/10.1002/cbdv.202100986 | M20(§3.1) |
| `YEtAl2023` | Liu, Y. et al. (2023). Effect of molecular distillation on the anti-inflammatory activity and neurotoxicity of asarum essential oil. *Frontiers in Pharmacology*. https://doi.org/10.3389/fphar.2023.1196137 | M21, 神經毒性(§3.1, 4.3) |

---
Files: `batch7_per_herb_outlines/paper_outline_xixin.md` | 交叉檔:`../batch6_mechanism_map.md`(M19–M21)、`../batch6_recall_comparison.md`(§六)、`../batch6_sota_review.md`(Theme 3)、`../batch0_session_config.md`、`../paper_outline.md`(六味合一版)
