---
session_id: "20260708c"
track: "_p_ (pathway/landscape 半)"
batch: "Batch 3 — 證據增補 (Reactome + STRING + GWAS)"
date: "2026-07-10"
step: "3_p (角化軸補齊 + 網路中心性 + 遺傳證據)"
sources: "Reactome R-HSA-6809371 + STRING network API + GWAS Catalog MONDO_0011438"
outputs: "data/reactome_cornified.json, data/string_centrality.json, data/gwas_genes.json"
---

# Batch 3 — 證據增補(痤瘡 landscape 第 3 步)

> **執行日**: 2026-07-10
> **三來源**: Reactome(補②角化軸盲點)+ STRING(網路中心性→D4+hub)+ GWAS Catalog(遺傳→D1)
> **一句總結**: 三個獨立來源(OT genetic / GWAS / STRING)**收斂到同一結論** —— 痤瘡的證據結構是「遺傳指向 TGF-β/角化,網路中心性指向免疫 cytokine,兩者被荷爾蒙藥物地圖掩蓋」。

---

## 一、Reactome 補齊 ②角化軸(填 KEGG 盲點)

Batch 2 標記 KEGG 對角化涵蓋不足。Reactome **Formation of the cornified envelope (R-HSA-6809371)** 拉到 **129 個基因**,補上痤瘡「altered keratinization」軸(KEGG 官方四因子之一):

| 類別 | 代表基因 | 痤瘡意義 |
|---|---|---|
| **屏障結構蛋白** | FLG, IVL, LOR, TGM1/3, SPRR 家族 | 毛囊漏斗部角化;FLG 屏障 |
| **角蛋白** | KRT1/10/14/16/17… (全套) | 角質細胞分化;KRT17 與痤瘡毛囊過度角化相關 |
| **橋粒/黏附** | DSG1/3, DSC1/3, JUP, DSP, CDSN | 角質細胞黏附 → 微粉刺形成 |
| **蛋白酶** | KLK5/8/12/13/14, CASP14, CAPN1 | 角質脫屑調控 |
| **與 GWAS 交集** ⭐ | **OVOL1, CSTA, WNT10A** | 角化調控子,**同時是 acne GWAS 命中**(見 §三) |

> **關鍵交集**:OVOL1(角化轉錄調控)+ WNT10A(毛囊發育)+ CSTA(cystatin A)**同時出現在 Reactome 角化軸與 GWAS acne 命中** → 這是「遺傳有據 + 機制明確」的②角化軸真實靶點,補上了 Open Targets 榜上看不清的角化維度。

---

## 二、STRING 網路中心性 ⭐(D4 維度 + 揭露真 hub)

40 個節點(OT top + 四軸免疫靶 + GWAS top + 角化代表)建 PPI 網路,**253 條邊**。按 degree 排:

| 排名 | 靶點 | degree | 加權 | 軸 | OT overall | OT genetic |
|---|---|---|---|---|---|---|
| 1 | **IL6** | 27 | 21.0 | ④發炎 | 0.046 | 0.0 |
| 2 | **IL1B** | 26 | 20.8 | ④發炎 | 0.114 | 0.0 |
| 3 | **TNF** | 26 | 20.0 | ④發炎 | 0.106 | 0.0 |
| 4 | **STAT3** | 25 | 19.0 | ④發炎(Th17) | — | 0.0 |
| 5 | IL1A | 23 | 16.9 | ④發炎 | 0.108 | 0.0 |
| 6 | CXCL8 | 23 | 17.0 | ④發炎 | 0.099 | 0.0 |
| 7 | **IL17A** | 21 | 14.2 | ④發炎 | 0.125 | 0.0 |
| 8 | IGF1 | 20 | 13.5 | ①皮脂 | 0.11 | 0.0 |
| 9 | ESR1 | 20 | 13.5 | ①荷爾蒙 | 0.611 | 0.0 |
| 10 | TLR4 | 19 | 14.7 | ③微生物 | 0.053 | 0.0 |
| 12 | RELA (NF-κB) | 17 | 14.8 | ④發炎 | — | GWAS✓ |
| 14 | TLR2 | 15 | 11.9 | ③微生物 | 0.067 | 0.0 |
| 15 | MMP1 | 15 | 10.5 | 基質酶 | **0.615** | 0.0 |
| 17 | CASP1 | 14 | 10.6 | ④inflammasome | — | 0.0 |
| 18 | **NLRP3** | 14 | 10.5 | ④inflammasome | 0.069 | 0.0 |

### ⭐ 決定性發現:網路中心性把免疫軸推到頂
**OT 兩軌(overall + genetic)都=0 或極低的免疫 cytokine,在網路中心性上全是最高 hub**:IL6/IL1B/TNF/STAT3/CXCL8/IL17A 佔據 degree top7。反觀 OT overall 榜首的 MMP1(0.615)在網路只排第 15。

這是**第三個獨立視角證實痤瘡免疫軸的重要性**:
- Batch 1(OT overall):免疫軸不在榜 → 藥物地圖掩蓋
- Batch 2(OT genetic + pathway):免疫軸 genetic=0 → 遺傳訊號弱
- **Batch 3(STRING):免疫軸=網路核心 hub** → **機制中心性最高**

→ 三來源收斂:**痤瘡免疫軸(IL-1/IL-6/IL-17/TLR/NLRP3)機制上是核心,但遺傳與藥物證據弱** —— 完美解釋為何它「只能靠文獻承擔」(既有機轉表),且**證明既有機轉表選對了軸**。

