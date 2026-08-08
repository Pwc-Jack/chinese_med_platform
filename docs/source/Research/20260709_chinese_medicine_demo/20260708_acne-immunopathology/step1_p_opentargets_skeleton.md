---
session_id: "20260708c"
track: "_p_ (pathway/landscape 半)"
batch: "Batch 1 — Open Targets skeleton"
disease_id: "MONDO_0011438"
date: "2026-07-10"
step: "1_p (Open Targets 骨架整理,復用既有 raw + 補 tractability)"
source_raw: "data/opentargets_batch1_raw.json (top40, with tractability)"
supersedes: "延續 step0_targets_raw.json (7/8 top35,本次擴為 top40 並補可成藥性 bucket)"
---

# Batch 1 — Open Targets 骨架表(痤瘡 landscape 第 1 步)

> **疾病錨點**: MONDO_0011438 (acne) | **關聯靶點總數: 1593**(與 7/8 既有一致)
> **來源**: Open Targets Platform GraphQL v4,top 40 + tractability(可成藥性 bucket)
> **執行**: 2026-07-10,復用既有 1593 靶點清單,不重拉;新增 tractability 供第 4 步 D3 用
> **端點驗證**: `POST api.platform.opentargets.org/api/v4/graphql` → HTTP 200,count=1593,top1=MMP1 0.615 ✓

---

## 一、Top 40 靶點骨架表(按四軸分類 + 可成藥性)

> 分數欄:**綜合** = OT overallScore;**gen** = genetic_association 分項;**lit** = literature 分項。
> 成藥欄:SM = 有小分子 tractability bucket;AB = 有抗體 bucket。軸欄對照 [PLAN §3](PLAN.md) 四大致病軸。

