---
session_id: "20260729"
topic: "七白散反向適應症探索 — 從配方化合物反推適應症潛能"
date: "2026-07-29"
status: "PLAN — 待 Checkpoint 0 核准後執行"
parent_session: "20260709_chinese_medicine_demo"
direction: "reverse (formula → compound → target → indication)"
---

# PLAN — 七白散反向適應症探索（Reverse Indication Discovery）

> **配方**: 七白散 = 白朮、白芨、白蘞、白茯苓、白附子、白芷、細辛
> **母 session**: [20260709_chinese_medicine_demo](../) — 已完成正向（疾病→機轉→藥材定位）
> **本 session**: 反向（配方→化合物→靶點→適應症）
> **一句話目標**: 回答「七白散**到底可能可以治什麼**」——把配方的適應症潛能空間畫完整，並區分已知 / 有理據的擴展 / 僅假設 / 應刷除。

---

## 一、問題定義 — 這次的方向是反的

使用者原話：**「我們通常會得到一個配方，大概知道有什麼療效，但我們不知道他有多少潛能。」**

翻成可執行的技術命題：

> **七白散化合物集合的靶點譜（target space），映射到疾病空間後覆蓋了哪些適應症；其中哪些是已知的、哪些是未被聲稱但有機轉理據的。**

前者是驗證，**後者（白地適應症 whitespace indications）才是本 session 真正的產出**。

### 與母 session 的方向對照

| | 母 session（20260709，已完成） | 本 session（20260729） |
|---|---|---|
| 方向 | 疾病 → 找機轉 → 看藥材打不打得中 | **配方 → 化合物 → 靶點 → 反推能治什麼病** |
| 起點 | AD / 乾癬 / 痤瘡（3 個**已知**適應症） | 七味藥的**全化合物池** |
| 問的問題 | 「這方對這病有沒有理據？」 | 「這方**到底還能治什麼**？」 |
| 技術名稱 | Target-based mechanism mapping | **Indication expansion / drug repositioning** |
| 適應症天花板 | 由人選的疾病決定（3 個） | 由化合物的靶點譜決定 ← **這就是「潛能」** |
| 藥材涵蓋 | 5 味（白附子/細辛排除） | **7 味全跑**（見 §三） |

---

## 二、方法論反轉 — 本案技術核心

母 session 建立的正向鏈（使用者親自定過順序規則「A 必先於 B」）：

```
疾病 →[Task A 致病機轉]→ cytokine 清單 →[Task B MoA 定位]→ 藥材重不重要
```

反向鏈條倒過來跑，但**證據方向不能倒**：

```
七味藥 →[化合物池]→ 靶點譜 →[靶點-疾病關聯]→ 候選適應症 →[致病機轉回查]→ 理據強度
        L1 成分文獻      L2 資料庫       Open Targets 反查    mechanism-mapper
        Step 1          Step 2          Step 3               Step 5
```

### ⚠️ 反向鏈的致命弱點與防線（決定成敗）

**弱點**：反向鏈第 3 步（靶點 → 疾病）給的是**關聯（association）不是因果（causation）**。TNF-α、IL-6 這類泛發炎靶點幾乎關聯到所有發炎疾病，照單全收會得到一張「七白散能治 200 種病」的表——**這是此類分析最典型的失敗模式：看起來成果豐碩，實際毫無資訊量。**

**防線**：候選適應症一律**回頭跑一次正向 pathogenesis**（Step 5），確認化合物打的靶點落在該病的**核心致病軸**而非邊緣。

> 這正是母 session 已驗證有效的 **A×B 交叉定位**邏輯（[TASK_B §三](../TASK_B_remaining4_moa_and_recall.md)），只是這次用途從「背書」改為「篩選」。
> **泛靶點命中的疾病會在 Step 4–5 被大量刷掉——那是預期行為，不是失敗。** 刷除清單本身是交付物（Step 4），不做靜默截斷。

---

## 三、七味藥處理分級 — 為什麼要把白附子、細辛跑回來

母 session 明確排除兩味：

> 「白附子、細辛在 Word 中僅作賦形劑（C3 私有配方決策）→ **不跑 session**」
> — [PLAN_taskAB_execution.md:279](../PLAN_taskAB_execution.md)

**本 session 必須把它們跑回來。** 理由：「賦形劑」是**配方決策**（原方作者的用藥意圖），不是**化合物事實**。反向探索問的是「化合物有什麼潛能」——依原作者意圖預先排除，等於在畫潛能空間之前先閹割它，與本 session 目的直接衝突。細辛的 asarone、白附子的成分各有明確藥理文獻，屬於潛能空間的一部分。

| 藥材 | 母 session 狀態 | 本 session 處理 |
|---|---|---|
| 白朮 | ✅ Atractylenolide III 已建 | 繼承 + 擴充全化合物池 |
| 白芨 | ✅ coelonin / militarine 已建 | 繼承 + 擴充 |
| 白蘞 | ✅ gallic acid / Ampelopsis 已建 | 繼承 + 擴充 |
| 白茯苓 | ✅ Pachymic acid 已建 | 繼承 + 擴充 |
| 白芷 | ✅ Phellopterin（POC 最深） | 繼承 + 補既有 search 缺口 |
| **白附子** | ❌ 從未跑 | **全新建立** |
| **細辛** | ❌ 從未跑 | **全新建立**（含安全性專節，見 §五） |

---

## 四、七步執行計劃

### Step 0 — 建 session + 反向框架定型
- 產 `step0_session_config.json`。
- 定義**反向 PICO**：Intervention = 七白散化合物集合；Outcome = **候選適應症清單 + 理據等級**（不是 cytokine——這是與母 session 最大的框架差異）。
- **把 §二「泛靶點防線」的判定規則凍結進 config**，避免後續執行時放水。
- 產出：`step0_session_config.json`

