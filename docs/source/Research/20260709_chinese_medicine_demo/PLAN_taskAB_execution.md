# 執行手冊 — Task A(免疫機轉)與 Task B(分子機制)逐步拆解

> **建立日**: 2026-07-08
> **配套**: 承接 [PLAN_reconstruct_ground_truth.md](PLAN_reconstruct_ground_truth.md) §3
> **狀態**: 階段一(工程驗證,B-2 白芷)執行中
> **依據**: 已核對 research-init / search / screen / fulltext / sota / export 六個 sub-skill 的實際 I/O

- Task A(疾病機轉 / Pathogenesis)問:「病是怎麼發生的?」——哪個細胞分泌哪個 cytokine 把病推起來。
- Task B(MoA)問:「藥怎麼把病擋下來?」——化合物打在哪個分子節點、把哪條路徑關掉。
---

## 讀這份手冊前要記住的一件事

兩個 Task 都跑同一條 9 步 pipeline,但**重心完全不同**:

- **Task A(疾病機轉)** 的難點在 **PICO 設計 + SOTA 綜整**。papers 好找(免疫學綜述多),挑戰是把「哪個細胞在哪個疾病被誰誘導分泌什麼」這種**結構化知識**從綜述裡萃取成一張表。→ 重心在 **step1 + step6**。
- **Task B(藥材機制)** 的難點在 **search 找得到論文 + fulltext 精讀萃取**。機制句(「Phellopterin 抑制 IL-4 誘導的 STAT3」)藏在單篇 in-vitro 論文的 Results 裡,綜述不會幫你整理好。→ 重心在 **step2 + step5**。

寫 PICO、選 checkpoint 處置、設計比對表時,都要照這個重心差異調整力道。

---

# TASK A — 免疫機轉(重建 Word §1)

**目標產物**:一張「表皮細胞類型 × 誘導者 × 誘導的 cytokine × 對應疾病」對照表,對標 Word §1 的大表(涵蓋 AD / 乾癬 / 痤瘡 三疾病),並在此之上點出「比 Word 更優」的機轉發現。

## A 的整體結構 = 廣度掃描 → 深度精讀 的漏斗

Task A 不是單一軌道,是兩條互補軌道串成的漏斗。這是本次修訂的核心觀念:

```
[廣度] Open Targets 掃全疾病靶點 → 三榜排序(綜合/驗證度/白地)
                    │
        ┌───────────┴───────────┐
        ▼                       ▼
   選 2–3 個紅海靶點         選 2–3 個白地靶點
   (IL-13, IL-4R, TSLP…)    (IL7R, IL1RL1, IL22…)
        │                       │
   [深度] 文獻精讀軌道(search→screen→fulltext→機轉 sota,同一套流程)
        │                       │
        ▼                       ▼
   對得上 Word §1?          Word §1 沒寫的機轉?
   → 測「有沒有包含 GT」     → 測「有沒有更優解」
        └───────────┬───────────┘
                    ▼
          細胞×cytokine 機轉表 + 更優解清單
```

**為什麼要紅海 + 白地兩組一起深探**(對應使用者三點目標):
- **紅海組**(Open Targets 綜合榜高分、已成藥):Word §1 講的就是 IL-4/IL-13/TSLP/Th2 這些主流機轉 → 深探紅海才對得上 GT,才能算 **recall(目標 2:有沒有包含 GT)**。
- **白地組**(高遺傳、零 AD 藥、機轉未明):Word §1 沒寫的東西才可能「更好」→ 深探白地才測得到 **更優解(目標 3)**。
- 只選一組會漏測另一個目標,所以兩組必須一起跑。

> **Open Targets 軌道的定位**:它**不是**可省略的佐證,而是**漏斗的入口**——負責從數千個靶點裡科學地選出「該深探哪些」,取代憑感覺挑靶點。它與文獻精讀軌道**不衝突、是互補**。

## 釐清:A-AD 既有 session 到底是什麼

⚠️ **重要更正**(取代舊版「AD 補機轉 sota」的說法):

