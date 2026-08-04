# 計劃書 — 用 Research Pipeline 重建兩份 Ground Truth 文件

> **建立日**: 2026-07-08
> **目的**: 驗證現有 `/research` 9 步 pipeline 能否重建出兩份人工整理文件等級的資訊,並量化重建率
> **狀態**: 待審閱(尚未執行任何 pipeline)

---

## 0. 這份計劃在回答什麼問題

使用者提問:「把這兩份文件當 ground truth,我的 research skill 能不能透過一系列分析得到同等資訊?如果可以,怎麼做?」

兩份 ground truth:
- **A. Botanical Medicine for Cary.pptx** — Bio-dtek 的 BHLA-18 投資募資簡報(53 頁)
- **B. Mechanism of chronic inflammatory skin diseases.docx** — BHLA-18 背後的科學機制證據檔

本計劃的產出**不是**「生一份長得像的文件」,而是:
1. 一套可執行的重建流程(哪些 session、哪一步、什麼順序)
2. 一張**逐條比對表**(pipeline 產出 vs. ground truth),量化 recall / precision
3. 一份「pipeline 能力邊界」的實測結論

---

## 1. 第一步永遠是:拆解 ground truth,分類可重建性

在跑任何 pipeline 前,先把兩份文件拆成內容原子,分成三類。**只有第一類值得用 pipeline 重建**;第二、三類先標記為「pipeline 邊界外」,不浪費 token。

### 分類規則

| 類別            | 定義                                | 處置            |
| ------------- | --------------------------------- | ------------- |
| **C1 公開可重建**  | 來自公開學術文獻 / 公開資料庫,任何人都能查到          | ✅ 進入重建流程      |
| **C2 公開但非學術** | 公開資訊,但在網頁 / 商業報告,非學術 pipeline 主戰場 | 🟡 視資料源決定是否納入 |
| **C3 私有資產**   | 公司內部資料:臨床原始數據、專屬配方、募資與估值決策        | ❌ 標記為邊界外,不重建  |

### 拆解結果(兩份文件逐塊分類)

| 內容原子 | 來源 | 類別 | 重建靠哪一步 |
|---|---|---|---|
| AD 免疫機轉(Th2 / IL-4/13/31 / TSLP) | Word §1 | C1 | search→fulltext→sota |
| 乾癬機轉(IL-23/IL-17 軸、cDC3) | Word §1 | C1 | search→fulltext→sota |
| 痤瘡機轉(Th1+Th17、C. acnes、TLR-2) | Word §1 | C1 | search→fulltext→sota |
| 表皮細胞×誘導者×cytokine×疾病 對照表 | Word §1 | C1 | sota + 跨 session 手動彙整 |
| 五味藥材→天然化合物→抑制哪些 cytokine | Word §2 | C1 | search→fulltext→sota(每味藥一輪) |
| 每條機制的可追溯文獻 | Word §2 | C1 | export(.bib)|
| 「白附子/細辛僅作賦形劑」配方決策 | Word §2 | **C3** | 不重建(私有配方知識) |
| iBNC 平台原理(界面活性劑奈米載體) | 簡報 | C2 | 只能重建「這類技術公開常識」,非專屬參數 |
| 臨床 6 案例、8 週無 AE、TEWL 改善 | 簡報 | **C3** | 不重建(原始臨床數據) |
| 競品 / 市場 / 藥價 / FDA 核准清單 | 簡報 | C2 | 需 web 工具,非學術 pipeline 主戰場 |
| 募資結構、估值 76M、股權表 | 簡報 | **C3** | 不重建(商業決策) |

### 拆解後的量化預期

- **Word 文件**:C1 佔約 85%,C3 佔約 15% → **理論重建上限 ~85%**
- **簡報**:C1 佔約 5%,C2 佔約 20%,C3 佔約 75% → **理論重建上限 ~25%**,核心資產 0%

> **結論(決定範圍)**:重建工作**只鎖定 Word 文件**。簡報留給「能力邊界說明」章節即可,不投入重建。

---

## 2. 核心洞察:Word 文件要走 pipeline 的「兩條腿」

