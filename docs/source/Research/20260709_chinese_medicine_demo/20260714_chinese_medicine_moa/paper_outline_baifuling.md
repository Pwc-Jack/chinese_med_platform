---
session_id: "20260714_taskB_herbs_moa"
batch: 7
subbatch: "per_herb_outline (3 of 6)"
herb: "白茯苓 Baifuling — Poria cocos (Pachymic acid)"
date: "2026-07-14"
status: "draft"
source: "batch6_mechanism_map.md (M12–M15) | batch6_recall_comparison.md §四 | batch6_sota_review.md Theme 2/4 | batch4_references_apa.md"
---

# Paper Outline — Poria cocos (Baifuling) in Inflammatory Skin Disease: Two Independent Mechanism Arms and One Honest Cross-Tissue Downgrade

> **來源 session**: `20260714_taskB_herbs_moa`(2026-07-14),自六味合一版 `../paper_outline.md` 拆出的單味藥版本。
> **性質**: 單一藥材(白茯苓)之 MoA 文獻回顧 — 資料完全承接自本 session 既有全文精讀成果,**不重新搜尋文獻**。
> **為何白茯苓適合單獨成篇**: 是六味中**唯一同時擁有「升級」與「誠實下修」兩種 recall 變動方向**的藥材(GT-白茯苓-1 ⚠️→✅,GT-白茯苓-2 ✅→⚠️),且擁有三條彼此獨立、不互相依賴的機制軸(脂質介質、免疫耐受、NF-κB),是本 Task B 中最適合用來示範「全文深度的雙向價值」的一味藥。

**Working title 候選**
- *Poria cocos against inflammatory skin disease: convergent evidence from lipid mediators, AhR-Treg tolerance, and NF-κB, with one honest cross-tissue correction*
- *Three independent mechanism arms, one cardiomyocyte confound: a recall-audited reconstruction of Pachymic acid's anti-inflammatory profile*
- *Not all hits are equal: full-text depth reveals both a missed source and a mis-attributed tissue in Baifuling's documented MoA*

**One-sentence thesis（Golden Thread）**
白茯苓(*Poria cocos*)的抗發炎證據由**三條彼此獨立的機制軸**構成——pachymic acid 抑制 leukotriene B4/5-LOX 的脂質介質軸、樹皮萃取物經 AhR 依賴誘導 Foxp3+ Treg 的免疫耐受軸、以及 pachymic acid 經 SIRT6 抑制 NF-κB 的軟骨細胞證據——但既有人工 ground truth 引用的第三條「PA 經 ERK/p38 降 IL-1/IL-6/TNF-α」claim,全文查證後發現其**唯一直接來源其實是 H9c2 心肌細胞模型,而非皮膚/角質細胞**,這是本 Task B 全文深度帶來的唯一一次誠實下修(✅→⚠️),與其餘藥材的「全是升級」形成對照,恰好示範全文深度同時具備「找回被漏掉的證據」與「揪出被誤記的證據」兩種功能。

---

## 1. Introduction

### 1.1 背景
- 白茯苓(*Poria cocos*)為傳統利水滲濕藥材,主要活性成分 Pachymic acid 已有多篇文獻報告其抗發炎活性;既有人工整理 ground truth(Word §2)列有兩條 claim(LTB4 抑制、ERK/p38 cytokine 抑制)。`[DB: batch6_recall_comparison.md §四]`

### 1.2 問題陳述
- Word §2 的 GT-白茯苓-2(「PA 經 ERK/p38 降 IL-1/IL-6/TNF-α」)在 2026-07-08 摘要層 pass 被記為完整命中 ✅,但全文查證後發現其**唯一原始來源(PMID 25936656)實驗對象是 H9c2 心肌細胞**,並非皮膚或角質細胞——這是一條典型的「跨組織外推被摘要層誤記」案例:摘要文字(「降 IL-1/IL-6/TNF-α」)本身正確,但讀者若不看全文方法段落,無法得知這是心肌細胞而非皮膚證據。

### 1.3 本文取徑
- 對白茯苓執行 PICO 化合物層級的全文深度管線,並對 Word §2 兩條 claim 逐條核對**實驗對象組織別**(非僅核對機制方向是否正確)。`[DB: batch0_session_config.md]`

