---
session_id: "20260729"
step: "2 — 執行前深化規劃(靶點譜)"
date: "2026-07-29"
status: "規劃完成,待執行"
---

# Step 2 執行前深化規劃 — 靶點譜

> **本文件作用**:在抓取靶點前,先實測 ChEMBL 資料的**實際品質**,而非假設它乾淨。
> **前置實測已完成**(§二),結論足以改寫 Step 2 的整個設計 —— **若照 PLAN.md 原訂「逐化合物查 ChEMBL 實測活性」直接做,會產出一份看起來豐富、實際上會讓 Step 3 生出完全錯誤適應症的靶點譜。**

---

## 一、Step 2 在反向鏈的位置 —— 雜訊的放大器

```
化合物池(35) → 【Step 2 靶點譜】 → Open Targets 反查 → 候選適應症
                      ↑
        這一步是「一對多」展開:1 個化合物可能吐出數十個靶點
        雜訊在此被放大,而不是被過濾
```

Step 1 的雜訊是**線性**的(多收一個化合物 = 多一筆);**Step 2 的雜訊是乘性的** —— 一個假靶點會在 Step 3 展開成數個假適應症。所以 Step 2 的紀律必須比 Step 1 更嚴。

**與 Step 0/1 失敗模式的關係**:
| Step | 失敗模式 | 可見性 |
|---|---|---|
| 0 | 判準太鬆 | 不可見 |
| 1 | 池子太窄 | 不可見 |
| **2** | **把非治療性靶點當治療靶點** | **不可見,且會產出「驚人」的假適應症** |

---

## 二、前置實測 —— 四個發現,全部改寫設計

**規劃前先看資料長什麼樣,不假設。** 實測 ChEMBL activity 端點:

### 實測 1 — 「活性筆數」大部分不是可用靶點

| 化合物 | 總 activity | 人類具名蛋白靶點 | 可用率 |
|---|---|---|---|
| Phellopterin | 59 | 35 | 59% |
| Gallic acid | 632 | 168 | **26%** |
| Xanthotoxin | 967 | 398 | 41% |
| Safrole | 598 | 189 | 31% |

其餘是 `NON-PROTEIN TARGET`、`Unchecked`、整隻動物(`Mus musculus`)等。

→ **[Step 1 §九](step1_compound_pool.md) 交接的 R8「活性筆數 ≠ 療效證據」在此得到量化證實。** 若拿活性筆數當重要性權重,誤差達 2–4 倍。

### 實測 2 — 🔴 最關鍵:具名靶點裡**大量是細胞株,不是蛋白**

實測各化合物的 top 靶點:

| 化合物 | ChEMBL 前幾名「靶點」 |
|---|---|
| Gallic acid | **A549**(13)、**NCI-H1975**(10)、**PC-9**(10)、NCI-H1650(7)、CCRF-CEM(6) |
| Xanthotoxin | **HeLa**(18)、**HL-60**(17)、CYP2A6(16)、CYP3A4(11)、LoVo(8) |
| Resveratrol | **HL-60**(28)、**THP-1**(20)、SIRT1(16)、**MCF7**(15)、**MDA-MB-231**(12) |
| Quercetin | Tau(15)、**BGC-823**(14)、Menin/MLL(9)、PIM1(7) |

A549 = 肺癌細胞株;HL-60 = 白血病;MCF7 / MDA-MB-231 = 乳癌;HeLa = 子宮頸癌。

**這些是細胞毒性篩選(cytotoxicity screening),不是靶點結合。**

> 🚨 **若不處理,後果極嚴重**:Open Targets 反查會把這些映射到肺癌、白血病、乳癌,產出「**七白散可治多種癌症**」—— 一個**看起來驚人、實際完全錯誤**的結論。
> 這與 [Step 1 §五](step1_compound_pool.md) 擋下的「石菖蒲 → 阿茲海默」是**同一類錯誤**:資料本身沒錯,錯在**語義誤讀**。Step 1 的教訓在 Step 2 以更大規模重演。

### 實測 3 — 🔴 CYP450 / ABCB1 是 ADMET,不是治療靶點

