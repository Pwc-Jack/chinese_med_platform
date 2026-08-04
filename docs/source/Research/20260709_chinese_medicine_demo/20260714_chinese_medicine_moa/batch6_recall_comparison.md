---
session_id: "20260714_taskB_herbs_moa"
batch: 6
date: "2026-07-14"
ground_truth: "Mechanism of chronic inflammatory skin diseases.docx §2"
gt_source_doc: "../TASK_B_remaining4_moa_and_recall.md (原始 Word §2 claim wording)"
format_template: "../20260708_baizhi-phellopterin-moa/batch6_recall_comparison.md"
---

# Batch 6 — 全文深度 vs. Word §2 Ground Truth 逐條 Recall 比對

> **前次基準**: 2026-07-08 摘要層 pass = 75% 嚴格 / 100% 寬鬆(4 味藥合計,`TASK_B_remaining4_moa_and_recall.md`)。
> **本次目標**: 用 `batch5_full_text/` 全文精讀,問一個誠實的問題 —— **全文深度有沒有把 recall 推高?** 逐味藥拆 GT# → 列 M# → ✅/⚠️/❌ → 算嚴格/寬鬆 recall。
> 白附子/細辛 **不在 Word §2 原始 claim 內**,故無 recall 可比;改做「是否應納入配方 documented MoA」之誠實評估(§5),含毒性權衡與明確立場。

---

## 一、白朮 Baizhu — Atractylodes macrocephala

### GT claim 拆解(Word §2 → 原子)
| GT# | Word §2 claim | 原引用 |
|---|---|---|
| GT-白朮-1 | ATL III 抑 NO/TNF-α/IL-6/PGE2(MAPK/NF-κB) | 綜述(前次誤引 35114907/35280674) |
| GT-白朮-2 | 下調 pSTAT6/MDM2 抑 TSLP 誘導肥大細胞 | (前次誤引;真源 = 28545868) |

### Pipeline 萃取機制
| M# | 機制 | 出處 |
|---|---|---|
| M1 | 下調 pSTAT6+MDM2 → 抑 TSLP 誘導 HMC-1 肥大細胞增殖;↓p-STAT3/5/6、IL-13、IL-6/IL-1β/TNF-α/IL-8;↑p53/Caspase-3/PARP | 28545868 (MSEtAl2017) |
| M2 | ↓IL-6 分泌+組織胺(HMC-1);抑 p38/JNK/NF-κB/caspase-1/RIP2 | 21302967 (THEtAl2011) |
| M3 | ↓NO/TNF-α/IL-6/PGE2 via MAPK/NF-κB(ERK1/2,p38,JNK1/2)LPS-RAW264.7 | 37241729 (ZEtAl2023) |
| M4 | ↓STAT3(哮喘);JAK2/STAT3/Drp1(腦缺血)— STAT 收斂 | 37241729 (ZEtAl2023) |

### 逐條比對
| GT# | 命中? | 證據 | 判定 | vs. 前次 |
|---|---|---|---|---|
| GT-白朮-1 | ✅ | M3 逐字命中 ATL III→NO/TNF-α/IL-6/PGE2 via MAPK/NF-κB(綜述 Table 1 原始 ref [29]) | ✅ | 維持 ✅ |
| GT-白朮-2 | ✅ | **M1 由更正真源 28545868 完整重建** pSTAT6+MDM2↓ → TSLP 肥大細胞;前次僅摘要層待補 | ✅ | **⚠️→✅ 升級** |

**白朮 recall: 嚴格 2/2 = 100% | 寬鬆 2/2 = 100%**(前次 GT-白朮-2 為 ⚠️,本次全文+更正真源升為 ✅)

---

## 二、白芨 Baiji — Bletilla striata

### GT claim 拆解
| GT# | Word §2 claim | 原引用 |
|---|---|---|
| GT-白芨-1 | coelonin 抑 LPS 誘導 IL-1β/IL-6/TNF-α | 31500401 |
| GT-白芨-2 | militarine 抗發炎、多靶點(中藥典主成分) | 38293334 |

