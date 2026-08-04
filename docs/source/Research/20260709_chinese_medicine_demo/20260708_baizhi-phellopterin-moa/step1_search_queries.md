---
session_id: "20260708"
topic: "Phellopterin and Imperatorin from Angelica dahurica: anti-inflammatory MoA in atopic dermatitis"
date: "2026-07-08"
---

# Search Queries / 搜尋策略

> Topic / 研究主題: 白芷(Angelica dahurica）主成分 Phellopterin / Imperatorin 的抗發炎分子機制(MoA)
> Generated / 產生日期: 2026-07-08
> Role / 角色: Task B POC(階段一工程驗證)— B-2 白芷,對標 Word §2 白芷列

## PICO Framework

| Component | English | 繁體中文 |
|-----------|---------|---------|
| **P** Population | Keratinocytes, mast cells, murine AD models; inflammatory skin disease | 角質細胞、肥大細胞、小鼠 AD 模型;發炎性皮膚病 |
| **I** Intervention | **Phellopterin & Imperatorin**（白芷呋喃香豆素);ADR 萃取物為輔 | **Phellopterin 與 Imperatorin(歐前胡素)**;白芷根萃取物(ADR)為輔 |
| **C** Comparison | Vehicle / untreated;必要時 dexamethasone 等參考藥 | 載體/未處理對照;必要時 dexamethasone |
| **O** Outcome | Molecular target + direction + downstream pathway + cytokines | 分子標的 + 方向(抑制/活化)+ 下游路徑 + cytokine |
| Setting | In-vitro + in-vivo (mouse) | 體外 + 體內(小鼠) |
| Timeframe | 2010–2026 | 2010–2026 |

> **關鍵設計**:Intervention 用化合物名(非「白芷」),Outcome 鎖「分子標的×方向×cytokine」——Task B 兩大易翻車處。

## Queries

### Q1: Core Terms + Population
**Query:** `(Phellopterin OR Imperatorin) AND (atopic dermatitis OR keratinocyte OR "skin inflammation")`
**Rationale / 策略說明:** Direct hit on primary compounds in AD/keratinocyte context / 直取主成分在 AD/角質細胞的研究

### Q2: Synonyms + Alternative Terminology
**Query:** `("Angelica dahurica" OR "Angelicae Dahuricae Radix" OR "Baizhi" OR furanocoumarin) AND (anti-inflammatory OR dermatitis OR cytokine)`
**Rationale / 策略說明:** Catches whole-extract and compound-class studies single-name queries miss / 撈萃取物與化合物類別,補單名搜不到的

### Q3: Mechanism + Theoretical Basis
**Query:** `(Phellopterin OR Imperatorin) AND (STAT3 OR TSLP OR "IL-33" OR "IL-4" OR NF-kB OR "mast cell")`
**Rationale / 策略說明:** Targets molecular MoA — the STAT3/TSLP/IL-33 core / 直取分子機制,命中核心路徑

### Q4: Methodology + Study Design
**Query:** `(Phellopterin OR "Angelica dahurica") AND (mouse OR "in vivo" OR "NC/Nga" OR DNCB OR "dust mite") AND (dermatitis OR IgE)`
**Rationale / 策略說明:** Animal-model AD-like lesion studies for in-vivo evidence / 動物模型 AD 病灶研究,提供體內證據

### Q5: Cross-Disciplinary
**Query:** `furanocoumarin AND (STAT3 OR "type 2 inflammation" OR Th2) AND skin`
**Rationale / 策略說明:** Furanocoumarin-class shared mechanisms — 更優解 leads / 呋喃香豆素類共通機制,找更優解線索

---

> **Checkpoint 1: 初始定向核准** — ✅ 已核准(2026-07-08),進入 Step 2 search。
