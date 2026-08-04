---
session_id: "20260729"
step: "5 — 執行前深化規劃(機轉背書 / 交叉定位)"
date: "2026-07-29"
status: "規劃完成,待執行"
---

# Step 5 執行前深化規劃 — 機轉背書與方向判定

> **本文件作用**:Step 5 是資料庫關聯轉為**機轉判決**的一步,也是 Step 4 交接的四個未決問題必須解決的地方。
> **實測已完成**(§二),結果**改寫了 Step 5 的核心任務**:原訂「跑 pathogenesis 背書」不是最重要的事 —— **最重要的是「歸因」與「方向」,而 Step 4 的資料結構無法支撐歸因。**

---

## 一、Step 5 在反向鏈的位置 —— 從「關聯」到「機轉」

```
Step 3-4:  靶點 ──[Open Targets 關聯]── 疾病        ← 統計關聯,無因果、無方向
Step 5:    化合物 ─[MoA]→ 靶點 ─[致病軸]→ 疾病       ← 機轉鏈,有方向、有 PMID
```

config `pico.comparison` 定的對照組是「泛靶點背景分布」;**Step 5 的實質任務是把存活候選從「統計上有關聯」升級為「機轉上說得通」**,或**明確否證**。

這正是母 session 的 **A×B 交叉定位**方法([TASK_B §三](../TASK_B_remaining4_moa_and_recall.md)),但方向相反:
- 母 session:先有疾病致病軸(Task A),再問藥材 MoA 打不打得中
- **本 session:先有化合物-靶點,再問該靶點在該疾病的致病軸上是不是核心**

---

## 二、前置實測 —— 三個發現,改寫核心任務

### 實測 1 — 🔴 Step 4 的 `compounds` 欄位無法歸因(致命結構問題)

檢視 Step 4 存活候選的 `compounds` 欄位:

| 疾病 | compounds 欄位內容 |
|---|---|
| Parkinson disease | **19 個化合物**(幾乎全池) |
| type 2 diabetes mellitus | **23 個化合物**(全池) |
| Alzheimer disease | 21 個 |
| asthma | 16 個 |

**原因**:Step 3 聚合時,把「命中該疾病的**所有靶點**的**所有化合物**」union 起來。所以只要池中任一化合物碰到該疾病任一靶點,它就進清單。

> 🚨 **後果**:「七味藥全部命中糖尿病」這句話**技術上為真但資訊量為零** —— 它只說「23 個化合物中至少一個碰到 T2D 的某個靶點」。
> **這使 config 的 S2/S3(多化合物/跨藥材協同)判定失去意義** —— 幾乎所有候選都「跨藥材」,因為聚合方式保證了這一點。Step 4 的 `n_herb_hits`(5–7 味)**是聚合假象,不是真協同**。
> **→ Step 5 必須改為「逐(化合物, 靶點, 疾病)三元組」歸因**,而非疾病層級聚合。這是本步最重要的設計變更(M25)。

### 實測 2 — 🎯 M23 折疊 + E1/E2 效價篩選後,真實圖像浮現

套用 [Step 4 的 M23](step4_filtered_shortlist.md)(同家族同分數折疊)並要求靶點有 **E1/E2 效價**(pchembl ≥ 5):

**328 個存活候選中,只有 113 個(34%)至少有一個 E1/E2 特異靶點。** 其餘 215 個的證據全是 E4(只知有測、不知多強)。

歸因到「哪個化合物、什麼效價」後,前列候選的真實驅動者:

| 疾病 | 折疊家族 | E1/E2 靶點 | 真實驅動(化合物 + 等級) |
|---|---|---|---|
| Parkinson disease | 13 | 5 | ACHE(E1, **Xanthotoxin**)、SNCA(E2, Gallic acid)、DRD4(E2, **Higenamine**)、MAPT(E1, **Safrole**) |
| glaucoma / angle-closure glaucoma | 5 / 1 | 5 / 4 | **CA1/2/4/12 全部**(E1–E2, Resveratrol/Gallic acid) |
| edema | **1** | 4 | **CA1/2/4/12**(同上)—— 折疊後只剩 1 個家族 |
| altitude sickness | **2** | 4 | 同上 CA 家族 |
| Seizure | 4 | 4 | 同上 CA 家族 + KCNA2 |
| asthma | 8 | 2 | **PDE4A**(E2, Xanthotoxin)、**ALOX5**(E1, **Quercetin**) |
| type 2 diabetes | 8 | 1 | **DPP4**(E2, Gallic acid) |
| stroke disorder | 4 | 2 | **F2**(E1, **beta-Sitosterol**)、PDE4A(E2, Xanthotoxin) |
| Alzheimer disease | 8 | 2 | ACHE(E1, Xanthotoxin)、CDK1(E1, Quercetin) |

