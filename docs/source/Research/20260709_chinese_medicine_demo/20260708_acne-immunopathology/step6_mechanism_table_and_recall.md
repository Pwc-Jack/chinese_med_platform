---
session_id: "20260708c"
topic: "痤瘡免疫機轉表 + 對 Word §1 recall — Task A A-Acne"
date: "2026-07-08"
step: "6 (機轉表 + 比對)"
ground_truth: "Mechanism of chronic inflammatory skin diseases.docx §1 Acne"
---

# A-Acne 痤瘡 — 細胞×cytokine 機轉表 + 對 Word §1 比對

> **階段二 Task A 第三病產出**。機轉句萃取自 13 篇痤瘡免疫論文的完整摘要,含 Word §1 引用的 GT 綜述 PMID 38193084(Jin 2023, "A review of skin immune processes in acne", Front Immunol 14:1324930)。全文補強待 NCBI rate-limit 解除。

---

## 一、Word §1 痤瘡列的 Ground Truth claims

| GT# | Claim |
|---|---|
| GT-C1 | 表皮 T 細胞以 CD8+ 為主(stratum basale/spinosum);CD4+ 僅在毛囊周圍 |
| GT-C2 | C. acnes 特異 Th1 細胞見於早期病灶;痤瘡高表現 IFN-γ、T-bet、IL-12 |
| GT-C3 | **C. acnes 經 TLR-2 誘導單核球產 IL-12 → STAT4 → Th1 分泌 IFN-γ** |
| GT-C4 | TLR-2 辨識 C. acnes,升 IL-8 與 IL-12 |
| GT-C5 | 病灶近 PSU 有大量 IL-17+ 細胞(淋巴細胞,旁分泌影響角質細胞) |
| GT-C6 | **皮脂細胞經 IL-6/TGF-β/IL-1β 驅動 Th17**;經 CXCL8 招募 T 細胞 |
| GT-C7 | **C. acnes 活化 keratinocyte TLR-2/4 → IL-8/IL-6/IL-1α/TNF-α/GM-CSF/MMP-9/hBD-2** |
| GT-C8 | APC/sebocyte/keratinocyte 產 IL-1β/IL-6/TGF-β;巨噬細胞吞噬氧化脂質;肥大細胞先驅產 IL-17 |

---

## 二、Pipeline 重建的痤瘡細胞×cytokine 機轉表

| 細胞類型 | 誘導者 | 誘導的/相關 cytokine | 疾病 | 出處 PMID |
|---|---|---|---|---|
| monocyte | C. acnes → TLR-2 | 產 IL-12(→STAT4→Th1 IFN-γ) | 痤瘡 | 38193084 (GT綜述) |
| Th1 | IL-12/STAT4 | 分泌 IFN-γ | 痤瘡 | 38193084 |
| keratinocyte & sebocyte | C. acnes/PGN → TLR-2 | NF-κB/p38 → inflammasome、發炎介質 | 痤瘡 | 29507345 |
| keratinocyte | C. acnes → TLR-2/4 | IL-8, IL-6, IL-1α, TNF-α, GM-CSF, MMP-9 | 痤瘡 | 38193084, 32373312 |
| sebocyte | (驅動 Th17) | 產 IL-6, TGF-β, IL-1β | 痤瘡 | 38193084, 34650562 |
| IL-17+ 淋巴細胞 (near PSU) | sebocyte cytokines | IL-17(旁分泌影響 keratinocyte) | 痤瘡 | 34650562, 38193084 |

---

## 三、逐條 recall 比對