### Pipeline 萃取機制
| M# | 機制 | 出處 |
|---|---|---|
| M5 | coelonin ↓IL-1β/IL-6/TNF-α(2.5μg/mL)via NF-κB p65 + PTEN/AKT | 31500401 (FEtAl2019) |
| M6 | coelonin p27Kip1/G1 停滯(PTEN 依賴) | 31500401 (FEtAl2019) |
| M7 | coelonin(EFBS)+batatasin III ↓IL-1β/IL-6/MCP-1/TNF-α;NF-κB;敲除驗證 | 33776576 (CEtAl2021) |
| M8 | militarine(+coelonin)↓PM2.5 誘導 IL-1/TNF-α;NF-κB | 38293334 (XEtAl2024) |

### 逐條比對
| GT# | 命中? | 證據 | 判定 | vs. 前次 |
|---|---|---|---|---|
| GT-白芨-1 | ✅ | M5 逐字命中(Word 引同篇 31500401);全文再補 NF-κB/PTEN 分子細節 + 第二篇 CEtAl2021 敲除驗證 | ✅ | 維持 ✅(深度加強) |
| GT-白芨-2 | ✅ | M8 綜述確認 militarine 抗發炎(+代謝物 coelonin 之 NF-κB 機制) | ✅ | 維持 ✅ |

**白芨 recall: 嚴格 2/2 = 100% | 寬鬆 2/2 = 100%**
> 備註:白芨兩條 GT 皆命中,但**全部為肺/巨噬細胞模型,無皮膚特異證據** — recall 命中不等於皮膚證據強度(見 SOTA evidence-tier 分析)。

---

## 三、白蘞 Bailian — Ampelopsis japonica

### GT claim 拆解
| GT# | Word §2 claim | 原引用 |
|---|---|---|
| GT-白蘞-1 | gallic acid 降 TNF-α/IL-6 | 33212373(綜述) |
| GT-白蘞-2 | EEAJ 接觸性皮膚炎降 TNF-α/IL-6/MCP-1;抑表皮增生+免疫浸潤 | 35907172 |

### Pipeline 萃取機制
| M# | 機制 | 出處 |
|---|---|---|
| M9 | gallic acid(DNCB AD 小鼠)↓IgE/TNF-α/IL-4/IL-17/IL-23;↑IL-10/TGF-β;↓ROR-γt/↑SOCS3;Th17/Treg 再平衡 | 34815684 (HuZhou2021) |
| M10 | EEAJ(接觸性皮膚炎)↓TNF-α/IL-6/MCP-1;抑表皮增生+免疫浸潤 | 35907172 (OhEtAl2022) |
| M11 | ABE-M(近緣種)↓CCL17/CCL22/IL-1β/IL-6/IL-8/TSLP/IL-4;抑 p-ERK/JNK/NF-κB;抑 STAT3 | 37823139 (BakEtAl2023) |

### 逐條比對
| GT# | 命中? | 證據 | 判定 | vs. 前次 |
|---|---|---|---|---|
| GT-白蘞-1 | ✅ | **M9 大幅升級**:前次僅引綜述 33212373,本次全文 HuZhou2021 為直接 DNCB AD 小鼠模型,gallic acid ↓TNF-α(+完整 Th17/Treg 免疫機制) | ✅ | 維持 ✅(證據等級由綜述→直接 AD 模型) |
| GT-白蘞-2 | ✅ | M10 逐字命中(Word 引同篇 35907172):EEAJ ↓TNF-α/IL-6/MCP-1、抑表皮增生+免疫浸潤 | ✅ | 維持 ✅ |

**白蘞 recall: 嚴格 2/2 = 100% | 寬鬆 2/2 = 100%**

---

## 四、白茯苓 Baifuling — Poria cocos

### GT claim 拆解
| GT# | Word §2 claim | 原引用 |
|---|---|---|
| GT-白茯苓-1 | PA 抑 leukotriene B4 | Word 引 review |
| GT-白茯苓-2 | PA 降 LPS 誘導 IL-1/IL-6/TNF-α(ERK1/2, p38) | 25936656 |

### Pipeline 萃取機制
| M# | 機制 | 出處 |
|---|---|---|
| M12 | PA(+dehydrotumulosic acid)↓LTB4;全萃取↓5-LOX/elastase/PLA2 | 14604471 (PrietoEtAl2003) |
| M13 | PA ↓IL-1β 誘導 NO/iNOS/PGE2/COX-2/TNF-α/IL-6 via SIRT6/NF-κB | 37657246 (WuEtAl2023) |
| M14 | Poria bark 萃取 AhR 依賴誘導 Foxp3+ Treg;↓Th2/IL-17/IFN-γ | 27445434 (BaeEtAl2016) |
| M15 | PA ↓LPS 誘導 IL-1/IL-6/TNF-α via ERK/p38 | 25936656 (LiEtAl2015) |

