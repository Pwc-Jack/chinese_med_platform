---
session_id: "20260708c"
track: "_p_ (pathway/landscape 半)"
batch: "Batch 4 — 競品/專利 (D3 可成藥 / D5 安全 / D6 競品)"
date: "2026-07-10"
step: "4_p (ChEMBL max_phase + OT tractability/safety + 專利代理)"
sources: "ChEMBL mechanism API + OT tractability/safetyLiabilities + KEGG 官方藥物清單"
outputs: "data/ot_competitive.json, data/chembl_targets.json, data/competitive_scores.json"
---

# Batch 4 — 競品/專利(痤瘡 landscape 第 4 步)

> **執行日**: 2026-07-10
> **三維**: D3 可成藥性(OT tractability)· D5 安全風險(OT safetyLiabilities,反向)· D6 競品差異化(ChEMBL 藥物數,反向)
> **專利策略**: The Lens 需 token(未申請)→ 依 PLAN §4 退 **ChEMBL 藥物數當擁擠度代理**,partial-friendly。

> ⚠️ **誠實邊界**:ChEMBL 藥物數是**全適應症**計數(如 AR 42 個藥多為攝護腺癌/雄性禿,非痤瘡專屬)。作為「痤瘡競品擁擠度」是**保守上界** —— 它反映「這個靶點被藥廠打過的總熱度」,非「痤瘡市場的擁擠度」。真痤瘡競品另見 KEGG 官方痤瘡藥清單(§三)。

---

## 一、D3 / D5 / D6 三維評分表

| 靶點 | 軸 | overall | 成藥 | safety事件 | 藥物數 | **D3**可成藥 | **D5**安全 | **D6**競品 |
|---|---|---|---|---|---|---|---|---|
| MMP1 | 基質酶 | 0.615 | SM/AB | 3 | 5 | 1.0 | 0.4 | 0.88 |
| MMP13 | 基質酶 | 0.605 | SM/AB | 1 | 6 | 1.0 | 0.8 | 0.85 |
| ESR1 | ①荷爾蒙 | 0.611 | SM/AB | 39 | 24 | 1.0 | **0** | 0.4 |
| RARA | ①/②角化 | 0.608 | SM/AB | 3 | 2 | 1.0 | 0.4 | 0.95 |
| RARG | ①/②角化 | 0.610 | SM | 2 | 2 | 1.0 | 0.6 | 0.95 |
| PGR | ①荷爾蒙 | 0.597 | SM/AB | 7 | 34 | 1.0 | **0** | 0.15 |
| **AR** | ①荷爾蒙 | 0.590 | SM/AB | 40 | 42 | 1.0 | **0** | **0** |
| NR3C1 | ①荷爾蒙 | 0.514 | SM | 42 | 75 | 1.0 | **0** | **0** |
| PPARG | ①脂質 | — | — | 0 | 31 | 0.2 | 1.0 | 0.22 |
| **IL17A** | ④發炎 | — | — | 0 | 11 | 0.2 | 1.0 | 0.72 |
| **IL1B** | ④發炎 | — | — | 0 | 5 | 0.2 | 1.0 | 0.88 |
| **TNF** | ④發炎 | — | — | 0 | 0 | 0.2 | 1.0 | **1.0** |
| **IL6** | ④發炎 | — | — | 0 | 8 | 0.2 | 1.0 | 0.8 |
| **CXCL8** | ④發炎 | — | — | 0 | 2 | 0.2 | 1.0 | 0.95 |
| **TLR2** | ③微生物 | — | — | 0 | 2 | 0.2 | 1.0 | 0.95 |
| **NLRP3** | ④inflamm | — | — | 0 | 1 | 0.2 | 1.0 | 0.97 |
| **STAT3** | ④發炎 | — | — | 0 | 0 | 0.2 | 1.0 | **1.0** |
| **RELA** | ④發炎 | — | — | 0 | 0 | 0.2 | 1.0 | **1.0** |
| TGFB2 | ①/④ | 0.347 | AB | 0 | 2 | 0.6 | 1.0 | 0.95 |
| FST | ①TGF-β | 0.402 | AB | 0 | — | 0.6 | 1.0 | — |
| IGF1 | ①皮脂 | — | AB | 0 | 2 | 0.2 | 1.0 | 0.95 |

> 評分規則:**D3** SM=1.0/AB=0.6/無=0.2;**D5** = 1−min(safety事件/5, 1)(反向,事件多扣多);**D6** = 1−min(藥物數/40, 1)(反向,藥多=紅海扣分)。

---

## 二、⭐ 痤瘡的核心張力 — D6 白地 vs D3 不可成藥,恰好反相關

把三維放一起,痤瘡的靶點清楚分成兩群,而且**兩群的 D3/D6 完全反相關**:

| 群 | 靶點 | D3 可成藥 | D6 競品 | 診斷 |
|---|---|---|---|---|
| **A. 荷爾蒙/基質(藥物地圖)** | AR, NR3C1, PGR, ESR1, RAR, MMP | 🟢 高(1.0,SM可成藥) | 🔴 低(紅海,drugs 24–75) | **可成藥但擁擠**;還 D5 差(荷爾蒙全身副作用) |
| **B. 免疫軸(機制核心)** | IL-17, IL-1β, TNF, STAT3, RELA, NLRP3, TLR2 | 🔴 低(0.2,難成藥) | 🟢 高(白地,drugs 0–11) | **白地但難成藥**;D5 佳(局部發炎靶,無 OT safety) |

