---
session_id: "20260714_taskB_herbs_moa"
batch: 7
subbatch: "per_herb_outline (5 of 6)"
herb: "白附子 Baifuzi — Typhonium giganteum 禹白附 / Aconitum coreanum 关白附"
date: "2026-07-14"
status: "draft"
source: "batch6_mechanism_map.md (M16–M18) | batch6_recall_comparison.md §六 | batch6_sota_review.md Theme 3/4 | batch0_session_config.md | batch4_references_apa.md"
---

# Paper Outline — "Baifuzi" Is Two Plants: A Species-Identity and Safety Problem, Not a Clean Anti-Inflammatory Story

> **來源 session**: `20260714_taskB_herbs_moa`(2026-07-14),自六味合一版 `../paper_outline.md` 拆出的單味藥版本。
> **性質與框架差異**: 本篇**不是**「找證據支持白附子抗發炎機轉」的論文,而是「白附子這個藥材名稱背後的物種身分問題,本身就是文獻回顧的主要發現」。白附子不在 Word §2 原始範圍內(2026-07-08 曾誤判為「純賦形劑」),本次查證推翻此說,但深入後的結論是**不建議**將其列為配方之 documented anti-inflammatory MoA——這與白蘞、白朮等「證據支持納入」的論文性質根本不同,故骨架刻意調整,以「品種身分 + 安全性」為主軸,機制證據退居次要。

**Working title 候選**
- *"Baifuzi" is not one herb: pharmacopoeial Typhonium giganteum versus the historically synonymous Aconitum coreanum, and why neither supports a clean anti-inflammatory claim*
- *A lectin that inflames and an alkaloid that harms the heart: reassessing Baifuzi's candidacy in an anti-inflammatory formula*
- *Real pharmacology, wrong direction, wrong species: a safety-first re-evaluation of Baifuzi in BHLA-18*

**One-sentence thesis（Golden Thread）**
「白附子」在藥典上有明確的基原標準——**禹白附(*Typhonium giganteum*)**——但歷史上關白附(*Aconitum coreanum*)亦曾以此名流通;本次全文查證發現,**藥典標準品種禹白附的代表性成分(凝集素 TGL)機制方向其實是促發炎**(活化 NF-κB、升高 TNF-α/IL-1β、產生 ROS 之細胞毒),與配方抗發炎敘事完全相反,而**唯一乾淨的抗發炎機制(KMPS-2E 多醣,經 NF-κB 抑制)屬於另一個歷史異名品種关白附**,其本身又含有明確心臟毒性的烏頭鹼類生物鹼;兩個品種皆無任何 AD 或皮膚特異性文獻。這使白附子成為 BHLA-18 六味中**證據最弱、風險最高**的一味,其在配方中的角色是否應被稱為「documented anti-inflammatory MoA」,已超出單純文獻回顧管線可以下判斷的範圍,必須交由專業(藥師/毒理背景)人士複核。

---

## 1. Introduction

### 1.1 背景
- 「白附子」是中藥命名史上的一個經典物種混淆案例:現行藥典標準基原是禹白附(*Typhonium giganteum*,天南星科),但历史上关白附(*Aconitum coreanum*,毛茛科烏頭屬)也曾以「白附子」為名流通,兩者**科屬完全不同**,化學成分與藥理方向也不同。
- 2026-07-08 的前次查證曾將白附子(與細辛)判定為「純賦形劑、無藥理活性」而完全未查文獻——這個判定本身就是一種隱性 recall 缺口:若真有藥理活性卻連毒性但書都未建立,對外使用風險反而更高。`[DB: batch0_session_config.md]`

### 1.2 問題陳述
- 本次重新查證推翻「純賦形劑」之說:兩個品種皆有真實已發表的藥理機制文獻。但深入之後發現一個比「有沒有藥理活性」更關鍵的問題:**兩個品種的機制方向彼此矛盾,且分屬不同物種,不能互相借用彼此的機制或安全性資料**。
- 若配方 documented MoA 僅寫「白附子抗發炎」而不區分品種,讀者無從得知這句話實際上只能對應到关白附的多醣成分,而藥典標準品種禹白附的代表性成分方向恰恰相反。

