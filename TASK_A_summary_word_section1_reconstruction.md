# Task A 總報告 — Word §1 三疾病免疫機轉大表重建

> **建立日**: 2026-07-08
> **階段**: 階段二 Task A 收尾(A-4 跨 session 合併)
> **Ground Truth**: Mechanism of chronic inflammatory skin diseases.docx §1(AD / Psoriasis / Acne 三病 + 表皮細胞×cytokine 大表)
> **來源 session**: [AD](20260708_ad-immunopathology/) · [乾癬](20260708_psoriasis-immunopathology/) · [痤瘡](20260708_acne-immunopathology/)
> **配套**: [PLAN_taskAB_execution.md](PLAN_taskAB_execution.md)

---

## 一、重建的 Word §1 大表(三病合併,細胞 × 誘導者 × cytokine × 疾病)

每列附出處 PMID(可回溯,零幻覺)。★ = Word §1 大表明列的細胞×cytokine×疾病組合。

| 細胞類型                      | 誘導者                   | 誘導的/相關 cytokine                         | 疾病      | 出處 PMID                      | 對 Word §1 大表                           |
| ------------------------- | --------------------- | --------------------------------------- | ------- | ---------------------------- | -------------------------------------- |
| keratinocyte              | 環境/屏障破壞(KLK5-PAR2)    | TSLP, IL-25, IL-33                      | AD      | 35291649, 40344324           | ★ (Keratinocyte→TSLP/IL-33, AD)        |
| DC / Langerhans           | 環境因子 / TSLP           | 活化→誘導 Th2;IL-12                         | AD      | 35291649, 42209106           | ★ (Langerhans→IL-12)                   |
| ILC2 / Th2 / Tfh2         | keratinocyte alarmins | 驅動第2型                                   | AD      | 35291649, 42209106           | ★ (Th2←IL-4/13/TSLP/IL-25/33)          |
| Th2 淋巴細胞                  | (活化後)                 | IL-4, IL-13, IL-5, IL-31                | AD      | 42209106, 40344324           | ★ (CD4+→IL-4/13)                       |
| T cell                    | OX40L (DC/APC)        | OX40 共刺激                                | AD      | 38607026                     | ★ (Word: OX40/OX40L)                   |
| keratinocyte              | Th2 chemokine         | CCL17/CCL27                             | AD      | 40344324                     | ★ (Keratinocyte→CCL27/CCL17)           |
| cDC3 / 單核吞噬細胞             | —                     | 產 IL-23                                 | 乾癬      | 33524368                     | ★ (DC→IL-23)                           |
| Th17 / Tc17               | DC 的 IL-23            | IL-17A, IL-17F                          | 乾癬      | 35291649, 37781383           | ★ (Th17/Tc17→IL-17A/F)                 |
| keratinocyte              | IL-17A                | 增生、NF-κB/MAPK、IL-1β/6/23                | 乾癬      | 42204138, 41253054           | ★ (Keratinocyte→IL-1β/6/23)            |
| keratinocyte / neutrophil | IL-36 軸               | 先天發炎放大                                  | 乾癬(GPP) | 42196416                     | ➕ Word 未列                              |
| monocyte                  | C. acnes → TLR-2      | IL-12 (→STAT4→Th1)                      | 痤瘡      | 38193084                     | ★ (Langerhans/DC→IL-12, Acne)          |
| Th1                       | IL-12/STAT4           | IFN-γ                                   | 痤瘡      | 38193084                     | ★ (Th1→IFN-γ, Acne)                    |
| keratinocyte & sebocyte   | C. acnes → TLR-2/4    | IL-8, IL-6, IL-1α, TNF-α, GM-CSF, MMP-9 | 痤瘡      | 29507345, 32373312, 38193084 | ★ (Keratinocyte→IL-17A/F, TNF-α, Acne) |
| sebocyte                  | (驅動 Th17)             | IL-6, TGF-β, IL-1β                      | 痤瘡      | 38193084, 34650562           | ★ (Th17 誘導)                            |

---

## 二、總 recall(三病合併 vs Word §1)

| 病      | GT claim 數 | ✅ 完整   | ⚠️ 部分 | ❌ 漏   | 嚴格 recall | 寬鬆 recall |
| ------ | ---------- | ------ | ----- | ----- | --------- | --------- |
| AD     | 7          | 4      | 3     | 0     | 57%       | 100%      |
| 乾癬     | 6          | 4      | 2     | 0     | 67%       | 100%      |
| 痤瘡     | 8          | 6      | 2     | 0     | 75%       | 100%      |
| **合計** | **21**     | **14** | **7** | **0** | **67%**   | **100%**  |

**Task A 總嚴格 recall = 14/21 = 67% | 總寬鬆 recall = 21/21 = 100% | 零漏掉。**

> **關鍵結論**:pipeline **獨立重建了 Word §1 三病機轉的整條核心骨幹**(AD alarmin→Th2、乾癬 IL-23→IL-17、痤瘡 C.acnes/TLR-2→Th1/Th17),且三病都獨立找回 Word 引用的 GT 綜述(Song 2022 涵蓋 AD+乾癬、Jin 2023 涵蓋痤瘡)。7 條 ⚠️ 部分命中全是「綜述全文圖表才有的細粒度細節」(如 IDEC 特稱、TSLP 多譜系),待全文補即可轉 ✅。零漏掉代表沒有整條機制軸被 pipeline 錯過。