| #  | 靶點       | 綜合    | gen   | lit   | 成藥    | 軸           | 名稱 |
|----|----------|-------|-------|-------|-------|-------------|------|
| 1  | MMP1     | 0.615 | —     | 0.312 | SM/AB | 基質酶       | matrix metallopeptidase 1 |
| 2  | ESR1     | 0.611 | —     | 0.476 | SM/AB | ①皮脂/雄激素 | estrogen receptor 1 |
| 3  | RARG     | 0.610 | —     | 0.121 | SM    | ②角化        | retinoic acid receptor gamma |
| 4  | RARA     | 0.608 | —     | 0.073 | SM/AB | ②角化        | retinoic acid receptor alpha |
| 5  | RARB     | 0.607 | —     | 0.024 | SM    | ②角化        | retinoic acid receptor beta |
| 6  | MMP13    | 0.605 | —     | 0.053 | SM/AB | 基質酶       | matrix metallopeptidase 13 |
| 7  | MMP8     | 0.603 | —     | —     | SM/AB | 基質酶       | matrix metallopeptidase 8 |
| 8  | MMP7     | 0.603 | —     | —     | SM/AB | 基質酶       | matrix metallopeptidase 7 |
| 9  | PGR      | 0.597 | —     | 0.018 | SM/AB | ①皮脂/雄激素 | progesterone receptor |
| 10 | AR       | 0.590 | —     | 0.424 | SM/AB | ①皮脂/雄激素 | androgen receptor |
| 11 | NR3C2    | 0.581 | —     | 0.038 | SM/AB | ①皮脂/雄激素 | mineralocorticoid receptor |
| 12 | NR3C1    | 0.514 | —     | 0.170 | SM    | ①皮脂/雄激素 | glucocorticoid receptor |
| 13 | SEMA4B   | 0.448 | 0.724 | 0.243 | AB    | —           | semaphorin 4B |
| 14 | LAMC1    | 0.429 | 0.705 | —     | AB    | —           | laminin subunit gamma 1 |
| 15 | TIMP3    | 0.406 | 0.667 | 0.015 | AB    | 基質酶       | TIMP metallopeptidase inhibitor 3 |
| 16 | **FST**  | 0.402 | 0.656 | 0.130 | AB    | ④發炎        | follistatin |
| 17 | WNT10A   | 0.393 | 0.638 | 0.191 | AB    | ②角化        | Wnt family member 10A |
| 18 | LAMC2    | 0.386 | 0.629 | 0.116 | AB    | —           | laminin subunit gamma 2 |
| 19 | PGA5     | 0.370 | —     | —     | SM/AB | —           | pepsinogen A5 |
| 20 | ACACA    | 0.361 | —     | —     | SM    | ①皮脂/雄激素 | acetyl-CoA carboxylase alpha |
| 21 | ACACB    | 0.361 | —     | —     | SM    | ①皮脂/雄激素 | acetyl-CoA carboxylase beta |
| 22 | CSTA     | 0.360 | 0.581 | 0.213 | SM/AB | ②角化        | cystatin A |
| 23 | LYPLAL1  | 0.354 | 0.582 | —     | SM    | —           | lysophospholipase like 1 |
| 24 | **TGFB2**| 0.347 | 0.557 | 0.265 | AB    | ④發炎        | transforming growth factor beta 2 |
| 25 | TIMP4    | 0.341 | 0.529 | 0.633 | AB    | 基質酶       | TIMP metallopeptidase inhibitor 4 |
| 26 | CDC42BPG | 0.334 | 0.549 | —     | SM    | —           | CDC42 binding protein kinase gamma |
| 27 | PNPLA3   | 0.322 | 0.525 | 0.065 | AB    | —           | patatin like phospholipase 3 |
| 28 | MYEOV    | 0.319 | 0.524 | —     | —     | —           | myeloma overexpressed |
| 29 | NAV2     | 0.306 | 0.503 | —     | AB    | —           | neuron navigator 2 |
| 30 | MOCS2    | 0.302 | 0.497 | —     | —     | —           | molybdenum cofactor synthesis 2 |
| 31 | UPB1     | 0.299 | 0.489 | —     | —     | —           | beta-ureidopropionase 1 |
| 32 | SOAT1    | 0.296 | 0.484 | 0.033 | SM/AB | ①皮脂/雄激素 | sterol O-acyltransferase 1 |
| 33 | CLEC16A  | 0.295 | 0.486 | —     | AB    | —           | C-type lectin domain containing 16A |
| 34 | FGF10    | 0.283 | 0.462 | 0.076 | AB    | —           | fibroblast growth factor 10 |
| 35 | SHB      | 0.280 | 0.460 | —     | AB    | —           | SH2 domain adaptor protein B |
| 36 | RASSF10  | 0.279 | 0.459 | —     | —     | —           | Ras association domain family 10 |
| 37 | ADAMTS18 | 0.278 | 0.458 | —     | AB    | —           | ADAMTS 18 |
| 38 | DLC1     | 0.275 | 0.452 | —     | AB    | —           | DLC1 Rho GTPase activating protein |
| 39 | PAWR     | 0.274 | 0.451 | —     | AB    | —           | pro-apoptotic WT1 regulator |
| 40 | DLG1     | 0.268 | 0.441 | —     | SM/AB | —           | discs large MAGUK scaffold protein 1 |

---

## 二、§2 荷爾蒙軸預測 — 完全驗證 ✅

PLAN §2 預測「Open Targets 榜頂是荷爾蒙受體 + 基質酶,免疫軸不在榜上」。Batch 1 真實資料:

