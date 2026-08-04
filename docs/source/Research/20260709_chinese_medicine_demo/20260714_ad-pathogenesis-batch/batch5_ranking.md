---
session_id: "20260714_ad-pathogenesis-batch"
run: "A"
batch: 5
date: "2026-07-14"
status: "complete"
---

# Batch 5 — 6 維 Ranking + 知識圖譜(L5)

> Run: **A — 致病機轉 Pathogenesis**
> 前一步:[Batch 4 — 競品層](./batch4_competitive.md)
> 下一步:Batch 6 — Research Agent(文獻機轉深挖)

## 這個 Batch 做了什麼

整合 Batch 1–4 的全部真實資料,對 Open Targets top 150 靶點計算 6 維分數(D1 因果關聯、D2 人類證據、D3 可成藥性、D4 中心性、D5 安全反向、D6 競品差異化反向),加權(D1 0.30 / D2 0.15 / D3 0.20 / D4 0.10 / D5 0.10 / D6 0.15)產出綜合分,並用 STRING+KEGG+Reactome 的完整拓撲圖算網路中心性(betweenness),找出跨通路橋接靶點。

## 榜 A — 綜合分 Top 15

| 靶點 | 綜合分 | D1 | D2 | D3 | D4 | D5 | D6 | AD 階段 |
|---|---|---|---|---|---|---|---|---|
| IL6R | 0.709 | 0.665 | 0.06 | 1.0 | 0.526 | 0.976 | 1.0 | ph0 |
| IL2 | 0.709 | 0.44 | 0.181 | 1.0 | 1.0 | 1.0 | 1.0 | ph0 |
| FLG | 0.684 | 0.741 | 0.576 | 0.6 | 0.053 | 1.0 | 1.0 | ph0 |
| IL13 | 0.673 | 0.753 | 0.285 | 1.0 | 0.842 | 0.976 | 0.15 | ph4 |
| IL7R | 0.673 | 0.71 | 0.076 | 0.6 | 0.789 | 1.0 | 1.0 | ph0 |
| IL2RA | 0.652 | 0.646 | 0.061 | 0.6 | 0.789 | 1.0 | 1.0 | ph0 |
| IL22 | 0.647 | 0.567 | 0.158 | 1.0 | 0.632 | 1.0 | 0.6 | ph2 |
| CSF2RB | 0.644 | 0.508 | 0.0 | 1.0 | 0.421 | 1.0 | 1.0 | ph0 |
| GLB1 | 0.633 | 0.589 | 0.042 | 1.0 | 0.0 | 1.0 | 1.0 | ph0 |
| IL3 | 0.62 | 0.329 | 0.092 | 1.0 | 0.579 | 1.0 | 1.0 | ph0 |
| DOK2 | 0.617 | 0.522 | 0.0 | 1.0 | 0.105 | 1.0 | 1.0 | ph0 |
| PRKCQ | 0.607 | 0.501 | 0.025 | 1.0 | 0.053 | 0.976 | 1.0 | ph0 |
| MMP12 | 0.604 | 0.469 | 0.087 | 1.0 | 0.0 | 1.0 | 1.0 | ph0 |
| TNFSF18 | 0.598 | 0.397 | 0.122 | 1.0 | 0.105 | 1.0 | 1.0 | ph0 |
| PDCD1 | 0.593 | 0.377 | 0.06 | 1.0 | 0.211 | 1.0 | 1.0 | ph0 |

**讀法**:「綜合分」是機會分數,不是致病重要性分數。red_sea 標的(IL13/IL4R/JAK1 等)因 D6(已有藥,反向計分)被扣分,所以排名不在頂端——這是設計預期行為,不代表它們不重要(它們的 D1 因果關聯分數依然很高,IL13 是 0.753,全表數一數二)。

## 榜 B — 驗證度榜 Top 15(fast-follow,證據最硬不管競爭)

| 靶點 | 驗證分 | 名稱 | AD 階段 | AD 藥數 |
|---|---|---|---|---|
| IL13 | 0.72 | interleukin 13 | ph4 | 2 |
| IL2 | 0.655 | interleukin 2 | ph0 | 0 |
| IL22 | 0.589 | interleukin 22 | ph2 | 1 |
| IL6R | 0.563 | interleukin 6 receptor | ph0 | 0 |
| IL7R | 0.544 | interleukin 7 receptor | ph0 | 0 |
| IL2RA | 0.524 | interleukin 2 receptor subunit a | ph0 | 0 |
| IL3 | 0.5 | interleukin 3 | ph0 | 0 |
| FLG | 0.492 | filaggrin | ph0 | 0 |
| CSF2RB | 0.482 | colony stimulating factor 2 receptor b | ph0 | 0 |
| JAK1 | 0.476 | Janus kinase 1 | ph4 | 4 |
| IL17A | 0.452 | interleukin 17A | ph0 | 0 |
| TYK2 | 0.447 | tyrosine kinase 2 | ph3 | 1 |
| JAK2 | 0.432 | Janus kinase 2 | ph4 | 2 |
| PDCD1 | 0.412 | programmed cell death 1 | ph0 | 0 |
| GLB1 | 0.408 | galactosidase beta 1 | ph0 | 0 |

## 榜 C — 白地榜(first-mover:有證據但零 AD 藥,依白地分排序)

| 靶點 | 白地分 | D1 因果 | D4 中心性 | AD 階段 |
|---|---|---|---|---|
| FLG | 0.554 | 0.741 | 0.053 | ph0 |
| IL7R | 0.536 | 0.71 | 0.789 | ph0 |
| IL2RA | — | 0.646 | 0.789 | ph0 |
| IL6R | 0.456 | 0.665 | 0.526 | ph0 |
| IL18R1 | 0.379 | 0.659 | 0.158 | ph0 |
| CYP24A1 | 0.341 | 0.6 | 0.053 | ph0 |