### 這張表就是痤瘡新藥的「不可能三角」
- 想要**可成藥 + 有據**?→ 只剩荷爾蒙軸,但那是幾十年紅海(clascoterone 2020 才擠進來)。
- 想要**白地 + 機制核心**?→ 免疫軸(STAT3/RELA/TNF 全 0 藥、D6=1.0),但 **D3=0.2 難用傳統小分子/抗體打**。
- **痤瘡未被滿足的需求 = 免疫軸的 modality gap** —— 跟 AD 的 FLG 屏障軸「有靶無 modality」是同一類問題,不是「找不到靶」,是「靶不好打」。

> ⭐ **與專案差異化資產的接口**:免疫軸(局部發炎、D5 安全佳)特別適合**局部遞送 / 外泌體 / 拓撲修飾** 繞過全身性——這正是既有 AD gap 分析指向的外泌體平台方向。痤瘡的 IL-1β/NLRP3 局部抑制若能用非傳統 modality,就同時吃到 D6 白地 + D5 安全。

---

## 三、KEGG 官方痤瘡藥 vs 靶點軸(真競品地圖)

Batch 2 §5 的 KEGG H01445 官方藥清單(痤瘡專屬,非全適應症),對回四軸:

| 軸 | 已上市痤瘡藥 | 競品狀態 |
|---|---|---|
| ②角化(RAR) | Tretinoin, Adapalene, Tazarotene, Trifarotene, Isotretinoin | 🔴 老紅海(5 代 retinoid) |
| ③微生物 | Tetracycline, Doxy/Mino/Sarecycline, Clindamycin, Erythromycin, BPO | 🔴 老紅海(抗生素抗藥性問題) |
| ①荷爾蒙 | Clascoterone(2020), 口服避孕藥 | 🟠 半成熟(clascoterone 新) |
| ④發炎 | Dapsone, Sulfacetamide(老抗發炎) | 🟢 **標靶生物製劑/JAK 幾乎空白** |

> **真競品結論**:痤瘡四代療法覆蓋①②③軸,但**④發炎軸只有老式廣譜抗發炎(dapsone),沒有標靶免疫療法** —— 這與 §二 B 群(免疫軸白地)一致。痤瘡的 IL-17/IL-1/JAK-STAT 標靶藥是**真正的臨床白地**(呼應既有 beyond-scope 的 TYK2、2025 生物製劑綜述)。

---

## 四、D5 安全特別警示

| 靶點 | safety 事件 | 警示 |
|---|---|---|
| NR3C1(糖皮質受體) | 42 | 全身類固醇副作用(骨質/血糖/免疫抑制) |
| AR | 40 | 抗雄激素:致畸、性功能、電解質 |
| ESR1 | 39 | 雌激素:血栓、乳癌風險 |
| PGR | 7 | 黃體素相關 |
| **isotretinoin(藥物層級)** | — | ⚠️ **強致畸(iPLEDGE 管制)** — 痤瘡最有效口服藥的最大安全負擔;非靶點 safety 而是藥物 safety,landscape 需另記 |

> 免疫軸靶點(IL-1β/IL-17/STAT3…)OT safety 事件全 0 → D5=1.0。但這是「痤瘡局部使用」下的評估;若全身抑制(如系統性 JAK)則另有感染風險,ranking 需標「局部 vs 全身」情境。

---

## 五、更新競品維度後的白地總結(供 Batch 5 三榜)

| 白地層級 | 靶點 | D3 | D5 | D6 | 附註 |
|---|---|---|---|---|---|
| **有據白地(可 fast-follow)** | IL17A, IL1B | 0.2 | 1.0 | 0.72–0.88 | 機制硬(既有機轉表)、半擁擠、需 modality |
| **機制核心白地** | TNF, STAT3, RELA, NLRP3 | 0.2 | 1.0 | 0.97–1.0 | 網路 hub、零藥、但難成藥 → modality gap |
| **可成藥白地** | RARA, RARG | 1.0 | 0.4–0.6 | 0.95 | 少見:可成藥 + 痤瘡藥少(但②軸已有其他 retinoid) |
| **遺傳白地** | FST, TGFB2, OVOL1, RELA | 0.6/AB | 1.0 | 0.95 | GWAS 有據、幾乎零藥、Word 未提 |

---

## 六、Batch 4 小結 + 下一步

| 維度 | 結果 |
|---|---|
| D3 可成藥 | 荷爾蒙/基質軸=1.0;免疫軸=0.2(難成藥) |
| D5 安全 | 荷爾蒙軸差(全身副作用);免疫軸佳(局部);isotretinoin 致畸另記 |
| D6 競品 | 荷爾蒙軸紅海(drugs 24–75);免疫軸白地(0–11);④發炎軸=真臨床白地 |
| ⭐核心張力 | **D3 與 D6 反相關 → 痤瘡未滿足需求 = 免疫軸的 modality gap** |
| 專利 | 用 ChEMBL 代理(The Lens token 未申請);partial-friendly ✓ |

**下一步(Batch 5 ranking + Canvas + gap,前半主交付)**:
1. 六維整合(D1 GWAS/OT-genetic · D2 OT-human · D3/D5/D6 本批 · D4 STRING),**D1 用 genetic 分項不用 overall**(Batch 1-2 教訓)。
2. 三榜:綜合 / 驗證度(fast-follow)/ 白地(first-mover)。
3. Obsidian Canvas 知識圖譜(pathway→靶點→藥物,四軸著色)。
4. gap 分析:免疫軸 modality gap × 專案外泌體資產。

*來源:ChEMBL mechanism API(21 靶點)+ OT tractability/safetyLiabilities(top40)+ KEGG H01445 官方藥清單。全存 data/,competitive_scores.json 可重算。專利維度為 ChEMBL 代理,The Lens 真專利數待 token。*