### 1.3 本文取徑
- 對白附子(兩品種皆查)執行 PICO 化合物層級的全文深度管線,並將**物種身分**與**毒性文獻**作為與機制文獻同等重要的獨立分析軸,不將安全性資料附屬於機制篩選門檻之下。`[DB: batch0_session_config.md §2.6]`

### 1.4 貢獻列點
1. 白附子的 **3 篇全文精讀機制記錄**(M16–M18),明確標註各自的物種來源(禹白附 vs. 关白附)。`[DB: batch6_mechanism_map.md]`
2. 一個清楚的**物種身分問題重建**:唯一乾淨的抗發炎機制(关白附 KMPS-2E)與藥典標準品種(禹白附)非同一 lineage,不可互相借用。
3. 一條**方向相反的反證**:禹白附主凝集素 TGL 本身是促發炎劑,是生藥局部刺激毒性之機制基礎。
4. 一個明確的**立場判斷**:不建議將白附子列為配方之 documented anti-inflammatory MoA,並將此判斷的最終決定權交回專業人士,而非由文獻回顧管線代為決定。`[DB: batch6_recall_comparison.md §六]`

> **溯源標籤**:`[DB: file]` 本 session 資料檔;`[CITE: 待補]` 需補真背景文獻。

---

## 2. Methods

### 2.1 研究對象:兩品種並列查證
| 品種 | 學名 | 代表成分 | 機制方向 | 模型 | citation key | PMID |
|---|---|---|---|---|---|---|
| 禹白附(藥典標準) | *Typhonium giganteum* | 凝集素(TGL) | **促發炎**(反方向) | RAW264.7 巨噬細胞 | WEtAl2017 | 28880234 |
| 关白附(歷史異名) | *Aconitum coreanum* | KMPS-2E(RG-II 多醣) | 抗發炎 | 巨噬細胞 + 大鼠足腫 | XEtAl2014 | 24927178 |
| 关白附 | *Aconitum coreanum* | 二萜生物鹼(hetisine 型) | 抗心律不整/鎮痛(但心臟毒) | 化學/藥理綜述 | TEtAl2022 | (無 PMID) |

### 2.2 PICO 模板(本篇調整版)
沿用六味共用模板,但 Intervention 欄位**必須同時標註品種來源**(而非僅寫化合物名),因為同一個中文藥材名稱對應兩個不同的植物基原。`[DB: batch0_session_config.md]`

### 2.3 物種身分核對流程(本篇方法學重點)
- 對每一篇文獻,核對其使用的植物學名(*Typhonium giganteum* vs. *Aconitum coreanum*),並在機制表備註欄明確標示,避免兩個品種的機制或安全性資料被無意間混用。
- 對「白附子」關鍵字搜尋结果,額外過濾出明確標示植物學名的論文,排除僅用中文藥材俗名、無法確認品種的文獻。

### 2.4 安全性文獻獨立處理
- 白附子的毒性/安全性相關論文**獨立保留、不與機制論文一同計入篩選門檻**,避免毒性證據因「不符機制篩選標準」而被系統性排除。`[DB: batch0_session_config.md §2.6]`

### 2.5 立場評估設計(非 recall 驗證)
- 白附子不在 Word §2 原始範圍內,無 GT 可比 recall。改採「是否應納入配方 documented MoA」之質性立場評估,機制證據與毒性權衡並陳。`[DB: batch6_recall_comparison.md §六]`

---

## 3. Results

### 3.1 機制表(M16–M18,承 `batch6_mechanism_map.md`)

| # | 品種 | 化合物 | 機制 | 方向 | PMID | 備註 |
|---|---|---|---|---|---|---|
| M16 | 禹白附(*T. giganteum*) | Typhonium giganteum lectin (TGL) | ↑TNF-α/IL-1β、↑p-IκB/p-p65(NF-κB 活化)、↑ROS/胞內游離 Ca2+、↓粒線體膜電位;NAC 可逆;凋亡→壞死 | **⚠️促發炎(方向相反)** | 28880234 | 藥典標準品種主凝集素本身即促發炎、NF-κB 活化、細胞毒;為生藥局部刺激毒性之機制基礎,需炮製解毒 |
| M17 | 关白附(*A. coreanum*) | KMPS-2E(RG-II 多醣,根部) | ↓iNOS/TLR4/p-p65/p-IKK/p-IκBα,阻 IκBα 降解;↓TNF-α/IL-1β/IL-6/iNOS mRNA;↓NF-κB DNA 結合(−62.1% @200 μg/mL);體內卡拉膠足腫 | 抗發炎 | 24927178 | 與禹白附不同 lineage;非皮膚(巨噬細胞+大鼠足腫) |
| M18 | 关白附(*A. coreanum*) | 二萜生物鹼(Guan-fu base A 等,hetisine 型) | 抗心律不整/鎮痛/抗發炎(55 化合物) | 抗發炎但**⚠️毒性** | (無 PMID) | 含 aconitine 類 C19 雙酯二萜生物鹼 = 心臟毒(心律不整/低血壓),未炮製水解則毒 |