[20260630 session](20260630_atopic-dermatitis-pathway-landscape/) **沒有跑過標準 9 步 pipeline**——它沒有 `step3_shortlist.json`、沒有 `step5_full_text/`。它跑的是**一條自訂的靶點基因體軌道**(8 個 `fetch_*.py`:Open Targets / KEGG / STRING / GWAS / ChEMBL)。

- 該 session 的檔名 `step1`~`step7` 是**它自己的批次編號(Batch 1–7)**,**不是** pipeline 的九步。同名不同物,不要混淆。
- 它產出的是「AD 3207 靶點的關聯評分 + ranking」,是**統計關聯地圖**,**不是** Word §1 那種「誰誘導誰、誰分泌什麼」的**細胞層級致病機轉敘事(pathogenesis narrative)**。這種敘事不在靶點資料庫裡,只在免疫學綜述正文裡。

**因此三疾病對 Word §1 的起跑線相同**:A-AD 不能吃 Open Targets 老本,它跟乾癬、痤瘡一樣都要走文獻精讀軌道。A-AD 的 Open Targets 資料**不浪費**——它正好當漏斗入口(見上),幫 AD 選紅海/白地深探對象;但機轉敘事本身,三疾病都得從全文精讀重建。

## A 的子線(修正版)

| 子線 | 疾病 | 廣度入口 | 深度軌道 | 終點 |
|---|---|---|---|---|
| A-AD | 異位性皮膚炎 | **已有** Open Targets 三榜(直接用) | 文獻精讀(紅海組+白地組) | 機轉表 AD 列 + 更優解 |
| A-PsO | 乾癬 | 需補跑 Open Targets 掃描 | 文獻精讀(紅海組+白地組) | 機轉表乾癬列 + 更優解 |
| A-Acne | 痤瘡 | 需補跑 Open Targets 掃描 | 文獻精讀(紅海組+白地組) | 機轉表痤瘡列 + 更優解 |

三疾病的**深度軌道步驟完全同構**,以下用 A-PsO 當範本詳列;A-AD / A-Acne 照抄換主題(A-AD 省掉「補跑 Open Targets」因為已有)。

### A-PsO 逐步(乾癬,新 session)

**Step 0 — 廣度入口:Open Targets 選深探對象**

先用 AD session 那套 `fetch_opentargets.py` 手法,以乾癬疾病 ID(如 MONDO psoriasis)掃靶點,排出三榜。從中選:
- **紅海組 2–3 個**:綜合榜高分 + 已成藥(乾癬預期是 IL-17A/IL-23/TNF 軸,如 IL17A、IL23A、TNF)→ 深探它們對得上 Word 乾癬列。
- **白地組 2–3 個**:高遺傳 + 低競品(機轉未充分闡明者)→ 深探它們找更優解。

> A-AD 此步跳過:直接讀既有 session 的 `step6_pathway_ranking.md` 三榜,紅海取 IL13/IL4R,白地取 IL7R/IL1RL1。

**Step 1 — init(重心步驟,決定成敗)**

呼叫 `/research new "immunopathology of psoriasis: IL-23/IL-17 axis, IL-17+ T cells, cellular sources"`

PICO 要這樣設計(關鍵:Population 是「細胞/組織」不是「病人」,因為我們要的是機轉不是療效):

**Step 1 — init(重心步驟,決定成敗)**

呼叫 `/research new "immunopathology of psoriasis: IL-23/IL-17 axis, IL-17+ T cells, cellular sources"`

PICO 要這樣設計(關鍵:Population 是「細胞/組織」不是「病人」,因為我們要的是機轉不是療效):

| PICO | 填法 | 理由 |
|---|---|---|
| **P** Population | 乾癬病灶皮膚的表皮/真皮免疫細胞(T cells, DCs, keratinocytes) | 鎖定「細胞層級」而非臨床療效 |
| **I** Intervention | 發炎級聯的細胞激素訊號(IL-23/IL-17 軸) | 對標 Word 的 cytokine 欄 |
| **C** Comparison | 正常皮膚 / 其他發炎皮膚病 | 讓「乾癬特異」浮現 |
| **O** Outcome | 哪個細胞、被誰誘導、分泌哪些 cytokine | **直接對應機轉表四欄** |