> **三個重要判讀**:
> 1. **碳酸酐酶(CA)家族是最大的單一訊號源** —— 撐起 glaucoma / edema / altitude sickness / seizure / migraine / alcohol dependence 六個以上候選。但折疊後**它只是「一條軸」**,且驅動者是 Resveratrol/Gallic acid(泛研究化合物)。
> 2. **Xanthotoxin(白芷)貢獻 ACHE(E1)與 PDE4A(E2)** —— 它是七白散中**證據最紮實的單一化合物**,但也是已上市藥(methoxsalen)。
> 3. **Higenamine 驅動 DRD4** → 撐起憂鬱症/雙極症/精神分裂候選。**Higenamine 是 WADA 禁藥**,這些精神科候選的證據來源可疑。

### 實測 3 — 大量「同一軸的不同疾病名」重複計數

`glaucoma` / `angle-closure glaucoma` / `edema` / `altitude sickness` / `Seizure` / `migraine` / `alcohol dependence` **全部由同一組 CA1/2/4/12 驅動**。

> 這不是 6 個獨立發現,而是**1 個機制(碳酸酐酶抑制)的 6 種臨床表現** —— 且乙醯唑胺(acetazolamide,CA 抑制劑)的**已知適應症正好就是青光眼、水腫、高山症、癲癇**。
> **→ 這是「已知藥理的重新發現」,不是新適應症。** Step 5 必須把候選**按機制軸而非疾病名聚類**,否則會把 1 條軸誤報成 6 個發現(M26)。

---

## 三、Step 5 的四個核心任務(重新定義)

原 PLAN.md 的 Step 5 只寫「跑 pathogenesis 背書」。實測後,實際必須做四件事,**優先序如下**:

### 任務 A(最高優先)— 方向判定:療效 vs 毒性

Step 4 交接第 1 項:**84% 候選帶 `safety_dominated`**。必須逐一判定關聯方向。

**判定規則(事前定案)**:

| 判定 | 條件 | 處置 |
|---|---|---|
| **毒性關聯(反轉)** | 驅動化合物為 AA-I / Safrole / Methyleugenol,**且**疾病屬該化合物已知毒性靶器官(肝/腎/泌尿道癌/神經毒性) | **標 `TOXICITY_NOT_INDICATION`,永久排除適應症資格** |
| **禁藥藥理** | 驅動化合物為 Higenamine(β2 致效劑) | 標 `known_doping_pharmacology`,降級為「已知藥理非新發現」 |
| **光毒性反轉** | Xanthotoxin/Bergapten × 皮膚癌 | 標 `PHOTOTOXIC_RISK`(R11 已標,此處確認) |
| **療效關聯** | 其餘,且有文獻支持化合物對該疾病模型有改善 | 進任務 B |

### 任務 B — 機制軸聚類(取代疾病名列舉)

依實測 3,把候選按**驅動靶點家族**聚類,每軸判定:
1. 這條軸的**已知藥理**是什麼(是否已有上市藥 = 是否為「重新發現」)
2. 七白散命中它的**證據等級**(E1/E2 vs E4)與**真實歸因化合物**
3. 該軸是否落在該疾病的**核心致病機轉**上(這才是 pathogenesis 背書的實質)

### 任務 C — 次級候選補證(M24)

Step 4 因 0.5 閾值刷掉但有 E1/E2 效價支持者(CTCL / asthma-ALOX5 等),用**文獻**補證。

### 任務 D — 表現型化合物救回(Step 2 §五)