### Step 1 — 化合物池建立（七味藥，L1+L2）
- 每味藥列出有文獻紀錄的活性成分，來源 PubChem / 中藥資料庫 + 成分分析文獻，每個化合物帶 **PubChem CID**。
- 母 session 已建的 5 味核心化合物**直接繼承不重跑**，只做擴充。
- 產出：`step1_compound_pool.md`（預期 40–80 個化合物）
- ⚠️ **Checkpoint 1（人工）**：確認化合物池覆蓋度，特別是新跑的白附子/細辛。

### Step 2 — 靶點譜（compound → target）
- 逐化合物查 **ChEMBL 實測活性** + **SwissTargetPrediction 預測靶點**。
- **兩者分欄不混寫**：實測 = 證據；預測 = 假設。（紅線同 [REPORT_layer3_docking.md §5](../REPORT_layer3_docking.md)）
- 複用母 session 既有腳本 `fetch_moa_direction.py`（查 ChEMBL action_type 推抑制/活化方向）。
- 產出：`step2_target_space.md` + `data/targets.json`

### Step 3 — 靶點 → 疾病反查（候選適應症生成）
- 用 **Open Targets 反查**每個靶點的疾病關聯，聚合成候選適應症清單。
- 依「幾個化合物打中 / 靶點-疾病關聯分數」初排序。
- 產出：`step3_candidate_indications.md`（預期 30–60 個候選，**含大量雜訊，這是正常的**）

### Step 4 — 泛靶點過濾（防線關卡）⚠️
- 刷掉「只因 TNF-α / IL-6 等泛發炎靶點而上榜」的疾病。
- **保留條件**（滿足其一）：
  1. 命中該病的**非泛靶點特異靶點**；
  2. **多化合物協同**命中同一條致病軸。
- 產出：`step4_filtered_shortlist.md` + **明確記錄刷掉了什麼、為什麼**（no silent truncation）
- ⚠️ **Checkpoint 2（人工）**：確認過濾強度是否合理（過鬆 = 雜訊淹沒；過嚴 = 潛能被砍）。

### Step 5 — 存活候選跑正向 pathogenesis 背書
- 對每個存活候選適應症，用 `mechanism-mapper` **pathogenesis mode** 建致病軸。
- 確認化合物打的靶點**在不在核心軸上**——沿用母 session 已驗證的 A×B 交叉定位方法。
- 產出：`step5_moa_disease_crosswalk.md`

### Step 6 — 適應症分級總表（核心交付物）

| 等級 | 定義 | 證據要求 |
|---|---|---|
| **A 已知適應症** | 皮膚美白/發炎、AD/乾癬/痤瘡 | 母 session 已證；此處為**內部效度檢查** |
| **B 有機轉理據的擴展適應症** | 靶點落在核心致病軸 | **PMID 必備** ← 本 session 的真正產出 |
| **C in-silico 假設** | 僅預測靶點支持 | 標記「待實驗」，不進已驗證欄 |
| **D 已刷除** | 泛靶點雜訊 | 附刷除理由 |

- 產出：`step6_indication_landscape.md`

> **A 級的特殊作用 — 內建 sanity check**：反向流程跑完，若 AD / 乾癬 / 痤瘡**沒有自己浮上來**，代表方法失效。母 session 的正向結果正好當這條 pipeline 的**對照組**——這是本專案能做、而一般 repositioning 研究做不到的驗證。

### Step 7 —（選配）paper-outline
- 既有 `paper-outline` skill 可直接把本 session 轉成論文大綱。

---

## 五、必須先講的三個限制

1. **細辛有真實安全性議題**
   含馬兜鈴酸（aristolochic acid）風險 + asarone 肝毒性，屬實際監管議題。任何細辛相關適應症建議**必須併列安全性註記**，否則本報告在實務上不可用。→ **單獨列一節，不埋在表格裡。**

2. **靶點預測 ≠ 結合 ≠ 有效**
   SwissTargetPrediction 產物與母 session docking 報告定的紅線同級——一律標 `in-silico 假設，待實驗`，**絕不進已驗證欄**。

3. **這是機轉層的適應症假設，不是臨床建議**
   全案輸出「值得研究的方向」，不是「可以拿來治病」。劑量、生體可用率、複方交互作用**全部不在射程內**。

---

## 六、範圍界定

| | 內容 |
|---|---|
| **IN** | 七味藥化合物池、靶點譜、候選適應症生成、泛靶點過濾、機轉背書、分級總表 |
| **OUT** | docking 實跑（除非另行要求）、臨床試驗設計、劑量/PK、複方配伍理論、市場分析 |

---

## 七、兩個待決策項（Checkpoint 0）

| # | 決策 | 預設（未指示則照此執行） |
|---|---|---|
| 1 | 廣度 vs 深度 | **先廣後深**：Step 1–4 求廣（把潛能空間畫完整，才回答得了「有多少潛能」）；Step 5–6 只對存活者求深 |
| 2 | 細辛/白附子跑不跑 | **跑**，理由見 §三。若有配方上的排除考量，在執行前提出較省事 |

---

## 八、產出檔案清單（本資料夾）

```
20260729_qibaisan-indication-expansion/
├── PLAN.md                          ← 本文件
├── step0_session_config.json
├── step1_compound_pool.md           ← Checkpoint 1
├── step2_target_space.md
├── step3_candidate_indications.md
├── step4_filtered_shortlist.md      ← Checkpoint 2
├── step5_moa_disease_crosswalk.md
├── step6_indication_landscape.md    ← 核心交付物
└── data/
    ├── compounds.json
    ├── targets.json
    └── indications.json
```