你既有的 [20260630 AD session](20260630_atopic-dermatitis-pathway-landscape/) 偏重了「資料庫腿」(Open Targets / KEGG / GWAS / ChEMBL),產出的是靶點 ranking。但 Word 文件的機制敘述其實來自兩種不同性質的知識,要用 pipeline 的兩條不同的腿:

| | 腿 A:資料庫路線 | 腿 B:精讀路線 |
|---|---|---|
| **適用** | Word §1 疾病機轉(細胞激素×通路是結構化知識) | Word §2 藥材機制(來自單篇 in-vitro / 動物論文) |
| **典型句子** | 「JAK-STAT 是 AD 免疫軸核心」 | 「Phellopterin 抑制 IL-4 誘導的 STAT3 活化」 |
| **在資料庫裡?** | 有(KEGG/Open Targets) | 沒有,只在單篇論文的 Results | 
| **pipeline 主力步驟** | init→search→(可加資料庫抓取)→sota | search→screen→**fulltext**→sota→export |

> **關鍵**:Word §2 的重建**不能**靠 AD session 那套資料庫腳本,必須靠 `research-fulltext` 精讀單篇論文萃取機制句。這是同一個 pipeline 的不同用法,不是能力缺陷。

---

## 3. 執行流程(分兩個 Task,可並行)

### Task A — 重建 Word §1(三疾病免疫機轉)

**軌道 = Open Targets 廣度掃描(選深探對象)→ 文獻精讀(建機轉表)的漏斗。** 詳細逐步見 [PLAN_taskAB_execution.md](PLAN_taskAB_execution.md) Task A。

> ⚠️ **現況更正**:AD 既有 [20260630 session](20260630_atopic-dermatitis-pathway-landscape/) **沒跑過 9 步 pipeline**(無 shortlist、無全文),它跑的是自訂 Open Targets 靶點軌道,產「關聯地圖」非「致病機轉敘事」。三疾病對 Word §1 起跑線相同,都要走文獻精讀重建機轉。

| 步驟 | 動作 | 產出 |
|---|---|---|
| A-0 | Open Targets 掃靶點排三榜(AD 已有;乾癬/痤瘡補跑),選**紅海組 + 白地組**各 2–3 個 | 深探對象清單 |
| A-1 | AD:讀既有三榜選對象後,跑文獻精讀(search→screen→fulltext→機轉 sota) | AD 機轉表列 + 更優解 |
| A-2 | `/research new "immunopathology of psoriasis..."` → 文獻精讀到 step6 | 乾癬機轉表列 + 更優解 |
| A-3 | `/research new "immune mechanisms of acne..."` → 文獻精讀到 step6 | 痤瘡機轉表列 + 更優解 |
| A-4 | **手動收尾**:紅海組三疾病表縱向合併(測 recall);白地組發現套更優解判準(測目標 3) | 機轉大表 + 更優解清單 |

> ⚠️ **pipeline 不自動做跨 session 合併**,A-4 是人工 / agent 收尾步驟,需明確納入工時。
> **選對象邏輯**:紅海組(高分已成藥)深探可對上 Word §1 → 測「有沒有包含 GT」;白地組(高遺傳零藥)深探超出 Word → 測「有沒有更優解」。一個靶點無法同時測兩者,故兩組並跑。

### Task B — 重建 Word §2(五味藥材分子機制)

**這是 pipeline 最漂亮的用法**,五味藥各一個 mini-session,以主要天然化合物當 PICO 的 Intervention:

| Session | 藥材 | 化合物(Intervention) | PICO 查詢方向 |
|---|---|---|---|
| B-1 | 白朮 | Atractylenolide III | anti-inflammatory, NO/TNF-α/IL-6, MAPK/NF-κB, mast cell TSLP |
| B-2 | 白芷 | Imperatorin / Phellopterin | atopic dermatitis, STAT3, keratinocyte TSLP/IL-33, IgE |
| B-3 | 白芨 | Militarine / coelonin | LPS-induced IL-1β/IL-6/TNF-α, Bletilla striata |
| B-4 | 白蘞 | Gallic acid / Catechin | TNF-α/IL-6/IL-8, contact dermatitis, Ampelopsis |
| B-5 | 白茯苓 | Pachymic acid | leukotriene B4, LPS IL-1/IL-6/TNF-α, ERK1/2 p38 |

