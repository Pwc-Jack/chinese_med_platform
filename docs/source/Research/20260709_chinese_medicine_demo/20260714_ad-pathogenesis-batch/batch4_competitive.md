---
session_id: "20260714_ad-pathogenesis-batch"
run: "A"
batch: 4
date: "2026-07-14"
status: "complete"
---

# Batch 4 — 競品層(L4:ChEMBL+專利+MoA 方向)

> Run: **A — 致病機轉 Pathogenesis**
> 前一步:[Batch 3 — 證據增補](./batch3_evidence.md)
> 下一步:Batch 5 — 6 維 ranking + 知識圖譜

## 這個 Batch 做了什麼

即時呼叫 ChEMBL API,對 Open Targets top 80 靶點逐一查詢藥物開發階段(max_phase)、AD 適應症藥物數,並用藥物的 `action_type`(INHIBITOR/AGONIST/ANTAGONIST 等)推論每個靶點的作用方向(activate/inhibit/mixed/unknown)。專利維度嘗試 The Lens API,因環境無 token 而不可用,退回 ChEMBL max_phase 作為競品擁擠度代理——與上一輪(20260630)及 acne session 記錄的策略一致。

## 資料來源狀態

| 來源 | 狀態 | 說明 |
|---|---|---|
| ChEMBL | ✅ 成功 | 199 個 AD/eczema 適應症藥物;top 80 靶點逐一查詢 |
| The Lens(專利) | ⚠️ 不可用 | 環境無 API token,與前兩輪一致 |
| 專利擁擠度代理 | ✅ 已套用 | ChEMBL max_phase 作為 D6 競品擁擠度代理 |

## ⚠️ 已知範圍限制

ChEMBL 逐靶點查詢僅涵蓋 **Open Targets top 80 靶點**(而非全部 3,207 個),因為此步驟是逐一 API 呼叫、量大耗時。四象限標的中 **OVOL1(Batch 1 排名第 174)不在 top 80 範圍內,本 Batch 無競品/方向資料**——Batch 5 ranking 需誠實反映此缺口,不可假裝有資料。其餘四象限標的皆在 top 80 內,資料完整。

## 四象限標的的競品狀態

| 象限 | 標的 | Max Phase | AD 藥物數 | MoA 方向 |
|---|---|---|---|---|
| red_sea | IL13 | 4(已上市) | 2 | inhibit |
| red_sea | IL4R | 4(已上市) | 1 | inhibit |
| red_sea | IL31RA | 4(已上市) | 1 | inhibit |
| red_sea | JAK1 | 4(已上市) | 4 | inhibit |
| red_sea | JAK2 | 4(已上市) | 2 | inhibit |
| red_sea | TYK2 | 4(已上市) | 1 | inhibit |
| emerging | TNFSF4 | 3(臨床三期) | 1 | inhibit |
| emerging | IL1RL1 | 3(臨床三期) | 1 | inhibit |
| emerging | INPP5D | 3(臨床三期) | 1 | activate |
| emerging | IL22 | 2(臨床二期) | 1 | inhibit |
| whitespace | IL6R | 4(已上市,非AD適應症) | 0 | inhibit |
| whitespace | IL18R1 | 2(臨床二期,非AD適應症) | 0 | activate |
| whitespace | IL7R | 0(無藥) | 0 | unknown — 受體,AD 過度發炎推測需 antagonize(待確認) |
| whitespace | CYP24A1 | 0(無藥) | 0 | unknown — 無藥可參照,待實驗/孟德爾隨機化確認 |
| barrier | FLG | 0(無藥) | 0 | unknown — 屏障結構蛋白,方向是「恢復/補充」非傳統 agonist/antagonist |
| barrier | OVOL1 | — | — | **本 Batch 未涵蓋(rank 174,超出 top 80 查詢範圍)** |

## 觀察

- red_sea 六個標的全部 max_phase=4(已上市),MoA 方向皆為 inhibit——與「Th2/JAK-STAT 軸需阻斷」的已知免疫學共識完全一致,交叉驗證了 ChEMBL 資料的可信度。
- whitespace 的 IL6R/IL18R1 雖有藥物存在(其他適應症),但 **AD 適應症藥物數為 0**——這正是白地定義:有可成藥性證據,但尚無人在 AD 這個適應症上開發。
- IL7R(whitespace)完全無藥、方向未知,對照 Batch 3 的 STRING 中心性(degree 15,全網第 3 高)與 GWAS 證據,構成「結構重要、遺傳證據強、但作用方向待驗證」的高風險高回報標的。

## 下一步

Batch 5 — 用 Batch 1–4 的完整證據重新計算 6 維分數與最終排名。

---

Files / 檔案: `batch4_competitive.md`, `batch4_competitive.json`
Next / 下一步: Batch 5 — 6 維 ranking + 知識圖譜