5 條 query 中,**Q3(Mechanism)最關鍵**,要明確指向 "cellular source of IL-23", "keratinocyte cytokine production psoriasis", "Th17 Tc17 differentiation skin"。Q4(methodology)可放鬆——機轉綜述不需 RCT。

> ⚠️ **Checkpoint 1 在這裡**:pipeline 會停下等你核准 PICO。這是 Task A 你唯一必須介入的點——確認 Outcome 真的鎖在「細胞×cytokine」而不是漂到「乾癬療效/藥物」。

**Step 2 — search**:pipeline 自動跑 Semantic Scholar / OpenAlex / PubMed / arXiv,去重、補 DOI、做引用網路。乾癬免疫學綜述多,預期 raw papers 數十到上百篇。無 checkpoint。

**Step 3 — screen**:三軸評分(相關 0.5 / 方法 0.3 / 影響 0.2),composite 門檻篩 shortlist。
- **Task A 專屬調整**:方法軸(Axis 2)對「機轉綜述」要寬容——systematic review > narrative review,但一篇好的 narrative immunology review 對我們比一篇小樣本 RCT 有用。screen skill 本身允許 review 按「comprehensiveness」評分,符合我們需求。
- ⚠️ **Checkpoint 2(邊緣打撈)**:composite 3.0–3.4 的邊緣論文會列出。這裡要撈的是「講細胞來源但標題不像綜述」的論文(如那篇講 cDC3 是 IL-23 主要來源的原始研究)。

**Step 4 — export**:自動產 APA + citation keys + .bib。無 checkpoint。

**Step 5 — fulltext**:五級取得(arXiv→PMC→OA→preprint→abstract)。
- 乾癬綜述多在 Frontiers / MDPI / PMC(都是 OA)→ 取得率預期高。
- **注意 fulltext skill 的已知風險**:長綜述會被 WebFetch「摘要化」(extraction_quality: summarized)。機轉表最怕這個——一摘要化,細胞×cytokine 的細節就沒了。**對高分綜述務必確認走了 PDF fallback(pdftotext),拿到完整 Results/Table**。

**Step 6 — sota(重心步驟)**:這步決定機轉表品質。
- sota skill 預設產「主題式綜述 + 4–6 themes + Canvas」。**但它不會自動吐出 Word 那種細胞×cytokine 表**——那是我們要在 sota 的「Key Quantitative Results」框架下**自訂一張機轉表**。
- 具體做法:讀完 step5 全文後,不只按 theme 綜整,而是額外建一張表,欄位固定為 `細胞類型 | 誘導者 | 誘導的 cytokine | 疾病 = 乾癬`,從全文的 Results 逐句填。
- 這張表就是乾癬對機轉大表的貢獻列。

A-Acne 同上,Step 0 補跑痤瘡 Open Targets,PICO 主題換成 "Th1/Th17, C. acnes TLR-2, sebocyte IL-6/IL-1β"。

### A-AD(修正:同軌走文獻精讀,不吃老本)

A-AD 與 A-PsO **深度軌道完全同構**,唯二差異:
1. **Step 0 跳過補跑**——直接讀既有 session 的 [step6_pathway_ranking.md](20260630_atopic-dermatitis-pathway-landscape/step6_pathway_ranking.md) 三榜取紅海/白地組。
2. **Step 1–6 照跑一輪**文獻精讀(search→screen→fulltext→機轉 sota),PICO 鎖「AD Th2/TSLP/IL-4-13-31 cellular mechanism」。既有 session **沒有** `step5_full_text/`,所以機轉敘事一定要新跑全文精讀才有,不能靠既有的靶點資料。

> 一句話:A-AD 的舊資料用在 **Step 0 選對象**,機轉表本身則和另兩病一樣**從全文重建**。

### A 收尾(pipeline 不自動做,人工/agent)

**(1) 合併機轉表 → 測目標 2(有沒有包含 GT)**
把三疾病紅海組的細胞×cytokine 表**縱向合併**成一張大表,加「疾病」欄。標注三病共用 cytokine(TNF-α 三病都有、TSLP 是 AD 特徵)。與 Word §1 逐列比對算 recall。