每個 session 走:`search → screen → export → fulltext → sota`

- **export 步驟直接產出 .bib** → 對應 Word §2 表格最右欄的文獻列,**零幻覺、每條機制可回溯 PMID**(這是 pipeline 相對人工整理的最大優勢)
- **收尾**:五個 sota 收斂成「藥材 | 化合物 | 抑制 cytokine | 文獻」表,對標 Word §2 大表

---

## 4. 驗證環節(本計劃的真正價值)

把文件當 ground truth,重點不是「生出一份像的」,而是**量化 pipeline 對已知正確答案的重建率**。對 Task A / B 的每一張重建表,做三向比對:

| 標記 | 意義 |
|---|---|
| ✅ 命中 | pipeline 獨立找到,與 ground truth 一致 |
| ⚠️ 部分 | 找到相關機制但表述 / 顆粒度不同 |
| ❌ 漏掉 | ground truth 有,pipeline 沒找到 |
| ➕ 新增 | **pipeline 找到但 ground truth 沒寫**(補了人工盲點,最有價值) |

**產出兩個指標**:
- **Recall** = ✅ / (✅ + ⚠️ + ❌) — pipeline 找回多少已知正確答案
- **Precision 代理** = 用「➕ 新增」中有文獻支持的比例,反映 pipeline 是否亂加

> 最終得到的不是「一份類似文件」,而是**你 pipeline 的實測基準分數 + 一份差異清單**(哪些機制 pipeline 系統性漏掉、哪些反而補強)。

---

## 5. 待使用者拍板的兩個岔路

執行前需先決定,會大幅影響工時與產出:

### 岔路一:重建範圍(選一)
- **(a) 窄範圍 POC** — 只挑 Word §2 一味藥(建議白芷 Phellopterin,機制最具體),完整跑一遍 + 逐條比對,先證明方法可行 ← **建議先做這個**
- **(b) 完整重建 Word §2** — 五味藥全跑 + 合併比對
- **(c) 完整重建整份 Word** — Task A + Task B 全做
- **(d) 只要能力評估報告** — 不跑 pipeline,純分析(零 token)

### 岔路二:資料源(可複選)
- **學術文獻 + PubMed/arXiv**(pipeline 預設)— 最嚴謹、可產 .bib,但可能漏中藥藥理網頁 / 中文文獻
- **加開放網頁搜尋(WebSearch/WebFetch)**— 覆蓋率更接近 Word,但這部分不進 .bib、可追溯性弱
- **加靶點/通路資料庫(Open Targets/KEGG)**— 主要幫 Word §1 疾病機轉,對 §2 藥材化合物幫助有限

---

## 6. 一頁流程圖(邏輯總覽)

```
兩份 ground truth
      │
      ▼
[1] 拆解成內容原子 → 分類 C1/C2/C3
      │
      ├─ C3 私有資產 ──────────────► 標記邊界外,不重建
      ├─ C2 公開非學術 ───────────► 視資料源決定
      └─ C1 公開可重建
             │
     ┌───────┴────────┐
     ▼                ▼
 Task A(§1 疾病)   Task B(§2 藥材)
 資料庫腿           精讀腿
 AD(已有)+乾癬+痤瘡  五味藥×mini-session
 → sota            → fulltext→sota→export(.bib)
     │                │
     └───────┬────────┘
             ▼
     [4] 逐條比對 ground truth
     ✅命中 / ⚠️部分 / ❌漏 / ➕新增
             ▼
     Recall + Precision + 差異清單
     = pipeline 實測基準分數
```

---

## 7. 建議的執行順序

1. **先做岔路一的 (a) 窄範圍 POC**(白芷 Phellopterin 一味藥,約 1 個 session)
2. 跑完做完整比對,得出這一味的 recall
3. 若 recall 令人滿意 → 擴大到 Task B 全五味 → 再到 Task A
4. 若 recall 不理想 → 先調整資料源(岔路二)或 PICO 查詢,再擴大

> 理由:先用最小成本驗證「方法可行 + 比對框架有效」,再決定要不要投入完整重建。避免一次跑十個 session 才發現比對框架要重做。
