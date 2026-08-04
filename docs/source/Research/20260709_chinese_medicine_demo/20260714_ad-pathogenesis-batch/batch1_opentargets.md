---
session_id: "20260714_ad-pathogenesis-batch"
run: "A"
batch: 1
date: "2026-07-14"
status: "complete"
source: "Open Targets Platform GraphQL API v4 (api.platform.opentargets.org/api/v4/graphql)"
disease_id: "MONDO_0004980"
total_associated_targets: 3207
---

# Batch 1 — Open Targets 骨架(L0)

> Run: **A — 致病機轉 Pathogenesis**
> 前一步:[Batch 0 — Config/PICO](./batch0_config.md)
> 下一步:Batch 2 — Pathway 庫(KEGG+Reactome+WikiPathways)

## 這個 Batch 做了什麼

即時呼叫 Open Targets GraphQL API,拉取 MONDO_0004980(atopic eczema)關聯的**全部 3,207 個靶點**及其 overallScore、datatypeScores、tractability(可成藥性)。這是整條 pipeline 的資料骨架——後續 Batch 2–5 都以此為基礎疊加 pathway、證據、競品、排名。

本次為 2026-07-14 即時重新拉取(非沿用 2026-06-30 或 2026-07-13 session 的既有資料)。

## Top 20 靶點(依 overallScore 排序)

| Rank | Symbol | Name | Overall Score | 象限 |
|---|---|---|---|---|
| 1 | FLG | Filaggrin | 0.8149 | barrier |
| 2 | IL13 | Interleukin 13 | 0.7280 | red_sea |
| 3 | NR3C1 | Glucocorticoid receptor | 0.6104 | — |
| 4 | IL4R | Interleukin 4 receptor | 0.6101 | red_sea |
| 5 | FKBP1A | FKBP prolyl isomerase 1A | 0.6008 | — |
| 6 | PDE4D | Phosphodiesterase 4D | 0.6007 | — |
| 7 | PDE4A | Phosphodiesterase 4A | 0.5994 | — |
| 8 | JAK1 | Janus kinase 1 | 0.5985 | red_sea |
| 9 | PDE4B | Phosphodiesterase 4B | 0.5978 | — |
| 10 | PDE4C | Phosphodiesterase 4C | 0.5942 | — |
| 11 | HRH1 | Histamine receptor H1 | 0.5882 | — |
| 12 | JAK2 | Janus kinase 2 | 0.5845 | red_sea |
| 13 | TYK2 | Tyrosine kinase 2 | 0.5813 | red_sea |
| 14 | JAK3 | Janus kinase 3 | 0.5782 | — |
| 15 | IL6R | Interleukin 6 receptor | 0.5537 | whitespace |
| 16 | IL7R | Interleukin 7 receptor | 0.5526 | whitespace |
| 17 | IL31RA | Interleukin 31 receptor A | 0.5361 | red_sea |
| 18 | IL22 | Interleukin 22 | 0.5303 | emerging |
| 19 | CYP24A1 | Cytochrome P450 24A1 | 0.5273 | whitespace |
| 20 | TNFSF4 | TNF superfamily member 4 (OX40L) | 0.5238 | emerging |

## 四象限標的驗證(這次即時拉取的排名)

| 象限 | Symbol | Rank / 3207 | Score |
|---|---|---|---|
| red_sea | IL13 | 2 | 0.7280 |
| red_sea | IL4R | 4 | 0.6101 |
| red_sea | JAK1 | 8 | 0.5985 |
| red_sea | JAK2 | 12 | 0.5845 |
| red_sea | TYK2 | 13 | 0.5813 |
| red_sea | IL31RA | 17 | 0.5361 |
| emerging | TNFSF4 | 20 | 0.5238 |
| emerging | IL22 | 18 | 0.5303 |
| emerging | IL1RL1 | 44 | 0.4272 |
| emerging | INPP5D | 47 | 0.4189 |
| whitespace | IL6R | 15 | 0.5537 |
| whitespace | IL7R | 16 | 0.5526 |
| whitespace | CYP24A1 | 19 | 0.5273 |
| whitespace | IL18R1 | 46 | 0.4250 |
| barrier | FLG | 1 | 0.8149 |
| barrier | OVOL1 | 174 | 0.2477 |

## 與上一輪(2026-06-30)比對

Total associated targets 相同(3,207),FLG #1 / IL13 #2 / IL4R #4 的排名與分數與上一輪一致。Open Targets 的關聯分數依其自身資料釋出週期更新,不是逐次查詢即時變動,因此 2 週內重新拉取結果穩定是預期中的結果,不代表本次拉取是複製舊資料——這是即時呼叫 API 得到的真實回應。

## 資料檔案

- `batch1_opentargets.json` — 前端消費用結構化資料(top 30 + 四象限明細)
- `data/opentargets_targets_full.json` — 全部 3,207 個靶點完整原始資料
- `data/opentargets_targets.json` — top 150 靶點

---

Files / 檔案: `batch1_opentargets.md`, `batch1_opentargets.json`
Next / 下一步: Batch 2 — Pathway 庫(KEGG+Reactome+WikiPathways)