**(2) 彙整白地組發現 → 測目標 3(有沒有更優解)**
白地組深探挖出的、Word §1 沒寫的機轉,逐條套「更優解」判準——**只有滿足其一且有 PMID 撐,才算有效更優解,否則是 pipeline 的猜測**:

| 「更好」類型 | 定義 | 需要的證據 |
|---|---|---|
| **更新** | Word 引 2022,pipeline 找到 2024 更新機制 | 新論文 PMID + 年份 |
| **更完整** | Word 只寫單點,pipeline 補出上下游全鏈 | 全文 Results 佐證 |
| **更有據** | Word 某條無引用,pipeline 補上支持文獻 | 補上的 PMID |

Open Targets 的遺傳分數在這裡當第二層佐證:若白地機轉的靶點遺傳分數也高,佐證「這不是亂加,是有致病證據的真增益」。

---

# TASK B — 分子機制(重建 Word §2)

**目標產物**:一張「藥材 | 天然化合物 | 抑制哪些 cytokine | 機制 | 文獻」表,對標 Word §2 大表(五味藥)。**每條機制都要能回溯 PMID**(這是 pipeline 勝過人工整理的地方)。

## Task B 的本質 = MoA(作用機轉 / Mechanism of Action)

Task B 的每一列都是一條 **MoA 陳述**——「某化合物 → 打在哪個分子標的 → 往哪個方向(抑制/活化)→ 影響哪條下游 → 降哪些 cytokine」。把它擺在因果鏈上,和 Task A 的關係是:

```
藥材/化合物 ──[MoA = Task B]──► 分子事件 ──► 細胞事件 ──► 疾病改善
  白芷 Phellopterin  抑制 STAT3    ↓TSLP/IL-33   keratinocyte    AD 發炎↓
                     └─ Task B ─┘  └──── Task A 疾病機轉(Pathogenesis)────┘
```

- **Task A 問「病怎麼發生」**(pathogenesis);**Task B 問「藥怎麼擋下」**(MoA)。Task B 更下游。
- MoA 分兩層,Task B 兩層都要:**表現型 MoA**(降了哪些 cytokine,abstract 常有,好找)+ **機制型 MoA**(打在哪個分子、哪個方向,藏在全文 Results,難找)。**機制型是 Task B 真正的價值**。

> **PMID 說明**(貫穿全 Task B):PMID = PubMed ID,美國國家醫學圖書館給每篇生醫論文的唯一數字編號。開法 `https://pubmed.ncbi.nlm.nih.gov/{PMID}/`。它是「這條 MoA 不是編的,是某篇真論文講的」的可回溯憑證——一條 MoA 配一個 PMID 才算完成。與 DOI 差別:DOI 跨學科通用,PMID 專用生醫但更好查。

## Task B 的三層 MoA 驗證(核心設計)

一條 MoA 陳述不只靠文獻一種證據,而是三層獨立來源疊起來看(呼應 Task A「三來源交叉驗證」邏輯)。**本專案實作只做第 1+2 層;第 3 層寫入手冊當未來選配。**

```
一條 MoA(如「Phellopterin 抑制 STAT3」)的三層證據:

第1層 文獻    論文 Results 明說 + PMID              ← Task B 主力(下方 Step 1–6)
第2層 資料庫  ChEMBL/KEGG/PubChem 交叉核對          ← 實作納入(你已有雛形)
第3層 模擬    docking 算化合物×靶點結合             ← 手冊保留,暫不實作

三層都指向同一結論 = MoA 訊號穩健
```

### 第 2 層 — 資料庫交叉(實作納入)

**這不是模擬,是用結構化資料庫獨立核對文獻說法**。你 session 已有 [fetch_moa_direction.py](20260630_atopic-dermatitis-pathway-landscape/scripts/fetch_moa_direction.py) 雛形(查 ChEMBL action_type 推抑制/活化方向)。對 Task B 各化合物做:

| 程式化查詢 | 核對 Word §2 的什麼 | 資料源 |
|---|---|---|
| 化合物 → 已知靶點/活性 | 「白芷確實作用在這蛋白」 | ChEMBL、PubChem BioAssay |
| 靶點 → 方向(抑制/活化) | 「方向確實是抑制」 | ChEMBL action_type(已有腳本) |
| 靶點 → 下游通路 | 「抑制它確實降這些 cytokine」 | KEGG / Reactome(已接過) |
| 化合物 → 靶點預測 | 「文獻沒提的潛在靶點」(→ 可能是更優解) | SwissTargetPrediction、STITCH |