---

## 三、GWAS Catalog 遺傳證據(D1,224 基因)

acne MONDO_0011438 → **147 associations / 224 author-reported 基因**。Top(按 p-value):

| 基因 | p-value | 軸 | 交叉驗證 |
|---|---|---|---|
| **FST** | 2e-15 | ①TGF-β/activin | ✅ OT genetic 0.656 最高 + Batch2 genetic 軌第一 |
| **SEMA4B** | 6e-15 | — | ✅ OT genetic 0.724 |
| **OVOL1** | 5e-13 | ②角化 | ✅ Reactome 角化軸交集 |
| MAP3K11 | 5e-13 | 訊號 | — |
| **WNT10A** | 2e-12 | ②角化/毛囊 | ✅ Reactome + OT genetic 0.638 |
| LAMC2 | 4e-12 | 基質 | ✅ OT genetic 0.629 |
| **TGFB2** | 1e-11 | ①TGF-β/④ | ✅ OT genetic 0.557 + Batch2 genetic 軌 |
| FOSL1 | 3e-11 | AP-1 訊號 | — |
| **RELA (NF-κB p65)** | 3e-11 | ④發炎 | ⭐ **唯一連結遺傳↔免疫軸的命中** |

### GWAS 的兩個結論
1. **驗證 genetic 軌 pathway 排序**:GWAS top(FST/TGFB2/WNT10A/OVOL1)= Batch 2 genetic 軌領先 pathway(TGF-β、角化)的靶點 → **兩個獨立遺傳來源(OT genetic + GWAS)互證**,痤瘡遺傳可歸因於 TGF-β/activin + 角化,不是免疫效應。
2. **RELA(NF-κB)是唯一橋接**:發炎轉錄樞紐 RELA 有 GWAS 命中(p=3e-11),是痤瘡「遺傳↔免疫軸」少數的連結點 → **whitespace 候選**(遺傳有據的上游發炎開關,Word 未提)。

---

## 四、三來源收斂總表(痤瘡證據結構全貌)

| 軸 | OT overall(藥物) | OT genetic / GWAS(遺傳) | STRING(網路中心) | 承擔者 |
|---|---|---|---|---|
| **①皮脂/荷爾蒙** | 🔴 高(ESR1/AR/RAR) | 🟡 中(FST/TGFB2/WNT10A) | 🟡 中(IGF1/ESR1) | **資料庫** |
| **②角化** | 🟡 中(RAR/MMP) | 🟢 GWAS(OVOL1/WNT10A/CSTA) | 低 | **Reactome+GWAS** |
| **③微生物** | 低 | ⚪ 0 | 🟡 中(TLR4/TLR2) | **文獻** |
| **④發炎** | 低 | ⚪ 0(僅 RELA) | 🔴 **最高(IL6/IL1B/TNF/IL17A)** | **文獻+STRING** |

> **這張表是痤瘡 landscape 的核心情報**:沒有任何單一來源能涵蓋四軸。荷爾蒙軸靠資料庫、角化軸靠 Reactome+GWAS、免疫軸靠文獻+網路中心性。**這正是為何 `_p_`(landscape)與 `_r_`(文獻機轉表)必須並存** —— 且 Batch 3 用 STRING 客觀證明了既有機轉表選的免疫軸是網路核心,不是主觀挑的。

---

## 五、更新白地候選(供 Batch 5 gap + 第 6–10 步 whitespace)

| 靶點 | 三來源證據 | 為何白地 |
|---|---|---|
| **RELA (NF-κB)** | GWAS p=3e-11 + STRING deg17 | ⭐ 唯一遺傳↔免疫橋接;上游發炎開關,Word 未提 |
| **OVOL1** | GWAS p=5e-13 + Reactome 角化 | 角化調控,遺傳強,痤瘡機制冷門 |
| **FST** | GWAS p=2e-15 + OT gen 0.656 | genetic 全庫最強,TGF-β/皮脂橋接 |
| **STAT3** | STRING deg25(Th17 樞紐) | 網路核心,連 IL-6→Th17,痤瘡 JAK-STAT 白地(呼應既有 TYK2 beyond-scope) |
| **NLRP3/CASP1** | STRING deg14 + 既有機轉表 C+1 | inflammasome→IL-1β,既有已標為最有價值 beyond-scope |

---

## 六、Batch 3 小結 + 下一步

| 來源 | 產出 | 對維度 |
|---|---|---|
| Reactome | 129 角化基因,補②軸盲點 | 補全四軸 |
| STRING | 253 邊,免疫 cytokine=top hub | **D4 中心性** |
| GWAS | 224 基因,FST/TGFB2/OVOL1/RELA | **D1 因果** |
| **收斂結論** | 三來源互證免疫軸「機制核心但遺傳/藥物弱」 | 證明機轉表選對軸 |

**下一步(Batch 4 競品/專利)**:
1. **ChEMBL**:各靶點已知藥 + max_phase(競品成熟度)。KEGG 官方藥物清單(Batch 2 §5)已備一半。
2. **專利擁擠度**:The Lens(需 token)或退 Google Patents + ChEMBL 代理。
3. 產出 D3(可成藥)/ D5(安全,isotretinoin 致畸)/ D6(競品,④發炎軸=白地)三維。

*來源:Reactome ContentService R-HSA-6809371;STRING network API(40 節點/253 邊);GWAS Catalog REST MONDO_0011438(147 assoc)。全存 data/,可重跑。*