| 預測 | 真實結果 | 判定 |
|---|---|---|
| 荷爾蒙受體在頂 | top12 含 ESR1/AR/PGR/NR3C1/NR3C2(核受體)+ RARA/B/G(維甲酸) | ✅ 命中 |
| 基質酶在頂 | MMP1/7/8/13 佔 top8 的一半 | ✅ 命中 |
| **免疫核心不在榜** | **TLR2 / IL1B / IL17A / NLRP3 / IL6 / CXCL8 / C.acnes 軸 = 零命中(top40 全無)** | ✅ 命中(關鍵) |
| 發炎軸僅弱訊號 | ④發炎軸只有 FST(#16)、TGFB2(#24),且皆非免疫效應子而是 TGF-β 調控子 | ✅ 命中 |

**軸分佈(top40)**:①皮脂/雄激素 8 · 基質酶 6 · ②角化 5 · ④發炎 2 · ③微生物 0 · 未分類 19

### 一個 Batch 1 才看得出的關鍵細節
top12(綜合分最高群)的 **genetic_association 分數全是「—」**,分數全來自 `literature` / 藥物證據;**genetic 訊號要到第 13 名 SEMA4B(gen 0.724)才出現**。這證實榜頂反映的是「痤瘡的**藥物地圖**」(retinoid 打 RAR、抗雄激素打 AR、抗生素/外用打 MMP),不是「痤瘡的**致病遺傳**」。

> **→ landscape 的方法論結論**:痤瘡的 6 維 ranking(第 5 步)**D1 因果維度不能用綜合分頂端**,要用 genetic_association 分項(#13 起才有意義)。這跟 AD(免疫效應子在榜上)根本不同,直接影響第 5 步的權重設計。

---

## 三、兩層結構的「第二層」預備(靶點 → 待第 2 步分 pathway)

top40 已按四軸初步歸類,但**③微生物軸(C. acnes/TLR)零命中、④發炎軸只有 2 個弱訊號** —— 這兩軸的靶點(TLR2/4、IL1B、NLRP3、IL17A、IL6、CXCL8)**不在 Open Targets 榜上,必須由第 2 步 pathway 庫(KEGG IL-17/TLR/inflammasome 通路)+ 第 6–10 步文獻補齊**。這正是既有 `step6_mechanism_table_and_recall.md` 已用文獻建好的紅海免疫軸。

**兩層結構現況**:
- **第一層(pathway)**:待 Batch 2 從 KEGG H01445 + 四軸公認通路建立。
- **第二層(靶點)**:Open Targets 供了①②軸 + 基質酶的靶點(本表);③④軸靶點缺口已標記,待 pathway + 文獻補。

---

## 四、白地候選(供第 5 步 gap + 第 6–10 步 whitespace 查詢)

高 genetic、Word §1 未強調、可能是更優解(與既有 step0 白地組一致並擴充):

| 靶點 | gen | 成藥 | 為何是白地 |
|---|---|---|---|
| **FST** (follistatin) | 0.656 | AB | 調控 TGF-β/activin,連結皮脂↔發炎,Word 未提;既有 step0 已標 |
| **TGFB2** | 0.557 | AB | TGF-β 亞型,與 Th17 分化 + 皮脂相關,Word 提 TGF-β 未指亞型 |
| **MMP1/13/8** | — | SM/AB | Word 僅提 MMP-9;MMP 家族其餘為 OT 最高分,基質重塑軸 |
| **SEMA4B / LAMC1** | 0.724 / 0.705 | AB | genetic 最強兩個,機制未描述,純 whitespace,值得第 6–10 步查 |
| **WNT10A** | 0.638 | AB | 角化/毛囊發育,gen 有據,痤瘡機制冷門 |

---

## 五、Batch 1 小結 + 下一步

| 項目 | 結果 |
|---|---|
| 端點/資料一致性 | ✅ 1593 靶點,與 7/8 既有一致;新增 tractability |
| §2 荷爾蒙軸預測 | ✅ 完全驗證(免疫核心 top40 零命中) |
| 對第 5 步 ranking 的影響 | ⚠️ D1 因果不能用綜合分頂端,須用 genetic 分項(#13 起) |
| 免疫軸(③④)缺口 | 已標記,待 Batch 2 pathway + 既有文獻機轉表補 |

**下一步(Batch 2)**:KEGG H01445 拿關聯 pathway/藥物清單 + 補四軸公認通路(IL-17 signaling、TLR、NLRP3 inflammasome、steroid biosynthesis、keratinization),建第一層 pathway 結構,把③微生物/④發炎軸的靶點從通路補回來。

*來源:`data/opentargets_batch1_raw.json`(OT GraphQL v4,MONDO_0011438,top40+tractability,2026-07-10 拉取)。可重跑:同一 GraphQL query 換 size 即擴充。*