### 1.4 貢獻列點
1. 白茯苓的 **4 篇全文精讀機制記錄**(M12–M15),涵蓋脂質介質、軟骨細胞 NF-κB、AhR-Treg 免疫耐受、心肌細胞跨組織外推四條軸。`[DB: batch6_mechanism_map.md]`
2. 一條**升級案例**:GT-白茯苓-1(LTB4 抑制)由「前次僅摘要層待補」升級為「PrietoEtAl2003 全文確認」。
3. 一條**誠實下修案例**:GT-白茯苓-2 由 ✅ 降為 ⚠️,因其 ERK/p38 機制的唯一直接來源是心肌細胞,非皮膚證據。
4. 一條 beyond-GT 發現:Poria cocos bark 萃取物之 **AhR 依賴 Treg 誘導**,是 Word §2 完全未提的獨立免疫耐受機制軸。`[DB: batch6_sota_review.md Theme 2]`

---

## 2. Methods

### 2.1 研究對象
| 化合物/萃取 | 機制軸 | 模型 | citation key | PMID |
|---|---|---|---|---|
| Pachymic acid(+dehydrotumulosic acid) | 脂質介質(LTB4/5-LOX) | 白血球/血小板功能(非細胞株特定) | PrietoEtAl2003 | 14604471 |
| Pachymic acid | SIRT6/NF-κB | 軟骨細胞(骨關節炎模型) | WuEtAl2023 | 37657246 |
| Poria cocos bark 萃取 | AhR-Treg 免疫耐受 | HDM 誘導 AD 小鼠 | BaeEtAl2016 | 27445434 |
| Pachymic acid | ERK1/2、p38 | **H9c2 心肌細胞**(⚠️跨組織) | LiEtAl2015 | 25936656 |

### 2.2 PICO 模板
沿用六味共用模板,Intervention=Pachymic acid(+ Poria cocos 萃取物,標明化合物 vs. 萃取層級差異)。`[DB: batch0_session_config.md]`

### 2.3 組織別核對流程(本篇方法學重點)
- 對每一篇支持 cytokine 抑制宣稱的論文,額外核對 Methods 段落之**細胞/動物模型組織來源**,而非僅核對摘要中的分子/cytokine 名稱是否吻合。
- 此步驟是揪出 M15(心肌細胞)跨組織外推的關鍵,若僅比對「是否降 IL-1/IL-6/TNF-α」,該條會被誤判為完整命中。

### 2.4 Recall 驗證設計
- Ground truth:Word §2 白茯苓 2 條原子化 claim。
- 前次基準:2026-07-08 摘要層 pass(白茯苓兩條皆記為 ✅✅ 完整命中)。`[DB: batch6_recall_comparison.md §四]`

### 2.5 可複現性
Raw JSON、全文 markdown(`batch5_full_text/PrietoEtAl2003.md`、`WuEtAl2023.md`、`BaeEtAl2016.md`、`XEtAl2014.md` 等)全數存檔備查。

---

## 3. Results

### 3.1 機制表(M12–M15,承 `batch6_mechanism_map.md`)

| # | 化合物/萃取 | 機制 | 模型 | PMID | 備註 |
|---|---|---|---|---|---|
| M12 | Pachymic acid(+dehydrotumulosic acid) | **↓leukotriene B4 釋放**;全萃取 ↓5-LOX(IC50 141 μg/mL)、白血球彈性蛋白酶(IC50 80 μg/mL) | 白血球/血小板功能 | 14604471 | 脂質介質軸;**Word GT-白茯苓-1 全文確認** |
| M13 | Pachymic acid | ↓IL-1β 誘導 NO/iNOS/PGE2/COX-2/TNF-α/IL-6 經 **SIRT6↑ → NF-κB 抑制**;逆轉 MMP-3/ADAMTS5↑、collagen-II/aggrecan↓ | 軟骨細胞(骨關節炎) | 37657246 | ⚠️軟骨細胞,非皮膚;機制為 SIRT6/NF-κB(非 ERK/p38) |
| M14 | Poria cocos bark 萃取 | **AhR 依賴**誘導/穩定 Foxp3+CD4+ Treg;↓Th2(IL-4/IL-5/IL-13)、IL-17、IFN-γ;↑IL-10/TGF-β;↓免疫細胞浸潤 | HDM 誘導 AD 小鼠 | 27445434 | 萃取層級(非 PA 特異);直接 AD 模型,免疫耐受機制 |
| M15 | Pachymic acid | ↓LPS 誘導 IL-1/IL-6/TNF-α 經 ERK1/2、p38 | **H9c2 心肌細胞** | 25936656 | ⚠️⚠️**跨組織外推,非皮膚/角質細胞證據**;**對應 Word GT-白茯苓-2** |

