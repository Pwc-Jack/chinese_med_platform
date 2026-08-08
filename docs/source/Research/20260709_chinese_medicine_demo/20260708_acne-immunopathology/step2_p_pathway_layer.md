---
session_id: "20260708c"
track: "_p_ (pathway/landscape 半)"
batch: "Batch 2 — Pathway 層 + 兩層歸類"
date: "2026-07-10"
step: "2_p (KEGG pathway → gene → OT join)"
sources: "KEGG disease H01445 + KEGG pathway REST (10 條四軸通路) + Open Targets top300 join"
outputs: "data/kegg_H01445.txt, data/kegg_pathways.json, data/opentargets_top300.json, data/pathway_ranking.json"
---

# Batch 2 — Pathway 層 + 兩層結構(痤瘡 landscape 第 2 步)

> **執行日**: 2026-07-10
> **來源**: KEGG H01445(disease)+ 10 條四軸公認 KEGG pathway(pathway→gene)+ Open Targets top300 join
> **產出**: 第一層 pathway 排序(雙軌)、第二層各 pathway 的 acne 靶點明細

---

## 一、KEGG H01445 送的三份大禮

1. **MeSH 錨點確認**:`MeSH: D000152` → **驗證 PLAN §1 待確認項** ✅(ICD-11: ED80)
2. **官方四因子定義**(DESCRIPTION 原文)完全對應 PLAN §3 四軸:
   > *"androgen-induced increased sebum production(①), altered keratinization(②), inflammation(④), and bacterial colonization by P. acnes(③)"*
   → 四軸不是我編的,是 KEGG 官方痤瘡定義。
3. **完整官方藥物清單(直接餵 Batch 4 競品維度)** — 見 §五。

> ⚠️ **KEGG 沒有單一 "acne" pathway**(同 AD 的 H01358):`find/pathway/acne` 回空,H01445 無 PATHWAY/GENE 區塊(只歸類在 Bacterial infectious disease)。→ 四軸通路改由 KEGG **pathway 庫直接抓**(下表 10 條)。

---

## 二、第一層 — Pathway 排序(⭐ 雙軌,揭露痤瘡核心矛盾)

> **為何雙軌**:Batch 1 已證痤瘡 overall 分反映「藥物地圖」非「致病遺傳」。pathway 層同樣分兩種排序,**兩者打架本身就是結論**。
> **排序法**:每條 pathway 取其 acne 靶點 Top5,分別加總 genetic 分項(致病遺傳)與 overall 分項(藥物地圖)。

| Pathway (KEGG) | 軸 | acne靶點命中 | **Top5 genetic 和** | Top5 overall 和 | Top5 靶點 |
|---|---|---|---|---|---|
| TGF-β signaling (hsa04350) | ① | 5 | **1.21** ⭐ | 0.90 | FST, TGFB2, TNF, MYC, DCN |
| Cytokine-cytokine receptor (hsa04060) | ④ | 21 | **0.98** ⭐ | 0.95 | TGFB2, EDAR, IL17A, IL1B, IL1A |
| PPAR signaling / lipid (hsa03320) | ① | 8 | 0.41 | 1.01 | MMP1, FADS2, ADIPOQ, FABP2, PPARG |
| Estrogen signaling (hsa04915) | ① | 8 | 0.0 | **1.97** | ESR1, RARA, PGR, MMP2, EGFR |
| IL-17 signaling (hsa04657) | ④ | 15 | 0.0 | **1.57** | MMP1, MMP13, IL17A, IL1B, TNF |
| Th17 differentiation (hsa04659) | ④ | 13 | 0.0 | 0.97 | RARA, IL17A, IL1B, IL1RAP, IL6 |
| NOD-like receptor (hsa04621) | ③ | 12 | 0.0 | 0.46 | IL1B, TNF, CXCL8, CAMP, **NLRP3** |
| Toll-like receptor (hsa04620) | ③ | 11 | 0.0 | 0.44 | IL1B, TNF, CXCL8, **TLR2, TLR4** |
| Ovarian steroidogenesis (hsa04913) | ① | 6 | 0.0 | 0.44 | IGF1, PTGS2, INS, ALOX5, CYP19A1 |
| Steroid hormone biosynthesis (hsa00140) | ① | 6 | 0.0 | 0.33 | CYP21A2, SRD5A2, CYP19A1, CYP17A1, HSD11B1 |

