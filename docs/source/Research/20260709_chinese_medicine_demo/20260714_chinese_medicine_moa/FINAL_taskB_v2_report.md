---
session_id: "20260714_taskB_herbs_moa"
date: "2026-07-14"
status: "complete"
supersedes: "../TASK_B_remaining4_moa_and_recall.md (2026-07-08 摘要層版本,4 味藥部分)"
---

# Task B v2 結案報告 — 六味藥完整化(2026-07-14)

> 承接 2026-07-08 [結案報告](../FINAL_ground_truth_reconstruction_report.md) 的 Task B 部分。白芷 POC 已是完整深度不重跑;白朮/白芨/白蘞/白茯苓 從摘要層升級到全文深度;白附子/細辛 重新查證後補做完整 pipeline(原判定「純賦形劑」不成立)。

---

## 一、這次做了什麼

| 項目 | 2026-07-08 | 2026-07-14 |
|---|---|---|
| 白芷 | ✅ 完整 pipeline(44%/78% recall) | 不重跑,沿用 |
| 白朮/白芨/白蘞/白茯苓 | 🟡 摘要層(PubMed search + 摘要萃取,75%/100% recall) | ✅ 升級為完整 pipeline(search→screen→export→fulltext→sota,52 篇搜到、38 篇機制論文納入、18 篇全文精讀) |
| 白附子/細辛 | ❌ 判定「純賦形劑」未跑 | ✅ 重新查證(推翻原判定)+ 補做完整 pipeline |

Session:`20260714_taskB_herbs_moa/`,檔名格式已從原本沿用白芷 session 的 step0–step6,統一改為與同日 `ad-pathogenesis-batch`/`ad-moa-batch` 一致的 batch0–batch7(2026-07-15 補記時同步更名;內容仍為獨立的六味藥文獻回顧管線,與該二 session 的前端 pathway-landscape 交付物無關)。

---

## 二、四味藥 Recall:75% → 87.5%(嚴格),全文深度確實有幫助

| 藥材 | 前次(摘要層) | 本次(全文層) | 變化 |
|---|---|---|---|
| 白朮 | ⚠️ 部分 | ✅ 完整 | **升級**——找回被誤引的真源文獻 |
| 白芨 | ✅ 完整 | ✅ 完整 | 維持,深度加強 |
| 白蘞 | ✅ 完整 | ✅ 完整 | 維持,證據等級由綜述→直接 AD 動物模型 |
| 白茯苓 | ✅✅ 兩條皆完整 | ✅+⚠️ | **一條升級、一條誠實下修**(見下) |
| **合計嚴格 recall** | **75% (6/8)** | **87.5% (7/8)** | **+12.5pt** |
| **合計寬鬆 recall** | 100% (8/8) | 100% (8/8) | 持平,零漏掉 |

## 三、三個查證發現(比對原始版本後找到的錯誤/缺口)

1. **白朮引用錯誤,已更正**:2026-07-08 版本引用 PMID 35114907、35280674 支持「ATL III 抑制 TSLP 誘導肥大細胞」的宣稱——查證後這兩篇分別是「潰瘍性結腸炎」與「非酒精性脂肪肝」論文,完全不提 TSLP。**真正原始文獻是 PMID 28545868**(Yoou et al. 2017),已抓到全文並在機制表更正,且被另一篇綜述(ZEtAl2023)獨立引用佐證。
2. **白蘞的一篇「完美吻合」論文其實已被撤回**:PMID 27274634(2016 年 12 月撤回,撤回公告 PMID 27904295)已排除,未列入機制表。
3. **白茯苓的 cytokine 機制證據其實來自心肌細胞,非皮膚模型**:PMID 25936656(IL-1/IL-6/TNF-α via ERK1/2, p38)實驗對象是 H9c2 心肌細胞——全文精讀後誠實把這條從 ✅ 下修為 ⚠️,這是全文深度的「負向修正」,證明深度不是只把數字堆高,也能揪出摘要層看不出的跨組織外推。

## 四、白附子/細辛:重新查證後的明確立場

