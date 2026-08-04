---
session_id: "20260626"
topic: "Atopic dermatitis pathway mapping: established + frontier pathway synthesis with evidence-graded drug-mechanism matching"
date: "2026-06-26"
---

# Search Queries / 搜尋策略

> Topic / 研究主題: 異位性皮膚炎(AD)Pathway Demo — 已確立知識 + 文獻前緣雙層 pathway 圖,搭配證據分級的藥物機制比對
> Generated / 產生日期: 2026-06-26

## PICO Framework

| Component | English | 繁體中文 |
|-----------|---------|---------|
| **P** Population | Molecular/cellular entities underlying AD pathophysiology — cytokines, receptors, kinases, transcription factors, structural proteins spanning innate immunity, Th2/Th22-skewed adaptive immunity, JAK-STAT signal transduction, skin-barrier (filaggrin/cornified envelope) dysfunction | 異位性皮膚炎病理機制下的分子/細胞實體——細胞激素、受體、激酶、轉錄因子、結構蛋白,涵蓋先天免疫、Th2/Th22 偏向的後天免疫、JAK-STAT 訊號傳導、皮膚屏障(filaggrin/角質化套膜)功能異常 |
| **I** Intervention | Systematic, reproducible pathway-knowledge synthesis: (a) fuse structured DBs (KEGG primary; Reactome/WikiPathways best-effort) for established backbone; (b) literature mining (search→screen→SOTA→gap-analysis) for frontier hypotheses; (c) evidence-graded drug-mechanism precedent matching (ChEMBL + literature) for abrocitinib (JAK1 selective inhibitor) | 系統性、可複現的 pathway 知識合成法:(a) 融合結構化資料庫(KEGG 主力)取得已確立機制骨架;(b) 文獻挖掘補資料庫未收錄的前緣假說;(c) 對 abrocitinib(JAK1 選擇性抑制劑)用 ChEMBL+文獻做證據分級的機制精準度比對 |
| **C** Comparison | Status quo manual literature review / hand-drawn pathway diagram; established (DB-curated) claims vs. frontier (literature-only) claims; ChEMBL direct binding evidence vs. literature-inferred indirect support | 研究人員手動查文獻畫圖的現狀做法;已確立(資料庫策展)主張 vs. 前緣(僅文獻支持)主張;ChEMBL 直接結合證據 vs. 文獻推論的間接機制支持 |
| **O** Outcome | (1) Coverage relative to systematic search criteria (not claimed exhaustive); (2) evidence-level distribution per node/edge; (3) JAK-STAT sub-module real kinetic-simulation comparison (with/without abrocitinib, real ChEMBL Ki/IC50); (4) reproducible demo report format for later Skill-productization evaluation | (1) 相對於系統性搜尋準則的覆蓋率(不宣稱窮盡);(2) 每節點/邊的證據等級分布;(3) JAK-STAT 子模組真實動力學模擬比較(有/無 abrocitinib,真實 ChEMBL Ki/IC50);(4) 可評估後續是否做成 Skill 的可複現 demo 報告格式 |
| Setting | Translational dermatology/immunology research; AI-augmented drug-discovery research; client-facing capability-demo context | 轉譯皮膚科/免疫學研究;AI 輔助藥物研發研究;客戶 demo 情境(能力展示,非同行評審發表) |
| Timeframe | Established knowledge: unrestricted. Frontier literature layer: 2020-2026 | 已確立知識不限年份;前緣文獻層聚焦 2020-2026 |

## Queries

### Q1: Core Terms + Population
**Query:** `atopic dermatitis pathogenesis pathway mechanism Th2 Th22 immune signaling`
**Rationale / 策略說明:** Direct hit on AD mechanism literature — finds papers describing the core pathophysiological pathways this session is mapping / 直接命中 AD 機制核心文獻,找到描述本次要繪製的核心病理路徑的論文

### Q2: Synonyms + MeSH Terms
**Query:** `"Dermatitis, Atopic"[MeSH] OR "atopic eczema" AND (pathway OR signaling OR mechanism)`
**Rationale / 策略說明:** Catches papers using alternative terminology (MeSH vs. clinical-common term) for the same concept / 抓到用不同詞彙(MeSH 索引詞 vs. 臨床慣用語)描述同一概念的文獻

### Q3: Mechanism + Theoretical Basis
**Query:** `JAK-STAT signaling IL-4 IL-13 IL-31 receptor atopic dermatitis skin barrier filaggrin`
**Rationale / 策略說明:** Targets mechanistic detail needed for the JAK-STAT simulation sub-module and skin-barrier nodes / 直接對應 JAK-STAT 模擬亮點與皮膚屏障節點所需的機制細節

### Q4: Methodology + Study Design
**Query:** `systematic review meta-analysis atopic dermatitis molecular pathway target`
**Rationale / 策略說明:** Targets higher-quality already-synthesized evidence to anchor the frontier layer / 找高品質、已被統合過的證據(系統性回顧/統合分析)來支撐前緣層

### Q5: Cross-Disciplinary
**Query:** `network pharmacology systems biology knowledge graph immune signaling skin disease`
**Rationale / 策略說明:** Broadens to adjacent computational-biology fields with transferable synthesis/evidence-grading methods / 找鄰近計算生物學領域可能可借用的合成/證據分級方法

---

> **Checkpoint 1: 初始定向核准** — 已於對話中確認核准(使用者回覆「下一步」)。
> Proceeding to Stage 2: KEGG structured pathway pull (established-knowledge backbone).