### ⭐ 這張表最重要的一句話
**所有免疫發炎通路(IL-17 / TLR / NOD-inflammasome / Th17)的 Top5 genetic 和全是 0.0** —— 它們的 acne 靶點(IL17A、IL1B、TLR2、NLRP3、CXCL8、TNF)**在 KEGG 通路裡全找得到,但 Open Targets genetic 分數全是 0**。

意思是:痤瘡免疫軸的靶點是「**文獻/機轉已知關鍵、但遺傳訊號不強**」的一類。它們既不會在 overall 榜頂(Batch 1 已證),也不會在 genetic 榜頂。**→ 痤瘡免疫軸無法靠任何 Open Targets 分數排序,只能由文獻承擔** —— 這正是既有 [`step6_mechanism_table_and_recall.md`](step6_mechanism_table_and_recall.md) 用文獻建好的紅海軸(TLR-2→IL-12→Th1、sebocyte→Th17、NLRP3→IL-1β)。

**兩軌各自的意義**:
- **genetic 軌(致病遺傳)**:TGF-β + Cytokine-receptor + PPAR/lipid 領先 → 痤瘡的**遺傳可歸因**部分偏「TGF-β/activin 調控 + 脂質代謝」,不是免疫效應。
- **overall 軌(藥物地圖)**:Estrogen + IL-17 signaling 領先 → 反映痤瘡**現有藥**(荷爾蒙療法、外用 retinoid、抗生素抗發炎)打的通路。

---

## 三、第二層 — 各軸靶點明細(兩層結構成形)

**第一層 = pathway(上表 10 條)**;**第二層 = 每條 pathway 下的 acne 靶點(按 overall 排序)**。三大可行動軸:

### ① 皮脂/雄激素 + 脂質軸(genetic + overall 都有據 → 最穩)
- **TGF-β/activin 子軸**:FST(gen 0.656)、TGFB2(gen 0.557)—— genetic 最強,連結皮脂↔Th17 分化,**Word §1 未強調 → 白地**。
- **荷爾蒙受體**:ESR1、AR、PGR、RARA/B/G —— overall 高但 genetic=0(藥物靶,紅海)。
- **脂質代謝**:PPARG、FADS2、SREBF、ACACA/B、SOAT1 —— 皮脂生成上游。

### ③ 微生物/先天免疫軸(genetic=0,overall 低 → 只能靠文獻)
- **TLR2, TLR4**(C. acnes 辨識)、**NLRP3**(inflammasome→IL-1β 成熟)、CAMP(抗菌肽)、CXCL8。
- 這批全在 KEGG TLR/NOD 通路內,但 OT 分數全低 → **對應既有機轉表 GT-C3/C4/C7 的文獻承擔**。

### ④ 發炎軸(genetic=0 → 文獻承擔,既有機轉表已建)
- **IL17A, IL1B, IL1A, TNF, IL6, IL1RAP** —— IL-17/Th17/Cytokine-receptor 通路核心。
- 對應既有機轉表 GT-C5/C6(sebocyte→IL-6/TGF-β/IL-1β→Th17)、GT-C8(IL-1β)。

### ② 角化軸(pathway 涵蓋弱)
- KEGG 無專門角化 pathway 命中 acne 靶點;RARA/RARB/RARG(維甲酸受體,調角化)散在 estrogen/Th17 通路。
- ⚠️ **盲點同 AD**:cornified envelope 需 Batch 3 **Reactome R-HSA-6809371** 補,KEGG 涵蓋不足。

