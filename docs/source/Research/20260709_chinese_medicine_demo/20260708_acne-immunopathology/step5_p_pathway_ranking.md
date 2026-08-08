---
session_id: "20260708c"
track: "_p_ (pathway/landscape 半)"
batch: "Batch 5 — 六維 Ranking + 三榜(前半主交付)"
date: "2026-07-10"
step: "5_p (六維整合 ranking)"
sources: "Batch 1-4 整合 (OT genetic/GWAS · OT literature · ChEMBL · STRING · OT safety)"
outputs: "data/ranking_final.json, step5_p_knowledge_graph.canvas"
---

# Batch 5 — 痤瘡靶點六維 Ranking(landscape 前半主交付)⭐

> **執行日**: 2026-07-10 | 整合 Batch 1–4,可調權重重算
> **權重**(PLAN §5,證據為主幹):D1 0.30 / D2 0.15 / D3 0.20 / D4 0.10 / D5 0.10 / D6 0.15

## ⚠️ 痤瘡的關鍵評分決策 — D1 用 genetic 分項,不用 overall
Batch 1–3 三度證實:痤瘡 OT **overall 分反映藥物地圖(荷爾蒙軸),不是致病重要性**。若 D1 用 overall,AR/ESR1/RAR 會霸榜、把真正有遺傳/機制證據的靶點壓下去。**故 D1 = genetic_association 分項 + GWAS 命中加權**,這是本病 ranking 與 AD(可用 overall)最大的方法論差異。

**六維定義**:
- **D1 因果** = OT genetic 分項 + (GWAS 命中 +0.2)
- **D2 人類證據** = OT literature 分項(human-derived proxy)
- **D3 可成藥** = tractability(SM=1.0/AB=0.6/無=0.2)
- **D4 中心性** = STRING degree / max
- **D5 安全** = 1−min(safety事件/5)(反向)
- **D6 競品** = 1−min(藥物數/40)(反向,ChEMBL 代理)

---

## 榜 A — 綜合分 Top 15(平衡六維)

| 靶點        | 軸        | 綜合        | D1   | D2   | D3   | D4   | D5  | D6   |
| --------- | -------- | --------- | ---- | ---- | ---- | ---- | --- | ---- |
| **TGFB2** | ①TGF-β   | **0.677** | 0.76 | 0.27 | 0.60 | 0.48 | 1.0 | 0.95 |
| **FST**   | ①TGF-β   | **0.657** | 0.86 | 0.13 | 0.60 | 0.18 | 1.0 | 0.95 |
| SEMA4B    | —        | 0.596     | 0.92 | 0.24 | 0.20 | 0.0  | 1.0 | 0.95 |
| WNT10A    | ②角化      | 0.563     | 0.84 | 0.19 | 0.20 | 0.0  | 1.0 | 0.95 |
| LAMC2     | 基質       | 0.549     | 0.83 | 0.12 | 0.20 | 0.0  | 1.0 | 0.95 |
| **TNF**   | ④發炎      | 0.517     | 0.0  | 0.87 | 0.20 | 0.96 | 1.0 | 1.0  |
| IGF1      | ①皮脂      | 0.493     | 0.0  | 0.91 | 0.20 | 0.74 | 1.0 | 0.95 |
| **IL1B**  | ④發炎      | 0.486     | 0.0  | 0.79 | 0.20 | 0.96 | 1.0 | 0.88 |
| CXCL8     | ④發炎      | 0.484     | 0.0  | 0.78 | 0.20 | 0.85 | 1.0 | 0.95 |
| MMP1      | 基質酶      | 0.474     | 0.0  | 0.31 | 1.0  | 0.56 | 0.4 | 0.88 |
| MMP13     | 基質酶      | 0.471     | 0.0  | 0.05 | 1.0  | 0.56 | 0.8 | 0.85 |
| **IL17A** | ④發炎      | 0.456     | 0.0  | 0.87 | 0.20 | 0.78 | 1.0 | 0.72 |
| RARG      | ②角化      | 0.439     | 0.0  | 0.12 | 1.0  | 0.18 | 0.6 | 0.95 |
| **NLRP3** | ④inflamm | 0.422     | 0.0  | 0.56 | 0.20 | 0.52 | 1.0 | 0.97 |
| TLR2      | ③微生物     | 0.421     | 0.0  | 0.55 | 0.20 | 0.56 | 1.0 | 0.95 |

> **讀法**:綜合榜頂端是**遺傳白地(TGFB2/FST/SEMA4B/WNT10A)**,免疫軸(TNF/IL1B/IL17A/NLRP3)靠 D2 文獻+D4 中心性排中段。荷爾蒙軸(AR/ESR1)因 D1=0、D5=0 **跌出 top15** —— 這正是「D1 用 genetic」的效果:藥物地圖不再霸榜。

---

## 榜 B — 驗證度 Top 12(D1×0.5+D2×0.25+D4×0.25,fast-follow / me-better)

證據最硬、不管競爭。適合「想要有把握的靶點」:

| 靶點        | 軸      | 驗證分   | 硬證據來源                                |
| --------- | ------ | ----- | ------------------------------------ |
| **TGFB2** | ①TGF-β | 0.565 | GWAS p=1e-11 + OT gen 0.557 + STRING |
| SEMA4B    | —      | 0.523 | GWAS p=6e-15 + OT gen 0.724(最強遺傳)    |
| **FST**   | ①TGF-β | 0.507 | GWAS p=2e-15(全庫最強)+ OT gen 0.656     |
| WNT10A    | ②角化    | 0.467 | GWAS p=2e-12 + Reactome 角化           |
| **TNF**   | ④發炎    | 0.458 | STRING deg26 + 文獻 D2 0.87(機制核心)      |
| LAMC2     | 基質     | 0.444 | GWAS p=4e-12                         |
| **IL1B**  | ④發炎    | 0.437 | STRING deg26 + 既有機轉表 GT-C7/8         |
| IGF1      | ①皮脂    | 0.412 | 文獻 D2 0.91(皮脂上游)                     |
| **IL17A** | ④發炎    | 0.412 | STRING deg21 + 既有機轉表 GT-C5           |
| CXCL8     | ④發炎    | 0.407 | STRING deg23(招募 T 細胞)                |
| IL6       | ④發炎    | 0.342 | STRING deg27(最高 hub)                 |
| ESR1      | ①荷爾蒙   | 0.304 | 僅 D2/D3(D1=0,D5=0)                   |

> **兩類 fast-follow**:遺傳硬(TGFB2/FST/WNT10A,GWAS 背書)vs 機制硬(TNF/IL1B/IL17A/IL6,STRING+文獻機轉表背書)。前者適合 novel-but-genetic,後者是既有機轉表已建的紅海免疫軸。

---

## 榜 C — 白地 Top 12(D1×0.4+D6×0.4+D4×0.2,first-mover)

有據 + 競爭少。適合「想搶先」:

| 靶點               | 軸      | 白地分   | 為何白地                                          |
| ---------------- | ------ | ----- | --------------------------------------------- |
| **TGFB2**        | ①TGF-β | 0.779 | 遺傳強 + 幾乎零藥 + Word 未提亞型                        |
| **FST**          | ①TGF-β | 0.759 | GWAS 最強 + 零痤瘡藥 + TGF-β/皮脂橋接                   |
| SEMA4B           | —      | 0.750 | 遺傳最強但機制未描述(純 whitespace)                      |
| WNT10A           | ②角化    | 0.715 | GWAS+Reactome + 零藥                            |
| LAMC2            | 基質     | 0.712 | GWAS 有據 + 零藥                                  |
| **RELA (NF-κB)** | ④發炎    | 0.606 | ⭐ GWAS↔免疫唯一橋接 + STRING deg17 + drugs=0        |
| **TNF**          | ④發炎    | 0.593 | 網路核心 + drugs=0(痤瘡未用)                          |
| **STAT3**        | ④發炎    | 0.585 | Th17 樞紐 deg25 + drugs=0(呼應 TYK2 beyond-scope) |
| CXCL8            | ④發炎    | 0.550 | 招募軸 + 近零藥                                     |
| **IL1B**         | ④發炎    | 0.545 | inflammasome 下游 + 既有 C+1                      |
| IGF1             | ①皮脂    | 0.528 | 皮脂上游 + 近零藥                                    |
| TLR4             | ③微生物   | 0.521 | C.acnes 辨識 + STRING deg19                     |

> **兩類 first-mover**:遺傳白地(TGFB2/FST/SEMA4B/WNT10A,有 GWAS 但需驗證因果)vs 機制白地(RELA/TNF/STAT3/IL1B,網路核心+零藥,但 D3=0.2 難成藥→需新 modality)。

---

## 三榜交叉 — 痤瘡靶點的三個戰略象限

| 象限 | 靶點 | 三榜表現 | 戰略 |
|---|---|---|---|
| **遺傳三冠王** | **TGFB2, FST** | 綜合+驗證+白地皆 top3 | ⭐ 最強單一機會:遺傳硬、零藥、可 target validation |
| **機制白地** | RELA, TNF, STAT3, IL1B, NLRP3 | 白地高、驗證中、綜合中 | 有機轉表背書+零藥,卡在 D3 modality |
| **可成藥紅海** | AR, ESR1, RAR, PGR | 三榜皆低/中 | D3 高但 D1=0、D6 低,fast-follow 空間小 |

---

## 小結
- **landscape 前半收斂到一句話**:痤瘡最佳靶點分兩路 —— **遺傳路(TGFB2/FST,三榜三冠)** 與 **機制路(RELA/TNF/STAT3/NLRP3,免疫軸網路核心但難成藥)**。荷爾蒙軸是可成藥的紅海,非新藥機會。
- 知識圖譜見 [`step5_p_knowledge_graph.canvas`](step5_p_knowledge_graph.canvas)(四軸著色,疾病→pathway→靶點→藥物)。
- gap 分析(免疫軸 modality gap × 專案外泌體)見 [`step5_p_gap_analysis.md`](step5_p_gap_analysis.md)。

*可複現:調 `data/ranking_final.json` 權重重算。D1 用 genetic 是本病 ranking 的關鍵決策,勿改回 overall。*