### 3.2 立場評估:不建議列為 documented anti-inflammatory MoA

**真實機制證據**:
- ✅ 关白附多醣 KMPS-2E 有明確、多層次抗發炎機制(NF-κB/TLR4/IKK/IκBα 全鏈路抑制,體內足腫驗證)。
- ⚠️ 但藥典標準品種禹白附的主凝集素**方向相反**(促發炎)。
- 無任何 AD/keratinocyte/皮膚特異文獻(兩品種皆無)。

**毒性權衡**:
- 禹白附凝集素刺激性毒性(生藥致口舌刺激、皮膚炎、甚至窒息風險),需炮製解毒。
- 关白附含烏頭鹼類 C19 雙酯二萜生物鹼,心臟毒(心律不整/低血壓)、神經毒;未炮製水解即有毒。

**立場 / Verdict**:**不建議**作為 documented anti-inflammatory MoA 主張列入配方。理由:(a) 唯一乾淨的抗發炎機制來自关白附多醣,而藥典標準品種是禹白附,兩者非同一 lineage;(b) 禹白附的代表性成分(凝集素)機制方向是促發炎,與配方抗發炎敘事相反;(c) 零皮膚證據;(d) 明確心臟/刺激性毒性。若仍要保留,只能定位為「傳統低劑量、以炮製解毒為前提的佐使藥」,毒性但書必須顯著揭露。`[DB: batch6_recall_comparison.md §六]`

### 3.3 Beyond-GT 定位
白附子不在 Word §2 原始範圍,本次為新增探索(➕)。关白附的 KMPS-2E 多醣抗發炎機制(M17)是文獻中確實存在、但傳統上不為人知的一條全新機制軸(多數傳統認識僅知白附子的生物鹼/毒性面,不知其多醣的抗發炎面)。`[DB: batch6_recall_comparison.md §七 +7]`

---

## 4. Discussion

### 4.1 主要發現的意義
- 「白附子」這個藥材名稱背後的物種身分問題,不是文獻回顧的旁枝細節,而是**決定整個機制敘事是否成立的前提**——若不區分品種,「白附子抗發炎」這句話本身就是一個merge 了兩個矛盾方向的假陳述。
- 這是本 Task B 六味藥中,**科學發現本身就是「不建議納入」**的唯一案例,與白蘞、白朮「證據支持納入」的論文性質根本不同。

### 4.2 與臨床/跨藥材脈絡對照
- 白附子的兩個品種皆無 AD/皮膚特異性文獻,無法與白蘞、白朮、白茯苓的皮膚導向證據並列比較;其唯一可比較的維度是「機制方向是否與配方敘事一致」,而禹白附恰好方向相反。
- 关白附的 NF-κB/TLR4 抑制機制與六味共通的 NF-κB 抑制骨幹(見 `../paper_outline.md` Theme 2)方向一致,但這個佐證意義有限,因為藥典標準品種不是关白附。

### 4.3 毒性揭露(Toxicity disclosure — 與 Limitations 同等不可省略)

> ⚠️ **本節為 verbatim 保留段落,對外(業務簡報、任何衍生使用)使用本文結論時不可省略或改寫弱化。**

- **禹白附**:主凝集素(TGL)本身即為促發炎、活化 NF-κB、產生 ROS 之細胞毒,為生藥局部刺激毒性(口舌刺激、皮膚炎乃至窒息風險)之機制基礎,需經炮製解毒。
- **关白附**:含烏頭鹼類 C19 雙酯二萜生物鹼,具心臟毒性(心律不整、低血壓)與神經毒性,未經炮製水解即有毒。
- 兩品種皆**無任何 AD/角質細胞特異性文獻**。

