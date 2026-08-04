---
session_id: "20260714_ad-pathogenesis-batch"
run: "A"
batch: 2
date: "2026-07-14"
status: "complete"
---

# Batch 2 — Pathway 庫(L1:KEGG+Reactome+WikiPathways)

> Run: **A — 致病機轉 Pathogenesis**
> 前一步:[Batch 1 — Open Targets 骨架](./batch1_opentargets.md)
> 下一步:Batch 3 — 證據增補(STRING+GWAS+文獻)

## 這個 Batch 做了什麼

即時呼叫 KEGG REST API 抓取 16 條 AD 核心通路(H01358 官方關聯 3 條 + 免疫學共識核心通路 13 條)的基因清單,並用 Reactome ContentService REST API 補上 KEGG 未涵蓋的屏障軸通路(cornified envelope formation),與 Batch 1 的 3,207 個 Open Targets 靶點做 join,算出每條通路裡有多少基因是 AD 關聯靶點。

## 資料來源狀態

| 來源 | 狀態 | 說明 |
|---|---|---|
| KEGG | ✅ 成功 | 16 條通路,REST API 即時呼叫 |
| Reactome | ✅ 成功 | 1 條通路(cornified envelope,補屏障軸缺口) |
| WikiPathways | ⚠️ 無法使用 | Legacy web API 回傳 404(對方架構已變更)——與上一輪(20260630)及 acne session(20260708)的發現一致,非本次拉取失誤。KEGG+Reactome 已足夠覆蓋 pathway 層,不阻塞後續 Batch |

## KEGG 通路(依 AD 靶點覆蓋數排序)

| Pathway ID | 名稱 | 總基因數 | AD 靶點數 | 覆蓋率 |
|---|---|---|---|---|
| hsa04060 | Cytokine-cytokine receptor interaction | 298 | 198 | 66.4% |
| hsa04151 | PI3K-Akt signaling pathway | 361 | 158 | 43.8% |
| hsa04080 | Neuroactive ligand-receptor interaction | 371 | 139 | 37.5% |
| hsa04630 | JAK-STAT signaling pathway | 168 | 105 | 62.5% |
| hsa04062 | Chemokine signaling pathway | 193 | 94 | 48.7% |
| hsa04621 | NOD-like receptor signaling pathway | 187 | 90 | 48.1% |
| hsa04659 | Th17 cell differentiation | 109 | 83 | 76.1% |
| hsa04613 | Neutrophil extracellular trap formation | 193 | 75 | 38.9% |
| hsa04657 | IL-17 signaling pathway | 94 | 69 | 73.4% |
| hsa04640 | Hematopoietic cell lineage | 99 | 69 | 69.7% |
| hsa04620 | Toll-like receptor signaling pathway | 109 | 68 | 62.4% |
| hsa04658 | Th1 and Th2 cell differentiation | 93 | 62 | 66.7% |
| hsa04915 | Estrogen signaling pathway | 138 | 57 | 41.3% |
| hsa04750 | Inflammatory mediator regulation of TRP channels | 99 | 40 | 40.4% |
| hsa04664 | Fc epsilon RI signaling pathway | 68 | 35 | 51.5% |
| hsa04976 | Bile secretion(對照組,預期低相關) | 90 | 18 | 20.0% |

## Reactome 通路(補屏障軸缺口)

| Pathway ID | 名稱 | 總基因數 | AD 靶點數 | 覆蓋率 |
|---|---|---|---|---|
| R-HSA-6809371 | Formation of the cornified envelope | 129 | 78 | 60.5% |

**驗證**:FLG(Batch 1 排名第 1,score 0.8149)確實出現在此通路的基因清單中,填補了 KEGG 通路圖對屏障軸覆蓋不足的已知盲點。

## 下一步

Batch 3 — 用 STRING 蛋白互作網路算中心性(D4)、GWAS Catalog 補遺傳證據(D1)、文獻補最新機轉。

---

Files / 檔案: `batch2_pathways.md`, `batch2_pathways.json`
Next / 下一步: Batch 3 — 證據增補