產物:每條 MoA 從「文獻說 A→B」升級為「文獻說 A→B **且** 資料庫獨立證實 A 結合 B、方向一致」。

### 第 3 層 — 分子對接 docking(理論做法,暫不實作)

> 保留此節供未來啟用。**實作 POC 階段不跑。**

- **做什麼**:取化合物 3D 結構(PubChem)與靶點蛋白 3D 結構(AlphaFold DB / PDB),用 docking 程式算「能否物理結合、結合強度 binding affinity」。
- **工具**:AutoDock Vina(經典)、DiffDock(AI 版),皆開源、桌機可跑。
- **能驗證什麼**:「Phellopterin 真能物理結合 STAT3 嗎?」給一個結合分數。
- **⚠️ 三個必須知道的限制**(決定它只能當「產生假設」不能當「證明」):
  1. **docking 分數 ≠ 真的有效**——只說幾何塞得進去,不代表細胞內真抑制。高分是「值得further驗證」訊號,非證明。
  2. **假陽性多**——很多化合物對很多蛋白都算得出好分數;單一結果不能當 MoA 成立證據。
  3. **金標準是濕實驗**——細胞實驗(Word 引的那些論文做的)才是確認;docking 只產生假設。
- **定位**:若未來啟用,docking 用於「文獻+資料庫都沒定論、但想探索的白地機制」,產出標記為「in-silico 假設,待實驗」,**絕不寫成已驗證**。

---

**結構**:五味藥 = 五個平行 mini-session,步驟同構。以下用 **B-2 白芷(Phellopterin)** 當範本詳列(機制最具體、最適合當 POC),其餘四味照抄換化合物。**每個 session 的 Step 6 之後,追加第 2 層資料庫交叉。**

## B-2 白芷逐步(Phellopterin / Imperatorin,新 session)

**Step 1 — init**

呼叫 `/research new "Phellopterin and Imperatorin from Angelica dahurica: anti-inflammatory mechanism in atopic dermatitis and keratinocytes"`

PICO 設計(關鍵:Intervention 是**化合物**不是藥材整體,這樣 search 才打得到分子機制論文):

| PICO | 填法 | 理由 |
|---|---|---|
| **P** Population | 角質細胞 / 肥大細胞 / AD 動物模型 | 分子機制多在細胞株與小鼠 |
| **I** Intervention | Phellopterin / Imperatorin(白芷天然化合物) | **用化合物名當 I,不是「白芷」** |
| **C** Comparison | 未處理對照 / vehicle | in-vitro 標準對照 |
| **O** Outcome | 抑制哪些 cytokine、經哪條路徑(STAT3/TSLP/IL-33) | 對標機制表 |

5 條 query 的分工在 Task B 特別重要:
- **Q1**:化合物名 + AD(`Phellopterin atopic dermatitis`)——直球
- **Q2**:同義/別名(`Imperatorin` OR `Angelica dahurica extract` OR `ADR`)——中藥化合物常多名
- **Q3 (Mechanism)**:`STAT3 keratinocyte TSLP IL-33 IL-4`——**這條打中 Word 講的核心機制**
- **Q5 (Cross-disciplinary)**:`furanocoumarin anti-inflammatory skin`——化合物類別擴網

> ⚠️ **Checkpoint 1**:確認 PICO 的 I 用化合物名。若寫成「白芷」會搜到一堆藥材綜述而非分子機制,是 Task B 最容易翻車的點。

**Step 2 — search(重心步驟之一)**
- 中藥化合物論文散在 MDPI/Frontiers/中文期刊 → 覆蓋率是風險。
- **若學術資料庫覆蓋不足**(見計劃書岔路二),這步是決定要不要加 WebSearch 補中藥藥理網頁的地方。
- 預期 raw papers 較 Task A 少(冷門化合物),數篇到數十篇。