| GT# | Claim | 命中? | 證據 | 判定 |
|---|---|---|---|---|
| GT-C1 | 表皮 CD8+ 為主 | ⚠️ 部分 | GT 綜述含 T 細胞分布,摘要層未細列 CD8+/basale | ⚠️ |
| GT-C2 | Th1/IFN-γ/T-bet/IL-12 高表現 | ✅ | 38193084 adaptive immune;紅海軸命中 | ✅ |
| GT-C3 | C.acnes→TLR-2→單核球 IL-12→STAT4→IFN-γ | ✅ | 38193084 innate→adaptive 鏈;紅海 Q3 命中 | ✅(關鍵) |
| GT-C4 | TLR-2 升 IL-8/IL-12 | ✅ | 29507345 TLR-2→NF-κB;38193084 | ✅ |
| GT-C5 | IL-17+ 細胞近 PSU | ✅ | 34650562 (IL-17 acne) + 38193084 | ✅ |
| GT-C6 | 皮脂細胞 IL-6/TGF-β/IL-1β 驅動 Th17 | ✅ | 38193084 sebocyte-Th17;紅海命中 | ✅(關鍵) |
| GT-C7 | keratinocyte TLR-2/4→IL-8/6/1α/TNF-α/GM-CSF/MMP-9 | ✅ | 29507345 + 32373312 + 38193084 | ✅ |
| GT-C8 | APC/mast cell/巨噬細胞細節 | ⚠️ 部分 | 摘要有 keratinocyte/sebocyte,mast cell「先驅 IL-17」需全文綜述 | ⚠️ |

### Recall

- ✅ 完整命中: 6/8(含兩條關鍵:GT-C3 TLR-2→IL-12→STAT4→IFN-γ,GT-C6 sebocyte→Th17)
- ⚠️ 部分(待全文): 2/8
- ❌ 漏: 0/8

**Recall(嚴格)= 6/8 = 75% | (寬鬆)= 8/8 = 100%**

> 痤瘡 recall 也是零漏掉。關鍵在:Open Targets 掃描確認痤瘡免疫軸不在資料庫(荷爾蒙導向),於是 Q3 機制查詢扛重、直接鎖 C. acnes/TLR-2/Th1/Th17 免疫共識,並抓到 Word 引用的同一篇 GT 綜述(Jin 2023)——這是紅海全命中的原因。

---

## 四、更優解發現(目標 3)

| 更優解# | 發現 | 類型 | 證據 |
|---|---|---|---|
| C+1 | SOD3 抑制 C.acnes 誘導的 TLR-2→NF-κB/p38→inflammasome(NLRP3)軸 | 更完整(Word 未提 inflammasome/NLRP3) | 29507345 |
| C+2 | Open Targets 白地:MMP1/13/8 家族(Word 僅提 MMP-9) | 更完整 | Open Targets Step 0 |
| C+3 | TYK2 抑制對痤瘡的治療角色(2021) | 更新(連結 JAK-STAT 到痤瘡) | 34719635 |
| C+4 | 生物製劑在痤瘡的定位(2025 綜述) | 更新 | 40474034 |

> **最有價值 = C+1(inflammasome/NLRP3 軸)**:Word §1 痤瘡寫到 TLR-2→發炎介質,但**沒提 NLRP3 inflammasome** 這個 C. acnes 誘導 IL-1β 成熟的關鍵環節。Pipeline 補上此軸,有 PMID 支持,且與 GT-C8 的「IL-1β」直接相扣——是 Word 機制鏈缺的一環。

---

## 五、A-Acne 小結

| 驗證項 | 結果 |
|---|---|
| Task A 流程跑通? | ✅ Step 0→6 全通 |
| 對得上 Word §1 痤瘡? | ✅ recall 嚴格 75% / 寬鬆 100%,兩條關鍵免疫鏈命中 |
| 有更優解? | ✅ NLRP3 inflammasome 軸 + MMP 家族 + TYK2,Word 未寫 |
| Open Targets 邊界揭露 | ✅ **證實 Open Targets 對荷爾蒙驅動疾病失準,紅海需文獻承擔**——這是本病最有方法論價值的發現 |

**A-Acne 完成。三病(AD 待跑/乾癬/痤瘡)中,乾癬與痤瘡都已跑通,recall 皆零漏掉(乾癬67%/痤瘡75%嚴格)。**