10 個零 T1 靶點的化合物(含母 session 核心 Coelonin / Militarine / Pachymic acid)在靶點路徑上完全缺席。它們有**文獻證據**但無分子靶點紀錄。用 `mechanism-mapper` MoA mode 的文獻路徑補回。

---

## 四、深度限制:方向性(inhibit/activate)仍然無解

Step 4 交接第 4 項:凝血軸 F2/F10 是最強跨藥材訊號,但**抗凝或促凝未知**。

**實測確認**:[Step 2 §六](step2_target_space.md) 的 action_type 空白問題無法在 Step 5 用資料庫解決(中藥化合物無 ChEMBL mechanism 紀錄)。

**唯一可行路徑 = 文獻**:逐一查驅動化合物對該靶點的**文獻報告方向**。
- 例:beta-Sitosterol × F2(prothrombin)—— 查文獻是抗凝還是促凝
- 例:Xanthotoxin × ACHE —— 抑制乙醯膽鹼酯酶方向明確(已知藥理)

**若文獻也查不到方向 → 標 `direction_unknown`,該候選不得進 B 級**(config 的 B 級要求「有機轉理據」,方向不明的機轉不成立)。**這是收緊。**

---

## 五、產出設計

`step5_moa_disease_crosswalk.md`:
1. **三元組歸因表**(化合物 × 靶點 × 疾病 + 效價 + 方向 + PMID)—— 取代 Step 4 的疾病層級聚合
2. **機制軸聚類表**(每軸:已知藥理 / 上市藥 / 是否重新發現 / 七白散證據等級)
3. **毒性反轉清單**(任務 A 的 `TOXICITY_NOT_INDICATION`)
4. **次級候選補證結果**(任務 C)
5. **表現型化合物文獻救回**(任務 D)
6. **方向性判定結果**(含 `direction_unknown` 清單)
7. Step 6 交接

---

## 六、對 config 的修訂(依 R6 明文記錄)

| # | 修訂 | 依據 | 性質 |
|---|---|---|---|
| **M25** | **歸因單位改為「(化合物, 靶點, 疾病)三元組」,廢除疾病層級 compounds 聚合** | 實測 1:疾病層級聚合使 S2/S3 判定失效(全部候選都「跨藥材」是聚合假象) | **新增更嚴限制 —— 且否證了 Step 4 的 `n_herb_hits`** |
| **M26** | **候選按機制軸聚類,非疾病名列舉** | 實測 3:CA 家族一條軸產生 6+ 個疾病名候選 | **新增更嚴限制** |
| **M27** | **`direction_unknown` 者不得進 B 級** | 方向不明的機轉不成立 | **新增更嚴限制** |
| **M28** | **新增 `TOXICITY_NOT_INDICATION` 永久排除標記** | 84% safety_dominated 須逐一反轉判定 | **新增更嚴限制** |

> 四條全部收緊。**M25 實質上否證了 Step 4 的一個核心指標(`n_herb_hits` 跨藥材數)** —— 這是本 session 至今對自己前一步結論最強的修正,如實記錄。符合 R6。

---

## 七、執行順序與驗收

```
5-A  重建三元組歸因(化合物×靶點×疾病),取代疾病層級聚合
5-B  M23 折疊 + E1/E2 篩選 → 確立「有效價證據」的候選子集
5-C  機制軸聚類 + 每軸查已知藥理/上市藥(判定是否為重新發現)
5-D  任務 A 方向判定(毒性反轉 / 禁藥藥理 / 光毒性 / 療效)
5-E  任務 C 次級候選 + 任務 D 表現型化合物 —— 文獻補證(PubMed)
5-F  產出 crosswalk
```

**驗收標準**:
- [ ] 歸因為三元組,不用疾病層級 compounds 聚合
- [ ] 每條機制軸標明「已知藥理 / 是否已有上市藥 / 是否為重新發現」
- [ ] 全部 `safety_dominated` 候選有方向判定(療效 or 毒性)
- [ ] 方向不明者標 `direction_unknown` 且不進 B 級
- [ ] 次級候選(M24)與表現型化合物(任務 D)有文獻補證結果
- [ ] 每條機轉主張附 PMID(母 session 紀律)