### 3.2 Recall 驗證結果:一升一降
| GT# | Word §2 claim | 判定 | 證據 | vs. 前次 |
|---|---|---|---|---|
| GT-白茯苓-1 | PA 抑 leukotriene B4 | ✅ | **M12 全文確認**:PrietoEtAl2003 明確載 PA+dehydrotumulosic acid ↓LTB4 | **⚠️→✅ 升級**,前次僅摘要層待補 |
| GT-白茯苓-2 | PA 降 LPS 誘導 IL-1/IL-6/TNF-α(ERK1/2, p38) | ⚠️ | M15 確認機制方向,**但來自 H9c2 心肌細胞**;M13 在軟骨細胞確認 cytokine 抑制但機制為 SIRT6/NF-κB(非 ERK/p38);無皮膚/角質細胞證據 | **✅→⚠️ 誠實下修** |

**白茯苓 recall:嚴格 1/2 = 50% | 寬鬆 2/2 = 100%**。`[DB: batch6_recall_comparison.md §四]`

### 3.3 誠實下修的完整推理
- 前次摘要層版本僅讀到「Pachymic acid 降 IL-1/IL-6/TNF-α 經 ERK/p38」這句話,判定與 Word GT 逐字吻合,記為 ✅。
- 全文精讀 PMID 25936656 之 Methods 段落後,確認實驗對象是 **H9c2 大鼠心肌細胞株**,設計目的是研究 LPS 誘導的心肌發炎與凋亡,與皮膚/角質細胞完全無關。
- 化合物層級的 cytokine 抑制活性本身成立(寬鬆命中不變),但「此機制發生在皮膚相關組織」這個隱含前提不成立 → 嚴格判定必須降為 ⚠️。`[DB: batch6_recall_comparison.md §四]`

### 3.4 Beyond-GT 發現:AhR-Treg 免疫耐受軸
M14(Poria cocos bark 萃取)報告 **AhR 依賴誘導 Foxp3+ Treg**,並在 HDM 誘導 AD 小鼠模型中降低 Th2/IL-17/IFN-γ、升高 IL-10/TGF-β——這是 Word §2 完全未提及、且與 LTB4 軸、NF-κB 軸皆不同的**第三條獨立機制**,補上了白茯苓的免疫耐受面向。`[DB: batch6_sota_review.md Theme 2]`

---

## 4. Discussion

### 4.1 主要發現的意義
- 白茯苓的三條機制軸(脂質介質、NF-κB/SIRT6、AhR-Treg)彼此獨立、不互相依賴,代表這味藥的抗發炎邏輯**並非單一路徑重複驗證,而是多面向的**;但這也代表任何單一機制軸的證據強度都不能代表整味藥材的證據強度。
- 唯一的下修案例(M15)證明全文深度的價值**不只是把 recall 數字堆高**,也包含揪出摘要層看不出的跨組織外推——這一發現在方法學上與其他三味藥的「全升級無下修」形成有意義的對照。

### 4.2 與臨床/跨藥材脈絡對照
- AhR-Treg 免疫耐受軸(M14)呼應 AD 治療中「恢復免疫耐受」而非單純「抑制發炎介質」的另一治療邏輯脈絡,與六味共通的 NF-κB/cytokine 抑制骨幹(見 `../paper_outline.md` Theme 2)互補而非重複。
- SIRT6/NF-κB(M13)機制與六味共通的 NF-κB p65 抑制骨幹方向一致,但組織來源(軟骨細胞)同樣非皮膚特異。