兩味藥不在 Word §2 原始範圍,2026-07-08 判定「純賦形劑」——本次查證推翻此說(兩者皆有真實抗發炎文獻),但深入之後的結論是**兩味藥待遇不同**:

- **白附子:不建議**列入 documented anti-inflammatory MoA 主張。藥典標準品種(禹白附)的代表成分其實是**促發炎**(NF-κB 活化);唯一乾淨的抗發炎機制屬於另一個植物來源(关白附),兩者非同一品種;零皮膚證據;且关白附含烏頭鹼類心臟毒性成分。
- **細辛:有條件納入,但毒性揭露是前提**。是六味藥中**唯一有直接 AD 動物模型證據**的新增藥材(雖為複方,BS012 = 細辛+桔梗+肉桂,降 TSLP/IL-4/IL-17),機制方向與配方一致。但活性成分與 safrole(肝毒/致癌)、馬兜鈴酸類似物(腎毒)高度重疊,傳統劑量上限「不過錢」很可能是毒性考量。若納入,劑量/製法(水煎劑可大幅降低 safrole)與毒性揭露必須跟機制敘述同等顯著呈現。

## 五、最重要的新發現:STAT 家族跨藥材假說,從 2 味擴展到 3 味

2026-07-08 報告已提出「白芷 Phellopterin 抑 STAT3 + 白朮 ATL III 下調 pSTAT6」的兩味藥線索。本次全文精讀後,**白蘞的 Ampelopsis 萃取物也被發現獨立抑制 STAT3**(BakEtAl2023),外加白蘞 gallic acid 上調 STAT/JAK 通路負調控子 SOCS3——這是 Word §2 逐藥材分列時完全看不出、只有橫向整合才浮現的結構性假說:

**白芷(STAT3)+ 白朮(STAT3/5/6)+ 白蘞(STAT3 + SOCS3)= BHLA-18 至少三味核心藥材獨立收斂到 STAT 訊號家族**,方向與臨床 AD 的 JAK/STAT 抑制劑(dupilumab 下游機制、外用 JAK 抑制劑)一致。這是本次 Task B 完整化最有價值的產出。

## 六、Layer 2 資料庫交叉驗證(ChEMBL)

對 4 個核心化合物(Atractylenolide III、coelonin、Pachymic acid、gallic acid)查詢 ChEMBL:0/4 有完整策展的 mechanism 紀錄(確認中藥天然物在 ChEMBL 覆蓋率本來就稀疏,誠實回報,非造假湊數)。但找到 2 條真實佐證:Atractylenolide III 有 HMC1 肥大細胞 + 5-LOX/COX-1 活性紀錄(佐證機轉表的肥大細胞機制);Pachymic acid 有 phospholipase A2 活性紀錄(佐證 LTB4 路徑)。

## 七、與今天稍早 `20260714_ad-moa-batch`(西藥 MoA)的關係

**依使用者決定,`20260714_ad-moa-batch` 保留不變**,作為獨立有價值的西藥競品/機轉分析資產。本 session(`20260714_taskB_herbs_moa`)是完全獨立的中藥材 Task B 完整化工作,兩者互不取代、各自成立。

## 八、產出檔案

`batch0_session_config.*`, `batch2_raw_papers.json`, `batch3_shortlist.json` / `batch3_screening_results.md`, `batch4_citation_keys.md` / `batch4_references_apa.md` / `batch4_references.bib`, `batch5_full_text/`(18 篇), `batch6_mechanism_map.md/.json`(21 列機轉表), `batch6_recall_comparison.md`(逐條 GT 比對 + 白附子/細辛評估), `batch6_sota_review.md`(主題綜述), `batch6_knowledge_graph.canvas`。

---

## 九、待辦

- [ ] 若要對外(業務簡報)使用,細辛/白附子的毒性揭露段落**不可省略**
- [ ] 白附子/細辛的立場評估建議請專業人士(藥師/毒理背景)複核,尤其是「是否納入配方」這個判斷不應只憑 pipeline 產出
- [ ] 可考慮把 Task A(三疾病機轉)也做一次同等的全文深度升級,目前仍是 2026-07-08 的摘要層版本(67%/100% recall)
