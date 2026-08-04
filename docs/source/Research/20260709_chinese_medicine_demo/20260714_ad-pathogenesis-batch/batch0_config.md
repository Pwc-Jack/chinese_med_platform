---
session_id: "20260714_ad-pathogenesis-batch"
run: "A"
batch: 0
date: "2026-07-14"
status: "complete"
---

# Batch 0 — Config / PICO / 研究範疇

> Run: **A — 致病機轉 Pathogenesis**
> 完整計畫見 [PLAN.md](./PLAN.md)

## 這個 Batch 是什麼

定義這次研究的範疇:研究對象、要回答的問題、四象限標的起點清單。這是後續 Batch 1–6 所有資料拉取與篩選的基準框架,不含任何從資料庫或文獻拉來的實際數據。

## 疾病錨點

| 本體 | ID |
|---|---|
| Open Targets / MONDO | MONDO:0004980 |
| KEGG disease | H01358 |
| MeSH | D003876 |

## 研究問題(PICO)

| 項目 | 內容 |
|---|---|
| **Population** | 病灶皮膚細胞:keratinocytes、屏障相關細胞、ILC2、Th2/Th22 細胞、樹突細胞、肥大細胞 |
| **Intervention** | 細胞激素/alarmin 驅動的發炎訊號軸,錨定在四象限標的 |
| **Comparison** | 非病灶/正常皮膚;其他發炎性皮膚病 |
| **Outcome** | PMID 可追溯的細胞×誘導者×細胞激素×疾病機轉表 + 重新計算的 6 維標的排名 |
| **Setting** | 人類 AD 病灶皮膚;keratinocyte/ILC2/Th2 共培養體外研究 |
| **Timeframe** | 2015–2026 |

## 四象限標的(研究範疇起點,非最終結果)

| 象限 | 標的 |
|---|---|
| red_sea(已確立) | IL13, IL4R, IL31RA, JAK1, JAK2, TYK2 |
| emerging(新興) | TNFSF4, IL1RL1, INPP5D, IL22 |
| whitespace(白地) | IL7R, IL6R, IL18R1, CYP24A1 |
| barrier(屏障) | FLG, OVOL1 |

> ⚠️ 這是上一輪(2026-06-30)ranking 的結果,僅作起點參照。Batch 5 會用這次全新拉取的資料重新計算,若有變動會明確標註。

## 重跑政策

**全流程從 Batch 0 完整重跑**,不沿用 `20260713_ad-immunopathology/` 既有產出。所有 Batch 1–5 的 API 拉取、Batch 6 的文獻篩選/全文/機轉表都是這次(2026-07-14)重新執行的真實資料。

理由:2026-07-13/14 會議決議,前端需要一組格式一致、可獨立驗證、非拼接自舊 session 的完整 Batch 0–6 產出。

## 下一步

Batch 1 — 重新呼叫 Open Targets GraphQL API,產出 `batch1_opentargets.json` / `batch1_opentargets.md`。