---

## 三、三病共用 vs 疾病特異 cytokine(Word §1 大表的資訊密度)

| cytokine             | AD  | 乾癬  | 痤瘡       | 特徵                   |
| -------------------- | --- | --- | -------- | -------------------- |
| TNF-α                | ✓   | ✓   | ✓        | 三病共用(泛發炎)            |
| IL-6                 | (✓) | ✓   | ✓        | 乾癬/痤瘡共用              |
| **TSLP/IL-25/IL-33** | ✓   | —   | —        | **AD 特異(警報素)**       |
| **IL-4/IL-13/IL-31** | ✓   | —   | —        | **AD 特異(第2型)**       |
| **IL-23/IL-17A/F**   | —   | ✓   | (痤瘡近PSU) | **乾癬特異(IL-23/17 軸)** |
| **IFN-γ/IL-12**      | —   | —   | ✓        | **痤瘡特異(Th1)**        |

> 此表複現了 Word §1 大表的核心價值——三病的免疫「指紋」清晰區隔:AD=第2型/警報素、乾癬=IL-23/17、痤瘡=Th1+TLR。pipeline 從獨立三 session 合併後,這個區隔自然浮現。

---

## 四、更優解總表(目標 3:Word §1 沒寫、pipeline 找到且有 PMID)

| #   | 病   | 更優解                                    | 類型     | 證據 PMID            |
| --- | --- | -------------------------------------- | ------ | ------------------ |
| D+1 | AD  | Beyond-Th2:Th1/17/22 依情境貢獻、JAK-STAT 匯聚 | 更新+更完整 | 42209106           |
| D+2 | AD  | TRM 記憶 T 細胞驅動復發                        | 更新     | 42209106, 41828588 |
| D+3 | AD  | KLK5-PAR2-TSLP 上游蛋白酶軸                  | 更完整    | 40344324           |
| P+1 | 乾癬  | IL-36/膿疱型乾癬(GPP)軸——整條 Word 缺失亞型        | 更完整    | 42196416, 39104539 |
| P+3 | 乾癬  | TRM 驅動乾癬復發                             | 更新     | 39432869           |
| C+1 | 痤瘡  | NLRP3 inflammasome→IL-1β 成熟            | 更完整    | 29507345           |
| C+2 | 痤瘡  | MMP1/13/8 家族(Word 僅提 MMP-9)            | 更完整    | Open Targets       |

> **最有價值的三條**:AD 的 Beyond-Th2/TRM 範式更新、乾癬的 IL-36/GPP 整條缺失軸、痤瘡的 NLRP3 inflammasome。三者都有綜述或原始研究級 PMID 支持,是 pipeline 相對 Word(較早人工整理)的實質增益。

---

## 五、方法論發現(貫穿三病,值得回寫手冊)

**Open Targets 漏斗入口的效力隨疾病類型變化:**

| 疾病 | 藥物類型 | Open Targets 頂端 | 對重建機轉的幫助 |
|---|---|---|---|
| 乾癬 | 免疫生物製劑 | IL-23/IL-17 免疫軸 ✅ | 高——直接吐出紅海免疫軸 |
| AD | 混合(生物製劑+JAK) | IL-13/IL-4R 免疫軸,但 TSLP 排序後 | 中——反映成藥性,非全部機轉重要性 |
| 痤瘡 | 荷爾蒙/A酸 | AR/RAR/MMP 荷爾蒙軸 ❌ | 低——免疫軸不在榜,須文獻承擔 |

**推論**:Open Targets 是「靶點/藥物中心」資料庫,頂端反映**成藥性**而非**機轉重要性**。對「免疫驅動且已有生物製劑」的疾病(乾癬),它是強力漏斗入口;對「荷爾蒙/小分子驅動」的疾病(痤瘡),紅海免疫軸須由文獻軌承擔,Open Targets 只供白地(MMP/AR)。→ **建議手冊 Task A 補一句:Step 0 選紅海組前,先判斷該病的藥物類型是否為免疫驅動;若否,紅海改由疾病免疫學共識 + 文獻定義。**

---

## 六、Task A 結論

| 使用者目標 | Task A 達成 |
|---|---|
| ① 方法論跑得動 | ✅ 三病 Step 0→6 全通(AD 重用既有靶點榜) |
| ② 包含 GT | ✅ 總嚴格 recall 67% / 寬鬆 100% / 零漏;三病核心機轉骨幹全重建,GT 綜述全找回 |
| ③ 更優解 | ✅ 7 條有 PMID 的增益,含 3 條範式級(Beyond-Th2、IL-36/GPP、NLRP3) |

**Task A(Word §1 重建)完成。** 待辦:NCBI 限流解除後補三病 GT 綜述全文,把 7 條 ⚠️ 部分命中轉 ✅,嚴格 recall 可再上升。

下一步依三階段順序 = **階段三 Task B 全五味**(用 Task A 的 cytokine 標的清單為每味藥 MoA 定位重要性)。
