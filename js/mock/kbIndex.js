// ============================================================
// AUTO-GENERATED — 由 tools/build_kb.mjs 從 PharmAI_KB/Knowledge_TCM/ 烘焙而成。
// 請勿手改；要更新內容請改來源 .md 後重跑：node tools/build_kb.mjs
// ============================================================
export const KB_INDEX = {
  "generatedAt": "2026-08-03",
  "tree": {
    "slug": "tcm",
    "label": "中醫藥 MoA",
    "dir": "Knowledge_TCM",
    "readmeMd": "# Knowledge_TCM — 中醫藥 MoA 反向定位知識系統\n\n> **入口導覽**。本樹用點線面體(Points / Lines / Planes / Body)框架組織中醫藥 MoA 領域知識。\n> 憲法見 [`_META.md`](_META.md);方法論真相來源見\n> [`knowledge-system-builder/reference/design_constitution.md`](../.claude/skills/knowledge-system-builder/reference/design_constitution.md)。\n\n---\n\n## 從哪裡開始讀\n\n**第一次來 → 直接讀 [`40-Body/B01_TCM_MoA_System.md`](40-Body/B01_TCM_MoA_System.md)。**\n\nBody 用 7 個問題把整個領域描述成一個**可操作的系統**:核心目標、5 個模組、模組順序、各模組 I/O、模組間影響、回饋循環、真實問題應用。讀完就有系統觀,再往下鑽任何一個面。\n\n**想知道接下來要做什麼 → 讀 [`40-Body/B99_TCM_Research_Roadmap.md`](40-Body/B99_TCM_Research_Roadmap.md)。**\n\nB01 是 descriptive(領域客觀重建),B99 是 **prescriptive**(個人研究計畫)—— 押注在**定量暴露層**。\n\n---\n\n## 目錄結構\n\n```\nKnowledge_TCM/\n├── _META.md                 ← 本地憲法(範疇、ID 命名、與 Knowledge_w:AI 的關係)\n├── README.md                ← 本檔\n├── 10-Points/               ← 15 張原子知識單元(6 欄位)  ✅ 完成\n├── 20-Lines/                ← 5 張關係獨立卡(2D+2A+1E)  ✅ 完成\n├── 30-Planes/               ← 5 個 2D 理論模組(Q1–Q5)    ✅ 完成\n├── 40-Body/                 ← 3D 系統 MOC(Q1–Q7)         ✅ 完成\n└── _MOC/_adhoc/             ← 閱讀模式生成的臨時 MOC      🚧\n```\n\n## 5 條 Line(關係網絡)\n\n索引與升格判定見 [`20-Lines/_README.md`](20-Lines/_README.md)。\n\n| ID | 類型 | 標題 | 狀態 |\n|---|---|---|---|\n| [D01](20-Lines/D01_Disease_Aggregation_vs_Triple_Attribution.md) | 對立 | 疾病層級聚合 vs 三元組歸因 | **converged** |\n| [D02](20-Lines/D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity.md) | 對立 | 跨疾病廣度 vs 機制特異性 | ✅ **resolved** — 雙路徑分流 |\n| [A01](20-Lines/A01_GT_Reconstruction_to_Benchmark_Audit.md) | 類比 | GT 雙盲重建 ≅ Benchmark 污染審計 | 跨域 |\n| [A02](20-Lines/A02_Aggregation_Artifact_to_Simpsons_Paradox.md) | 類比 | 聚合假象 ≅ 生態謬誤 | 跨域 |\n| [E01](20-Lines/E01_TCM_MoA_Retrieval_Lineage.md) | 演化 | 方法論演化譜系(三週四階段) | 貫穿全系統 |\n\n---\n\n## 五個面(2D 模組)\n\n| 面 | 角色 | 一句話 | Points |\n|---|---|---|---|\n| [F01 疾病致病機轉](30-Planes/F01_Disease_Pathogenesis.md) | **背書基準線** | 建立「細胞 × 誘發 × cytokine」致病軸清單 | P09, P11 |\n| [F02 藥材 MoA 解析](30-Planes/F02_Herb_MoA_Resolution.md) | **正向鏈** | 藥材 → 化合物 → 靶點(附 PMID + 效價) | P01, P13, P14 |\n| [F03 反向適應症定位](30-Planes/F03_Reverse_Indication_Mapping.md) | **反向鏈** | 靶點 → 候選疾病,並判定訊號真偽 | P02, P03, P05, P06, P07, P08, P12 |\n| [F04 交叉定位與假說生成](30-Planes/F04_Crosswalk_Hypothesis.md) | **匯流點** | 用致病軸背書,產出治療假說 | P04, P10 |\n| [F05 證據分級與誠實揭露](30-Planes/F05_Evidence_Grading.md) | **橫貫層(有否決權)** | 標信心邊界,否決不可靠候選 | P06, P07, P08, P13, P15 |\n\n## 15 張 Point\n\n| 群組 | Points |\n|---|---|\n| **方法論資產** | [P01 化合物層級 PICO 錨定](10-Points/P01_Compound_Level_PICO_Anchoring.md) · [P02 聚合假象](10-Points/P02_Aggregation_Artifact.md) · [P03 泛研究多酚偏差](10-Points/P03_Ubiquitous_Polyphenol_Bias.md) · [P04 致病軸背書](10-Points/P04_Pathogenic_Axis_Endorsement.md) · [P05 三元組歸因](10-Points/P05_Triple_Attribution.md) · [P06 已知藥理降級](10-Points/P06_Known_Pharmacology_Downgrade.md) |\n| 🔴 **安全維度** | [P07 毒理反轉判定](10-Points/P07_Toxicity_Not_Indication.md) · [P08 光毒性配方風險](10-Points/P08_Phototoxicity_Formulation_Risk.md) |\n| **領域知識** | [P09 AD 警報素軸](10-Points/P09_AD_Alarmin_Axis.md) · [P10 STAT 收斂假說](10-Points/P10_STAT_Convergence_Hypothesis.md) · [P11 三疾病免疫指紋](10-Points/P11_Th2_Immune_Fingerprint.md) |\n| **技術與證據** | [P12 機制軸聚類](10-Points/P12_Mechanism_Axis_Clustering.md) · [P13 效價分級 E1–E4](10-Points/P13_Potency_Grading_E1_E4.md) · [P14 表現型文獻救回](10-Points/P14_Phenotypic_Literature_Rescue.md) · [P15 嚴格/寬鬆 recall](10-Points/P15_Strict_vs_Lenient_Recall.md) |\n\n**模組順序(硬約束:F01 必先於 F04)**\n\n```\n        ┌──────────── F05 證據分級(橫貫,有否決權)────────────┐\n        │                                                      │\n        │   F01 致病機轉 ────────────────┐                     │\n        │                                ▼  背書鏈             │\n        │   F02 藥材 MoA ─────────▶  F04 交叉定位 ──▶ 治療假說 │\n        │        │                       ▲                     │\n        │        └──▶ F03 反向定位 ──────┘  正向鏈             │\n        │                  │                                   │\n        └──────────────────┼───────────────────────────────────┘\n                           └──▶ 回饋:新疾病 → 觸發新的 F01\n```\n\n---\n\n## 如果你只有 5 分鐘\n\n讀這四張卡,它們是本領域最貴的四課:\n\n1. **[P01 化合物層級 PICO 錨定](10-Points/P01_Compound_Level_PICO_Anchoring.md)**\n   填「白朮」只搜到藥典綜述;填「Atractylenolide III」才搜得到機制論文。\n   *這個錯誤不會報錯,只會安靜地產出低品質結果。*\n\n2. **[P02 聚合假象](10-Points/P02_Aggregation_Artifact.md)**\n   疾病層級聚合使「跨藥材協同」成為**結構性保證而非發現**。\n   聲稱「7 味藥命中」的候選,真實歸因只有 1 化合物 × 1 靶點。\n\n3. **[P04 致病軸背書](10-Points/P04_Pathogenic_Axis_Endorsement.md)**\n   沒有致病軸背書,MoA 永遠只是**藥理描述**,不是**治療假說**。\n\n4. 🔴 **[P07 毒理反轉判定](10-Points/P07_Toxicity_Not_Indication.md)**\n   ChEMBL 不記錄研究意圖 —— **效價越高越該查來源**。\n   MAPT 軸最高效價 E1 7.15 來自 IARC 致癌物 Safrole。\n   *判錯的方向不對稱:把毒性當療效會產出危險的宣稱。*\n\n---\n\n## 建構進度\n\n| 波次 | 內容 | 狀態 |\n|---|---|---|\n| **第一波** | Body 七問完整 + 5 個 Plane 骨架(Q1 + Q5) | ✅ **2026-07-30 完成** |\n| **第二波** | 15 張 Point(6 欄位)+ 回填 Plane 的 Q2/Q3/Q4 | ✅ **2026-07-30 完成** |\n| **第三波** | Line 網絡(2 Debate + 2 類比 + 1 演化)+ `related_lines` 回填 | ✅ **2026-07-30 完成** |\n| **第四波** | D02 收斂(雙路徑)+ B99 prescriptive Body(定量暴露層) | ✅ **2026-07-30 完成** |\n\n> ⚠️ **第二波的計畫外發現**:第一波規劃的 Point 清單**沒有安全維度**。\n> 回原始 session 逐項驗證時才發現 `TOXICITY_NOT_INDICATION`(M28 修訂)與光毒性反推薦 ——\n> 而後者是七白散 session **最重要的單一結論**(系統否決了配方的**既有**皮膚用途)。\n> 因此新增 [P07](10-Points/P07_Toxicity_Not_Indication.md) 與 [P08](10-Points/P08_Phototoxicity_Formulation_Risk.md),\n> 並回頭補進 F03 / F05 的 Q5 與 B01 的 Q5/Q6/Q7。\n>\n> **教訓:規劃清單來自摘要文件,實際資產在原始 session 裡。**\n\n**第四波已完成**(2026-07-30):\n\n- ✅ **D02 收斂** —— 雙路徑分流(T 軌標靶 / B 軌廣譜),已傳導至 F03 排序邏輯與 P03/P06 適用範圍\n- ✅ **B99 prescriptive Body** —— [定量暴露層 roadmap](40-Body/B99_TCM_Research_Roadmap.md),三階段路徑 + 預先登記判準\n\n**後續候選**(尚未執行):\n\n1. **執行 B99 階段 1** —— HPLC 定量白芷 Xanthotoxin/Bergapten 含量。\n   **這是唯一能推翻既有 KB 結論的行動**(三種結果都會改寫 [P08](10-Points/P08_Phototoxicity_Formulation_Risk.md))\n2. **補全文驗證** —— 12 條 ⚠️ 是摘要層限制;補全文後嚴格 recall 預期升至 80%+,\n   但也可能推翻部分已標 ✅ 的條目(尤其 [P10](10-Points/P10_STAT_Convergence_Hypothesis.md) 的白朮側)\n3. **第二層 Point** —— F01 Q2 列的 6 個未建卡概念(邊際效益低,除非要寫綜述)\n4. **跨樹接軌** —— 需先決定 `Knowledge_w:AI/` 是否復原(見下)\n\n---\n\n## 資料來源(工地 → 博物館)\n\n本樹的知識蒸餾自 `Research/20260709_chinese_medicine_demo/` 的 session 與\n`Output/永立榮簡報/matiral/` 的 demo 文件。對應表見 [`_META.md` §3](_META.md)。\n\n**三區分工**:`Research/`(工地)→ `Knowledge_TCM/`(博物館)→ `Output/`(展品)。\n原始 session **保留不動**,本樹是另一層結構,不取代它們。\n\n---\n\n## 已知的未完成事項\n\n- **Q7 跨域論證依賴 `Knowledge_w:AI/`**,該樹目前僅存於 git HEAD(工作目錄已刪除)。\n  若不復原,[`B01`](40-Body/B01_TCM_MoA_System.md) Q7 需改寫為自足論證。\n- **10-Points/ 與 20-Lines/ 目前為空目錄** —— 所有 `[[wikilink]]` 形式的 Point 引用\n  皆為**待建佔位**,在 Obsidian 中會顯示為未解析連結。這是預期狀態,非錯誤。",
    "metaMd": "# Knowledge_TCM — 本地憲法 Stub\n\n> **真相來源**:四層架構、Frontmatter canonical schema、三層 Tag、6 種關係形式經濟、生命週期、\n> 三種使用模式、§9 演化策略,**全部以**\n> [`.claude/skills/knowledge-system-builder/reference/design_constitution.md`](../.claude/skills/knowledge-system-builder/reference/design_constitution.md) **為準**。\n>\n> 本檔僅記錄 Knowledge_TCM 在套用該憲法時的**本地化決策**。\n\n---\n\n## 0. 範疇\n\n**領域**:中醫藥 MoA 解析與反向適應症定位 —— 從方劑到分子機轉再到適應症的雙向鏈路,涵蓋:\n\n- **疾病端**:慢性發炎性皮膚病(AD / 乾癬 / 痤瘡)致病機轉重建\n- **藥材端**:方劑成分解析 → 單體化合物 → 靶點 → 機制(附 PMID / 效價)\n- **反向鏈**:化合物池 → 靶點空間 → 候選疾病 → 三元組歸因 → 機制軸\n- **整合方法論**:致病軸背書、跨藥材上下游結構、複方協同的真偽判定\n- **證據紀律**:雙盲 GT 重建、recall 分級、已知藥理降級、誠實揭露\n\n**邊界**:\n- 純西藥小分子設計、蛋白結構預測、生成式生物學 → 屬 `Knowledge_w:AI/`(AI-DD 樹),**不在本樹**\n- 中醫理論本身(辨證論治、經絡、五行) → 目前**不在本樹**;本樹只處理**可還原到分子機轉的部分**\n- SCHOLAR Agent 系統工程知識(pipeline 怎麼寫) → 屬 SCHOLAR vault,**不在本樹**\n\n> ⚠️ **邊界上的灰色地帶**:像 [[F02_Herb_MoA_Resolution]] 的「化合物層級 PICO 錨定」既是領域知識\n> 也是 pipeline 方法論。**判準**:若該知識在換掉 pipeline 後仍成立(是中醫藥文獻語料的性質),\n> 留本樹;若只是某個 Agent 的實作細節,回 SCHOLAR。\n\n---\n\n## 1. ID 命名規範(對齊 `Knowledge_w:AI/`)\n\n| 層 | 前綴 | 範例 |\n|---|---|---|\n| Point | `P` + 兩位數 | `P01_Compound_Level_PICO_Anchoring` |\n| Plane | `F` + 兩位數 | `F01_Disease_Pathogenesis`, `F05_Evidence_Grading` |\n| Body(descriptive) | `B` + 兩位數 | `B01_TCM_MoA_System` |\n| Body(prescriptive) | `B9x` | `B99_TCM_Research_Roadmap`(未建) |\n| Line — 對立 | `D` | `D01_Disease_Aggregation_vs_Triple_Attribution` |\n| Line — 演化 | `E` | `E01_TCM_MoA_Retrieval_Lineage` |\n| Line — 類比 | `A` | `A01_GT_Reconstruction_to_Benchmark_Audit` |\n| Line — 因果獨立卡 | `L` | (待用) |\n| Line — 層級獨立卡 | `H` | (待用) |\n| Line — 依賴獨立卡 | `Dep` | (待用) |\n\n**鐵律**:標題用領域公認名詞,主張寫在副標題或 frontmatter `description`。\n\n---\n\n## 2. 與 `Knowledge_w:AI/` 的關係\n\n兩棵樹**平行並存,不互相收容**:\n\n| | `Knowledge_w:AI/` | `Knowledge_TCM/`(本樹) |\n|---|---|---|\n| 領域 | AI for Drug Discovery | 中醫藥 MoA 反向定位 |\n| Body | `B01_AI_Drug_Discovery_System` | `B01_TCM_MoA_System` |\n| 角色 | 方法論工具庫 | 領域應用系統 |\n\n**跨樹連結**:允許,且是 `B01_TCM_MoA_System` Q7 的核心 —— 把 AI-DD 的體當工具去填中醫藥的缺口\n(DMTL 閉環、虛擬細胞層)。跨樹引用時**寫全路徑**避免 wikilink 歧義。\n\n> ⚠️ **當前狀態(2026-07-30)**:`Knowledge_w:AI/` 已從工作目錄刪除(內容仍在 git HEAD)。\n> 本樹 Q7 的跨域論證**引用的是 git 中的版本**。若該樹永久不復原,Q7 需改寫為自足論證。\n\n---\n\n## 3. 資料來源(工地)\n\n本樹的知識蒸餾自 `Research/20260709_chinese_medicine_demo/` 下的 session:\n\n| Session | 貢獻的面 |\n|---|---|\n| `20260708_baizhi-phellopterin-moa` | F02(白芷 POC — 化合物層級 PICO 錨定的來源) |\n| `20260714_ad-pathogenesis-batch` / `20260708_*-immunopathology` | F01(三疾病致病機轉) |\n| `20260714_chinese_medicine_moa` | F02(五味藥 MoA)、F05(recall 比對) |\n| `20260729_qibaisan-indication-expansion` | F03(反向定位、三元組歸因、機制軸) |\n| `Output/永立榮簡報/matiral/七白散 × AD 完整 Demo...` | F04(交叉定位)、F05(誠實揭露) |\n\n**三區分工**:`Research/`(工地)→ `Knowledge_TCM/`(博物館)→ `Output/`(展品)。\n\n---\n\n## 4. 建構進度\n\n**三波全部完成(2026-07-30)**:\n\n| 波次 | 內容 | 產出 |\n|---|---|---|\n| 第一波 | `B01` 七問 + 5 個 Plane 骨架(Q1 + Q5) | 8 檔 |\n| 第二波 | 15 張 Point(6 欄位)+ Plane Q2/Q3/Q4 回填 | +15 檔 |\n| 第三波 | 5 張 Line(2D + 2A + 1E)+ `related_lines` 回填 | +6 檔 |\n| 第四波 | D02 收斂(雙路徑)+ `B99` prescriptive Body | +1 檔 |\n\n**現況**:27 張卡片 + `_META` + 2 份 README。所有 Plane 已從 `stub` 升為 `stable`。\n\n**Body 兩種角色**(憲法 §1.5):\n\n| ID | role | 內容 |\n|---|---|---|\n| `B01_TCM_MoA_System` | **descriptive** | 客觀重建中醫藥 MoA 反向定位的標準系統 |\n| `B99_TCM_Research_Roadmap` | **prescriptive** | 個人押注:定量暴露層(三階段 + 預先登記判準) |\n\n> **B99 不修改 B01**。若 B99 的實測推翻既有結論,修改的是 P08 與 B01 —— B99 保留原始押注紀錄。\n\n> **設計決定(第一波)**:刻意只填 Plane 的 Q1 與 Q5。Q5(常見錯誤)來自實際踩過的坑,\n> 趁記憶新鮮先固定;Q2/Q3 需要 Point 存在才能連結。\n>\n> ⚠️ **第二波的教訓**:第一波規劃的 Point 清單**沒有安全維度** —— 回原始 session 逐項驗證時\n> 才發現 `TOXICITY_NOT_INDICATION`(M28)與光毒性反推薦。\n> **規劃清單來自摘要文件,實際資產在原始 session 裡。**\n\n### 關係的形式經濟(本樹的實際採用情況)\n\n依憲法 §1.3,對立 / 演化 / 類比預設獨立卡,因果 / 層級 / 依賴預設 frontmatter 欄位。本樹實際結果:\n\n| 關係 | 形式 | 數量 |\n|---|---|---|\n| 對立(D) | 獨立卡 | 2(D01 converged / D02 **open**) |\n| 類比(A) | 獨立卡 | 2(皆跨大域) |\n| 演化(E) | 獨立卡 | 1 |\n| 因果 | frontmatter `caused_by` / `causes` | 未升格 |\n| 層級 | frontmatter `parent` / `parts` | 未升格 |\n| 依賴 | frontmatter `depends_on` | 未升格 |\n\n**唯一接近升格門檻的**:`生產端-反應端分工 ≅ ACE inhibitor vs ARB`(類比)——\n目前僅 2 個實例(TSLP 雙重打擊、ALOX5/LTB4),**待第三個實例出現再升格**。",
    "linesReadmeMd": "# 20-Lines\n\n存放需要獨立卡的關係。**形式跟著論證深度走,不跟關係類型走** —— 任何 ≥3 段論證的關係實例都該獨立成卡。\n\n| 前綴 | 類型 | 預設形式 |\n|---|---|---|\n| `D` | Debate(對立) | 獨立卡 |\n| `E` | Evolution(演化) | 獨立卡 |\n| `A` | Analogy(類比) | 獨立卡 |\n| `L` | Causal(因果) | frontmatter `caused_by` / `causes`,僅 ≥3 段論證時升格 |\n| `H` | Hierarchy(層級) | frontmatter `parent` / `parts`,僅升格時獨立 |\n| `Dep` | Dependency(依賴) | frontmatter `depends_on`,僅升格時獨立 |\n\n**升格規則**:見 [`relation_decision_tree.md`](../../.claude/skills/knowledge-system-builder/reference/relation_decision_tree.md)\n\n---\n\n## 獨立 Line 索引(2026-07-30,5 條)\n\n### 對立卡(D)— 2 條\n\n| ID | 標題 | 衝突維度 | endpoints | 狀態 | 跨 Plane |\n|---|---|---|---|---|---|\n| [D01](D01_Disease_Aggregation_vs_Triple_Attribution.md) | 疾病層級聚合 vs 三元組歸因 | **歸因單位** | [P02](../10-Points/P02_Aggregation_Artifact.md) [P05](../10-Points/P05_Triple_Attribution.md) [P12](../10-Points/P12_Mechanism_Axis_Clustering.md) | **converged**(M25/M26 後,聚合派無倖存論據) | F03 / F05 |\n| [D02](D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity.md) | 跨疾病廣度 vs 機制特異性 | **候選排序準則** | [P03](../10-Points/P03_Ubiquitous_Polyphenol_Bias.md) [P06](../10-Points/P06_Known_Pharmacology_Downgrade.md) [P12](../10-Points/P12_Mechanism_Axis_Clustering.md) [P13](../10-Points/P13_Potency_Grading_E1_E4.md) | ✅ **resolved**(2026-07-30 雙路徑分流:T 軌標靶 / B 軌廣譜) | F03 / F04 / F05 |\n\n> **D02 曾是本 KB 唯一 `open` 的爭論**,2026-07-30 以**雙路徑分流**收斂 ——\n> 解法不是判定哪一方對,而是承認雙方各自對應一條真實開發路徑。\n> 決議已傳導至 [F03](../30-Planes/F03_Reverse_Indication_Mapping.md) 的排序邏輯\n> 與 [B99](../40-Body/B99_TCM_Research_Roadmap.md) 的路徑選擇。\n> **兩張 Debate 卡現皆為已解決狀態 —— KB 中已無 open 爭論。**\n\n### 類比卡(A)— 2 條(跨域金礦)\n\n| ID | 標題 | 同構結構 | endpoints | 意義 |\n|---|---|---|---|---|\n| [A01](A01_GT_Reconstruction_to_Benchmark_Audit.md) | GT 雙盲重建 ≅ Benchmark 污染審計 | 「宣稱能力 → 質疑污染 → 可失敗的獨立性測試 → 以命中原始來源排除事後對答案」 | [P15](../10-Points/P15_Strict_vs_Lenient_Recall.md) [P01](../10-Points/P01_Compound_Level_PICO_Anchoring.md) | 評估方法論**不是自創的**,可直接借用 AI 領域成熟工具;**並揭露本域缺第三方稽核** |\n| [A02](A02_Aggregation_Artifact_to_Simpsons_Paradox.md) | 聚合假象 ≅ 生態謬誤 / Simpson's paradox | 「聚合層級的關聯拆解到個體層級後消失」 | [P02](../10-Points/P02_Aggregation_Artifact.md) [P03](../10-Points/P03_Ubiquitous_Polyphenol_Bias.md) [P05](../10-Points/P05_Triple_Attribution.md) | 這個坑**可預期**,設計階段就該問「聚合單位是否等於作用單位」 |\n\n### 演化卡(E)— 1 條\n\n| ID | 標題 | 跨度 | 譜系 | endpoints |\n|---|---|---|---|---|\n| [E01](E01_TCM_MoA_Retrieval_Lineage.md) | 中醫藥 MoA 方法論演化 | **2026-07-08 → 07-29(三週)** | 藥材名檢索 → 化合物錨定 → 致病軸背書 → 三元組歸因 → 安全性反轉 | [P01](../10-Points/P01_Compound_Level_PICO_Anchoring.md) [P04](../10-Points/P04_Pathogenic_Axis_Endorsement.md) [P02](../10-Points/P02_Aggregation_Artifact.md) [P07](../10-Points/P07_Toxicity_Not_Indication.md) [P08](../10-Points/P08_Phototoxicity_Formulation_Risk.md) |\n\n---\n\n## 尚未升格的關係(留在 frontmatter)\n\n以下關係已在 Point 的 frontmatter 標註,論證深度尚不足以獨立成卡:\n\n- **依賴**:`交叉定位 → 致病軸`(A 必先於 B)—— 論證已收在 [P04](../10-Points/P04_Pathogenic_Axis_Endorsement.md) 與 [E01](E01_TCM_MoA_Retrieval_Lineage.md) 階段 2\n- **因果**:`泛成分 → 已知藥理重新發現` —— 收在 [P03](../10-Points/P03_Ubiquitous_Polyphenol_Bias.md) → [P06](../10-Points/P06_Known_Pharmacology_Downgrade.md) 的 causes 鏈\n- **層級**:`E1/E2/E3/E4 ⊂ 效價分級` —— 收在 [P13](../10-Points/P13_Potency_Grading_E1_E4.md)\n- **類比**:`生產端-反應端分工 ≅ ACE inhibitor vs ARB` —— 收在 [P10](../10-Points/P10_STAT_Convergence_Hypothesis.md);**若日後找到第三個實例可考慮升格**\n- **對立**:`靶點路徑 vs 文獻路徑` —— 收在 [P14](../10-Points/P14_Phenotypic_Literature_Rescue.md);兩者判定為**互補而非競爭**,故不構成 debate\n\n---\n\n## 未參與任何獨立 Line 的 Point(4 張)\n\n框架原則是「**一張沒有外連的點是失敗的點**」。以下 4 張未成為任何 Line 的端點 ——\n**但都在 frontmatter 有實質關係**,故非孤立。逐一檢視理由:\n\n| Point | frontmatter 關係 | 為何未升格成 Line |\n|---|---|---|\n| [P09](../10-Points/P09_AD_Alarmin_Axis.md) AD 警報素軸 | `causes` → P04, P10 | 領域**事實**而非方法論爭議;它是 [D02](D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity.md) 中「疾病特異軸」一方的實例基礎,但本身不構成爭論 |\n| [P10](../10-Points/P10_STAT_Convergence_Hypothesis.md) STAT 收斂假說 | `depends_on` → P09, P04 | 候選類比卡 `A_Production_vs_Response_Side_Blockade` **僅 2 實例**(TSLP 雙重打擊、ALOX5/LTB4),未達升格門檻 |\n| [P11](../10-Points/P11_Th2_Immune_Fingerprint.md) 三疾病免疫指紋 | `parts` → P09;`causes` → P04 | 同 P09 —— 領域事實。其「對比」關係已由 `parts` 與卡內區隔表承載 |\n| [P14](../10-Points/P14_Phenotypic_Literature_Rescue.md) 表現型文獻救回 | `caused_by` → P13 | 兩條路徑判定為**互補**,不構成 debate;其最重要產物(LTB4↔ALOX5 接通)已收在 [D02](D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity.md) 的 ALOX5 論證中 |\n\n> **判斷**:4 張皆為**有意識的不升格**,非遺漏。\n> 若日後 `生產端-反應端分工` 出現第三個實例,P10 應優先升格。",
    "counts": {
      "point": 15,
      "line": 5,
      "plane": 5,
      "body": 2
    }
  },
  "cards": [
    {
      "id": "P01_Compound_Level_PICO_Anchoring",
      "type": "point",
      "path": "PharmAI_KB/Knowledge_TCM/10-Points/P01_Compound_Level_PICO_Anchoring.md",
      "h1": "Compound-Level PICO Anchoring(化合物層級 PICO 錨定)",
      "name": "Compound-Level PICO Anchoring",
      "description": "中醫藥 MoA 檢索的 PICO Intervention 主錨必須是單體化合物名而非藥材名 —— 藥材名召回藥典綜述,化合物名才召回分子機制論文;但藥材名仍應保留為補網查詢,兩者是主從關係而非取捨。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "PICO",
        "literature-retrieval",
        "phytochemistry",
        "methodology",
        "query-design",
        "checkpoint"
      ],
      "asjc": [
        "1312",
        "3004",
        "1605"
      ],
      "asjc_label": [
        "Pharmacology",
        "Pharmacology-Medical",
        "Organic-Chemistry"
      ],
      "cpc": [
        "A61K36/00",
        "G16C20/30"
      ],
      "cpc_label": [
        "plant-derived-medicinal",
        "chemoinformatics-QSAR"
      ],
      "domain": [
        "TCM",
        "Pharma"
      ],
      "field": [
        "ethnopharmacology",
        "evidence-synthesis"
      ],
      "source": "Research/20260709_chinese_medicine_demo/PLAN_taskAB_execution.md",
      "year": "2026",
      "claim_type": "methodological",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "source",
          "title": "來源"
        },
        {
          "key": "purpose",
          "title": "目的"
        },
        {
          "key": "claim",
          "title": "核心主張(展開)"
        },
        {
          "key": "method",
          "title": "方法"
        },
        {
          "key": "findings",
          "title": "發現"
        },
        {
          "key": "inspiration",
          "title": "啟發"
        },
        {
          "key": "related",
          "title": "相關"
        }
      ],
      "outDeg": 2,
      "inDeg": 4
    },
    {
      "id": "P02_Aggregation_Artifact",
      "type": "point",
      "path": "PharmAI_KB/Knowledge_TCM/10-Points/P02_Aggregation_Artifact.md",
      "h1": "Aggregation Artifact(聚合假象)",
      "name": "Aggregation Artifact",
      "description": "以疾病為歸因單位時,化合物池對『命中該疾病任一靶點者』取 union,使『跨藥材協同』成為結構性保證而非發現 —— 聲稱 7 味藥命中的候選,真實歸因只有 1 化合物 × 1 靶點。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "attribution",
        "aggregation",
        "drug-repurposing",
        "methodology",
        "falsification",
        "polypharmacology",
        "synergy"
      ],
      "asjc": [
        "1312",
        "2611",
        "1706",
        "3004"
      ],
      "asjc_label": [
        "Pharmacology",
        "ModellingSimulation",
        "CS-Apps",
        "Pharmacology-Medical"
      ],
      "cpc": [
        "G16C20/30",
        "G16H50/20"
      ],
      "cpc_label": [
        "chemoinformatics-QSAR",
        "medical-diagnosis-computing"
      ],
      "domain": [
        "TCM",
        "Pharma"
      ],
      "field": [
        "drug-repurposing",
        "chemoinformatics"
      ],
      "source": "Research/.../20260729_qibaisan-indication-expansion/step5_moa_disease_crosswalk.md",
      "year": "2026",
      "claim_type": "methodological",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "source",
          "title": "來源"
        },
        {
          "key": "purpose",
          "title": "目的"
        },
        {
          "key": "claim",
          "title": "核心主張(展開)"
        },
        {
          "key": "method",
          "title": "方法"
        },
        {
          "key": "findings",
          "title": "發現"
        },
        {
          "key": "inspiration",
          "title": "啟發"
        },
        {
          "key": "related",
          "title": "相關"
        }
      ],
      "outDeg": 4,
      "inDeg": 5
    },
    {
      "id": "P03_Ubiquitous_Polyphenol_Bias",
      "type": "point",
      "path": "PharmAI_KB/Knowledge_TCM/10-Points/P03_Ubiquitous_Polyphenol_Bias.md",
      "h1": "Ubiquitous-Polyphenol Bias(泛研究多酚偏差)",
      "name": "Ubiquitous-Polyphenol Bias",
      "description": "Quercetin / Gallic acid / Resveratrol / beta-Sitosterol 等植物界普遍成分驅動大量跨藥材命中,但它們不是任何特定方劑的特徵成分 —— 命中它們等於重新發現植物化學的背景訊號。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "phytochemistry",
        "polyphenol",
        "PAINS",
        "background-signal",
        "specificity",
        "drug-repurposing",
        "methodology"
      ],
      "asjc": [
        "1312",
        "1605",
        "3004"
      ],
      "asjc_label": [
        "Pharmacology",
        "Organic-Chemistry",
        "Pharmacology-Medical"
      ],
      "cpc": [
        "A61K36/00",
        "G16C20/30"
      ],
      "cpc_label": [
        "plant-derived-medicinal",
        "chemoinformatics-QSAR"
      ],
      "domain": [
        "TCM",
        "Pharma"
      ],
      "field": [
        "ethnopharmacology",
        "chemoinformatics"
      ],
      "source": "Research/.../20260729_qibaisan-indication-expansion/step5_moa_disease_crosswalk.md",
      "year": "2026",
      "claim_type": "methodological",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "source",
          "title": "來源"
        },
        {
          "key": "purpose",
          "title": "目的"
        },
        {
          "key": "claim",
          "title": "核心主張(展開)"
        },
        {
          "key": "method",
          "title": "方法"
        },
        {
          "key": "findings",
          "title": "發現"
        },
        {
          "key": "inspiration",
          "title": "啟發"
        },
        {
          "key": "related",
          "title": "相關"
        },
        {
          "key": "extra-1",
          "title": "⚠️ 適用範圍(2026-07-30 D02 收斂決議後)"
        }
      ],
      "outDeg": 2,
      "inDeg": 6
    },
    {
      "id": "P04_Pathogenic_Axis_Endorsement",
      "type": "point",
      "path": "PharmAI_KB/Knowledge_TCM/10-Points/P04_Pathogenic_Axis_Endorsement.md",
      "h1": "Pathogenic Axis Endorsement(致病軸背書)",
      "name": "Pathogenic Axis Endorsement",
      "description": "MoA 必須用疾病致病軸清單背書,才從『藥理描述』升級為『有標靶邏輯的治療假說』;背書時還須區分疾病特異軸與三病共用泛發炎軸,否則廣譜抗發炎會被誤讀為標靶。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "hypothesis-generation",
        "crosswalk",
        "endorsement",
        "therapeutic-hypothesis",
        "methodology",
        "specificity"
      ],
      "asjc": [
        "1312",
        "2403",
        "2736",
        "3004"
      ],
      "asjc_label": [
        "Pharmacology",
        "Immunology",
        "Immunology-Allergy",
        "Pharmacology-Medical"
      ],
      "cpc": [
        "G16H50/20",
        "A61K36/00"
      ],
      "cpc_label": [
        "medical-diagnosis-computing",
        "plant-derived-medicinal"
      ],
      "domain": [
        "TCM",
        "Pharma",
        "BioMed"
      ],
      "field": [
        "ethnopharmacology",
        "immunodermatology"
      ],
      "source": "Research/20260709_chinese_medicine_demo/TASK_B_remaining4_moa_and_recall.md",
      "year": "2026",
      "claim_type": "methodological",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "source",
          "title": "來源"
        },
        {
          "key": "purpose",
          "title": "目的"
        },
        {
          "key": "claim",
          "title": "核心主張(展開)"
        },
        {
          "key": "method",
          "title": "方法"
        },
        {
          "key": "findings",
          "title": "發現"
        },
        {
          "key": "inspiration",
          "title": "啟發"
        },
        {
          "key": "related",
          "title": "相關"
        }
      ],
      "outDeg": 4,
      "inDeg": 7
    },
    {
      "id": "P05_Triple_Attribution",
      "type": "point",
      "path": "PharmAI_KB/Knowledge_TCM/10-Points/P05_Triple_Attribution.md",
      "h1": "Triple Attribution(三元組歸因)",
      "name": "Triple Attribution",
      "description": "以 (化合物, 靶點, 疾病) 三元組取代疾病層級聚合作為歸因單位,是識別真實訊號的前提;拆解後 328 個候選變成 1,449 個三元組,其中僅 20% 有效價支持。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "attribution",
        "methodology",
        "drug-repurposing",
        "ChEMBL",
        "data-model",
        "traceability"
      ],
      "asjc": [
        "1312",
        "2611",
        "1706"
      ],
      "asjc_label": [
        "Pharmacology",
        "ModellingSimulation",
        "CS-Apps"
      ],
      "cpc": [
        "G16C20/30",
        "G16B45/00"
      ],
      "cpc_label": [
        "chemoinformatics-QSAR",
        "bioinformatics-visualisation"
      ],
      "domain": [
        "TCM",
        "Pharma"
      ],
      "field": [
        "drug-repurposing",
        "chemoinformatics"
      ],
      "source": "Research/.../20260729_qibaisan-indication-expansion/step5_moa_disease_crosswalk.md",
      "year": "2026",
      "claim_type": "methodological",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "source",
          "title": "來源"
        },
        {
          "key": "purpose",
          "title": "目的"
        },
        {
          "key": "claim",
          "title": "核心主張(展開)"
        },
        {
          "key": "method",
          "title": "方法"
        },
        {
          "key": "findings",
          "title": "發現"
        },
        {
          "key": "inspiration",
          "title": "啟發"
        },
        {
          "key": "related",
          "title": "相關"
        }
      ],
      "outDeg": 2,
      "inDeg": 7
    },
    {
      "id": "P06_Known_Pharmacology_Downgrade",
      "type": "point",
      "path": "PharmAI_KB/Knowledge_TCM/10-Points/P06_Known_Pharmacology_Downgrade.md",
      "h1": "Known-Pharmacology Downgrade(已知藥理降級準則)",
      "name": "Known-Pharmacology Downgrade",
      "description": "當一條機制軸的靶點已有上市藥時,該軸涵蓋的疾病清單不是 N 個發現,而是 1 條機制的 N 種臨床表現 —— CA 軸的 13 個疾病正是乙醯唑胺的已知適應症。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "drug-repurposing",
        "novelty-assessment",
        "evidence-grading",
        "downgrade",
        "methodology",
        "prior-art"
      ],
      "asjc": [
        "1312",
        "3004",
        "2700"
      ],
      "asjc_label": [
        "Pharmacology",
        "Pharmacology-Medical",
        "Medicine-general"
      ],
      "cpc": [
        "G16H50/20",
        "G16C20/30"
      ],
      "cpc_label": [
        "medical-diagnosis-computing",
        "chemoinformatics-QSAR"
      ],
      "domain": [
        "TCM",
        "Pharma"
      ],
      "field": [
        "drug-repurposing",
        "evaluation-methodology"
      ],
      "source": "Research/.../20260729_qibaisan-indication-expansion/step5_moa_disease_crosswalk.md",
      "year": "2026",
      "claim_type": "methodological",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "source",
          "title": "來源"
        },
        {
          "key": "purpose",
          "title": "目的"
        },
        {
          "key": "claim",
          "title": "核心主張(展開)"
        },
        {
          "key": "method",
          "title": "方法"
        },
        {
          "key": "findings",
          "title": "發現"
        },
        {
          "key": "inspiration",
          "title": "啟發"
        },
        {
          "key": "extra-1",
          "title": "⚠️ 適用範圍(2026-07-30 D02 收斂決議後)"
        },
        {
          "key": "related",
          "title": "相關"
        }
      ],
      "outDeg": 2,
      "inDeg": 6
    },
    {
      "id": "P07_Toxicity_Not_Indication",
      "type": "point",
      "path": "PharmAI_KB/Knowledge_TCM/10-Points/P07_Toxicity_Not_Indication.md",
      "h1": "TOXICITY_NOT_INDICATION(毒理反轉判定)",
      "name": "TOXICITY_NOT_INDICATION",
      "description": "ChEMBL 的化合物-靶點活性紀錄可能來自毒理或安全性研究而非治療研究 —— 若不反轉判定,系統會把致癌物與禁藥的毒理資料誤讀為適應症證據,產出危險的治療宣稱。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "toxicology",
        "safety",
        "ChEMBL",
        "provenance",
        "direction",
        "drug-repurposing",
        "exclusion",
        "aristolochic-acid",
        "safrole"
      ],
      "asjc": [
        "1312",
        "3004",
        "2725",
        "2736"
      ],
      "asjc_label": [
        "Pharmacology",
        "Pharmacology-Medical",
        "Toxicology",
        "Immunology-Allergy"
      ],
      "cpc": [
        "G16H50/20",
        "G16C20/30",
        "A61K36/00"
      ],
      "cpc_label": [
        "medical-diagnosis-computing",
        "chemoinformatics-QSAR",
        "plant-derived-medicinal"
      ],
      "domain": [
        "TCM",
        "Pharma",
        "BioMed"
      ],
      "field": [
        "toxicology",
        "drug-repurposing",
        "evaluation-methodology"
      ],
      "source": "Research/.../20260729_qibaisan-indication-expansion/step5_moa_disease_crosswalk.md",
      "year": "2026",
      "claim_type": "methodological",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "source",
          "title": "來源"
        },
        {
          "key": "purpose",
          "title": "目的"
        },
        {
          "key": "claim",
          "title": "核心主張(展開)"
        },
        {
          "key": "method",
          "title": "方法"
        },
        {
          "key": "findings",
          "title": "發現"
        },
        {
          "key": "inspiration",
          "title": "啟發"
        },
        {
          "key": "related",
          "title": "相關"
        }
      ],
      "outDeg": 3,
      "inDeg": 4
    },
    {
      "id": "P08_Phototoxicity_Formulation_Risk",
      "type": "point",
      "path": "PharmAI_KB/Knowledge_TCM/10-Points/P08_Phototoxicity_Formulation_Risk.md",
      "h1": "Phototoxicity as Formulation-Level Risk(光毒性作為配方層級風險)",
      "name": "Phototoxicity as Formulation-Level Risk",
      "description": "當支撐適應症的唯一有效價成分同時是風險來源時,風險與療效不可分離 —— 七白散皮膚適應症的唯一效價支柱 Xanthotoxin 就是光敏劑 methoxsalen,故 session 對其既有皮膚用途做出反推薦。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "phototoxicity",
        "safety",
        "formulation",
        "topical",
        "methoxsalen",
        "PUVA",
        "risk-benefit",
        "counter-recommendation"
      ],
      "asjc": [
        "1312",
        "2725",
        "2708",
        "3004"
      ],
      "asjc_label": [
        "Pharmacology",
        "Toxicology",
        "Dermatology",
        "Pharmacology-Medical"
      ],
      "cpc": [
        "A61K36/00",
        "G16H50/20",
        "A61K8/00"
      ],
      "cpc_label": [
        "plant-derived-medicinal",
        "medical-diagnosis-computing",
        "cosmetic-preparations"
      ],
      "domain": [
        "TCM",
        "Pharma",
        "BioMed"
      ],
      "field": [
        "toxicology",
        "dermatology",
        "formulation-science"
      ],
      "source": "Research/.../20260729_qibaisan-indication-expansion/step6_indication_landscape.md",
      "year": "2026",
      "claim_type": "empirical",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "source",
          "title": "來源"
        },
        {
          "key": "purpose",
          "title": "目的"
        },
        {
          "key": "claim",
          "title": "核心主張(展開)"
        },
        {
          "key": "method",
          "title": "方法"
        },
        {
          "key": "findings",
          "title": "發現"
        },
        {
          "key": "inspiration",
          "title": "啟發"
        },
        {
          "key": "related",
          "title": "相關"
        },
        {
          "key": "extra-1",
          "title": "⚠️ 本卡的證據層級:定性,非定量(2026-07-30 補註)"
        }
      ],
      "outDeg": 3,
      "inDeg": 7
    },
    {
      "id": "P09_AD_Alarmin_Axis",
      "type": "point",
      "path": "PharmAI_KB/Knowledge_TCM/10-Points/P09_AD_Alarmin_Axis.md",
      "h1": "AD Alarmin Axis(AD 警報素軸)",
      "name": "AD Alarmin Axis",
      "description": "異位性皮膚炎的核心致病軸 = 屏障破壞 → keratinocyte 警報素(TSLP/IL-25/IL-33)→ Th2(IL-4/IL-13/IL-31);此軸是 AD 特異的,構成判定藥材 MoA 治療意義的主要座標。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "atopic-dermatitis",
        "alarmin",
        "TSLP",
        "IL-33",
        "Th2",
        "keratinocyte",
        "barrier-dysfunction",
        "pathogenesis"
      ],
      "asjc": [
        "2403",
        "2736",
        "2708",
        "1313"
      ],
      "asjc_label": [
        "Immunology",
        "Immunology-Allergy",
        "Dermatology",
        "MolecularBiology"
      ],
      "cpc": [
        "G16H50/20",
        "G16B45/00"
      ],
      "cpc_label": [
        "medical-diagnosis-computing",
        "bioinformatics-visualisation"
      ],
      "domain": [
        "BioMed",
        "TCM"
      ],
      "field": [
        "immunodermatology",
        "immunology"
      ],
      "source": "Research/20260709_chinese_medicine_demo/TASK_A_summary_word_section1_reconstruction.md",
      "year": "2026",
      "claim_type": "empirical",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "source",
          "title": "來源"
        },
        {
          "key": "purpose",
          "title": "目的"
        },
        {
          "key": "claim",
          "title": "核心主張(展開)"
        },
        {
          "key": "method",
          "title": "方法"
        },
        {
          "key": "findings",
          "title": "發現"
        },
        {
          "key": "inspiration",
          "title": "啟發"
        },
        {
          "key": "related",
          "title": "相關"
        }
      ],
      "outDeg": 3,
      "inDeg": 6
    },
    {
      "id": "P10_STAT_Convergence_Hypothesis",
      "type": "point",
      "path": "PharmAI_KB/Knowledge_TCM/10-Points/P10_STAT_Convergence_Hypothesis.md",
      "h1": "STAT Convergence Hypothesis(STAT 家族收斂假說 / TSLP 雙重打擊)",
      "name": "STAT Convergence Hypothesis (TSLP Dual Strike)",
      "description": "白芷 Phellopterin 抑 STAT3 阻斷 TSLP 生產端、白朮 Atractylenolide III 下調 pSTAT6 阻斷 TSLP 反應端 —— 兩味藥打同一條 AD 核心軸的上下游,是逐項分列時看不見的橫向結構。",
      "status": "wip",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "STAT3",
        "STAT6",
        "TSLP",
        "hypothesis",
        "synergy",
        "polypharmacology",
        "atopic-dermatitis",
        "horizontal-integration"
      ],
      "asjc": [
        "1312",
        "2403",
        "2736",
        "3004"
      ],
      "asjc_label": [
        "Pharmacology",
        "Immunology",
        "Immunology-Allergy",
        "Pharmacology-Medical"
      ],
      "cpc": [
        "A61K36/00",
        "G16H50/20"
      ],
      "cpc_label": [
        "plant-derived-medicinal",
        "medical-diagnosis-computing"
      ],
      "domain": [
        "TCM",
        "Pharma",
        "BioMed"
      ],
      "field": [
        "ethnopharmacology",
        "immunodermatology"
      ],
      "source": "Research/20260709_chinese_medicine_demo/TASK_B_remaining4_moa_and_recall.md",
      "year": "2026",
      "claim_type": "hypothetical",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "source",
          "title": "來源"
        },
        {
          "key": "purpose",
          "title": "目的"
        },
        {
          "key": "claim",
          "title": "核心主張(展開)"
        },
        {
          "key": "method",
          "title": "方法"
        },
        {
          "key": "findings",
          "title": "發現"
        },
        {
          "key": "inspiration",
          "title": "啟發"
        },
        {
          "key": "related",
          "title": "相關"
        }
      ],
      "outDeg": 3,
      "inDeg": 4
    },
    {
      "id": "P11_Th2_Immune_Fingerprint",
      "type": "point",
      "path": "PharmAI_KB/Knowledge_TCM/10-Points/P11_Th2_Immune_Fingerprint.md",
      "h1": "Three-Disease Immune Fingerprint(三疾病免疫指紋)",
      "name": "Three-Disease Immune Fingerprint",
      "description": "AD / 乾癬 / 痤瘡的 cytokine 指紋清晰區隔(AD = 第2型/警報素、乾癬 = IL-23/17、痤瘡 = Th1+TLR),但此區隔只有橫向比對才浮現 —— 單一疾病 session 沒有對照組就看不見疾病特異性。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "immune-fingerprint",
        "cytokine",
        "atopic-dermatitis",
        "psoriasis",
        "acne",
        "disease-specificity",
        "comparative-analysis"
      ],
      "asjc": [
        "2403",
        "2736",
        "2708"
      ],
      "asjc_label": [
        "Immunology",
        "Immunology-Allergy",
        "Dermatology"
      ],
      "cpc": [
        "G16H50/20",
        "G16B45/00"
      ],
      "cpc_label": [
        "medical-diagnosis-computing",
        "bioinformatics-visualisation"
      ],
      "domain": [
        "BioMed",
        "TCM"
      ],
      "field": [
        "immunodermatology",
        "immunology"
      ],
      "source": "Research/20260709_chinese_medicine_demo/TASK_A_summary_word_section1_reconstruction.md",
      "year": "2026",
      "claim_type": "empirical",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "source",
          "title": "來源"
        },
        {
          "key": "purpose",
          "title": "目的"
        },
        {
          "key": "claim",
          "title": "核心主張(展開)"
        },
        {
          "key": "method",
          "title": "方法"
        },
        {
          "key": "findings",
          "title": "發現"
        },
        {
          "key": "inspiration",
          "title": "啟發"
        },
        {
          "key": "related",
          "title": "相關"
        }
      ],
      "outDeg": 3,
      "inDeg": 4
    },
    {
      "id": "P12_Mechanism_Axis_Clustering",
      "type": "point",
      "path": "PharmAI_KB/Knowledge_TCM/10-Points/P12_Mechanism_Axis_Clustering.md",
      "h1": "Mechanism-Axis Clustering(機制軸聚類)",
      "name": "Mechanism-Axis Clustering",
      "description": "按靶點家族把候選聚類成機制軸,取代疾病名列舉 —— 328 個疾病名壓縮成 97 條軸,使『N 個疾病其實是 1 條機制的 N 種臨床表現』變得可見。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "clustering",
        "mechanism-axis",
        "drug-repurposing",
        "methodology",
        "data-reduction",
        "target-family"
      ],
      "asjc": [
        "1312",
        "2611",
        "1706"
      ],
      "asjc_label": [
        "Pharmacology",
        "ModellingSimulation",
        "CS-Apps"
      ],
      "cpc": [
        "G16C20/30",
        "G16B45/00"
      ],
      "cpc_label": [
        "chemoinformatics-QSAR",
        "bioinformatics-visualisation"
      ],
      "domain": [
        "TCM",
        "Pharma"
      ],
      "field": [
        "drug-repurposing",
        "chemoinformatics"
      ],
      "source": "Research/.../20260729_qibaisan-indication-expansion/step5_moa_disease_crosswalk.md",
      "year": "2026",
      "claim_type": "methodological",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "source",
          "title": "來源"
        },
        {
          "key": "purpose",
          "title": "目的"
        },
        {
          "key": "claim",
          "title": "核心主張(展開)"
        },
        {
          "key": "method",
          "title": "方法"
        },
        {
          "key": "findings",
          "title": "發現"
        },
        {
          "key": "inspiration",
          "title": "啟發"
        },
        {
          "key": "related",
          "title": "相關"
        }
      ],
      "outDeg": 3,
      "inDeg": 7
    },
    {
      "id": "P13_Potency_Grading_E1_E4",
      "type": "point",
      "path": "PharmAI_KB/Knowledge_TCM/10-Points/P13_Potency_Grading_E1_E4.md",
      "h1": "Potency Grading E1–E4(效價分級)",
      "name": "Potency Grading E1–E4",
      "description": "以 ChEMBL pchembl 值把化合物-靶點活性分成 E1(≥6)/E2(5–6)/E3(<5)/E4(無效價)四級;實測 71% 的靶點落在 E4,天然物弱活性是常態而非例外。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "ChEMBL",
        "pchembl",
        "potency",
        "evidence-grading",
        "natural-products",
        "methodology",
        "IC50"
      ],
      "asjc": [
        "1312",
        "1605",
        "2611"
      ],
      "asjc_label": [
        "Pharmacology",
        "Organic-Chemistry",
        "ModellingSimulation"
      ],
      "cpc": [
        "G16C20/30",
        "G16C20/70"
      ],
      "cpc_label": [
        "chemoinformatics-QSAR",
        "ML-in-chemistry"
      ],
      "domain": [
        "TCM",
        "Pharma"
      ],
      "field": [
        "chemoinformatics",
        "pharmacology"
      ],
      "source": "Research/.../20260729_qibaisan-indication-expansion/step2_target_space.md",
      "year": "2026",
      "claim_type": "methodological",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "source",
          "title": "來源"
        },
        {
          "key": "purpose",
          "title": "目的"
        },
        {
          "key": "claim",
          "title": "核心主張(展開)"
        },
        {
          "key": "method",
          "title": "方法"
        },
        {
          "key": "findings",
          "title": "發現"
        },
        {
          "key": "inspiration",
          "title": "啟發"
        },
        {
          "key": "related",
          "title": "相關"
        }
      ],
      "outDeg": 3,
      "inDeg": 6
    },
    {
      "id": "P14_Phenotypic_Literature_Rescue",
      "type": "point",
      "path": "PharmAI_KB/Knowledge_TCM/10-Points/P14_Phenotypic_Literature_Rescue.md",
      "h1": "Phenotypic Literature Rescue(表現型文獻救回)",
      "name": "Phenotypic Literature Rescue",
      "description": "ChEMBL 零靶點紀錄不等於無藥理潛能 —— 文獻路徑救回了 Coelonin、Pachymic acid 等表現型證據紮實的化合物,其中 Pachymic acid 抑 LTB4 與 Quercetin 抑 ALOX5 的機制接通只有文獻路徑能建立。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "phenotypic-screening",
        "ChEMBL",
        "coverage-gap",
        "natural-products",
        "literature-mining",
        "complementary-methods"
      ],
      "asjc": [
        "1312",
        "1605",
        "3004"
      ],
      "asjc_label": [
        "Pharmacology",
        "Organic-Chemistry",
        "Pharmacology-Medical"
      ],
      "cpc": [
        "A61K36/00",
        "G16C20/30"
      ],
      "cpc_label": [
        "plant-derived-medicinal",
        "chemoinformatics-QSAR"
      ],
      "domain": [
        "TCM",
        "Pharma"
      ],
      "field": [
        "ethnopharmacology",
        "chemoinformatics"
      ],
      "source": "Research/.../20260729_qibaisan-indication-expansion/step5_moa_disease_crosswalk.md",
      "year": "2026",
      "claim_type": "methodological",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "source",
          "title": "來源"
        },
        {
          "key": "purpose",
          "title": "目的"
        },
        {
          "key": "claim",
          "title": "核心主張(展開)"
        },
        {
          "key": "method",
          "title": "方法"
        },
        {
          "key": "findings",
          "title": "發現"
        },
        {
          "key": "inspiration",
          "title": "啟發"
        },
        {
          "key": "related",
          "title": "相關"
        }
      ],
      "outDeg": 1,
      "inDeg": 4
    },
    {
      "id": "P15_Strict_vs_Lenient_Recall",
      "type": "point",
      "path": "PharmAI_KB/Knowledge_TCM/10-Points/P15_Strict_vs_Lenient_Recall.md",
      "h1": "Strict vs Lenient Recall(嚴格 / 寬鬆 recall)",
      "name": "Strict vs Lenient Recall",
      "description": "以人工文件為 GT 做雙盲重建,須同時報嚴格 recall(僅完整命中)與寬鬆 recall(含部分命中),並說明差距來源 —— 63% vs 95% 的落差全部來自『沒讀全文所以確認不了』,不是機制軸漏失。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "recall",
        "benchmark",
        "ground-truth",
        "evaluation-reform",
        "honest-disclosure",
        "validation",
        "contamination"
      ],
      "asjc": [
        "1312",
        "1706",
        "2611"
      ],
      "asjc_label": [
        "Pharmacology",
        "CS-Apps",
        "ModellingSimulation"
      ],
      "cpc": [
        "G16H50/20",
        "G16C20/70"
      ],
      "cpc_label": [
        "medical-diagnosis-computing",
        "ML-in-chemistry"
      ],
      "domain": [
        "TCM",
        "Pharma"
      ],
      "field": [
        "evaluation-methodology",
        "evidence-synthesis"
      ],
      "source": "Output/永立榮簡報/matiral/七白散 × AD 完整 Demo:B1 致病機轉 → B2 藥材 MoA → B3 交叉定位.md",
      "year": "2026",
      "claim_type": "methodological",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "source",
          "title": "來源"
        },
        {
          "key": "purpose",
          "title": "目的"
        },
        {
          "key": "claim",
          "title": "核心主張(展開)"
        },
        {
          "key": "method",
          "title": "方法"
        },
        {
          "key": "findings",
          "title": "發現"
        },
        {
          "key": "inspiration",
          "title": "啟發"
        },
        {
          "key": "related",
          "title": "相關"
        }
      ],
      "outDeg": 1,
      "inDeg": 4
    },
    {
      "id": "A01_GT_Reconstruction_to_Benchmark_Audit",
      "type": "line",
      "path": "PharmAI_KB/Knowledge_TCM/20-Lines/A01_GT_Reconstruction_to_Benchmark_Audit.md",
      "h1": "Analogy: GT 雙盲重建 ≅ Benchmark Contamination 審計",
      "name": "Analogy: GT Blind Reconstruction ≅ Benchmark Contamination Audit",
      "description": "『如何證明系統不是在事後對答案』在中醫藥 GT 重建、LLM benchmark contamination、SBDD test-set leakage 三個領域結構同構;三者都靠『獨立命中原始來源』作為排除污染的證據,也都面臨嚴格/寬鬆指標之爭。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "benchmark-reform",
        "contamination",
        "ground-truth",
        "cross-domain-analogy",
        "latticework",
        "evaluation-reform",
        "leakage",
        "methodology-transfer"
      ],
      "asjc": [
        "1312",
        "1702",
        "1706",
        "2611"
      ],
      "asjc_label": [
        "Pharmacology",
        "AI",
        "CS-Apps",
        "ModellingSimulation"
      ],
      "cpc": [
        "G16H50/20",
        "G16C20/70"
      ],
      "cpc_label": [
        "medical-diagnosis-computing",
        "ML-in-chemistry"
      ],
      "domain": [
        "TCM",
        "AI",
        "Pharma"
      ],
      "field": [
        "evaluation-methodology",
        "evidence-synthesis"
      ],
      "source": "",
      "year": "",
      "claim_type": "",
      "relation_type": "analogy",
      "endpoints": [
        "P15_Strict_vs_Lenient_Recall",
        "P01_Compound_Level_PICO_Anchoring"
      ],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "sec-1",
          "title": "Source 域:LLM / SBDD 的 Benchmark 污染審計(2023–2025)"
        },
        {
          "key": "sec-2",
          "title": "Target 域:中醫藥 GT 雙盲重建(本 KB,2026)"
        },
        {
          "key": "sec-3",
          "title": "逐項對應"
        },
        {
          "key": "sec-4",
          "title": "這個類比帶來什麼(可移植的方法論)"
        },
        {
          "key": "sec-5",
          "title": "反向啟發(本域可以回饋給 source 域的)"
        },
        {
          "key": "sec-6",
          "title": "跨樹狀態"
        },
        {
          "key": "sec-7",
          "title": "相關"
        }
      ],
      "outDeg": 4,
      "inDeg": 2
    },
    {
      "id": "A02_Aggregation_Artifact_to_Simpsons_Paradox",
      "type": "line",
      "path": "PharmAI_KB/Knowledge_TCM/20-Lines/A02_Aggregation_Artifact_to_Simpsons_Paradox.md",
      "h1": "Analogy: 聚合假象 ≅ Simpson's Paradox / 生態謬誤",
      "name": "Analogy: Aggregation Artifact ≅ Simpson's Paradox / Ecological Fallacy",
      "description": "『聚合層級的關聯在拆解到個體層級後消失或反轉』是統計學的經典結構,在藥理歸因、流行病學生態謬誤、機器學習 majority-class baseline 三處重現;共同解法都是把歸因單位下推到最小可判定粒度。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "Simpsons-paradox",
        "ecological-fallacy",
        "aggregation",
        "attribution",
        "cross-domain-analogy",
        "latticework",
        "statistics",
        "baseline"
      ],
      "asjc": [
        "1312",
        "2611",
        "1706",
        "2613"
      ],
      "asjc_label": [
        "Pharmacology",
        "ModellingSimulation",
        "CS-Apps",
        "Statistics-Probability"
      ],
      "cpc": [
        "G16C20/30",
        "G16H50/20"
      ],
      "cpc_label": [
        "chemoinformatics-QSAR",
        "medical-diagnosis-computing"
      ],
      "domain": [
        "TCM",
        "Pharma",
        "AI"
      ],
      "field": [
        "chemoinformatics",
        "statistics",
        "evaluation-methodology"
      ],
      "source": "",
      "year": "",
      "claim_type": "",
      "relation_type": "analogy",
      "endpoints": [
        "P02_Aggregation_Artifact",
        "P03_Ubiquitous_Polyphenol_Bias",
        "P05_Triple_Attribution"
      ],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "sec-1",
          "title": "三個域的同構實例"
        },
        {
          "key": "sec-2",
          "title": "逐項對應"
        },
        {
          "key": "sec-3",
          "title": "第四個實例:機器學習的 majority-class baseline"
        },
        {
          "key": "sec-4",
          "title": "這個類比帶來什麼"
        },
        {
          "key": "sec-5",
          "title": "這個類比的邊界(不宜過度延伸)"
        },
        {
          "key": "sec-6",
          "title": "相關"
        }
      ],
      "outDeg": 6,
      "inDeg": 3
    },
    {
      "id": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "type": "line",
      "path": "PharmAI_KB/Knowledge_TCM/20-Lines/D01_Disease_Aggregation_vs_Triple_Attribution.md",
      "h1": "Debate: 疾病層級聚合 vs 三元組歸因",
      "name": "Debate: Disease-Level Aggregation vs Triple Attribution",
      "description": "反向適應症定位的歸因單位之爭:以『疾病』聚合(化合物池取 union)使跨藥材協同成為結構性保證,以『(化合物,靶點,疾病)三元組』歸因則還原真實驅動者。M25 執行後領域內部實質收斂 —— 且收斂過程是系統否證自己前一步核心指標。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "attribution",
        "aggregation",
        "drug-repurposing",
        "methodology",
        "falsification",
        "synergy",
        "evaluation-reform"
      ],
      "asjc": [
        "1312",
        "2611",
        "1706",
        "3004"
      ],
      "asjc_label": [
        "Pharmacology",
        "ModellingSimulation",
        "CS-Apps",
        "Pharmacology-Medical"
      ],
      "cpc": [
        "G16C20/30",
        "G16H50/20"
      ],
      "cpc_label": [
        "chemoinformatics-QSAR",
        "medical-diagnosis-computing"
      ],
      "domain": [
        "TCM",
        "Pharma"
      ],
      "field": [
        "drug-repurposing",
        "chemoinformatics"
      ],
      "source": "",
      "year": "",
      "claim_type": "",
      "relation_type": "debate",
      "endpoints": [
        "P02_Aggregation_Artifact",
        "P05_Triple_Attribution",
        "P12_Mechanism_Axis_Clustering"
      ],
      "debate_status": "converged",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "sec-1",
          "title": "雙方立場"
        },
        {
          "key": "sec-2",
          "title": "決定性證據(M25 執行結果)"
        },
        {
          "key": "sec-3",
          "title": "聚合派的最佳反駁,以及它為何失敗"
        },
        {
          "key": "sec-4",
          "title": "收斂後的共識"
        },
        {
          "key": "sec-5",
          "title": "這場爭論的特殊地位"
        },
        {
          "key": "sec-6",
          "title": "相關"
        }
      ],
      "outDeg": 9,
      "inDeg": 6
    },
    {
      "id": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "type": "line",
      "path": "PharmAI_KB/Knowledge_TCM/20-Lines/D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity.md",
      "h1": "Debate: 跨疾病廣度 vs 機制特異性",
      "name": "Debate: Cross-Disease Breadth vs Mechanistic Specificity",
      "description": "候選排序的核心張力:涵蓋疾病數多的機制軸看似最有價值,實際上廣度多來自植物普遍成分與已成藥靶點,故廣度與價值反向。本領域尚未收斂 —— 因為『廣譜抗發炎』在中醫藥語境有其正當性,不能一概否定。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "specificity",
        "breadth",
        "drug-repurposing",
        "polypharmacology",
        "polyphenol",
        "prioritization",
        "evaluation-reform"
      ],
      "asjc": [
        "1312",
        "3004",
        "1605",
        "2725"
      ],
      "asjc_label": [
        "Pharmacology",
        "Pharmacology-Medical",
        "Organic-Chemistry",
        "Toxicology"
      ],
      "cpc": [
        "G16C20/30",
        "A61K36/00",
        "G16H50/20"
      ],
      "cpc_label": [
        "chemoinformatics-QSAR",
        "plant-derived-medicinal",
        "medical-diagnosis-computing"
      ],
      "domain": [
        "TCM",
        "Pharma"
      ],
      "field": [
        "drug-repurposing",
        "ethnopharmacology"
      ],
      "source": "",
      "year": "",
      "claim_type": "",
      "relation_type": "debate",
      "endpoints": [
        "P03_Ubiquitous_Polyphenol_Bias",
        "P06_Known_Pharmacology_Downgrade",
        "P12_Mechanism_Axis_Clustering",
        "P13_Potency_Grading_E1_E4"
      ],
      "debate_status": "resolved",
      "resolution": "dual-track",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "sec-1",
          "title": "雙方立場"
        },
        {
          "key": "sec-2",
          "title": "決定性對照(七白散實測)"
        },
        {
          "key": "sec-3",
          "title": "曾經的三個僵局"
        },
        {
          "key": "sec-4",
          "title": "收斂決議(2026-07-30)"
        },
        {
          "key": "sec-5",
          "title": "相關"
        },
        {
          "key": "sec-6",
          "title": "決議的殘留風險(誠實揭露)"
        }
      ],
      "outDeg": 10,
      "inDeg": 6
    },
    {
      "id": "E01_TCM_MoA_Retrieval_Lineage",
      "type": "line",
      "path": "PharmAI_KB/Knowledge_TCM/20-Lines/E01_TCM_MoA_Retrieval_Lineage.md",
      "h1": "Lineage: 中醫藥 MoA 方法論演化(2026-07)",
      "name": "Lineage: TCM MoA Methodology Evolution (2026-07)",
      "description": "本 KB 方法論的四階段演化譜系:藥材名檢索失敗 → 化合物層級 PICO 錨定(白芷 POC)→ 致病軸背書(A 必先於 B)→ 三元組歸因與毒理反轉(M25-M28);每一步都由前一步的具體失敗驅動,四次修訂全部是收緊。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "methodology-evolution",
        "lineage",
        "falsification",
        "checkpoint",
        "self-correction",
        "evaluation-reform"
      ],
      "asjc": [
        "1312",
        "3004",
        "1706",
        "2611"
      ],
      "asjc_label": [
        "Pharmacology",
        "Pharmacology-Medical",
        "CS-Apps",
        "ModellingSimulation"
      ],
      "cpc": [
        "A61K36/00",
        "G16C20/30",
        "G16H50/20"
      ],
      "cpc_label": [
        "plant-derived-medicinal",
        "chemoinformatics-QSAR",
        "medical-diagnosis-computing"
      ],
      "domain": [
        "TCM",
        "Pharma"
      ],
      "field": [
        "ethnopharmacology",
        "evaluation-methodology"
      ],
      "source": "",
      "year": "",
      "claim_type": "",
      "relation_type": "evolution",
      "endpoints": [
        "P01_Compound_Level_PICO_Anchoring",
        "P04_Pathogenic_Axis_Endorsement",
        "P02_Aggregation_Artifact",
        "P07_Toxicity_Not_Indication",
        "P08_Phototoxicity_Formulation_Risk"
      ],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "sec-1",
          "title": "譜系時間線"
        },
        {
          "key": "sec-2",
          "title": "逐階段:前一步的限制 → 此步的改良"
        },
        {
          "key": "sec-3",
          "title": "貫穿全譜系的三個模式"
        },
        {
          "key": "sec-4",
          "title": "下一階段的可預期方向"
        },
        {
          "key": "sec-5",
          "title": "相關"
        }
      ],
      "outDeg": 13,
      "inDeg": 8
    },
    {
      "id": "F01_Disease_Pathogenesis",
      "type": "plane",
      "path": "PharmAI_KB/Knowledge_TCM/30-Planes/F01_Disease_Pathogenesis.md",
      "h1": "Plane F01: 疾病致病機轉重建",
      "name": "Plane F01: Disease Pathogenesis Reconstruction",
      "description": "重建慢性發炎性皮膚病(AD / 乾癬 / 痤瘡)的『細胞型別 × 誘發因子 × cytokine』致病軸清單,每條 claim 附 PMID。本面的產物是整個系統的背書基準線 —— 沒有它,所有 MoA 都只是藥理描述。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "pathogenesis",
        "atopic-dermatitis",
        "psoriasis",
        "acne",
        "cytokine",
        "alarmin",
        "Th2",
        "immune-fingerprint"
      ],
      "asjc": [
        "2403",
        "2736",
        "2708",
        "1313"
      ],
      "asjc_label": [
        "Immunology",
        "Immunology-Allergy",
        "Dermatology",
        "MolecularBiology"
      ],
      "cpc": [
        "G16H50/20",
        "G16B45/00"
      ],
      "cpc_label": [
        "medical-diagnosis-computing",
        "bioinformatics-visualisation"
      ],
      "domain": [
        "TCM",
        "BioMed"
      ],
      "field": [
        "immunodermatology",
        "immunology"
      ],
      "source": "",
      "year": "",
      "claim_type": "",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "q1",
          "title": "Q1. 解決什麼問題?"
        },
        {
          "key": "q2",
          "title": "Q2. 核心概念有哪些?"
        },
        {
          "key": "q3",
          "title": "Q3. 概念之間的關係"
        },
        {
          "key": "q4",
          "title": "Q4. 常用方法"
        },
        {
          "key": "q5",
          "title": "Q5. 常見錯誤 ⭐"
        }
      ],
      "memberPoints": [
        "P04_Pathogenic_Axis_Endorsement",
        "P09_AD_Alarmin_Axis",
        "P11_Th2_Immune_Fingerprint"
      ],
      "adjacentPlanes": [
        "F04_Crosswalk_Hypothesis",
        "F05_Evidence_Grading"
      ],
      "outDeg": 6,
      "inDeg": 4
    },
    {
      "id": "F02_Herb_MoA_Resolution",
      "type": "plane",
      "path": "PharmAI_KB/Knowledge_TCM/30-Planes/F02_Herb_MoA_Resolution.md",
      "h1": "Plane F02: 藥材 MoA 解析",
      "name": "Plane F02: Herb MoA Resolution",
      "description": "把『某味藥有效』轉成『某化合物打某靶點,附 PMID 與效價』。核心約束是 PICO 必須錨定在化合物層級而非藥材層級 —— 藥材名只召回藥典綜述,化合物名才召回分子機制論文。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "herbal-medicine",
        "mechanism-of-action",
        "phytochemistry",
        "target-deconvolution",
        "PICO",
        "literature-retrieval",
        "ChEMBL"
      ],
      "asjc": [
        "1312",
        "3004",
        "1605",
        "1313"
      ],
      "asjc_label": [
        "Pharmacology",
        "Pharmacology-Medical",
        "Organic-Chemistry",
        "MolecularBiology"
      ],
      "cpc": [
        "A61K36/00",
        "G16C20/30",
        "G16C20/70"
      ],
      "cpc_label": [
        "plant-derived-medicinal",
        "chemoinformatics-QSAR",
        "ML-in-chemistry"
      ],
      "domain": [
        "TCM",
        "Pharma",
        "BioMed"
      ],
      "field": [
        "ethnopharmacology",
        "chemoinformatics",
        "pharmacology"
      ],
      "source": "",
      "year": "",
      "claim_type": "",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "q1",
          "title": "Q1. 解決什麼問題?"
        },
        {
          "key": "q2",
          "title": "Q2. 核心概念有哪些?"
        },
        {
          "key": "q3",
          "title": "Q3. 概念之間的關係"
        },
        {
          "key": "q4",
          "title": "Q4. 常用方法"
        },
        {
          "key": "q5",
          "title": "Q5. 常見錯誤 ⭐"
        }
      ],
      "memberPoints": [
        "P01_Compound_Level_PICO_Anchoring",
        "P13_Potency_Grading_E1_E4",
        "P14_Phenotypic_Literature_Rescue"
      ],
      "adjacentPlanes": [
        "F03_Reverse_Indication_Mapping",
        "F04_Crosswalk_Hypothesis",
        "F05_Evidence_Grading"
      ],
      "outDeg": 7,
      "inDeg": 6
    },
    {
      "id": "F03_Reverse_Indication_Mapping",
      "type": "plane",
      "path": "PharmAI_KB/Knowledge_TCM/30-Planes/F03_Reverse_Indication_Mapping.md",
      "h1": "Plane F03: 反向適應症定位",
      "name": "Plane F03: Reverse Indication Mapping",
      "description": "從方劑的化合物-靶點集合反向定位新適應症。核心紀律是歸因單位必須是 (化合物, 靶點, 疾病) 三元組而非疾病層級聚合 —— 後者使『跨藥材協同』成為結構性保證而非發現。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "drug-repurposing",
        "indication-expansion",
        "target-deconvolution",
        "ChEMBL",
        "attribution",
        "mechanism-axis",
        "polypharmacology"
      ],
      "asjc": [
        "1312",
        "3004",
        "2611",
        "1706"
      ],
      "asjc_label": [
        "Pharmacology",
        "Pharmacology-Medical",
        "ModellingSimulation",
        "CS-Apps"
      ],
      "cpc": [
        "G16C20/30",
        "G16H50/20",
        "G16B45/00"
      ],
      "cpc_label": [
        "chemoinformatics-QSAR",
        "medical-diagnosis-computing",
        "bioinformatics-visualisation"
      ],
      "domain": [
        "TCM",
        "Pharma",
        "BioMed"
      ],
      "field": [
        "drug-repurposing",
        "chemoinformatics",
        "pharmacology"
      ],
      "source": "",
      "year": "",
      "claim_type": "",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "q1",
          "title": "Q1. 解決什麼問題?"
        },
        {
          "key": "q2",
          "title": "Q2. 核心概念有哪些?"
        },
        {
          "key": "q3",
          "title": "Q3. 概念之間的關係"
        },
        {
          "key": "q4",
          "title": "Q4. 常用方法"
        },
        {
          "key": "q5",
          "title": "Q5. 常見錯誤 ⭐⭐"
        }
      ],
      "memberPoints": [
        "P02_Aggregation_Artifact",
        "P03_Ubiquitous_Polyphenol_Bias",
        "P05_Triple_Attribution",
        "P06_Known_Pharmacology_Downgrade",
        "P07_Toxicity_Not_Indication",
        "P08_Phototoxicity_Formulation_Risk",
        "P12_Mechanism_Axis_Clustering",
        "P13_Potency_Grading_E1_E4",
        "P14_Phenotypic_Literature_Rescue"
      ],
      "adjacentPlanes": [
        "F02_Herb_MoA_Resolution",
        "F04_Crosswalk_Hypothesis",
        "F05_Evidence_Grading"
      ],
      "outDeg": 16,
      "inDeg": 9
    },
    {
      "id": "F04_Crosswalk_Hypothesis",
      "type": "plane",
      "path": "PharmAI_KB/Knowledge_TCM/30-Planes/F04_Crosswalk_Hypothesis.md",
      "h1": "Plane F04: 交叉定位與假說生成",
      "name": "Plane F04: Crosswalk & Hypothesis Generation",
      "description": "用致病軸為每條 MoA 背書,讓它從『藥理描述』升級為『有標靶邏輯的治療假說』;並在跨藥材之間尋找同軸上下游結構。本面的產物是逐項分列式整理看不見的橫向結構。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "hypothesis-generation",
        "crosswalk",
        "TSLP",
        "STAT",
        "polypharmacology",
        "synergy",
        "atopic-dermatitis",
        "therapeutic-hypothesis"
      ],
      "asjc": [
        "1312",
        "3004",
        "2403",
        "2736"
      ],
      "asjc_label": [
        "Pharmacology",
        "Pharmacology-Medical",
        "Immunology",
        "Immunology-Allergy"
      ],
      "cpc": [
        "G16H50/20",
        "A61K36/00",
        "G16C20/30"
      ],
      "cpc_label": [
        "medical-diagnosis-computing",
        "plant-derived-medicinal",
        "chemoinformatics-QSAR"
      ],
      "domain": [
        "TCM",
        "Pharma",
        "BioMed"
      ],
      "field": [
        "ethnopharmacology",
        "immunodermatology",
        "pharmacology"
      ],
      "source": "",
      "year": "",
      "claim_type": "",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "q1",
          "title": "Q1. 解決什麼問題?"
        },
        {
          "key": "q2",
          "title": "Q2. 核心概念有哪些?"
        },
        {
          "key": "q3",
          "title": "Q3. 概念之間的關係"
        },
        {
          "key": "q4",
          "title": "Q4. 常用方法"
        },
        {
          "key": "q5",
          "title": "Q5. 常見錯誤 ⭐"
        }
      ],
      "memberPoints": [
        "P04_Pathogenic_Axis_Endorsement",
        "P09_AD_Alarmin_Axis",
        "P10_STAT_Convergence_Hypothesis",
        "P11_Th2_Immune_Fingerprint"
      ],
      "adjacentPlanes": [
        "F01_Disease_Pathogenesis",
        "F02_Herb_MoA_Resolution",
        "F03_Reverse_Indication_Mapping",
        "F05_Evidence_Grading"
      ],
      "outDeg": 10,
      "inDeg": 7
    },
    {
      "id": "F05_Evidence_Grading",
      "type": "plane",
      "path": "PharmAI_KB/Knowledge_TCM/30-Planes/F05_Evidence_Grading.md",
      "h1": "Plane F05: 證據分級與誠實揭露",
      "name": "Plane F05: Evidence Grading & Honest Disclosure",
      "description": "為每個宣稱標上信心邊界並對上游產物行使否決權。核心區分是『嚴格 vs 寬鬆 recall』與『搜尋覆蓋缺口 vs 方法失敗』—— 兩者混淆會系統性地高估或低估系統能力。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "evidence-grading",
        "benchmark",
        "recall",
        "ground-truth",
        "reproducibility",
        "honest-disclosure",
        "validation",
        "evaluation-reform"
      ],
      "asjc": [
        "1312",
        "2611",
        "1706",
        "3004"
      ],
      "asjc_label": [
        "Pharmacology",
        "ModellingSimulation",
        "CS-Apps",
        "Pharmacology-Medical"
      ],
      "cpc": [
        "G16H50/20",
        "G16C20/70"
      ],
      "cpc_label": [
        "medical-diagnosis-computing",
        "ML-in-chemistry"
      ],
      "domain": [
        "TCM",
        "Pharma",
        "BioMed"
      ],
      "field": [
        "evaluation-methodology",
        "evidence-synthesis"
      ],
      "source": "",
      "year": "",
      "claim_type": "",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "",
      "modules": [],
      "feedbackLoops": [],
      "sectionKeys": [
        {
          "key": "q1",
          "title": "Q1. 解決什麼問題?"
        },
        {
          "key": "q2",
          "title": "Q2. 核心概念有哪些?"
        },
        {
          "key": "q3",
          "title": "Q3. 概念之間的關係"
        },
        {
          "key": "q4",
          "title": "Q4. 常用方法"
        },
        {
          "key": "q5",
          "title": "Q5. 常見錯誤 ⭐"
        }
      ],
      "memberPoints": [
        "P03_Ubiquitous_Polyphenol_Bias",
        "P06_Known_Pharmacology_Downgrade",
        "P07_Toxicity_Not_Indication",
        "P08_Phototoxicity_Formulation_Risk",
        "P13_Potency_Grading_E1_E4",
        "P15_Strict_vs_Lenient_Recall"
      ],
      "adjacentPlanes": [
        "F01_Disease_Pathogenesis",
        "F02_Herb_MoA_Resolution",
        "F03_Reverse_Indication_Mapping",
        "F04_Crosswalk_Hypothesis"
      ],
      "outDeg": 14,
      "inDeg": 10
    },
    {
      "id": "B01_TCM_MoA_System",
      "type": "body",
      "path": "PharmAI_KB/Knowledge_TCM/40-Body/B01_TCM_MoA_System.md",
      "h1": "Body B01: 中醫藥 MoA 反向定位系統(客觀重建)",
      "name": "TCM MoA Reverse-Indication System",
      "description": "把傳統方劑從『經驗性複方』轉成帶分子機轉背書、可標靶、可辯護的治療假說集合。以疾病致病軸為背書基準線,以化合物層級解析為正向鏈,以三元組歸因為反向鏈,以證據分級橫貫全系統。",
      "status": "stable",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "TCM",
        "herbal-medicine",
        "mechanism-of-action",
        "drug-repurposing",
        "target-deconvolution",
        "atopic-dermatitis",
        "evidence-grading",
        "polypharmacology"
      ],
      "asjc": [
        "1312",
        "3004",
        "2403",
        "2736",
        "1313"
      ],
      "asjc_label": [
        "Pharmacology",
        "Pharmacology-Medical",
        "Immunology",
        "Immunology-Allergy",
        "MolecularBiology"
      ],
      "cpc": [
        "G16H50/20",
        "G16C20/30",
        "A61K36/00",
        "G16B45/00"
      ],
      "cpc_label": [
        "medical-diagnosis-computing",
        "chemoinformatics-QSAR",
        "plant-derived-medicinal",
        "bioinformatics-visualisation"
      ],
      "domain": [
        "TCM",
        "Pharma",
        "BioMed"
      ],
      "field": [
        "ethnopharmacology",
        "immunodermatology",
        "chemoinformatics",
        "drug-repurposing"
      ],
      "source": "",
      "year": "",
      "claim_type": "",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "descriptive",
      "modules": [
        "F01_Disease_Pathogenesis",
        "F02_Herb_MoA_Resolution",
        "F03_Reverse_Indication_Mapping",
        "F04_Crosswalk_Hypothesis",
        "F05_Evidence_Grading"
      ],
      "feedbackLoops": [
        "否證回饋(已實際發生一次):F03 執行 → 發現聚合假象 → 歸因單位由『疾病』改為『(化合物,靶點,疾病)三元組』(M25)→ 重跑 → 推翻 Step 4 的跨藥材協同結論",
        "背書回饋:F04 發現某 MoA 打在尚未建軸的疾病上 → 觸發新的 F01 session → 補齊該疾病致病軸 → 該 MoA 才可能升格為治療假說",
        "覆蓋缺口回饋:F05 判定唯一真漏失來自未抓到的單篇論文 → 補一條 query 修補 F02 → 不改方法(區分『覆蓋缺口』與『方法失敗』是本循環的核心)",
        "降級回饋:F05 的已知藥理降級準則(CA 軸 = 乙醯唑胺已知適應症)→ 反推 F03 應在候選階段就查該靶點是否已有上市藥 → 改變 F03 的過濾順序",
        "深度回饋:F05 標記 63% 嚴格 recall 為『摘要層下限』→ 補全文 → 重新評估所有 ⚠️ 條目 → 預期升至 80%+",
        "劑型回饋:F03 產出系統性適應症(抗凝)但方劑為外用 → 劑型可及性過濾否決該候選 → 反推 F03 應把給藥途徑列為前置約束而非後置檢查"
      ],
      "sectionKeys": [
        {
          "key": "q1",
          "title": "Q1. 核心目標"
        },
        {
          "key": "q2",
          "title": "Q2. 主要模組(面)"
        },
        {
          "key": "q3",
          "title": "Q3. 模組順序(前置 vs 後置)"
        },
        {
          "key": "q4",
          "title": "Q4. 各模組 I/O"
        },
        {
          "key": "q5",
          "title": "Q5. 模組間影響"
        },
        {
          "key": "q6",
          "title": "Q6. 回饋循環"
        },
        {
          "key": "q7",
          "title": "Q7. 解決真實問題"
        },
        {
          "key": "extra-1",
          "title": "執行狀態與下一步"
        }
      ],
      "outDeg": 26,
      "inDeg": 21
    },
    {
      "id": "B99_TCM_Research_Roadmap",
      "type": "body",
      "path": "PharmAI_KB/Knowledge_TCM/40-Body/B99_TCM_Research_Roadmap.md",
      "h1": "Body B99: 研究 Roadmap —— 定量暴露層(主觀計畫)",
      "name": "TCM Research Roadmap — Quantitative Exposure Layer",
      "description": "個人研究 roadmap(prescriptive):押注在『定量暴露層』—— 從『成分具風險』到『配方具風險』之間缺的定量橋樑(含量 × 滲透 × 曝曬情境)。這是 B01 三個缺口中唯一不需 wet lab 資源即可啟動、且能同時解鎖 T 軌與 B 軌的一個。",
      "status": "wip",
      "created": "2026-07-30",
      "updated": "2026-07-30",
      "tags": [
        "roadmap",
        "quantitative-exposure",
        "phototoxicity",
        "formulation",
        "safety",
        "dermal-absorption",
        "risk-assessment",
        "prescriptive"
      ],
      "asjc": [
        "1312",
        "2725",
        "2708",
        "3004"
      ],
      "asjc_label": [
        "Pharmacology",
        "Toxicology",
        "Dermatology",
        "Pharmacology-Medical"
      ],
      "cpc": [
        "A61K36/00",
        "A61K8/00",
        "G16H50/20",
        "G16C20/30"
      ],
      "cpc_label": [
        "plant-derived-medicinal",
        "cosmetic-preparations",
        "medical-diagnosis-computing",
        "chemoinformatics-QSAR"
      ],
      "domain": [
        "TCM",
        "Pharma",
        "BioMed"
      ],
      "field": [
        "toxicology",
        "formulation-science",
        "risk-assessment"
      ],
      "source": "",
      "year": "",
      "claim_type": "",
      "relation_type": "",
      "endpoints": [],
      "debate_status": "",
      "resolution": "",
      "body_role": "prescriptive",
      "modules": [
        "F02_Herb_MoA_Resolution",
        "F03_Reverse_Indication_Mapping",
        "F05_Evidence_Grading"
      ],
      "feedbackLoops": [
        "定量 → 分軌:Xanthotoxin/Bergapten 實測含量 → 決定該配方能否走 B 軌(日常外用),或僅限 T 軌短療程",
        "暴露 → 否決強度:目前 P08 的反推薦基於『成分是光敏劑』(定性);定量後可能升級為『定量超標』或降級為『含量遠低於閾值』",
        "定量方法 → 回流 F05:暴露評估成為證據分級的第五條件(現行四條件僅到安全性旗標,不到劑量)"
      ],
      "sectionKeys": [
        {
          "key": "q1",
          "title": "1. 為什麼是這個缺口"
        },
        {
          "key": "q2",
          "title": "2. 這個缺口在系統中的位置"
        },
        {
          "key": "q3",
          "title": "3. 三階段路徑"
        },
        {
          "key": "q4",
          "title": "4. 成功與失敗的判準(預先聲明)"
        },
        {
          "key": "q5",
          "title": "5. 與 B01 的關係"
        },
        {
          "key": "q6",
          "title": "6. 明確不做的事(範圍邊界)"
        },
        {
          "key": "q7",
          "title": "7. 啟動前的未決事項"
        }
      ],
      "outDeg": 7,
      "inDeg": 4
    }
  ],
  "edges": [
    {
      "rel": "causal",
      "from": "P01_Compound_Level_PICO_Anchoring",
      "to": "P15_Strict_vs_Lenient_Recall",
      "dir": "->",
      "fields": [
        "causes",
        "caused_by"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F02_Herb_MoA_Resolution",
      "to": "P01_Compound_Level_PICO_Anchoring",
      "dir": "->",
      "fields": [
        "parent",
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "causal",
      "from": "P02_Aggregation_Artifact",
      "to": "P05_Triple_Attribution",
      "dir": "->",
      "fields": [
        "causes",
        "caused_by"
      ],
      "sym": true
    },
    {
      "rel": "causal",
      "from": "P02_Aggregation_Artifact",
      "to": "P03_Ubiquitous_Polyphenol_Bias",
      "dir": "->",
      "fields": [
        "causes",
        "caused_by"
      ],
      "sym": true
    },
    {
      "rel": "causal",
      "from": "P02_Aggregation_Artifact",
      "to": "P12_Mechanism_Axis_Clustering",
      "dir": "->",
      "fields": [
        "causes",
        "caused_by"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F03_Reverse_Indication_Mapping",
      "to": "P02_Aggregation_Artifact",
      "dir": "->",
      "fields": [
        "parent",
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "causal",
      "from": "P03_Ubiquitous_Polyphenol_Bias",
      "to": "P06_Known_Pharmacology_Downgrade",
      "dir": "->",
      "fields": [
        "causes",
        "caused_by"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F03_Reverse_Indication_Mapping",
      "to": "P03_Ubiquitous_Polyphenol_Bias",
      "dir": "->",
      "fields": [
        "parent",
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F05_Evidence_Grading",
      "to": "P03_Ubiquitous_Polyphenol_Bias",
      "dir": "->",
      "fields": [
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "causal",
      "from": "P04_Pathogenic_Axis_Endorsement",
      "to": "P10_STAT_Convergence_Hypothesis",
      "dir": "->",
      "fields": [
        "causes",
        "caused_by"
      ],
      "sym": true
    },
    {
      "rel": "causal",
      "from": "P09_AD_Alarmin_Axis",
      "to": "P04_Pathogenic_Axis_Endorsement",
      "dir": "->",
      "fields": [
        "caused_by",
        "causes"
      ],
      "sym": true
    },
    {
      "rel": "causal",
      "from": "P11_Th2_Immune_Fingerprint",
      "to": "P04_Pathogenic_Axis_Endorsement",
      "dir": "->",
      "fields": [
        "caused_by",
        "causes"
      ],
      "sym": true
    },
    {
      "rel": "depends",
      "from": "P04_Pathogenic_Axis_Endorsement",
      "to": "P09_AD_Alarmin_Axis",
      "dir": "->",
      "fields": [
        "depends_on"
      ],
      "sym": true
    },
    {
      "rel": "depends",
      "from": "P04_Pathogenic_Axis_Endorsement",
      "to": "P11_Th2_Immune_Fingerprint",
      "dir": "->",
      "fields": [
        "depends_on"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F04_Crosswalk_Hypothesis",
      "to": "P04_Pathogenic_Axis_Endorsement",
      "dir": "->",
      "fields": [
        "parent",
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F01_Disease_Pathogenesis",
      "to": "P04_Pathogenic_Axis_Endorsement",
      "dir": "->",
      "fields": [
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "causal",
      "from": "P05_Triple_Attribution",
      "to": "P12_Mechanism_Axis_Clustering",
      "dir": "->",
      "fields": [
        "causes",
        "caused_by"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F03_Reverse_Indication_Mapping",
      "to": "P05_Triple_Attribution",
      "dir": "->",
      "fields": [
        "parent",
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "causal",
      "from": "P12_Mechanism_Axis_Clustering",
      "to": "P06_Known_Pharmacology_Downgrade",
      "dir": "->",
      "fields": [
        "caused_by",
        "causes"
      ],
      "sym": true
    },
    {
      "rel": "depends",
      "from": "P06_Known_Pharmacology_Downgrade",
      "to": "P12_Mechanism_Axis_Clustering",
      "dir": "->",
      "fields": [
        "depends_on"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F05_Evidence_Grading",
      "to": "P06_Known_Pharmacology_Downgrade",
      "dir": "->",
      "fields": [
        "parent",
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F03_Reverse_Indication_Mapping",
      "to": "P06_Known_Pharmacology_Downgrade",
      "dir": "->",
      "fields": [
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "causal",
      "from": "P07_Toxicity_Not_Indication",
      "to": "P08_Phototoxicity_Formulation_Risk",
      "dir": "->",
      "fields": [
        "causes",
        "caused_by"
      ],
      "sym": true
    },
    {
      "rel": "depends",
      "from": "P07_Toxicity_Not_Indication",
      "to": "P05_Triple_Attribution",
      "dir": "->",
      "fields": [
        "depends_on"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F05_Evidence_Grading",
      "to": "P07_Toxicity_Not_Indication",
      "dir": "->",
      "fields": [
        "parent",
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F03_Reverse_Indication_Mapping",
      "to": "P07_Toxicity_Not_Indication",
      "dir": "->",
      "fields": [
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "causal",
      "from": "P13_Potency_Grading_E1_E4",
      "to": "P08_Phototoxicity_Formulation_Risk",
      "dir": "->",
      "fields": [
        "caused_by",
        "causes"
      ],
      "sym": true
    },
    {
      "rel": "depends",
      "from": "P08_Phototoxicity_Formulation_Risk",
      "to": "P13_Potency_Grading_E1_E4",
      "dir": "->",
      "fields": [
        "depends_on"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F05_Evidence_Grading",
      "to": "P08_Phototoxicity_Formulation_Risk",
      "dir": "->",
      "fields": [
        "parent",
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F03_Reverse_Indication_Mapping",
      "to": "P08_Phototoxicity_Formulation_Risk",
      "dir": "->",
      "fields": [
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "causal",
      "from": "P09_AD_Alarmin_Axis",
      "to": "P10_STAT_Convergence_Hypothesis",
      "dir": "->",
      "fields": [
        "causes",
        "caused_by"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F01_Disease_Pathogenesis",
      "to": "P09_AD_Alarmin_Axis",
      "dir": "->",
      "fields": [
        "parent",
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F04_Crosswalk_Hypothesis",
      "to": "P09_AD_Alarmin_Axis",
      "dir": "->",
      "fields": [
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "depends",
      "from": "P10_STAT_Convergence_Hypothesis",
      "to": "P09_AD_Alarmin_Axis",
      "dir": "->",
      "fields": [
        "depends_on"
      ],
      "sym": true
    },
    {
      "rel": "depends",
      "from": "P10_STAT_Convergence_Hypothesis",
      "to": "P04_Pathogenic_Axis_Endorsement",
      "dir": "->",
      "fields": [
        "depends_on"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F04_Crosswalk_Hypothesis",
      "to": "P10_STAT_Convergence_Hypothesis",
      "dir": "->",
      "fields": [
        "parent",
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F01_Disease_Pathogenesis",
      "to": "P11_Th2_Immune_Fingerprint",
      "dir": "->",
      "fields": [
        "parent",
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "hierarchy",
      "from": "P11_Th2_Immune_Fingerprint",
      "to": "P09_AD_Alarmin_Axis",
      "dir": "->",
      "fields": [
        "parts"
      ],
      "sym": false
    },
    {
      "rel": "member",
      "from": "F04_Crosswalk_Hypothesis",
      "to": "P11_Th2_Immune_Fingerprint",
      "dir": "->",
      "fields": [
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "depends",
      "from": "P12_Mechanism_Axis_Clustering",
      "to": "P05_Triple_Attribution",
      "dir": "->",
      "fields": [
        "depends_on"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F03_Reverse_Indication_Mapping",
      "to": "P12_Mechanism_Axis_Clustering",
      "dir": "->",
      "fields": [
        "parent",
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "causal",
      "from": "P13_Potency_Grading_E1_E4",
      "to": "P14_Phenotypic_Literature_Rescue",
      "dir": "->",
      "fields": [
        "causes",
        "caused_by"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F03_Reverse_Indication_Mapping",
      "to": "P13_Potency_Grading_E1_E4",
      "dir": "->",
      "fields": [
        "parent",
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F02_Herb_MoA_Resolution",
      "to": "P13_Potency_Grading_E1_E4",
      "dir": "->",
      "fields": [
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F05_Evidence_Grading",
      "to": "P13_Potency_Grading_E1_E4",
      "dir": "->",
      "fields": [
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F03_Reverse_Indication_Mapping",
      "to": "P14_Phenotypic_Literature_Rescue",
      "dir": "->",
      "fields": [
        "parent",
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F02_Herb_MoA_Resolution",
      "to": "P14_Phenotypic_Literature_Rescue",
      "dir": "->",
      "fields": [
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "member",
      "from": "F05_Evidence_Grading",
      "to": "P15_Strict_vs_Lenient_Recall",
      "dir": "->",
      "fields": [
        "parent",
        "related_planes"
      ],
      "sym": true
    },
    {
      "rel": "endpoint",
      "from": "A01_GT_Reconstruction_to_Benchmark_Audit",
      "to": "P15_Strict_vs_Lenient_Recall",
      "dir": "->",
      "fields": [
        "endpoints"
      ],
      "sym": true
    },
    {
      "rel": "endpoint",
      "from": "A01_GT_Reconstruction_to_Benchmark_Audit",
      "to": "P01_Compound_Level_PICO_Anchoring",
      "dir": "->",
      "fields": [
        "endpoints"
      ],
      "sym": true
    },
    {
      "rel": "endpoint",
      "from": "A02_Aggregation_Artifact_to_Simpsons_Paradox",
      "to": "P02_Aggregation_Artifact",
      "dir": "->",
      "fields": [
        "endpoints"
      ],
      "sym": true
    },
    {
      "rel": "endpoint",
      "from": "A02_Aggregation_Artifact_to_Simpsons_Paradox",
      "to": "P03_Ubiquitous_Polyphenol_Bias",
      "dir": "->",
      "fields": [
        "endpoints"
      ],
      "sym": true
    },
    {
      "rel": "endpoint",
      "from": "A02_Aggregation_Artifact_to_Simpsons_Paradox",
      "to": "P05_Triple_Attribution",
      "dir": "->",
      "fields": [
        "endpoints"
      ],
      "sym": true
    },
    {
      "rel": "endpoint",
      "from": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "to": "P02_Aggregation_Artifact",
      "dir": "->",
      "fields": [
        "endpoints"
      ],
      "sym": true
    },
    {
      "rel": "endpoint",
      "from": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "to": "P05_Triple_Attribution",
      "dir": "->",
      "fields": [
        "endpoints"
      ],
      "sym": true
    },
    {
      "rel": "endpoint",
      "from": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "to": "P12_Mechanism_Axis_Clustering",
      "dir": "->",
      "fields": [
        "endpoints"
      ],
      "sym": true
    },
    {
      "rel": "endpoint",
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "P03_Ubiquitous_Polyphenol_Bias",
      "dir": "->",
      "fields": [
        "endpoints"
      ],
      "sym": true
    },
    {
      "rel": "endpoint",
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "P06_Known_Pharmacology_Downgrade",
      "dir": "->",
      "fields": [
        "endpoints"
      ],
      "sym": true
    },
    {
      "rel": "endpoint",
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "P12_Mechanism_Axis_Clustering",
      "dir": "->",
      "fields": [
        "endpoints"
      ],
      "sym": true
    },
    {
      "rel": "endpoint",
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "P13_Potency_Grading_E1_E4",
      "dir": "->",
      "fields": [
        "endpoints"
      ],
      "sym": true
    },
    {
      "rel": "endpoint",
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "P01_Compound_Level_PICO_Anchoring",
      "dir": "->",
      "fields": [
        "endpoints"
      ],
      "sym": true
    },
    {
      "rel": "endpoint",
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "P04_Pathogenic_Axis_Endorsement",
      "dir": "->",
      "fields": [
        "endpoints"
      ],
      "sym": true
    },
    {
      "rel": "endpoint",
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "P02_Aggregation_Artifact",
      "dir": "->",
      "fields": [
        "endpoints"
      ],
      "sym": true
    },
    {
      "rel": "endpoint",
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "P07_Toxicity_Not_Indication",
      "dir": "->",
      "fields": [
        "endpoints"
      ],
      "sym": true
    },
    {
      "rel": "endpoint",
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "P08_Phototoxicity_Formulation_Risk",
      "dir": "->",
      "fields": [
        "endpoints"
      ],
      "sym": true
    },
    {
      "rel": "module",
      "from": "B01_TCM_MoA_System",
      "to": "F01_Disease_Pathogenesis",
      "dir": "->",
      "fields": [
        "modules"
      ],
      "sym": true
    },
    {
      "rel": "module",
      "from": "B01_TCM_MoA_System",
      "to": "F02_Herb_MoA_Resolution",
      "dir": "->",
      "fields": [
        "modules"
      ],
      "sym": true
    },
    {
      "rel": "module",
      "from": "B01_TCM_MoA_System",
      "to": "F03_Reverse_Indication_Mapping",
      "dir": "->",
      "fields": [
        "modules"
      ],
      "sym": true
    },
    {
      "rel": "module",
      "from": "B01_TCM_MoA_System",
      "to": "F04_Crosswalk_Hypothesis",
      "dir": "->",
      "fields": [
        "modules"
      ],
      "sym": true
    },
    {
      "rel": "module",
      "from": "B01_TCM_MoA_System",
      "to": "F05_Evidence_Grading",
      "dir": "->",
      "fields": [
        "modules"
      ],
      "sym": true
    },
    {
      "rel": "module",
      "from": "B99_TCM_Research_Roadmap",
      "to": "F02_Herb_MoA_Resolution",
      "dir": "->",
      "fields": [
        "modules"
      ],
      "sym": true
    },
    {
      "rel": "module",
      "from": "B99_TCM_Research_Roadmap",
      "to": "F03_Reverse_Indication_Mapping",
      "dir": "->",
      "fields": [
        "modules"
      ],
      "sym": true
    },
    {
      "rel": "module",
      "from": "B99_TCM_Research_Roadmap",
      "to": "F05_Evidence_Grading",
      "dir": "->",
      "fields": [
        "modules"
      ],
      "sym": true
    },
    {
      "rel": "related",
      "from": "P01_Compound_Level_PICO_Anchoring",
      "to": "B01_TCM_MoA_System",
      "dir": "--",
      "fields": [
        "related_body"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "P02_Aggregation_Artifact",
      "to": "B01_TCM_MoA_System",
      "dir": "--",
      "fields": [
        "related_body"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "P03_Ubiquitous_Polyphenol_Bias",
      "to": "B01_TCM_MoA_System",
      "dir": "--",
      "fields": [
        "related_body"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "P04_Pathogenic_Axis_Endorsement",
      "to": "B01_TCM_MoA_System",
      "dir": "--",
      "fields": [
        "related_body"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "P05_Triple_Attribution",
      "to": "B01_TCM_MoA_System",
      "dir": "--",
      "fields": [
        "related_body"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "P06_Known_Pharmacology_Downgrade",
      "to": "B01_TCM_MoA_System",
      "dir": "--",
      "fields": [
        "related_body"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "P07_Toxicity_Not_Indication",
      "to": "B01_TCM_MoA_System",
      "dir": "--",
      "fields": [
        "related_body"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "P08_Phototoxicity_Formulation_Risk",
      "to": "B01_TCM_MoA_System",
      "dir": "--",
      "fields": [
        "related_body"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "P08_Phototoxicity_Formulation_Risk",
      "to": "B99_TCM_Research_Roadmap",
      "dir": "--",
      "fields": [
        "related_body"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "P09_AD_Alarmin_Axis",
      "to": "B01_TCM_MoA_System",
      "dir": "--",
      "fields": [
        "related_body"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "P10_STAT_Convergence_Hypothesis",
      "to": "B01_TCM_MoA_System",
      "dir": "--",
      "fields": [
        "related_body"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "P11_Th2_Immune_Fingerprint",
      "to": "B01_TCM_MoA_System",
      "dir": "--",
      "fields": [
        "related_body"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "P12_Mechanism_Axis_Clustering",
      "to": "B01_TCM_MoA_System",
      "dir": "--",
      "fields": [
        "related_body"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "P13_Potency_Grading_E1_E4",
      "to": "B01_TCM_MoA_System",
      "dir": "--",
      "fields": [
        "related_body"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "P14_Phenotypic_Literature_Rescue",
      "to": "B01_TCM_MoA_System",
      "dir": "--",
      "fields": [
        "related_body"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "P15_Strict_vs_Lenient_Recall",
      "to": "B01_TCM_MoA_System",
      "dir": "--",
      "fields": [
        "related_body"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "A01_GT_Reconstruction_to_Benchmark_Audit",
      "to": "F05_Evidence_Grading",
      "dir": "--",
      "fields": [
        "related_planes",
        "related_lines"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "A01_GT_Reconstruction_to_Benchmark_Audit",
      "to": "B01_TCM_MoA_System",
      "dir": "--",
      "fields": [
        "related_body",
        "related_lines"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "A02_Aggregation_Artifact_to_Simpsons_Paradox",
      "to": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "dir": "--",
      "fields": [
        "related_lines"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "A02_Aggregation_Artifact_to_Simpsons_Paradox",
      "to": "F03_Reverse_Indication_Mapping",
      "dir": "--",
      "fields": [
        "related_planes",
        "related_lines"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "A02_Aggregation_Artifact_to_Simpsons_Paradox",
      "to": "B01_TCM_MoA_System",
      "dir": "--",
      "fields": [
        "related_body",
        "related_lines"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "to": "F03_Reverse_Indication_Mapping",
      "dir": "--",
      "fields": [
        "related_planes",
        "related_lines"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "to": "F05_Evidence_Grading",
      "dir": "--",
      "fields": [
        "related_planes",
        "related_lines"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "to": "B01_TCM_MoA_System",
      "dir": "--",
      "fields": [
        "related_body",
        "related_lines"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "dir": "--",
      "fields": [
        "related_lines"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "F03_Reverse_Indication_Mapping",
      "dir": "--",
      "fields": [
        "related_planes",
        "related_lines"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "F04_Crosswalk_Hypothesis",
      "dir": "--",
      "fields": [
        "related_planes",
        "related_lines"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "F05_Evidence_Grading",
      "dir": "--",
      "fields": [
        "related_planes",
        "related_lines"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "B01_TCM_MoA_System",
      "dir": "--",
      "fields": [
        "related_body",
        "related_lines"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "dir": "--",
      "fields": [
        "related_lines"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "F02_Herb_MoA_Resolution",
      "dir": "--",
      "fields": [
        "related_planes",
        "related_lines"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "F03_Reverse_Indication_Mapping",
      "dir": "--",
      "fields": [
        "related_planes",
        "related_lines"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "F04_Crosswalk_Hypothesis",
      "dir": "--",
      "fields": [
        "related_planes",
        "related_lines"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "F05_Evidence_Grading",
      "dir": "--",
      "fields": [
        "related_planes",
        "related_lines"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "B01_TCM_MoA_System",
      "dir": "--",
      "fields": [
        "related_body",
        "related_lines"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "F01_Disease_Pathogenesis",
      "to": "E01_TCM_MoA_Retrieval_Lineage",
      "dir": "--",
      "fields": [
        "related_lines"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "F01_Disease_Pathogenesis",
      "to": "F04_Crosswalk_Hypothesis",
      "dir": "--",
      "fields": [
        "related_planes"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "F01_Disease_Pathogenesis",
      "to": "F05_Evidence_Grading",
      "dir": "--",
      "fields": [
        "related_planes"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "F02_Herb_MoA_Resolution",
      "to": "F03_Reverse_Indication_Mapping",
      "dir": "--",
      "fields": [
        "related_planes"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "F02_Herb_MoA_Resolution",
      "to": "F04_Crosswalk_Hypothesis",
      "dir": "--",
      "fields": [
        "related_planes"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "F02_Herb_MoA_Resolution",
      "to": "F05_Evidence_Grading",
      "dir": "--",
      "fields": [
        "related_planes"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "F03_Reverse_Indication_Mapping",
      "to": "F04_Crosswalk_Hypothesis",
      "dir": "--",
      "fields": [
        "related_planes"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "F03_Reverse_Indication_Mapping",
      "to": "F05_Evidence_Grading",
      "dir": "--",
      "fields": [
        "related_planes"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "F04_Crosswalk_Hypothesis",
      "to": "F05_Evidence_Grading",
      "dir": "--",
      "fields": [
        "related_planes"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "B01_TCM_MoA_System",
      "to": "B99_TCM_Research_Roadmap",
      "dir": "--",
      "fields": [
        "related_body"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "B99_TCM_Research_Roadmap",
      "to": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "dir": "--",
      "fields": [
        "related_lines"
      ],
      "sym": false
    },
    {
      "rel": "related",
      "from": "B99_TCM_Research_Roadmap",
      "to": "E01_TCM_MoA_Retrieval_Lineage",
      "dir": "--",
      "fields": [
        "related_lines"
      ],
      "sym": false
    }
  ],
  "mentions": [
    {
      "from": "P01_Compound_Level_PICO_Anchoring",
      "to": "P15_Strict_vs_Lenient_Recall",
      "count": 1,
      "sections": [
        "inspiration"
      ]
    },
    {
      "from": "P01_Compound_Level_PICO_Anchoring",
      "to": "E01_TCM_MoA_Retrieval_Lineage",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P01_Compound_Level_PICO_Anchoring",
      "to": "A01_GT_Reconstruction_to_Benchmark_Audit",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P01_Compound_Level_PICO_Anchoring",
      "to": "F02_Herb_MoA_Resolution",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P01_Compound_Level_PICO_Anchoring",
      "to": "B01_TCM_MoA_System",
      "count": 2,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P02_Aggregation_Artifact",
      "to": "P05_Triple_Attribution",
      "count": 1,
      "sections": [
        "inspiration"
      ]
    },
    {
      "from": "P02_Aggregation_Artifact",
      "to": "P03_Ubiquitous_Polyphenol_Bias",
      "count": 1,
      "sections": [
        "inspiration"
      ]
    },
    {
      "from": "P02_Aggregation_Artifact",
      "to": "P12_Mechanism_Axis_Clustering",
      "count": 1,
      "sections": [
        "inspiration"
      ]
    },
    {
      "from": "P02_Aggregation_Artifact",
      "to": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P02_Aggregation_Artifact",
      "to": "A02_Aggregation_Artifact_to_Simpsons_Paradox",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P02_Aggregation_Artifact",
      "to": "E01_TCM_MoA_Retrieval_Lineage",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P02_Aggregation_Artifact",
      "to": "F03_Reverse_Indication_Mapping",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P02_Aggregation_Artifact",
      "to": "B01_TCM_MoA_System",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P03_Ubiquitous_Polyphenol_Bias",
      "to": "P02_Aggregation_Artifact",
      "count": 2,
      "sections": [
        "findings",
        "inspiration"
      ]
    },
    {
      "from": "P03_Ubiquitous_Polyphenol_Bias",
      "to": "P06_Known_Pharmacology_Downgrade",
      "count": 1,
      "sections": [
        "inspiration"
      ]
    },
    {
      "from": "P03_Ubiquitous_Polyphenol_Bias",
      "to": "P13_Potency_Grading_E1_E4",
      "count": 1,
      "sections": [
        "inspiration"
      ]
    },
    {
      "from": "P03_Ubiquitous_Polyphenol_Bias",
      "to": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "count": 2,
      "sections": [
        "related",
        "extra-1"
      ]
    },
    {
      "from": "P03_Ubiquitous_Polyphenol_Bias",
      "to": "A02_Aggregation_Artifact_to_Simpsons_Paradox",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P03_Ubiquitous_Polyphenol_Bias",
      "to": "F03_Reverse_Indication_Mapping",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P03_Ubiquitous_Polyphenol_Bias",
      "to": "F05_Evidence_Grading",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P03_Ubiquitous_Polyphenol_Bias",
      "to": "B01_TCM_MoA_System",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P04_Pathogenic_Axis_Endorsement",
      "to": "F03_Reverse_Indication_Mapping",
      "count": 1,
      "sections": [
        "findings"
      ]
    },
    {
      "from": "P04_Pathogenic_Axis_Endorsement",
      "to": "P10_STAT_Convergence_Hypothesis",
      "count": 1,
      "sections": [
        "inspiration"
      ]
    },
    {
      "from": "P04_Pathogenic_Axis_Endorsement",
      "to": "E01_TCM_MoA_Retrieval_Lineage",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P04_Pathogenic_Axis_Endorsement",
      "to": "F01_Disease_Pathogenesis",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P04_Pathogenic_Axis_Endorsement",
      "to": "F04_Crosswalk_Hypothesis",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P04_Pathogenic_Axis_Endorsement",
      "to": "B01_TCM_MoA_System",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P05_Triple_Attribution",
      "to": "P02_Aggregation_Artifact",
      "count": 3,
      "sections": [
        "purpose",
        "findings",
        "inspiration"
      ]
    },
    {
      "from": "P05_Triple_Attribution",
      "to": "P12_Mechanism_Axis_Clustering",
      "count": 1,
      "sections": [
        "inspiration"
      ]
    },
    {
      "from": "P05_Triple_Attribution",
      "to": "P14_Phenotypic_Literature_Rescue",
      "count": 1,
      "sections": [
        "inspiration"
      ]
    },
    {
      "from": "P05_Triple_Attribution",
      "to": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P05_Triple_Attribution",
      "to": "A02_Aggregation_Artifact_to_Simpsons_Paradox",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P05_Triple_Attribution",
      "to": "F03_Reverse_Indication_Mapping",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P05_Triple_Attribution",
      "to": "B01_TCM_MoA_System",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P06_Known_Pharmacology_Downgrade",
      "to": "P12_Mechanism_Axis_Clustering",
      "count": 1,
      "sections": [
        "claim"
      ]
    },
    {
      "from": "P06_Known_Pharmacology_Downgrade",
      "to": "P03_Ubiquitous_Polyphenol_Bias",
      "count": 2,
      "sections": [
        "method",
        "inspiration"
      ]
    },
    {
      "from": "P06_Known_Pharmacology_Downgrade",
      "to": "F03_Reverse_Indication_Mapping",
      "count": 2,
      "sections": [
        "inspiration",
        "related"
      ]
    },
    {
      "from": "P06_Known_Pharmacology_Downgrade",
      "to": "B01_TCM_MoA_System",
      "count": 2,
      "sections": [
        "inspiration",
        "related"
      ]
    },
    {
      "from": "P06_Known_Pharmacology_Downgrade",
      "to": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "count": 2,
      "sections": [
        "extra-1",
        "related"
      ]
    },
    {
      "from": "P06_Known_Pharmacology_Downgrade",
      "to": "F05_Evidence_Grading",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P07_Toxicity_Not_Indication",
      "to": "P05_Triple_Attribution",
      "count": 1,
      "sections": [
        "inspiration"
      ]
    },
    {
      "from": "P07_Toxicity_Not_Indication",
      "to": "P08_Phototoxicity_Formulation_Risk",
      "count": 1,
      "sections": [
        "inspiration"
      ]
    },
    {
      "from": "P07_Toxicity_Not_Indication",
      "to": "F03_Reverse_Indication_Mapping",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P07_Toxicity_Not_Indication",
      "to": "F05_Evidence_Grading",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P07_Toxicity_Not_Indication",
      "to": "B01_TCM_MoA_System",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P08_Phototoxicity_Formulation_Risk",
      "to": "P07_Toxicity_Not_Indication",
      "count": 2,
      "sections": [
        "claim",
        "inspiration"
      ]
    },
    {
      "from": "P08_Phototoxicity_Formulation_Risk",
      "to": "F03_Reverse_Indication_Mapping",
      "count": 2,
      "sections": [
        "inspiration",
        "related"
      ]
    },
    {
      "from": "P08_Phototoxicity_Formulation_Risk",
      "to": "B01_TCM_MoA_System",
      "count": 2,
      "sections": [
        "inspiration",
        "related"
      ]
    },
    {
      "from": "P08_Phototoxicity_Formulation_Risk",
      "to": "E01_TCM_MoA_Retrieval_Lineage",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P08_Phototoxicity_Formulation_Risk",
      "to": "F05_Evidence_Grading",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P08_Phototoxicity_Formulation_Risk",
      "to": "B99_TCM_Research_Roadmap",
      "count": 2,
      "sections": [
        "related",
        "extra-1"
      ]
    },
    {
      "from": "P09_AD_Alarmin_Axis",
      "to": "P11_Th2_Immune_Fingerprint",
      "count": 1,
      "sections": [
        "claim"
      ]
    },
    {
      "from": "P09_AD_Alarmin_Axis",
      "to": "P04_Pathogenic_Axis_Endorsement",
      "count": 1,
      "sections": [
        "inspiration"
      ]
    },
    {
      "from": "P09_AD_Alarmin_Axis",
      "to": "P10_STAT_Convergence_Hypothesis",
      "count": 1,
      "sections": [
        "inspiration"
      ]
    },
    {
      "from": "P09_AD_Alarmin_Axis",
      "to": "F01_Disease_Pathogenesis",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P09_AD_Alarmin_Axis",
      "to": "F04_Crosswalk_Hypothesis",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P09_AD_Alarmin_Axis",
      "to": "B01_TCM_MoA_System",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P10_STAT_Convergence_Hypothesis",
      "to": "P09_AD_Alarmin_Axis",
      "count": 2,
      "sections": [
        "method",
        "inspiration"
      ]
    },
    {
      "from": "P10_STAT_Convergence_Hypothesis",
      "to": "P04_Pathogenic_Axis_Endorsement",
      "count": 1,
      "sections": [
        "inspiration"
      ]
    },
    {
      "from": "P10_STAT_Convergence_Hypothesis",
      "to": "F04_Crosswalk_Hypothesis",
      "count": 2,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P10_STAT_Convergence_Hypothesis",
      "to": "B01_TCM_MoA_System",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P11_Th2_Immune_Fingerprint",
      "to": "P04_Pathogenic_Axis_Endorsement",
      "count": 3,
      "sections": [
        "purpose",
        "findings",
        "inspiration"
      ]
    },
    {
      "from": "P11_Th2_Immune_Fingerprint",
      "to": "P09_AD_Alarmin_Axis",
      "count": 1,
      "sections": [
        "findings"
      ]
    },
    {
      "from": "P11_Th2_Immune_Fingerprint",
      "to": "F01_Disease_Pathogenesis",
      "count": 2,
      "sections": [
        "inspiration",
        "related"
      ]
    },
    {
      "from": "P11_Th2_Immune_Fingerprint",
      "to": "F04_Crosswalk_Hypothesis",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P11_Th2_Immune_Fingerprint",
      "to": "B01_TCM_MoA_System",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P12_Mechanism_Axis_Clustering",
      "to": "P06_Known_Pharmacology_Downgrade",
      "count": 2,
      "sections": [
        "claim",
        "inspiration"
      ]
    },
    {
      "from": "P12_Mechanism_Axis_Clustering",
      "to": "P03_Ubiquitous_Polyphenol_Bias",
      "count": 2,
      "sections": [
        "claim",
        "findings"
      ]
    },
    {
      "from": "P12_Mechanism_Axis_Clustering",
      "to": "P05_Triple_Attribution",
      "count": 2,
      "sections": [
        "method",
        "inspiration"
      ]
    },
    {
      "from": "P12_Mechanism_Axis_Clustering",
      "to": "P07_Toxicity_Not_Indication",
      "count": 1,
      "sections": [
        "findings"
      ]
    },
    {
      "from": "P12_Mechanism_Axis_Clustering",
      "to": "P02_Aggregation_Artifact",
      "count": 1,
      "sections": [
        "inspiration"
      ]
    },
    {
      "from": "P12_Mechanism_Axis_Clustering",
      "to": "F03_Reverse_Indication_Mapping",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P12_Mechanism_Axis_Clustering",
      "to": "B01_TCM_MoA_System",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P13_Potency_Grading_E1_E4",
      "to": "P07_Toxicity_Not_Indication",
      "count": 2,
      "sections": [
        "findings",
        "related"
      ]
    },
    {
      "from": "P13_Potency_Grading_E1_E4",
      "to": "P08_Phototoxicity_Formulation_Risk",
      "count": 2,
      "sections": [
        "findings",
        "inspiration"
      ]
    },
    {
      "from": "P13_Potency_Grading_E1_E4",
      "to": "P14_Phenotypic_Literature_Rescue",
      "count": 1,
      "sections": [
        "inspiration"
      ]
    },
    {
      "from": "P13_Potency_Grading_E1_E4",
      "to": "F02_Herb_MoA_Resolution",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P13_Potency_Grading_E1_E4",
      "to": "F03_Reverse_Indication_Mapping",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P13_Potency_Grading_E1_E4",
      "to": "F05_Evidence_Grading",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P13_Potency_Grading_E1_E4",
      "to": "B01_TCM_MoA_System",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P14_Phenotypic_Literature_Rescue",
      "to": "P13_Potency_Grading_E1_E4",
      "count": 1,
      "sections": [
        "inspiration"
      ]
    },
    {
      "from": "P14_Phenotypic_Literature_Rescue",
      "to": "P03_Ubiquitous_Polyphenol_Bias",
      "count": 1,
      "sections": [
        "inspiration"
      ]
    },
    {
      "from": "P14_Phenotypic_Literature_Rescue",
      "to": "P12_Mechanism_Axis_Clustering",
      "count": 1,
      "sections": [
        "inspiration"
      ]
    },
    {
      "from": "P14_Phenotypic_Literature_Rescue",
      "to": "F02_Herb_MoA_Resolution",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P14_Phenotypic_Literature_Rescue",
      "to": "F03_Reverse_Indication_Mapping",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P14_Phenotypic_Literature_Rescue",
      "to": "B01_TCM_MoA_System",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P15_Strict_vs_Lenient_Recall",
      "to": "P01_Compound_Level_PICO_Anchoring",
      "count": 1,
      "sections": [
        "inspiration"
      ]
    },
    {
      "from": "P15_Strict_vs_Lenient_Recall",
      "to": "A01_GT_Reconstruction_to_Benchmark_Audit",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P15_Strict_vs_Lenient_Recall",
      "to": "F05_Evidence_Grading",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "P15_Strict_vs_Lenient_Recall",
      "to": "B01_TCM_MoA_System",
      "count": 1,
      "sections": [
        "related"
      ]
    },
    {
      "from": "A01_GT_Reconstruction_to_Benchmark_Audit",
      "to": "P15_Strict_vs_Lenient_Recall",
      "count": 1,
      "sections": [
        "sec-7"
      ]
    },
    {
      "from": "A01_GT_Reconstruction_to_Benchmark_Audit",
      "to": "P01_Compound_Level_PICO_Anchoring",
      "count": 1,
      "sections": [
        "sec-7"
      ]
    },
    {
      "from": "A01_GT_Reconstruction_to_Benchmark_Audit",
      "to": "F05_Evidence_Grading",
      "count": 1,
      "sections": [
        "sec-7"
      ]
    },
    {
      "from": "A01_GT_Reconstruction_to_Benchmark_Audit",
      "to": "B01_TCM_MoA_System",
      "count": 1,
      "sections": [
        "sec-7"
      ]
    },
    {
      "from": "A02_Aggregation_Artifact_to_Simpsons_Paradox",
      "to": "P02_Aggregation_Artifact",
      "count": 2,
      "sections": [
        "sec-1",
        "sec-6"
      ]
    },
    {
      "from": "A02_Aggregation_Artifact_to_Simpsons_Paradox",
      "to": "P05_Triple_Attribution",
      "count": 2,
      "sections": [
        "sec-2",
        "sec-6"
      ]
    },
    {
      "from": "A02_Aggregation_Artifact_to_Simpsons_Paradox",
      "to": "P03_Ubiquitous_Polyphenol_Bias",
      "count": 2,
      "sections": [
        "sec-3",
        "sec-6"
      ]
    },
    {
      "from": "A02_Aggregation_Artifact_to_Simpsons_Paradox",
      "to": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "count": 2,
      "sections": [
        "sec-3",
        "sec-6"
      ]
    },
    {
      "from": "A02_Aggregation_Artifact_to_Simpsons_Paradox",
      "to": "P12_Mechanism_Axis_Clustering",
      "count": 1,
      "sections": [
        "sec-4"
      ]
    },
    {
      "from": "A02_Aggregation_Artifact_to_Simpsons_Paradox",
      "to": "F03_Reverse_Indication_Mapping",
      "count": 1,
      "sections": [
        "sec-6"
      ]
    },
    {
      "from": "A02_Aggregation_Artifact_to_Simpsons_Paradox",
      "to": "B01_TCM_MoA_System",
      "count": 1,
      "sections": [
        "sec-6"
      ]
    },
    {
      "from": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "to": "P12_Mechanism_Axis_Clustering",
      "count": 2,
      "sections": [
        "sec-3",
        "sec-6"
      ]
    },
    {
      "from": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "to": "P06_Known_Pharmacology_Downgrade",
      "count": 1,
      "sections": [
        "sec-3"
      ]
    },
    {
      "from": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "to": "P14_Phenotypic_Literature_Rescue",
      "count": 1,
      "sections": [
        "sec-4"
      ]
    },
    {
      "from": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "to": "B01_TCM_MoA_System",
      "count": 2,
      "sections": [
        "sec-5",
        "sec-6"
      ]
    },
    {
      "from": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "to": "P02_Aggregation_Artifact",
      "count": 1,
      "sections": [
        "sec-6"
      ]
    },
    {
      "from": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "to": "P05_Triple_Attribution",
      "count": 1,
      "sections": [
        "sec-6"
      ]
    },
    {
      "from": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "to": "A02_Aggregation_Artifact_to_Simpsons_Paradox",
      "count": 1,
      "sections": [
        "sec-6"
      ]
    },
    {
      "from": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "to": "F03_Reverse_Indication_Mapping",
      "count": 1,
      "sections": [
        "sec-6"
      ]
    },
    {
      "from": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "to": "F05_Evidence_Grading",
      "count": 1,
      "sections": [
        "sec-6"
      ]
    },
    {
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "P03_Ubiquitous_Polyphenol_Bias",
      "count": 3,
      "sections": [
        "sec-1",
        "sec-4",
        "sec-5"
      ]
    },
    {
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "P06_Known_Pharmacology_Downgrade",
      "count": 3,
      "sections": [
        "sec-1",
        "sec-4",
        "sec-5"
      ]
    },
    {
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "count": 3,
      "sections": [
        "sec-1",
        "sec-4",
        "sec-5"
      ]
    },
    {
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "P04_Pathogenic_Axis_Endorsement",
      "count": 2,
      "sections": [
        "sec-3",
        "sec-4"
      ]
    },
    {
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "P07_Toxicity_Not_Indication",
      "count": 1,
      "sections": [
        "sec-4"
      ]
    },
    {
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "P08_Phototoxicity_Formulation_Risk",
      "count": 2,
      "sections": [
        "sec-4"
      ]
    },
    {
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "P02_Aggregation_Artifact",
      "count": 1,
      "sections": [
        "sec-4"
      ]
    },
    {
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "P05_Triple_Attribution",
      "count": 1,
      "sections": [
        "sec-4"
      ]
    },
    {
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "P12_Mechanism_Axis_Clustering",
      "count": 1,
      "sections": [
        "sec-5"
      ]
    },
    {
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "P13_Potency_Grading_E1_E4",
      "count": 1,
      "sections": [
        "sec-5"
      ]
    },
    {
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "F03_Reverse_Indication_Mapping",
      "count": 2,
      "sections": [
        "sec-5",
        "sec-6"
      ]
    },
    {
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "F04_Crosswalk_Hypothesis",
      "count": 1,
      "sections": [
        "sec-5"
      ]
    },
    {
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "F05_Evidence_Grading",
      "count": 1,
      "sections": [
        "sec-5"
      ]
    },
    {
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "B01_TCM_MoA_System",
      "count": 1,
      "sections": [
        "sec-5"
      ]
    },
    {
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "E01_TCM_MoA_Retrieval_Lineage",
      "count": 1,
      "sections": [
        "sec-6"
      ]
    },
    {
      "from": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "to": "B99_TCM_Research_Roadmap",
      "count": 1,
      "sections": [
        "sec-6"
      ]
    },
    {
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "P01_Compound_Level_PICO_Anchoring",
      "count": 2,
      "sections": [
        "sec-1",
        "sec-5"
      ]
    },
    {
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "P04_Pathogenic_Axis_Endorsement",
      "count": 2,
      "sections": [
        "sec-1",
        "sec-5"
      ]
    },
    {
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "P02_Aggregation_Artifact",
      "count": 2,
      "sections": [
        "sec-1",
        "sec-5"
      ]
    },
    {
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "P05_Triple_Attribution",
      "count": 1,
      "sections": [
        "sec-1"
      ]
    },
    {
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "P07_Toxicity_Not_Indication",
      "count": 2,
      "sections": [
        "sec-1",
        "sec-5"
      ]
    },
    {
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "P08_Phototoxicity_Formulation_Risk",
      "count": 2,
      "sections": [
        "sec-1",
        "sec-2"
      ]
    },
    {
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "P10_STAT_Convergence_Hypothesis",
      "count": 1,
      "sections": [
        "sec-2"
      ]
    },
    {
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "B01_TCM_MoA_System",
      "count": 2,
      "sections": [
        "sec-4",
        "sec-5"
      ]
    },
    {
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "A01_GT_Reconstruction_to_Benchmark_Audit",
      "count": 1,
      "sections": [
        "sec-4"
      ]
    },
    {
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "D01_Disease_Aggregation_vs_Triple_Attribution",
      "count": 1,
      "sections": [
        "sec-5"
      ]
    },
    {
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "F02_Herb_MoA_Resolution",
      "count": 1,
      "sections": [
        "sec-5"
      ]
    },
    {
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "F03_Reverse_Indication_Mapping",
      "count": 1,
      "sections": [
        "sec-5"
      ]
    },
    {
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "F04_Crosswalk_Hypothesis",
      "count": 1,
      "sections": [
        "sec-5"
      ]
    },
    {
      "from": "E01_TCM_MoA_Retrieval_Lineage",
      "to": "F05_Evidence_Grading",
      "count": 1,
      "sections": [
        "sec-5"
      ]
    },
    {
      "from": "F01_Disease_Pathogenesis",
      "to": "P09_AD_Alarmin_Axis",
      "count": 3,
      "sections": [
        "q2",
        "q3"
      ]
    },
    {
      "from": "F01_Disease_Pathogenesis",
      "to": "P11_Th2_Immune_Fingerprint",
      "count": 4,
      "sections": [
        "q2",
        "q3"
      ]
    },
    {
      "from": "F01_Disease_Pathogenesis",
      "to": "P04_Pathogenic_Axis_Endorsement",
      "count": 1,
      "sections": [
        "q3"
      ]
    },
    {
      "from": "F01_Disease_Pathogenesis",
      "to": "F04_Crosswalk_Hypothesis",
      "count": 1,
      "sections": [
        "q5"
      ]
    },
    {
      "from": "F01_Disease_Pathogenesis",
      "to": "F05_Evidence_Grading",
      "count": 1,
      "sections": [
        "q5"
      ]
    },
    {
      "from": "F02_Herb_MoA_Resolution",
      "to": "P01_Compound_Level_PICO_Anchoring",
      "count": 4,
      "sections": [
        "q2",
        "q3"
      ]
    },
    {
      "from": "F02_Herb_MoA_Resolution",
      "to": "P13_Potency_Grading_E1_E4",
      "count": 1,
      "sections": [
        "q2"
      ]
    },
    {
      "from": "F02_Herb_MoA_Resolution",
      "to": "P14_Phenotypic_Literature_Rescue",
      "count": 2,
      "sections": [
        "q2",
        "q3"
      ]
    },
    {
      "from": "F02_Herb_MoA_Resolution",
      "to": "P15_Strict_vs_Lenient_Recall",
      "count": 1,
      "sections": [
        "q3"
      ]
    },
    {
      "from": "F02_Herb_MoA_Resolution",
      "to": "F03_Reverse_Indication_Mapping",
      "count": 3,
      "sections": [
        "q3",
        "q5"
      ]
    },
    {
      "from": "F02_Herb_MoA_Resolution",
      "to": "F04_Crosswalk_Hypothesis",
      "count": 2,
      "sections": [
        "q3",
        "q5"
      ]
    },
    {
      "from": "F03_Reverse_Indication_Mapping",
      "to": "P02_Aggregation_Artifact",
      "count": 3,
      "sections": [
        "q2",
        "q3"
      ]
    },
    {
      "from": "F03_Reverse_Indication_Mapping",
      "to": "P03_Ubiquitous_Polyphenol_Bias",
      "count": 4,
      "sections": [
        "q2",
        "q3"
      ]
    },
    {
      "from": "F03_Reverse_Indication_Mapping",
      "to": "P05_Triple_Attribution",
      "count": 2,
      "sections": [
        "q2",
        "q3"
      ]
    },
    {
      "from": "F03_Reverse_Indication_Mapping",
      "to": "P06_Known_Pharmacology_Downgrade",
      "count": 3,
      "sections": [
        "q2",
        "q3"
      ]
    },
    {
      "from": "F03_Reverse_Indication_Mapping",
      "to": "P07_Toxicity_Not_Indication",
      "count": 3,
      "sections": [
        "q2",
        "q3",
        "q5"
      ]
    },
    {
      "from": "F03_Reverse_Indication_Mapping",
      "to": "P08_Phototoxicity_Formulation_Risk",
      "count": 3,
      "sections": [
        "q2",
        "q3",
        "q5"
      ]
    },
    {
      "from": "F03_Reverse_Indication_Mapping",
      "to": "P12_Mechanism_Axis_Clustering",
      "count": 2,
      "sections": [
        "q2",
        "q3"
      ]
    },
    {
      "from": "F03_Reverse_Indication_Mapping",
      "to": "P13_Potency_Grading_E1_E4",
      "count": 4,
      "sections": [
        "q2",
        "q3"
      ]
    },
    {
      "from": "F03_Reverse_Indication_Mapping",
      "to": "P14_Phenotypic_Literature_Rescue",
      "count": 2,
      "sections": [
        "q2",
        "q3"
      ]
    },
    {
      "from": "F03_Reverse_Indication_Mapping",
      "to": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "count": 2,
      "sections": [
        "q4",
        "q5"
      ]
    },
    {
      "from": "F03_Reverse_Indication_Mapping",
      "to": "B01_TCM_MoA_System",
      "count": 1,
      "sections": [
        "q5"
      ]
    },
    {
      "from": "F04_Crosswalk_Hypothesis",
      "to": "F01_Disease_Pathogenesis",
      "count": 3,
      "sections": [
        "q1",
        "q2",
        "q3"
      ]
    },
    {
      "from": "F04_Crosswalk_Hypothesis",
      "to": "P04_Pathogenic_Axis_Endorsement",
      "count": 3,
      "sections": [
        "q2",
        "q3"
      ]
    },
    {
      "from": "F04_Crosswalk_Hypothesis",
      "to": "P10_STAT_Convergence_Hypothesis",
      "count": 3,
      "sections": [
        "q2",
        "q3"
      ]
    },
    {
      "from": "F04_Crosswalk_Hypothesis",
      "to": "P09_AD_Alarmin_Axis",
      "count": 2,
      "sections": [
        "q2",
        "q3"
      ]
    },
    {
      "from": "F04_Crosswalk_Hypothesis",
      "to": "P11_Th2_Immune_Fingerprint",
      "count": 2,
      "sections": [
        "q2",
        "q3"
      ]
    },
    {
      "from": "F04_Crosswalk_Hypothesis",
      "to": "F05_Evidence_Grading",
      "count": 1,
      "sections": [
        "q5"
      ]
    },
    {
      "from": "F04_Crosswalk_Hypothesis",
      "to": "B01_TCM_MoA_System",
      "count": 2,
      "sections": [
        "q5"
      ]
    },
    {
      "from": "F05_Evidence_Grading",
      "to": "F03_Reverse_Indication_Mapping",
      "count": 1,
      "sections": [
        "q1"
      ]
    },
    {
      "from": "F05_Evidence_Grading",
      "to": "P15_Strict_vs_Lenient_Recall",
      "count": 2,
      "sections": [
        "q2",
        "q3"
      ]
    },
    {
      "from": "F05_Evidence_Grading",
      "to": "P06_Known_Pharmacology_Downgrade",
      "count": 1,
      "sections": [
        "q2"
      ]
    },
    {
      "from": "F05_Evidence_Grading",
      "to": "P07_Toxicity_Not_Indication",
      "count": 3,
      "sections": [
        "q2",
        "q3",
        "q5"
      ]
    },
    {
      "from": "F05_Evidence_Grading",
      "to": "P08_Phototoxicity_Formulation_Risk",
      "count": 4,
      "sections": [
        "q2",
        "q3",
        "q5"
      ]
    },
    {
      "from": "F05_Evidence_Grading",
      "to": "P13_Potency_Grading_E1_E4",
      "count": 2,
      "sections": [
        "q2",
        "q3"
      ]
    },
    {
      "from": "B01_TCM_MoA_System",
      "to": "F01_Disease_Pathogenesis",
      "count": 1,
      "sections": [
        "q2"
      ]
    },
    {
      "from": "B01_TCM_MoA_System",
      "to": "F02_Herb_MoA_Resolution",
      "count": 1,
      "sections": [
        "q2"
      ]
    },
    {
      "from": "B01_TCM_MoA_System",
      "to": "F03_Reverse_Indication_Mapping",
      "count": 1,
      "sections": [
        "q2"
      ]
    },
    {
      "from": "B01_TCM_MoA_System",
      "to": "F04_Crosswalk_Hypothesis",
      "count": 1,
      "sections": [
        "q2"
      ]
    },
    {
      "from": "B01_TCM_MoA_System",
      "to": "F05_Evidence_Grading",
      "count": 1,
      "sections": [
        "q2"
      ]
    },
    {
      "from": "B01_TCM_MoA_System",
      "to": "P09_AD_Alarmin_Axis",
      "count": 2,
      "sections": [
        "q4",
        "extra-1"
      ]
    },
    {
      "from": "B01_TCM_MoA_System",
      "to": "P11_Th2_Immune_Fingerprint",
      "count": 2,
      "sections": [
        "q4",
        "extra-1"
      ]
    },
    {
      "from": "B01_TCM_MoA_System",
      "to": "P01_Compound_Level_PICO_Anchoring",
      "count": 2,
      "sections": [
        "q4",
        "extra-1"
      ]
    },
    {
      "from": "B01_TCM_MoA_System",
      "to": "P05_Triple_Attribution",
      "count": 2,
      "sections": [
        "q4",
        "extra-1"
      ]
    },
    {
      "from": "B01_TCM_MoA_System",
      "to": "P12_Mechanism_Axis_Clustering",
      "count": 2,
      "sections": [
        "q4",
        "extra-1"
      ]
    },
    {
      "from": "B01_TCM_MoA_System",
      "to": "P13_Potency_Grading_E1_E4",
      "count": 2,
      "sections": [
        "q4",
        "extra-1"
      ]
    },
    {
      "from": "B01_TCM_MoA_System",
      "to": "P04_Pathogenic_Axis_Endorsement",
      "count": 2,
      "sections": [
        "q4",
        "extra-1"
      ]
    },
    {
      "from": "B01_TCM_MoA_System",
      "to": "P15_Strict_vs_Lenient_Recall",
      "count": 3,
      "sections": [
        "q4",
        "extra-1"
      ]
    },
    {
      "from": "B01_TCM_MoA_System",
      "to": "P07_Toxicity_Not_Indication",
      "count": 3,
      "sections": [
        "q4",
        "q5",
        "extra-1"
      ]
    },
    {
      "from": "B01_TCM_MoA_System",
      "to": "P08_Phototoxicity_Formulation_Risk",
      "count": 4,
      "sections": [
        "q5",
        "q6",
        "extra-1"
      ]
    },
    {
      "from": "B01_TCM_MoA_System",
      "to": "P10_STAT_Convergence_Hypothesis",
      "count": 2,
      "sections": [
        "q7",
        "extra-1"
      ]
    },
    {
      "from": "B01_TCM_MoA_System",
      "to": "B99_TCM_Research_Roadmap",
      "count": 1,
      "sections": [
        "q7"
      ]
    },
    {
      "from": "B01_TCM_MoA_System",
      "to": "P02_Aggregation_Artifact",
      "count": 1,
      "sections": [
        "extra-1"
      ]
    },
    {
      "from": "B01_TCM_MoA_System",
      "to": "P03_Ubiquitous_Polyphenol_Bias",
      "count": 1,
      "sections": [
        "extra-1"
      ]
    },
    {
      "from": "B01_TCM_MoA_System",
      "to": "P06_Known_Pharmacology_Downgrade",
      "count": 1,
      "sections": [
        "extra-1"
      ]
    },
    {
      "from": "B01_TCM_MoA_System",
      "to": "P14_Phenotypic_Literature_Rescue",
      "count": 1,
      "sections": [
        "extra-1"
      ]
    },
    {
      "from": "B99_TCM_Research_Roadmap",
      "to": "B01_TCM_MoA_System",
      "count": 3,
      "sections": [
        "q1",
        "q5",
        "q6"
      ]
    },
    {
      "from": "B99_TCM_Research_Roadmap",
      "to": "P08_Phototoxicity_Formulation_Risk",
      "count": 6,
      "sections": [
        "q1",
        "q3",
        "q4",
        "q5",
        "q7"
      ]
    },
    {
      "from": "B99_TCM_Research_Roadmap",
      "to": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
      "count": 1,
      "sections": [
        "q1"
      ]
    },
    {
      "from": "B99_TCM_Research_Roadmap",
      "to": "A01_GT_Reconstruction_to_Benchmark_Audit",
      "count": 1,
      "sections": [
        "q4"
      ]
    },
    {
      "from": "B99_TCM_Research_Roadmap",
      "to": "P15_Strict_vs_Lenient_Recall",
      "count": 1,
      "sections": [
        "q4"
      ]
    },
    {
      "from": "B99_TCM_Research_Roadmap",
      "to": "F03_Reverse_Indication_Mapping",
      "count": 1,
      "sections": [
        "q6"
      ]
    },
    {
      "from": "B99_TCM_Research_Roadmap",
      "to": "P07_Toxicity_Not_Indication",
      "count": 1,
      "sections": [
        "q7"
      ]
    }
  ],
  "resolve": {
    "P15_Strict_vs_Lenient_Recall": "P15_Strict_vs_Lenient_Recall",
    "E01_TCM_MoA_Retrieval_Lineage": "E01_TCM_MoA_Retrieval_Lineage",
    "A01_GT_Reconstruction_to_Benchmark_Audit": "A01_GT_Reconstruction_to_Benchmark_Audit",
    "F02_Herb_MoA_Resolution": "F02_Herb_MoA_Resolution",
    "B01_TCM_MoA_System": "B01_TCM_MoA_System",
    "P05_Triple_Attribution": "P05_Triple_Attribution",
    "P03_Ubiquitous_Polyphenol_Bias": "P03_Ubiquitous_Polyphenol_Bias",
    "P12_Mechanism_Axis_Clustering": "P12_Mechanism_Axis_Clustering",
    "D01_Disease_Aggregation_vs_Triple_Attribution": "D01_Disease_Aggregation_vs_Triple_Attribution",
    "A02_Aggregation_Artifact_to_Simpsons_Paradox": "A02_Aggregation_Artifact_to_Simpsons_Paradox",
    "F03_Reverse_Indication_Mapping": "F03_Reverse_Indication_Mapping",
    "P02_Aggregation_Artifact": "P02_Aggregation_Artifact",
    "P06_Known_Pharmacology_Downgrade": "P06_Known_Pharmacology_Downgrade",
    "P13_Potency_Grading_E1_E4": "P13_Potency_Grading_E1_E4",
    "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity": "D02_Cross_Disease_Breadth_vs_Mechanistic_Specificity",
    "F05_Evidence_Grading": "F05_Evidence_Grading",
    "P10_STAT_Convergence_Hypothesis": "P10_STAT_Convergence_Hypothesis",
    "F01_Disease_Pathogenesis": "F01_Disease_Pathogenesis",
    "F04_Crosswalk_Hypothesis": "F04_Crosswalk_Hypothesis",
    "P14_Phenotypic_Literature_Rescue": "P14_Phenotypic_Literature_Rescue",
    "P08_Phototoxicity_Formulation_Risk": "P08_Phototoxicity_Formulation_Risk",
    "P07_Toxicity_Not_Indication": "P07_Toxicity_Not_Indication",
    "B99_TCM_Research_Roadmap": "B99_TCM_Research_Roadmap",
    "P11_Th2_Immune_Fingerprint": "P11_Th2_Immune_Fingerprint",
    "P04_Pathogenic_Axis_Endorsement": "P04_Pathogenic_Axis_Endorsement",
    "P09_AD_Alarmin_Axis": "P09_AD_Alarmin_Axis",
    "P01_Compound_Level_PICO_Anchoring": "P01_Compound_Level_PICO_Anchoring"
  },
  "facets": {
    "tags": [
      [
        "drug-repurposing",
        10
      ],
      [
        "methodology",
        9
      ],
      [
        "atopic-dermatitis",
        6
      ],
      [
        "ChEMBL",
        6
      ],
      [
        "evaluation-reform",
        6
      ],
      [
        "polypharmacology",
        6
      ],
      [
        "attribution",
        5
      ],
      [
        "evidence-grading",
        4
      ],
      [
        "synergy",
        4
      ],
      [
        "aggregation",
        3
      ],
      [
        "falsification",
        3
      ],
      [
        "ground-truth",
        3
      ],
      [
        "phytochemistry",
        3
      ],
      [
        "safety",
        3
      ],
      [
        "specificity",
        3
      ],
      [
        "target-deconvolution",
        3
      ],
      [
        "TSLP",
        3
      ],
      [
        "acne",
        2
      ],
      [
        "alarmin",
        2
      ],
      [
        "benchmark",
        2
      ],
      [
        "checkpoint",
        2
      ],
      [
        "contamination",
        2
      ],
      [
        "cross-domain-analogy",
        2
      ],
      [
        "crosswalk",
        2
      ],
      [
        "cytokine",
        2
      ],
      [
        "formulation",
        2
      ],
      [
        "herbal-medicine",
        2
      ],
      [
        "honest-disclosure",
        2
      ],
      [
        "hypothesis-generation",
        2
      ],
      [
        "immune-fingerprint",
        2
      ],
      [
        "latticework",
        2
      ],
      [
        "literature-retrieval",
        2
      ],
      [
        "mechanism-axis",
        2
      ],
      [
        "mechanism-of-action",
        2
      ],
      [
        "natural-products",
        2
      ],
      [
        "pathogenesis",
        2
      ],
      [
        "phototoxicity",
        2
      ],
      [
        "PICO",
        2
      ],
      [
        "polyphenol",
        2
      ],
      [
        "psoriasis",
        2
      ],
      [
        "recall",
        2
      ],
      [
        "Th2",
        2
      ],
      [
        "therapeutic-hypothesis",
        2
      ],
      [
        "validation",
        2
      ],
      [
        "aristolochic-acid",
        1
      ],
      [
        "background-signal",
        1
      ],
      [
        "barrier-dysfunction",
        1
      ],
      [
        "baseline",
        1
      ],
      [
        "benchmark-reform",
        1
      ],
      [
        "breadth",
        1
      ],
      [
        "clustering",
        1
      ],
      [
        "comparative-analysis",
        1
      ],
      [
        "complementary-methods",
        1
      ],
      [
        "counter-recommendation",
        1
      ],
      [
        "coverage-gap",
        1
      ],
      [
        "data-model",
        1
      ],
      [
        "data-reduction",
        1
      ],
      [
        "dermal-absorption",
        1
      ],
      [
        "direction",
        1
      ],
      [
        "disease-specificity",
        1
      ],
      [
        "downgrade",
        1
      ],
      [
        "ecological-fallacy",
        1
      ],
      [
        "endorsement",
        1
      ],
      [
        "exclusion",
        1
      ],
      [
        "horizontal-integration",
        1
      ],
      [
        "hypothesis",
        1
      ],
      [
        "IC50",
        1
      ],
      [
        "IL-33",
        1
      ],
      [
        "indication-expansion",
        1
      ],
      [
        "keratinocyte",
        1
      ],
      [
        "leakage",
        1
      ],
      [
        "lineage",
        1
      ],
      [
        "literature-mining",
        1
      ],
      [
        "methodology-evolution",
        1
      ],
      [
        "methodology-transfer",
        1
      ],
      [
        "methoxsalen",
        1
      ],
      [
        "novelty-assessment",
        1
      ],
      [
        "PAINS",
        1
      ],
      [
        "pchembl",
        1
      ],
      [
        "phenotypic-screening",
        1
      ],
      [
        "potency",
        1
      ],
      [
        "prescriptive",
        1
      ],
      [
        "prior-art",
        1
      ],
      [
        "prioritization",
        1
      ],
      [
        "provenance",
        1
      ],
      [
        "PUVA",
        1
      ],
      [
        "quantitative-exposure",
        1
      ],
      [
        "query-design",
        1
      ],
      [
        "reproducibility",
        1
      ],
      [
        "risk-assessment",
        1
      ],
      [
        "risk-benefit",
        1
      ],
      [
        "roadmap",
        1
      ],
      [
        "safrole",
        1
      ],
      [
        "self-correction",
        1
      ],
      [
        "Simpsons-paradox",
        1
      ],
      [
        "STAT",
        1
      ],
      [
        "STAT3",
        1
      ],
      [
        "STAT6",
        1
      ],
      [
        "statistics",
        1
      ],
      [
        "target-family",
        1
      ],
      [
        "TCM",
        1
      ],
      [
        "topical",
        1
      ],
      [
        "toxicology",
        1
      ],
      [
        "traceability",
        1
      ]
    ],
    "asjc_label": [
      [
        "Pharmacology",
        24
      ],
      [
        "Pharmacology-Medical",
        18
      ],
      [
        "ModellingSimulation",
        11
      ],
      [
        "CS-Apps",
        10
      ],
      [
        "Immunology-Allergy",
        8
      ],
      [
        "Immunology",
        7
      ],
      [
        "Organic-Chemistry",
        6
      ],
      [
        "Dermatology",
        5
      ],
      [
        "MolecularBiology",
        4
      ],
      [
        "Toxicology",
        4
      ],
      [
        "AI",
        1
      ],
      [
        "Medicine-general",
        1
      ],
      [
        "Statistics-Probability",
        1
      ]
    ],
    "cpc_label": [
      [
        "medical-diagnosis-computing",
        20
      ],
      [
        "chemoinformatics-QSAR",
        18
      ],
      [
        "plant-derived-medicinal",
        13
      ],
      [
        "bioinformatics-visualisation",
        7
      ],
      [
        "ML-in-chemistry",
        5
      ],
      [
        "cosmetic-preparations",
        2
      ]
    ],
    "domain": [
      [
        "TCM",
        27
      ],
      [
        "Pharma",
        24
      ],
      [
        "BioMed",
        13
      ],
      [
        "AI",
        2
      ]
    ],
    "field": [
      [
        "chemoinformatics",
        11
      ],
      [
        "ethnopharmacology",
        10
      ],
      [
        "drug-repurposing",
        9
      ],
      [
        "evaluation-methodology",
        7
      ],
      [
        "immunodermatology",
        7
      ],
      [
        "evidence-synthesis",
        4
      ],
      [
        "pharmacology",
        4
      ],
      [
        "immunology",
        3
      ],
      [
        "toxicology",
        3
      ],
      [
        "formulation-science",
        2
      ],
      [
        "dermatology",
        1
      ],
      [
        "risk-assessment",
        1
      ],
      [
        "statistics",
        1
      ]
    ],
    "claim_type": [
      [
        "methodological",
        11
      ],
      [
        "empirical",
        3
      ],
      [
        "hypothetical",
        1
      ]
    ],
    "status": [
      [
        "stable",
        25
      ],
      [
        "wip",
        2
      ]
    ],
    "relation_type": [
      [
        "analogy",
        2
      ],
      [
        "debate",
        2
      ],
      [
        "evolution",
        1
      ]
    ]
  },
  "health": {
    "cards": 27,
    "byType": {
      "point": 15,
      "line": 5,
      "plane": 5,
      "body": 2
    },
    "typedEdges": 120,
    "mentions": 203,
    "brokenLinks": 0,
    "asymmetric": 1,
    "noOutbound": 0,
    "byKind": {
      "asymmetric-causal": 1
    },
    "issues": [
      {
        "kind": "asymmetric-causal",
        "severity": "warn",
        "card": "P11_Th2_Immune_Fingerprint",
        "target": "P09_AD_Alarmin_Axis",
        "note": "parts 單向宣告，對側未回填"
      }
    ]
  }
};