### 逐條比對
| GT# | 命中? | 證據 | 判定 | vs. 前次 |
|---|---|---|---|---|
| GT-白茯苓-1 | ✅ | **M12 全文確認**:PrietoEtAl2003 明確載 PA+dehydrotumulosic acid ↓LTB4、全萃取 ↓5-LOX;前次僅摘要層待補 | ✅ | **⚠️→✅ 升級** |
| GT-白茯苓-2 | ⚠️ | M15 確認 PA↓IL-1/IL-6/TNF-α via ERK/p38 **但來自 H9c2 心肌細胞(跨組織)**;M13 在軟骨細胞確認 cytokine 抑制但機制為 SIRT6/NF-κB(非 ERK/p38);**無皮膚/角質細胞證據** | ⚠️ | **✅→⚠️ 誠實下修** |

**白茯苓 recall: 嚴格 1/2 = 50% | 寬鬆 2/2 = 100%**
> **誠實下修說明**:前次摘要層把 GT-白茯苓-2 記為 ✅。全文精讀後發現該機制的 ERK/p38 細節唯一來源(25936656)是**心肌細胞模型**,且第二篇佐證(37657246)是軟骨細胞 + 不同機制(SIRT6/NF-κB)。化合物層級的 cytokine 抑制活性成立(寬鬆命中),但**皮膚特異性機制未被任一篇證實** → 嚴格判定必須降為 ⚠️。這是全文深度帶來的**負向修正**,如實記錄。

---

## 五、四味藥合計 Recall + 對前次 75% 基準的比較

| 藥材 | GT 數 | ✅ 完整 | ⚠️ 部分 | ❌ 漏 | 嚴格 | 寬鬆 |
|---|---|---|---|---|---|---|
| 白朮 | 2 | 2 | 0 | 0 | 100% | 100% |
| 白芨 | 2 | 2 | 0 | 0 | 100% | 100% |
| 白蘞 | 2 | 2 | 0 | 0 | 100% | 100% |
| 白茯苓 | 2 | 1 | 1 | 0 | 50% | 100% |
| **合計** | **8** | **7** | **1** | **0** | **7/8 = 87.5%** | **8/8 = 100%** |

### 全文深度有沒有幫上忙?—— 有,+12.5 個百分點(誠實淨值)

| 指標 | 2026-07-08 摘要層 | 2026-07-14 全文層 | 變化 |
|---|---|---|---|
| 嚴格 recall | **75%** (6/8) | **87.5%** (7/8) | **+12.5 pt** |
| 寬鬆 recall | 100% (8/8) | 100% (8/8) | 持平,零漏掉 |

**淨變化拆解(誠實三筆)**:
1. **GT-白朮-2: ⚠️ → ✅**(+1)。前次因原引用 PMID 錯誤(結腸炎/NAFLD 論文)只能記部分;本次找回**更正真源 28545868**,pSTAT6/MDM2/TSLP 機制逐字重建。全文深度 + 引用查證的直接勝利。
2. **GT-白茯苓-1: ⚠️ → ✅**(+1)。前次 PA→LTB4 只在 Word 引 review、本次未抓到全文而待補;本次抓到 **PrietoEtAl2003 (14604471) 全文**,明確載 PA+dehydrotumulosic acid 抑 LTB4。
3. **GT-白茯苓-2: ✅ → ⚠️**(−1)。全文揭露 ERK/p38 機制唯一來源是**心肌細胞跨組織外推**,如實下修。

淨 = +1 → 6/8 升 7/8。**結論:全文深度確實推高嚴格 recall(75%→87.5%),且升級的兩筆都是「找回被誤引/未抓到的原始分子機制」這種 pipeline 相對人工整理的實質增益;唯一下修的那筆反而證明全文精讀能揪出摘要層看不出的跨組織外推破綻 —— 這才是深度的真正價值,而非只把數字堆高。**

---

