---
session_id: "20260729"
step: "1 — 執行前深化規劃(化合物池)"
date: "2026-07-29"
status: "規劃完成,待執行"
---

# Step 1 執行前深化規劃 — 化合物池

> **本文件的作用**:在跑任何抓取前,先想清楚 Step 1 的失敗模式、驗證資料可得性、把 PLAN.md 沒涵蓋的判斷補成可執行規則。
> **前置實測已完成**(見 §二):PubChem / ChEMBL / PubMed 三個 API 均可達,且已實測七味藥的資料厚度 —— **這改寫了 config 裡兩條風險的評估**。

---

## 一、Step 1 的真正難點 — 它決定整條 pipeline 的天花板

化合物池是反向流程的**唯一輸入**。後面每一步都只是它的函數:

```
化合物池(Step 1) → 靶點譜(Step 2) → 候選適應症(Step 3) → 過濾(4) → 背書(5) → 總表(6)
     ↑
  池子漏一個化合物,它能開的適應症永遠不會出現 —— 且『不會出現』是靜默的
```

**這是與 Step 0 對稱的另一種不可見失敗**:
- Step 0 的失敗 = 判準太鬆 → 產出太多 → 華麗但無意義
- **Step 1 的失敗 = 池子太窄 → 產出太少 → 看起來乾淨、實際是漏掉的**

兩者都無法從最終產出看出來。差別在於:Step 0 我用凍結判準防守;**Step 1 只能用「窮盡的檢索策略 + 明文記錄找不到什麼」防守。**

> 使用者的原始問題是「這個配方**到底可能可以治什麼**」——問的是**潛能上限**。池子窄一分,答的上限就低一分。所以 Step 1 的偏好是**寧可多收再靠 Step 4 過濾**,而不是前端就從嚴。
> ⚠️ 但這不等於照單全收 —— config `compound_inclusion` 的納入門檻仍然執行(見 §四),否則會落回「醣類/脂肪酸產生假適應症」的坑。**寬在檢索,嚴在納入。**

---

## 二、前置實測結果 — 兩條風險評估被改寫

**規劃前先實測 API,而非假設。** 結果如下:

### 實測 1 — 三個 API 全部可達

| API | 測試 | 結果 |
|---|---|---|
| PubChem name→CID | 7 個化合物 | ✅ 全部 200,含 coelonin(11390848)、militarine(171638) 等冷門中藥化合物 |
| ChEMBL molecule search | 4 個化合物 | ✅ 全部命中 CHEMBL ID |
| PubMed esearch | 多條 query | ✅ 200 |

### 實測 2 — **R3 判斷過度悲觀,須修正**

config `risk_register.R3` 依母 session [docking 報告](../REPORT_layer3_docking.md) 預警「ChEMBL 對中藥化合物常查無紀錄,Phellopterin 這類 furanocoumarin 很可能查無」。**實測推翻此預測**:

| 化合物 | ChEMBL ID | **bioactivity 筆數** |
|---|---|---|
| Phellopterin | CHEMBL452751 | **59** |
| Gallic acid | CHEMBL288114 | **632** |
| Atractylenolide III | CHEMBL486961 | **39** |
| Pachymic acid | CHEMBL468034 | **7** |

→ **母 session 的預警是在沒實測的情況下寫的,實際上 ChEMBL 對這批化合物覆蓋良好。** 這對 Step 2 是好消息:實測活性欄會比預期厚,對預測欄(SwissTargetPrediction)的依賴降低。
→ **處置**:R3 降級為「低風險,但仍逐化合物記錄實際筆數;Pachymic acid 僅 7 筆屬邊緣,Step 2 須留意」。**不刪除 R3** —— 白附子/細辛的化合物尚未測,仍可能查無。

### 實測 3 — **R2 確認為真,且比預期嚴重**

白附子/細辛的 PubMed 文獻量實測:

| 查詢 | 命中數 | 判讀 |
|---|---|---|
| `Typhonium giganteum`(白附子正式學名) | **27** | ⚠️ 極薄 |
| `"Typhonii Rhizoma"`(藥材名) | 11 | |
| `Typhonium giganteum anti-inflammatory` | **2** | ⚠️⚠️ 藥理文獻幾乎沒有 |
| `"Bai Fu Zi"` | 8 | |
| `Asarum heterotropoides`(細辛) | 82 | ✅ 可用 |
| `Asarum sieboldii` | 92 | ✅ 可用 |
| `Asarum anti-inflammatory` | 42 | ✅ 可用 |
| `Asarum aristolochic acid` | **55** | ✅ 安全性文獻充足 |

**結論**:細辛資料充足,**白附子是全 session 最薄的一味**(藥理文獻僅 2 篇)。R2 觸發條件「該味 < 3 個合格化合物」很可能成真。

### 實測 4 — 發現一個 config 沒預見的陷阱:**物種混淆**

`Typhonium` 屬層級有 89 篇,其中 `Typhonium flagelliforme` 佔 36 篇 —— 但**那是不同物種**(馬來西亞抗癌研究用的「老鼠簕」),**不是 TCM 的白附子**(*T. giganteum*)。

更麻煩的是中藥界的既有混淆:**「白附子」在不同文獻可能指** *Typhonium giganteum*(禹白附,正品)**或** *Aconitum coreanum*(關白附,烏頭屬,**有毒且成分完全不同**)。

→ **這是新增的風險 R7,config 未涵蓋。** 若不處理,會把 *T. flagelliforme* 的抗癌成分或 *Aconitum* 的生物鹼誤收進池子,直接製造假適應症(而且是「抗癌」這種很吸引人的假適應症)。
→ **處置**:白附子一律以 ***Typhonium giganteum* 為唯一納入基準**,屬級與近緣種資料一律排除並記錄。呼應 config R2「不用近緣種或屬級資料頂替(會製造假精確)」——實測證明這條規則不是空談,是真的會踩到。

---

## 三、繼承 vs 新建 — 兩條不同的執行路徑

config `formula.herbs[].action` 分兩類,執行方式不同:

### 路徑 A — 五味已建藥材(`inherit_and_expand`)

母 session 每味只建了 1–2 個核心化合物(因為當時目的是**比對 Word GT**,只需 GT 提到的化合物)。**反向流程要的是完整潛能空間,必須擴充。**

| 藥材 | 母 session 已建 | 擴充目標 |
|---|---|---|
| 白朮 | Atractylenolide III | Atractylenolide I/II、atractylodin、多醣類(活性) |
| 白芨 | coelonin、militarine | bletilla 聯苯類、二氫菲類(phenanthrenes) |
| 白蘞 | gallic acid | 其他酚酸、黃酮 |
| 白茯苓 | Pachymic acid | 三萜類(dehydrotumulosic acid 等)、茯苓多醣 |
| 白芷 | Phellopterin、Imperatorin | 其他呋喃香豆素(byakangelicin、oxypeucedanin、xanthotoxin、isoimperatorin) |

> **繼承的化合物享有 config `compound_inclusion.C3_inherited` 豁免**(母 session 已建 = 直接納入),但**擴充的新化合物須過 C1/C2 門檻**。

### 路徑 B — 兩味全新(`build_new`)

白附子、細辛從零開始。**細辛額外強制跑安全性查詢**(config `C-XX-SAFETY`,標記 MANDATORY)。

**白附子的特殊處置**(因實測 2 篇藥理文獻):
- 若最終 < 3 個合格化合物 → **觸發 R2,誠實記為資料缺口**
- **禁止**用 *T. flagelliforme* / *Aconitum coreanum* / 屬級資料填充(R7)
- 「白附子在本配方的潛能無法評估」是**合法且誠實的結論**,比硬湊一個池子好

---

## 四、納入判定的執行細則(把 config 門檻變成可操作規則)

config `compound_inclusion` 定了 C1/C2/C3 三條納入路徑與排除規則,但**沒說遇到邊界怎麼判**。現在補:

| 情境 | 判定 | 理由 |
|---|---|---|
| 有 PubChem CID + ChEMBL 有 activity | ✅ 納入(C2) | 最強 |
| 有 CID,ChEMBL 無 activity,但有藥理文獻 | ✅ 納入(C1) | 文獻即證據 |
| 有 CID,無 activity,僅成分鑑定文獻 | ❌ 排除 | config 明訂 |
| 無 CID(PubChem 查無) | ⚠️ 記錄但標 `no_cid` | Step 2 無法查靶點,實質出局;但**記錄下來**,不靜默丟 |
| 多醣類 / 揮發油「總成分」 | ⚠️ 標 `not_single_entity` | 非單一分子,Step 2 靶點譜無法處理;**但列入報告**(它可能有活性,只是本方法論處理不了 —— 這是方法限制,須誠實標記) |
| 常見營養素(葡萄糖、常見脂肪酸、sitosterol) | ❌ 排除 | config 的「假適應症」防線 |

> **`not_single_entity` 是我新增的第四種狀態。** config 只有「納入/排除」二元,但中藥的多醣、揮發油是真實活性成分卻不是單一分子。標為排除會誤導(看起來是它沒活性),標為納入 Step 2 會壞掉。**第三種標記才誠實。**

---

## 五、產出設計 — 每個化合物要帶什麼欄位

`data/compounds.json` 每筆:

| 欄位 | 內容 | 為何需要 |
|---|---|---|
| `herb_zh` / `herb_latin` | 所屬藥材 | Step 4 的 S3 跨藥材判定要用 |
| `name` / `synonyms` | 化合物名 + 別名 | 中藥化合物多名(母 session 方法論發現 #2) |
| `pubchem_cid` | CID | Step 2 查靶點的鍵 |
| `chembl_id` / `chembl_activity_count` | ChEMBL | 實測活性厚度 |
| `inclusion_route` | C1 / C2 / C3 / not_single_entity | 可稽核 |
| `evidence_pmid` | 藥理文獻 PMID | **一化合物一 PMID**(母 session 紀律) |
| `inherited_from` | 母 session 路徑 | 繼承者標明來源 |
| `notes` | 安全性 / 物種疑義 | 細辛、白附子專用 |

`step1_compound_pool.md`:七味藥分節 + **`excluded_compounds` 專節**(config 要求不靜默丟棄)+ **資料缺口專節**(R2/R7 觸發記錄)+ 細辛安全性專節。

---

## 六、Step 1 執行順序

```
1-A  繼承載入:從母 session 抽 5 味的已建化合物 → 建 compounds.json 骨架
1-B  五味擴充:逐味 PubMed 成分/藥理查詢 → 候選化合物
1-C  兩味新建:白附子(嚴守 T. giganteum)、細辛(含 MANDATORY 安全性查詢)
1-D  PubChem 解析:全部候選 name→CID(無 CID 標記)
1-E  ChEMBL 解析:CID/name→CHEMBL ID + activity count
1-F  納入判定:套 §四 規則,分 納入 / 排除 / not_single_entity
1-G  產出:compounds.json + step1_compound_pool.md(含排除清單、缺口、安全性節)
```

**驗收標準**:
- [ ] 七味藥全部有處理紀錄(含「查無」也要有紀錄)
- [ ] 每個納入化合物有 CID 或 PMID(至少其一)
- [ ] 排除清單有理由,不靜默丟棄
- [ ] R2(白附子薄)/ R7(物種混淆)明文記錄
- [ ] 細辛安全性單獨成節
- [ ] **不用近緣種/屬級資料頂替**

---

## 七、對 config 的修訂請求(執行時一併寫回)

| # | 修訂 | 理由 |
|---|---|---|
| M1 | **R3 降級**為「低風險」 | 實測 ChEMBL 對中藥化合物覆蓋良好(59/632/39/7 筆),母 session 預警未實測 |
| M2 | **新增 R7 物種混淆風險** | 實測發現 *T. flagelliforme* / *Aconitum coreanum* 混淆陷阱,config 未預見 |
| M3 | **新增 `not_single_entity` 納入狀態** | 多醣/揮發油是真實活性但非單一分子,二元分類會誤導 |

> 依 config `risk_register.R6`(防執行者事後放寬判準),**這三條是修訂而非放寬**:M1 是依實測下修風險評估、M2 是新增更嚴的限制、M3 是增加誠實度。**沒有任何一條放寬了過濾標準。** 全部明文記錄於此。