Phellopterin 的 top 靶點:**CYP1A1、CYP1A2、CYP1B1、CYP2D6、CYP3A4、CYP2C9、CYP2C19、ABCB1**。

這些是**藥物代謝酵素與外排幫浦** —— 測的是「這個化合物會不會影響藥物代謝」(藥物交互作用研究),**不是「它治療什麼」**。

> 若照收,Open Targets 會把 CYP 相關疾病(藥物代謝異常、某些癌症)算成適應症。
> **附帶價值**:白芷化合物廣泛抑制 CYP,這是**真實的藥物交互作用警訊**,應保留但**歸類為 ADMET 而非適應症**。

### 實測 4 — `action_type` 幾乎全空,`pchembl_value` 也稀疏

Phellopterin 35 筆人類具名活性中,**pchembl_value 僅 7 筆**,`action_type` **全部為 None**。

→ 母 session 的 [fetch_moa_direction.py](../20260630_atopic-dermatitis-pathway-landscape/scripts/fetch_moa_direction.py) 靠 `/mechanism` 端點讀 action_type 推方向 —— **那是給「已上市藥物」用的**。中藥化合物沒有 mechanism 紀錄,**方向性(抑制/活化)在 Step 2 大多無法從 ChEMBL 取得**。
→ **處置**:方向欄大多會是 `unknown`,**照母 session 的誠實原則標記,不偽造**。少數化合物(Xanthotoxin 這類已上市藥)可能有,單獨處理。

---

## 三、設計決策 —— 靶點分類法(本 Step 的核心產出)

實測結論:**不能只分「實測 vs 預測」兩欄**(config `evidence_separation` 原訂)。必須先按**靶點性質**分類,因為「實測」裡混著三種完全不同的東西。

### 新增的靶點分類(config 未涵蓋,此處定義)

| 類別 | 定義 | 判定規則 | 送進 Step 3? |
|---|---|---|---|
| **T1 治療性靶點** | 人類單一蛋白,可作為治療標的 | `target_type == SINGLE PROTEIN` 且 organism = Homo sapiens 且不在 T3 名單 | ✅ **是** |
| **T2 細胞株/表現型** | 細胞株或整體活性讀出 | `target_type` ∈ {CELL-LINE, ORGANISM, TISSUE} 或 pref_name 為已知細胞株 | ❌ **否**(記錄為表現型證據) |
| **T3 ADMET/代謝** | 藥物代謝酵素、轉運蛋白 | pref_name 含 `Cytochrome P450`, `ABCB1/ABCG1`, `UGT`, `Sulfotransferase` 等 | ❌ **否**(記錄為交互作用警訊) |
| **T4 非蛋白/未確認** | NON-PROTEIN TARGET / Unchecked | 直接排除 | ❌ 否 |

> **T2 不是垃圾,是「用錯地方會有毒」**。細胞毒性數據對「這化合物有沒有生物活性」是有意義的;對「它治什麼病」是誤導。**分類保留、標記用途,不靜默丟棄**(呼應 config `on_rejection` 精神)。

### 判定用 ChEMBL `/target` 端點,不靠字串猜

實測顯示 `target_pref_name` 不可靠(HepG2 也叫「具名靶點」)。**正確做法是查 `/target/{id}` 拿 `target_type` 欄位**,這是 ChEMBL 的權威分類。額外 API 呼叫成本可接受(靶點數遠少於活性數,且可快取)。

---

## 四、證據強度分級(決定 Step 3 的權重)

不是所有 T1 靶點都一樣可信。**一筆 IC50=50μM 的弱活性,和 IC50=50nM 的強活性,不該等價送進 Step 3。**

| 等級 | 條件 | 意義 |
|---|---|---|
| **E1 強** | pchembl_value ≥ 6(≈IC50 ≤ 1μM) | 有藥理意義的效價 |
| **E2 中** | 5 ≤ pchembl < 6 | 中等 |
| **E3 弱** | pchembl < 5 | 天然物常見的弱活性,**Step 4 的 S1 判定須降權** |
| **E4 無效價** | 無 pchembl_value | 只知有測、不知多強 —— **誠實標記,不當強證據** |