## 六、白附子/細辛 —— 是否納入配方 documented MoA 的誠實評估

> 兩味藥**不在 Word §2 原始 GT**,2026-07-08 曾被誤判為「純賦形劑無藥理活性」。2026-07-14 重新查證推翻此說 —— 兩者皆有真實已發表機制。以下為「該不該把它們寫進 BHLA-18 的 documented MoA」之立場評估,機制與毒性並陳。

### 白附子 Baifuzi

**真實機制證據(全文)**:
- ✅ 关白附(*A. coreanum*)多醣 **KMPS-2E** 有明確、多層次抗發炎機制(↓iNOS/TLR4/NF-κB p65/IKK/IκBα;↓TNF-α/IL-1β/IL-6;NF-κB DNA 結合 −62.1%;體內足腫)—— M17 (PMID 24927178)。
- ⚠️ 但禹白附(*Typhonium giganteum*,藥典標準品種)主凝集素 **TGL 反而是促發炎劑**(↑TNF-α/IL-1β、活化 NF-κB、ROS、凋亡→壞死)—— M16 (PMID 28880234)。**發炎方向不單純**。
- 無任何 AD/keratinocyte/皮膚特異文獻。

**毒性權衡**:
- 禹白附凝集素刺激性毒性(生藥致口舌刺激、皮膚炎、甚至窒息),需炮製解毒。
- 关白附含 **aconitine 類 C19 雙酯二萜生物鹼**,心臟毒(心律不整/低血壓)、神經毒;未炮製水解即毒(M18, TEtAl2022)。

**立場 / Verdict**: **不建議**作為 documented anti-inflammatory MoA 主張列入配方。理由:(a) 唯一乾淨的抗發炎機制來自**关白附多醣**,而藥典標準品種是**禹白附**,兩者非同一 lineage;(b) 禹白附的代表性成分(凝集素)機制方向**是促發炎**,與配方抗發炎敘事相反;(c) 零皮膚證據;(d) 明確心臟/刺激性毒性。**若仍要保留,只能定位為「傳統低劑量、以炮製解毒為前提的佐使藥,可能因毒性考量而非藥效導向而低劑量使用」,且毒性但書必須顯著揭露。**

### 細辛 Xixin