**Step 3 — screen**
- Task B 專屬:相關軸(Axis 0.5)要嚴——只要**有這個化合物 + 有 cytokine/pathway 讀出**的論文。純植化學成分分析(只講化合物結構不講抗發炎)要降分。
- ⚠️ **Checkpoint 2**:邊緣打撈這裡要撈「講白芷萃取物(不是單一化合物)但有 AD 機制」的論文,如 Word 引的那篇 "Angelicae Dahuricae Radix Inhibits Dust Mite... NC/Nga Mice"。

**Step 4 — export**:產 .bib。**這步是 Task B 的關鍵資產**——機制表最右欄的文獻列直接來自這裡,零幻覺。

**Step 5 — fulltext(重心步驟之二)**
- 機制句藏在 Results,**必須拿到全文,不能只靠 abstract**。abstract 常只說「有抗發炎作用」,不會說「經 STAT3」。
- 五級取得後,**逐篇從 Results 萃取機制句**,格式化為:「化合物 → 降低/抑制 → 標的 cytokine/pathway → 出處 PMID」。
- ⚠️ 若某篇高相關論文只拿到 abstract-only → 標記,機制表該格註明「僅摘要,機制未驗證」(對應驗證環節的 ⚠️ 部分命中)。

**Step 6 — sota**
- 產白芷的機制小結 + 一張表列:`Phellopterin | 抑制 TSLP,IL-33(經抑制 STAT3)| PMID xxx`。
- 這張小表 = 白芷對機制大表的貢獻列(**第 1 層文獻證據**)。

**Step 7 — 第 2 層資料庫交叉(實作納入,pipeline 外的補強腳本)**
- 對 Step 6 表列的每條 MoA,用資料庫獨立核對(沿用 [fetch_moa_direction.py](20260630_atopic-dermatitis-pathway-landscape/scripts/fetch_moa_direction.py) 手法):
  - ChEMBL / PubChem 查 Phellopterin 是否確實有 STAT3(或上游)活性紀錄。
  - KEGG/Reactome 查「抑制 STAT3 是否確實通往 TSLP/IL-33 下游」。
  - SwissTargetPrediction 跑一次,看有無文獻未提的潛在靶點(可能是更優解線索)。
- 產物:機制小表加一欄「第 2 層佐證」,標 ✅ 資料庫一致 / ⚠️ 查無紀錄 / ➕ 資料庫多出的靶點。
- ⚠️ **第 3 層 docking 不在此跑**(見上方「三層驗證」§第 3 層,保留未來啟用)。

## B 的五味藥對應查詢(一次列清)

| Session | 藥材  | 化合物(PICO 的 I)              | Q3 機制查詢核心                                       |
| ------- | --- | -------------------------- | ----------------------------------------------- |
| B-1     | 白朮  | Atractylenolide III        | `NO TNF-α IL-6 PGE2 MAPK NF-κB mast cell TSLP`  |
| B-2     | 白芷  | Phellopterin / Imperatorin | `STAT3 keratinocyte TSLP IL-33 IgE`             |
| B-3     | 白芨  | Militarine / coelonin      | `LPS IL-1β IL-6 TNF-α Bletilla striata`         |
| B-4     | 白蘞  | Gallic acid / Catechin     | `TNF-α IL-6 IL-8 contact dermatitis Ampelopsis` |
| B-5     | 白茯苓 | Pachymic acid              | `leukotriene B4 LPS IL-1 IL-6 TNF-α ERK p38`    |

> 白附子、細辛在 Word 中僅作賦形劑(C3 私有配方決策)→ **不跑 session**,機制表直接標「excipient, 不列入活性成分」並註明「此為配方決策,非文獻可得」。

## B 收尾(人工/agent)

五個 mini-session 的機制小表**縱向合併**成 Word §2 大表格式:`藥材 | 化合物 | 抑制 cytokine | 機制 | 文獻(可點 PMID)`。

---

# 兩個 Task 共用的驗證環節(承計劃書 §4)

重建完 A 大表和 B 大表後,各自與 Word 對應章節逐列比對:

| 標記 | Task A 判準 | Task B 判準 |
|---|---|---|
| ✅ 命中 | 細胞×cytokine×疾病 三者與 Word 一致 | 化合物×cytokine×機制 與 Word 一致 |
| ⚠️ 部分 | cytokine 對但誘導者/疾病顆粒度不同 | 機制方向對但缺 pathway 細節(如只到 abstract) |
| ❌ 漏掉 | Word 有此列,pipeline 沒找到 | Word 有此化合物機制,pipeline 沒找到 |
| ➕ 新增 | pipeline 找到 Word 沒寫的細胞/cytokine | pipeline 找到 Word 沒寫的機制/文獻 |

**算 Recall = ✅/(✅+⚠️+❌)**,分 Task A、Task B 各給一個分數。➕ 新增中有 PMID 支持的,算「有效增益」。

---

# 執行順序(三階段:先驗證方法,再照科學依賴排序)

**關鍵區分**:B「先跑」只在**階段一(工程驗證)**成立——那是拿 B 當便宜試跑帶,不是說 B 在科學上先於 A。**正式執行時 A 必須先於 B**,因為 B 的每條 MoA 要靠 A 的 cytokine 標的清單來定位其重要性(「白芷降 IL-6」有沒有分量,取決於 A 是否證明 IL-6 在該病致病鏈上關鍵)。

```
階段一(工程驗證,先跑):  B-2 白芷單味   ← 便宜、封閉問題、踩完 pipeline 的坑
        │ 方法確認可行(fulltext 萃取 / export 產 PMID / 比對框架 都成立)
        ▼
階段二(正式執行):        A 三疾病       ← 產出 cytokine 標的清單(= B 的前提)
        │ 有了標的清單
        ▼
階段三(正式執行):        B 全五味       ← 每條 MoA 用 A 的清單定位重要性
        │
        ▼
        最後合併兩張大表 + 出總 recall + 更優解報告
```

**階段一為什麼用 B 當試跑帶(而非 A)**:
- B 是**封閉問題**(白芷打什麼,範圍固定、Word 有標準答案可比對);A 是**開放問題**(所有相關細胞×所有 cytokine,發散,跑錯不易一眼看出)。先用封閉問題把坑踩完。
- B 一味成功其餘四味照抄,邊際成本最低;A 每疾病 PICO 都要重想。
- 階段一要驗證的(fulltext 萃取機制句 / export 產對 PMID / 逐列比對框架)是**兩 Task 共用機制**,B 測完 A 直接受惠。

**為什麼階段二 A 要先於階段三 B**(尊重科學依賴):
- A 產出的 cytokine 清單(IL-4/IL-13/TSLP/STAT3…)就是 B 要找的「標的」。
- 沒有 A 背書,B 的 MoA 懸空——無法判斷某條機制打的標的重不重要。
- 因此正式階段:A 建標的地圖 → B 把藥材機制掛上去。

---

# 一頁對照:兩個 Task 的重心差異(給執行時對照)

```
            Task A 疾病機轉                    Task B 藥材機制(= MoA)
軌道結構     Open Targets 漏斗入口 + 文獻精讀    文獻精讀 + 資料庫交叉(3層驗證)
重心步驟     step0 選靶點 + step1 PICO + step6   step2 search + step5 fulltext
選對象       紅海組(測 GT)+ 白地組(測更優解)  五味藥各一 session
最易翻車     Outcome 漂到療效而非機轉          PICO 的 I 寫藥材而非化合物
papers       多(免疫綜述)                    少(冷門化合物)
取得風險     長綜述被摘要化 → 走 PDF           高相關論文只有 abstract
關鍵資產     細胞×cytokine 表 + 更優解清單      .bib 文獻列 + MoA 三層佐證
驗證層級     三來源交叉(OT+GWAS+STRING)       第1層文獻+第2層資料庫(第3層docking選配)
收尾         三疾病表縱向合併 + 更優解判準       五藥材表縱向合併
Checkpoint   CP1 鎖機轉方向最關鍵             CP1 鎖化合物名最關鍵
```

> **Task A 三個目標的達成點**(對應使用者三點):
> - 目標 1「跑一次」= 一套文獻精讀流程跑紅海 + 白地
> - 目標 2「包含 GT」= 紅海組機轉表 vs. Word §1 逐列比對算 recall
> - 目標 3「更優解」= 白地組挖出 Word 沒寫的機轉,套三型判準 + PMID 佐證