## 四象限標的重新驗算(這次即時拉取資料的結果)

| 象限 | 標的 | 綜合分 | 全表排名 | 驗證分 | 白地分 | AD 階段 |
|---|---|---|---|---|---|---|
| red_sea | IL13 | 0.673 | 4/150 | 0.72 | — | ph4 |
| red_sea | JAK1 | 0.422 | 99/150 | 0.476 | — | ph4 |
| red_sea | TYK2 | 0.442 | 92/150 | 0.447 | — | ph3 |
| red_sea | JAK2 | 0.399 | 112/150 | 0.432 | — | ph4 |
| red_sea | IL4R | 0.359 | 138/150 | 0.382 | — | ph4 |
| red_sea | IL31RA | 0.258 | 148/150 | 0.18 | — | ph4 |
| emerging | IL22 | 0.647 | 7/150 | 0.589 | — | ph2 |
| emerging | INPP5D | 0.496 | 60/150 | 0.378 | — | ph3 |
| emerging | IL1RL1 | 0.475 | 71/150 | 0.344 | — | ph3 |
| emerging | TNFSF4 | 0.472 | 73/150 | 0.351 | — | ph3 |
| whitespace | IL6R | 0.709 | 1/150 | 0.563 | 0.456 | ph0 |
| whitespace | IL7R | 0.673 | 5/150 | 0.544 | 0.536 | ph0 |
| whitespace | CYP24A1 | 0.566 | 24/150 | 0.339 | 0.341 | ph0 |
| whitespace | IL18R1 | 0.592 | 16/150 | 0.369 | 0.379 | ph0 |
| barrier | FLG | 0.684 | 3/150 | 0.492 | 0.554 | ph0 |
| barrier | OVOL1 | — | 不在 top150 | — | — | — |

**⚠️ 已知缺口(誠實揭露)**:OVOL1(Open Targets 全表排名第 174,見 Batch 1)落在本 Batch 6 維評分使用的 top-150 窗口之外,本輪未計算其 D1–D6 composite。這與 `20260713_ad-immunopathology` session 記錄的同一個缺口一致——OVOL1 的遺傳證據(GWAS 命中數全表第 2,見 Batch 3)強,但因整體 Open Targets 分數較低而落在評分窗口外,是方法論的已知邊界,不是資料遺漏。

**四象限結論**:這次即時重算的結果與研究範疇起點(Batch 0 §2)方向一致——red_sea 標的的 D1(因果關聯)分數仍然很高(IL13 0.753 全表數一數二),只是綜合分因 D6 競品扣分而不在榜首,這是評分設計的預期行為,不代表象限劃分需要調整。

## 網路中心性(跨通路橋接靶點,證據過濾後)

| 靶點 | 軸 | Betweenness | 跨通路數 | 跨軸橋接 |
|---|---|---|---|---|
| IL6 | 免疫/發炎軸 | 0.0532 | 8 | ★ |
| IL1R1 | 免疫/發炎軸 | 0.0496 | 4 | ★ |
| IL4 | 免疫/發炎軸 | 0.0452 | 8 | ★ |
| IL1RAP | 免疫/發炎軸 | 0.0384 | 3 | ★ |
| RARA | 免疫/發炎軸 | 0.0358 | 2 | ★ |
| RXRA | 訊號樞紐 | 0.0337 | 3 | ★ |
| SYK | 訊號樞紐 | 0.0332 | 3 | ★ |
| PRKCQ | 免疫/發炎軸 | 0.0276 | 3 | ★ |
| JAK1 | 免疫/發炎軸 | 0.0272 | 6 | ★ |
| NFKBIA | 免疫/發炎軸 | 0.0249 | 6 | ★ |
| CREB5 | 訊號樞紐 | 0.0244 | 2 | ★ |
| IL4R | 免疫/發炎軸 | 0.0194 | 6 | ★ |

**樞紐 pathway**:Th17 分化(betweenness 0.2727)、Cytokine-receptor interaction(0.2564)、JAK-STAT(0.1505)是連結最多其他通路的樞紐,證實 Th2/JAK-STAT 軸在整個 AD 致病網路中的結構核心地位。

## 與上一輪(2026-06-30)比對

Total associated targets、GWAS associations 筆數、STRING top hub 皆與上一輪一致(見 Batch 1/3),本輪 6 維綜合分的計算方法與權重也完全沿用。榜單排序（IL6R/IL2/FLG/IL13/IL7R 居前）與上一輪方向一致——這次是用全新即時拉取的真實資料重新算出同樣的結論,而非複製舊分數。

## 產出

- `batch5_ranking.json` — 結構化排名資料(前端消費用)
- `batch5_ranking.md` — 本檔
- `batch5_knowledge_graph.canvas` — Obsidian Canvas 知識圖譜(四大軸分組,33 節點/9 邊)
- `data/ranking_scored.json` — 全部 150 個靶點的完整 6 維分數
- `data/pathway_network_cytoscape.json`, `data/pathway_network_viz.json` — 完整拓撲圖(64 節點/169 邊)

## 下一步

Batch 6 — Research Agent:對 347 篇論文池重新篩選 → 匯出引用 → 抓全文 → SOTA 綜整 → 產出 PMID 可追溯的細胞×誘導者×細胞激素機轉表。

---

Files / 檔案: `batch5_ranking.md`, `batch5_ranking.json`, `batch5_knowledge_graph.canvas`
Next / 下一步: Batch 6 — Research Agent