**真實機制證據(全文)**:
- ✅ 有**直接 AD 證據**:外用複方 BS012(細辛+桔梗+肉桂)顯著降 DNCB AD 小鼠皮膚炎評分、肥大細胞浸潤、IgE/IL-4/IL-17/**TSLP**,且細辛之 N-isobutyl-dodecatetraenamide 確有經皮吸收 —— M19 (GEtAl2024)。**但為複方,非細辛單獨**。
- ✅ 細辛木酚素(5'-O-methylpluviatilol)抗發炎(↓NO/iNOS/COX-2 via ERK/NF-κB)—— M20 (PMID 35502747)。
- ✅ 細辛精油單萜餾分抗發炎(↓TNF-α/IL-6)—— M21 (YEtAl2023)。

**毒性權衡(嚴重且多重)**:
- **神經毒**:精油致 PC12 ROS/粒線體凋亡;LD50 ~1.89 g/kg(M21)。
- **safrole/methyleugenol**:肝毒/致癌(PMID 19657200);且**抗發炎與毒性成分在 methyleugenol 上重疊**,難以純化切割。
- **馬兜鈴酸類似物**:細辛是藥典唯一保留的馬兜鈴科藥材,檢出 AA-IVa/aristolactam I(腎毒/致癌 class effect,PMID 34899315)。
- 減毒高度依賴製法:**水煎劑**可降 safrole >92%、且動物 13 週 NOAEL 2000 mg/kg 較安心(PMID 38246480);生藥/精油風險顯著較高。

**立場 / Verdict**: **有條件納入,但必須以毒性揭露為前提**。細辛是六味中**唯一有直接 AD 皮膚模型證據**的「新增」藥(雖為複方),機制方向與配方一致(降 TSLP/IL-4/IL-17 打在 AD 核心軸),證據強度高於白附子。**但**:(a) 單體/精油的抗發炎不可與其肝/腎/神經毒性脫鉤陳述;(b) 若納入,應明確為**外用、水煎/低精油含量製法、傳統「不過錢(~3g)」劑量上限**,並顯著標註 safrole/馬兜鈴酸顧慮。**一句話:細辛的機制證據是真實且不弱的(直接 AD + 方向正確),但它進配方的理由裡「毒性下的劑量克制」與「藥效」同等重要,報告不可只呈現正面機制而隱藏安全性疑慮。**

---

## 七、更優解 / Beyond-GT Findings(全六味藥)

> Pipeline 找到 Word §2 **沒有寫**、但有 PMID 支持的機制。★ = 最具價值。

| # | 藥材 | 更優解發現 | 類型 | 證據 |
|---|---|---|---|---|
| ★+1 | 白蘞 | **ABE-M(Ampelopsis 屬)抑制 STAT3 對 IL-6 的活性 → 跨藥材 STAT 假說延伸到第 3 味** | 橫向整合(Word 分列看不出) | 37823139 (BakEtAl2023) |
| ★+2 | 白朮 | ATL III 不只 pSTAT6,還**同時下調 p-STAT3/5/6 + 哮喘模型抑 STAT3** → 白朮本身就跨 STAT3/5/6 | 更完整 | 28545868, 37241729 |
| ★+3 | 白茯苓 | **Poria bark 萃取 AhR 依賴誘導 Foxp3+ Treg**(免疫耐受軸)—— Word 完全未提的第三條獨立機制(異於 LTB4、異於 NF-κB) | 全新機制軸 | 27445434 (BaeEtAl2016) |
| +4 | 白芨 | coelonin 機制升級:**PTEN/AKT/NF-κB + p27Kip1/G1 停滯**(Word 僅寫「抑 cytokine」),且 EFBS 成分敲除法量化四成分貢獻 | 更完整(分子機制) | 31500401, 33776576 |
| +5 | 白蘞 | gallic acid 完整 **Th17/Treg + ROR-γt↓/SOCS3↑** 免疫調控鏈(Word 僅列「降 TNF-α/IL-6」單點) | 更完整 | 34815684 (HuZhou2021) |
| +6 | 白茯苓 | pachymic acid 第二條 **SIRT6/NF-κB** 抗發炎機制(異於 Word 的 ERK/p38) | 更完整 + 更新 | 37657246 (WuEtAl2023) |
| +7 | 白附子 | 关白附 **RG-II 多醣 KMPS-2E** 之 TLR4/NF-κB 抗發炎機制(非傳統只知的生物鹼) | 全新(beyond-GT,不在原範圍) | 24927178 (XEtAl2014) |
| +8 | 細辛 | 細辛在**直接 AD 皮膚模型**降 TSLP/IL-4/IL-17,且鑑定經皮吸收活性成分 N-isobutyl-dodecatetraenamide | 全新(beyond-GT) | GEtAl2024 |

### 最有價值的更優解 = ★+1 + ★+2:STAT 家族跨藥材假說擴展到第 3 味

2026-07-08 報告已提「白芷 Phellopterin 抑 STAT3 + 白朮 ATL III 下調 pSTAT6 = BHLA-18 STAT 家族共通標的」的**兩味藥線索**。本次全文精讀後,此假說**擴展到第 3 味藥**:

- **白芷**:Phellopterin → **STAT3**(POC 已證)
- **白朮**:ATL III → **pSTAT6 + p-STAT3/5/6 + 哮喘模型 STAT3**(本次全文確認橫跨 STAT3/5/6)
- **白蘞**:Ampelopsis 萃取 → **STAT3**(BakEtAl2023,本次新發現)
- (間接第 4 條)**白蘞 gallic acid → SOCS3↑**(JAK/STAT 通路負調控子),同向收斂

→ **三味藥的活性成分獨立收斂到 STAT3(白朮再加 STAT5/6)**。這是 Word §2 逐藥材分列時完全看不出、只有 pipeline 橫向整合才浮現的「BHLA-18 多味藥 STAT 訊號共通標靶」結構性假說,且與臨床 AD 之 JAK/STAT 抑制劑(Dupilumab 下游、topical JAK inhibitor)方向一致(HuZhou2021 introduction 亦點出 JAK/STAT 為 AD 治療新軸)。**這是本次 Task B 全文化最大的 beyond-GT 收穫。**

---
Files: `batch6_recall_comparison.md` | 交叉檔: `batch6_mechanism_map.md/.json`, `batch6_sota_review.md`