### 4.3 限制(Limitations register)
- **無任一機制軸有真正的皮膚/角質細胞直接證據**(M12 為白血球/血小板功能,M13 軟骨細胞,M15 心肌細胞);唯一的直接 AD 動物模型(M14)是萃取層級而非 pachymic acid 特異,無法把 M14 的免疫耐受效果歸給單一化合物。
- Recall 樣本量小(僅 2 條 GT claim),單一判定變動(本文之 ✅→⚠️)即造成 50 個百分點的整體 recall 變化,此比例不宜過度解讀為統計顯著效應量。
- M12、M13、M15 三者機制路徑不同(5-LOX/LTB4 vs. SIRT6/NF-κB vs. ERK/p38),不應假設三者為同一上游事件的下游分支,現有文獻未提供整合證據。

### 4.4 未來工作
- 針對 Poria cocos bark 萃取的 AhR-Treg 機制,檢視其活性成分是否為 pachymic acid 或其他化合物,以釐清萃取層級證據與化合物層級證據的歸屬。
- 若要支持 M13/M15 之 cytokine 抑制機制用於 AD 敘事,需要皮膚/角質細胞模型的直接驗證,現有心肌細胞/軟骨細胞證據不足以外推。

---

## 5. Conclusion
白茯苓的抗發炎證據由脂質介質(LTB4/5-LOX)、NF-κB/SIRT6、AhR-Treg 免疫耐受三條獨立機制軸構成,全文深度查證使其中一條(LTB4)找回被漏掉的原始文獻而升級,但也誠實揭露另一條(ERK/p38 cytokine 抑制)的唯一直接證據其實來自心肌細胞而非皮膚組織——這一升一降,正是全文深度查證相對摘要層整理的完整價值展示:不只是「找到更多證據」,也包括「發現證據不像看起來那麼直接」。

> ⚠️ **Promotion caveat(承 batch6_sota_review 標準但書)**:本綜整含 AI 整合之領域宣稱,未經使用者確認之專家複核前,不可自動晉升至 `20_Knowledge/`。

---

## 附:Figures/Tables 規劃
- **Table 1**:白茯苓 4 篇論文基本資料(化合物/萃取、模型組織別、PMID)。
- **Table 2**:GT claim × recall 判定表(2 條,含前後對照,標出升級與下修方向)。
- **Fig 1**:三條獨立機制軸示意圖(脂質介質 / NF-κB-SIRT6 / AhR-Treg),各軸標註模型組織別。

## 附:建議投稿方向
- Ethnopharmacology 取向:*Journal of Ethnopharmacology*、*Phytomedicine*。
- 若強調「全文深度誠實下修」之方法學角度:可作為 methods correspondence 或案例研究併入主投稿的方法學段落。

## 附:References(本篇正文引用,皆核對存在於 `batch4_references_apa.md`)
| citation key | 出處 | 支撐 claim |
|---|---|---|
| `PrietoEtAl2003` | Prieto, J. M. et al. (2003). Influence of traditional chinese anti-inflammatory medicinal plants on leukocyte and platelet functions. *Journal of Pharmacy and Pharmacology*. PMID 14604471 | M12, GT-白茯苓-1(§3.1, 3.2) |
| `WuEtAl2023` | Wu, Y. et al. (2023). Pachymic acid suppresses the inflammatory response of chondrocytes and alleviates the progression of osteoarthritis via regulating the sirtuin 6/NF-κB signal axis. *International Immunopharmacology*. PMID 37657246 | M13(§3.1) |
| `BaeEtAl2016` | Bae, M. et al. (2016). Regulatory T cell induced by poria cocos bark exert therapeutic effects in murine models of atopic dermatitis and food allergy. *Mediators of Inflammation*. https://doi.org/10.1155/2016/3472608 | M14(§3.1, 3.4) |
| `LiEtAl2015` | Li, F. F. et al. (2015). Pachymic acid protects H9c2 cardiomyocytes from lipopolysaccharide-induced inflammation and apoptosis by inhibiting the extracellular signal-regulated kinase 1/2 and p38 pathways. *Molecular Medicine Reports*. https://doi.org/10.3892/mmr.2015.3712 | M15, GT-白茯苓-2, 跨組織下修(§3.1, 3.2, 3.3) |

---
Files: `batch7_per_herb_outlines/paper_outline_baifuling.md` | 交叉檔:`../batch6_mechanism_map.md`(M12–M15)、`../batch6_recall_comparison.md`(§四)、`../batch6_sota_review.md`(Theme 2)、`../paper_outline.md`(六味合一版)
