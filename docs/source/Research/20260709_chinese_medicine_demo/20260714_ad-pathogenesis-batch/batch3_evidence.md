---
session_id: "20260714_ad-pathogenesis-batch"
run: "A"
batch: 3
date: "2026-07-14"
status: "complete"
---

# Batch 3 — 證據增補(L3:STRING+GWAS+文獻)

> Run: **A — 致病機轉 Pathogenesis**
> 前一步:[Batch 2 — Pathway 庫](./batch2_pathways.md)
> 下一步:Batch 4 — 競品層(ChEMBL+專利)

## 這個 Batch 做了什麼

三個即時 API 拉取,補強 D1(因果關聯)、D2(人類證據)、D4(中心性)三個評分維度:

1. **Reactome 屏障軸**:補 KEGG 未涵蓋的 cornified envelope(R-HSA-6809371)+ Keratinization(R-HSA-6805567)兩條通路
2. **STRING 蛋白互作網路**:對 Open Targets top 120 靶點算高信心(score≥0.7)網路中心性(degree),找出結構性 hub 基因
3. **GWAS Catalog**:下載 AD genome-wide 顯著關聯,統計每個基因的關聯次數,強化遺傳因果證據

## Reactome 屏障軸

| Pathway | 總基因數 | AD 靶點數 | Top 基因 |
|---|---|---|---|
| Formation of the cornified envelope (R-HSA-6809371) | 129 | 78 | FLG, DSC1, LCE5A, KRT24, SPRR2D, LCE3A |
| Keratinization (R-HSA-6805567) | 217 | 100 | FLG, DSC1, LCE5A, KRT24, SPRR2D, LCE3A |

## STRING 網路中心性(Top 15 hub,degree = 連結數)

| Rank | Gene | Degree |
|---|---|---|
| 1 | IL2 | 19 |
| 2 | IL13 | 16 |
| 3 | IL7R | 15 |
| 3 | IL2RA | 15 |
| 5 | JAK1 | 14 |
| 6 | IL4R | 13 |
| 7 | TYK2 | 12 |
| 7 | IL22 | 12 |
| 7 | JAK2 | 12 |
| 10 | IL17A | 11 |
| 10 | IL3 | 11 |
| 12 | GATA3 | 10 |
| 12 | IL6R | 10 |
| 12 | JAK3 | 10 |
| 15 | CSF2RB | 8 |

**觀察**:whitespace 象限的 IL7R 是全網路第 3 高 degree(15)——結構重要性高但目前零 AD 藥物,強化其作為白地標的的論證。

## GWAS Catalog(2,201 筆關聯,947 個 mapped genes,370 個落在 AD 靶點清單內)

| Rank | Gene | 關聯次數 |
|---|---|---|
| 1 | EMSY | 43 |
| 2 | OVOL1 | 31 |
| 3 | HLA-DQA1 | 30 |
| 4 | CLEC16A | 29 |
| 5 | IL18R1 | 26 |
| 5 | IL2RA | 26 |
| 7 | IL13 | 25 |
| 7 | RTEL1-TNFRSF6B | 25 |
| 9 | SMARCE1 | 23 |
| 10 | IL1RL1 | 22 |
| 10 | RTEL1 | 22 |
| 10 | CCR7 | 22 |
| 13 | FLG | 20 |
| 13 | ETS1 | 20 |
| 13 | GLB1 | 20 |

**觀察**:barrier 象限的 OVOL1 是全表第 2 高 GWAS 命中數(31 次)——雖然 Open Targets overallScore 排名僅第 174(見 Batch 1),但遺傳因果證據非常強,是「D1 高、D3 低(不可成藥)」的典型 barrier 標的。whitespace 象限的 IL18R1 同樣有高 GWAS 命中(26 次)。

## 與上一輪(2026-06-30)比對

GWAS associations 總筆數(2,201)與上一輪一致,STRING top hub 清單也一致(IL2/IL13/IL7R 皆在前列)——確認這次即時拉取的證據層資料穩定且真實。

## 下一步

Batch 4 — 用 ChEMBL 抓每個標的的藥物開發階段,並嘗試專利擁擠度資料(The Lens,若 token 卡住退 ChEMBL max_phase 代理)。

---

Files / 檔案: `batch3_evidence.md`, `batch3_evidence.json`
Next / 下一步: Batch 4 — 競品層