### 4.4 限制(Limitations register)
- **品種歸屬的歷史文獻本身可能混用「白附子」之名**,本文僅能依論文中明確標註的植物學名分類,無法排除部分早期文獻存在品種誤植。
- 无 Word §2 GT 可比,本文評估為質性立場評估,不是量化 recall,不可與其餘四味藥的 recall 數字並列比較。
- 「是否納入配方」的最終判斷,本研究管線的產出不構成充分依據,必須經專業(藥師/毒理背景)人士複核。`[DB: batch0_session_config.md]`

### 4.5 未來工作
- 若要進一步評估白附子的候選地位,需要專業毒理複核關白附烏頭鹼類成分之劑量-毒性曲線,以及禹白附炮製後凝集素活性殘留程度。
- 建議對「白附子」名稱在歷史本草文獻中的品種變遷做系統性梳理,釐清現行配方原始設計意圖究竟指向哪一品種。

---

## 5. Conclusion
白附子並非一味藥材,而是兩個科屬完全不同的植物共享同一中文俗名的歷史遺留問題。藥典標準品種禹白附的代表性成分方向是促發炎,唯一乾淨的抗發炎機制屬於另一歷史異名品種关白附,而後者本身帶有明確心臟毒性;兩者皆無皮膚或 AD 相關證據。本文的結論不是「白附子的機制是什麼」,而是「白附子是否應該被寫進配方的 documented anti-inflammatory MoA」——答案是不建議,而這個判斷本身,以及是否要保留、如何保留,最終仍須交由專業人員決定。

> ⚠️ **Promotion caveat(承 batch6_sota_review 標準但書)**:本綜整含 AI 整合之領域宣稱,未經使用者確認之專家複核前,不可自動晉升至 `20_Knowledge/`,尤其涉及對外使用(業務簡報、患者衛教材料等)時。

---

## 附:Figures/Tables 規劃
- **Table 1**:兩品種基本資料對照(學名、科屬、代表成分、機制方向、毒性類別)。
- **Table 2**:机制證據 × 毒性證據並陳表(不可省略毒性欄)。
- **Fig 1**:「白附子」品種分歧示意圖(禹白附 vs. 关白附,標註各自機制方向與毒性類別)。

## 附:建議投稿方向
- 若強調物種身分/命名學角度:*Journal of Ethnopharmacology*(ethnobotanical nomenclature 相關徵稿方向)。
- 若強調毒理學角度:可考慮以 correspondence/short report 形式投遞毒理學期刊,聚焦「同名異物」的臨床用藥風險。

## 附:References(本篇正文引用,皆核對存在於 `batch4_references_apa.md`)
| citation key | 出處 | 支撐 claim |
|---|---|---|
| `WEtAl2017` | Wang, W. et al. (2017). Typhonium giganteum lectin exerts a pro-inflammatory effect on RAW 264.7 via ROS and the NF-κB signaling pathway. *Toxins (Basel)*. https://doi.org/10.3390/toxins9090275 | M16, 促發炎反證(§3.1, 3.2, 4.3) |
| `XEtAl2014` | Li, X. et al. (2014). A RG-II type polysaccharide purified from aconitum coreanum alleviates lipopolysaccharide-induced inflammation by inhibiting the NF-κB signal pathway. *PLoS One*. https://doi.org/10.1371/journal.pone.0099697 | M17(§3.1, 3.2) |
| `TEtAl2022` | Yin, T. et al. (2022). Aconitum coreanum rapaics: Botany, traditional uses, phytochemistry, pharmacology, and toxicology. *Open Chemistry*. https://doi.org/10.1515/chem-2022-0235 | M18, 烏頭鹼心臟毒性(§3.1, 4.3) |

---
Files: `batch7_per_herb_outlines/paper_outline_baifuzi.md` | 交叉檔:`../batch6_mechanism_map.md`(M16–M18)、`../batch6_recall_comparison.md`(§六)、`../batch6_sota_review.md`(Theme 3)、`../batch0_session_config.md`、`../paper_outline.md`(六味合一版)