---

## 四、兩層結構 vs 既有文獻機轉表 — 互補關係

| 軸 | Batch 2 pathway 層(資料庫) | 既有 step6 機轉表(文獻) | 關係 |
|---|---|---|---|
| ① 皮脂/雄激素 | ✅ 靶點齊(FST/TGFB2/AR/RAR/脂質) | 部分(sebocyte cytokine) | 資料庫主力 |
| ② 角化 | ⚠️ KEGG 弱,待 Reactome 補 | 部分(keratinocyte) | 都需補 |
| ③ 微生物 | 🟡 靶點在通路但分數=0 | ✅ GT-C3/C4/C7(TLR-2→IL-12/發炎介質) | **文獻主力** |
| ④ 發炎 | 🟡 靶點在通路但分數=0 | ✅ GT-C5/C6/C8(Th17/IL-1β) | **文獻主力** |

> **這張表證明 landscape(_p_)與機轉表(_r_)必須並存**:資料庫供①②軸靶點與遺傳分數,文獻供③④免疫軸機轉。任一單獨都不完整——這是痤瘡(荷爾蒙驅動)與乾癬(免疫驅動、OT 直接吐免疫軸)最大的方法論差異。

---

## 五、KEGG H01445 官方藥物清單(直接餵 Batch 4 競品維度)

痤瘡四代療法,對應軸:

| 類別 | 藥物(KEGG DR) | 打的軸/靶 |
|---|---|---|
| **維甲酸(外用/口服)** | Tretinoin, Adapalene, Tazarotene, Trifarotene, Isotretinoin | ②角化(RAR) |
| **抗生素** | Tetracycline, Doxycycline, Minocycline, Sarecycline, Clindamycin, Erythromycin | ③微生物(C. acnes) |
| **抗菌氧化** | Benzoyl peroxide(+多種複方) | ③微生物 |
| **荷爾蒙** | Clascoterone(抗雄激素), Norgestimate+ethinyl estradiol(口服避孕) | ①雄激素(AR/ESR) |
| **其他抗發炎** | Dapsone, Sulfacetamide | ④發炎 |

> **競品地圖結論(預覽 Batch 4)**:①②③軸 = 老紅海(retinoid/抗生素/荷爾蒙全上市數十年)。**④發炎軸的生物製劑/JAK/IL-1 標靶療法在痤瘡幾乎空白** → 這是白地方向(呼應既有 beyond-scope 的 TYK2、生物製劑 2025 綜述)。

---

## 六、Batch 2 小結 + 下一步

| 項目 | 結果 |
|---|---|
| KEGG acne pathway | ❌ 無單一 pathway(同 AD);改抓 10 條四軸通路 |
| MeSH 錨點 | ✅ D000152 確認 |
| 兩層結構 | ✅ 成形(pathway → 靶點),四軸靶點齊 |
| 核心發現 | ⭐ **免疫軸通路 genetic 全=0 → 免疫軸只能文獻承擔**(既有機轉表已建) |
| 官方藥物清單 | ✅ 四代療法入袋,餵 Batch 4;④發炎軸=白地 |
| 盲點 | ②角化軸 KEGG 弱,待 Batch 3 Reactome 補 |

**下一步(Batch 3 證據增補)**:
1. **Reactome 補角化軸**:R-HSA-6809371 (cornified envelope) + keratinization,填 KEGG ②軸盲點。
2. **STRING 網路中心性**:top 靶點連 PPI,算 degree/betweenness → D4 + 找 hub。
3. **GWAS Catalog**:acne genome-wide 顯著基因 → 強化 D1(且驗證 genetic 軌 pathway 排序)。

*來源:KEGG REST `rest.kegg.jp/get/H01445` + 10 條 hsa pathway;Open Targets top300 join。全部存 data/,pathway_ranking.json 可調 TopN 重排。*