> ⚠️ **這條很重要**:天然物普遍是弱活性化合物。若不分級,Step 3 會把一堆 100μM 才有作用的「靶點」當成真標的。
> 但**也不能因弱就丟** —— 中藥講究複方協同,弱活性多靶點正是其特徵。**分級不排除,讓 Step 4 用權重處理。**

---

## 五、預測靶點(SwissTargetPrediction)的處置

config `evidence_separation` 要求實測/預測分欄。實務問題:**SwissTargetPrediction 無公開 API**(僅網頁介面),程式化取得不可靠。

**決策**:
- **主線**:ChEMBL 實測靶點(T1)為 Step 3 唯一輸入
- **預測**:改用 **PubChem BioAssay** 的實測資料補充(有 API、且仍是實測而非預測),而非硬接 SwissTarget
- 若 Step 3 後發現靶點覆蓋不足(特別是白附子 2 個化合物),再考慮人工補預測靶點,**明確標記 in-silico**

> 這是**收緊**而非放寬:寧可少一點預測靶點,不要引入無法驗證的來源。符合 R6。
> **白附子的特殊風險**:2 個化合物中 Cerebroside B 僅 3 筆活性 —— 很可能 T1 靶點掛零。**那是誠實的資料缺口(R2 延續),不是「白附子無效」。**

---

## 六、產出設計

`data/targets.json` — 每筆靶點-化合物對:

| 欄位 | 說明 |
|---|---|
| `compound` / `herb_zh` / `chembl_id` | 來源(Step 4 的 S2/S3 判定要用) |
| `target_chembl_id` / `target_pref_name` / `uniprot` | 靶點識別 |
| `target_type` | ChEMBL 權威分類 |
| `tier` | T1/T2/T3/T4 |
| `evidence_grade` | E1–E4 |
| `best_pchembl` / `n_activities` / `activity_types` | 效價證據 |
| `action_type` | 方向;大多為 null(實測 4) |

`step2_target_space.md` — T1 主表 + **T2 細胞株專節**(標明為何不送 Step 3)+ **T3 ADMET 專節**(藥物交互作用警訊,對七白散是真實臨床資訊)+ 每味藥靶點數統計 + 缺口記錄。

---

## 七、執行順序

```
2-A  取活性:35 個化合物 → ChEMBL /activity(limit 1000)
2-B  抽靶點:去重出所有 target_chembl_id
2-C  分類:查 /target/{id} 拿 target_type → 判定 T1/T2/T3/T4
2-D  分級:每個(化合物,靶點)對算 best_pchembl → E1–E4
2-E  UniProt 對應:T1 靶點取 UniProt accession(Step 3 Open Targets 反查的鍵)
2-F  產出:targets.json + step2_target_space.md
```

**驗收標準**:
- [ ] 35 個化合物全部有查詢紀錄(含「零 T1 靶點」也要記)
- [ ] 每個靶點有 ChEMBL 權威 `target_type`,不靠字串猜
- [ ] T2/T3 明文分節記錄,不靜默丟棄
- [ ] T1 靶點有 UniProt(否則 Step 3 無法反查)
- [ ] 證據等級 E1–E4 標記完整
- [ ] 方向性缺失誠實標記為 unknown,不偽造

---

## 八、對 config 的修訂請求(依 R6 明文記錄)

| # | 修訂 | 理由 | 性質 |
|---|---|---|---|
| M5 | **新增靶點分類 T1–T4** | config `evidence_separation` 只分實測/預測,實測內部混著細胞株與 ADMET,二分不夠 | **新增更嚴限制** |
| M6 | **新增證據等級 E1–E4** | 天然物弱活性普遍,不分級會讓 Step 3 高估 | **新增更嚴限制** |
| M7 | **SwissTargetPrediction 降級為選配** | 無公開 API,改以 PubChem BioAssay 實測補充 | **收緊**(少引入不可驗證來源) |
| M8 | **新增 R9「細胞毒性誤讀為抗癌適應症」** | 實測 2 發現的重大陷阱,config 未預見 | **新增風險** |

> 四條全部收緊或增加誠實度,**無一放寬過濾標準**。符合 R6 護欄。
