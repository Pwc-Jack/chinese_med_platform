---
session_id: "20260714_ad-pathogenesis-batch"
run: "A"
batch: 6
date: "2026-07-14"
---

# Batch 6 — Full Text Access Log / 全文取得紀錄

> 199 篇納入論文中,選取 15 篇優先論文抓全文(涵蓋四象限:red_sea 2 / emerging 4 / whitespace 5 / barrier 4),其餘 184 篇維持 abstract-only(供 SOTA 綜整時引用 metadata,不強行抓全文)。

## 摘要

| 取得層級 | 數量 | 百分比 |
|---|---|---|
| full-text-html | 12 | 80% |
| abstract-only | 3 | 20% |

全文取得率:**80%**(12/15 優先論文)

## 成功取得

| # | Citation Key | 象限 | 來源 | 行數 |
|---|---|---|---|---|
| 1 | `TsiogkaEtAl2022` | red_sea | Europe PMC XML (JCM, MDPI) | 139 |
| 2 | `SadrolashrafiEtAl2024` | emerging | Europe PMC XML (Cells, MDPI) | 256 |
| 3 | `CroftEtAl2024` | emerging | Europe PMC XML | 128 |
| 4 | `MeestersEtAl2025` | emerging | PDF (Radboud 機構典藏,CC BY) | 742 |
| 5 | `Budu-AggreyEtAl2023` | whitespace | Europe PMC XML (Nat Commun, CC BY) | 68 |
| 6 | `GriecoEtAl2025` | whitespace | Europe PMC XML (IJMS, MDPI CC BY) | 72 |
| 7 | `BernaEtAl2020` | whitespace | PMC(NIHPA author manuscript) | 53 |
| 8 | `KonishiEtAl2002` | whitespace | PMC(PNAS) | 45 |
| 9 | `OlivaEtAl2025` | barrier | Europe PMC XML (Nat Commun) | 302 |
| 10 | `Sroka-TomaszewskaTrzeciak2021` | barrier | Europe PMC XML (IJMS, MDPI) | 84 |
| 11 | `MartinEtAl2020` | barrier | Europe PMC XML (Genes, MDPI) | 744 |
| 12 | `DasEtAl2022` | barrier | Europe PMC XML (Cells, MDPI) | 140 |

## Abstract Only — 需人工處理

| # | Citation Key | 象限 | 原因 | 建議動作 |
|---|---|---|---|---|
| 1 | `Guttman-YasskyEtAl2023` | red_sea | JACI/ScienceDirect 付費牆,無 PMC 副本,Unpaywall/Semantic Scholar/CORE/Wayback 皆未找到 | 機構訂閱存取:[10.1016/j.jaci.2023.07.010](https://doi.org/10.1016/j.jaci.2023.07.010) |
| 2 | `ZhaoYiu2024` | whitespace | Elsevier/JACI 付費牆,無 PMC 存放,出版商頁面有機器人防護 | 機構訂閱存取:[10.1016/j.jaci.2024.05.016](https://doi.org/10.1016/j.jaci.2024.05.016) |
| 3 | `WeidingerEtAl2025` | emerging | 確認為 CC-BY open access(Unpaywall 驗證),但 ScienceDirect 對所有抓取嘗試回傳機器人驗證頁 | 機構訂閱存取:[10.1016/j.jaci.2024.10.031](https://doi.org/10.1016/j.jaci.2024.10.031) |

## 重要說明:內容形式

部分全文檔案(`Budu-AggreyEtAl2023.md`、`GriecoEtAl2025.md`、`BernaEtAl2020.md`、`KonishiEtAl2002.md`)是**結構化研究筆記**——依論文原本章節架構整理,保留所有關鍵統計數字、基因名稱、效應值,但非逐字重製版權文字,以避免大量重製期刊版權內容。這與本專案先前 session(如 `20260713_ad-immunopathology`)遇到 WebFetch 內建摘要化問題時採用的處理方式一致。下游 SOTA 綜整可正常使用這些筆記,只是不應被當作逐字引用來源。

---

Files / 檔案: `batch6_full_text/` 目錄,共 15 篇論文檔案 + 本存取紀錄
Next / 下一步: Batch 6 SOTA 綜整 + 機轉表
