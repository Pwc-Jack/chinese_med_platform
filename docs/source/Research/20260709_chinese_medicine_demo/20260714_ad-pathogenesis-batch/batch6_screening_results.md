---
session_id: "20260714_ad-pathogenesis-batch"
run: "A"
batch: 6
date: "2026-07-14"
status: "complete"
threshold: 3.5
weights: "relevance=0.50, quality=0.30, recency_impact=0.20"
total_screened: 347
---

# Batch 6 — Research Agent: 文獻篩選結果 (Screening Results)

> Run: **A — 致病機轉 Pathogenesis**
> 前一步:[Batch 5 — 6 維 Ranking](./batch5_ranking.md)
> 下一步:Batch 6 匯出引用 → 全文 → SOTA 綜整

## 這個 Batch 做了什麼

對 347 篇論文池(沿用自 `20260626_atopic-dermatitis-pathway-mapping` session 的系統性 4 資料庫搜尋結果,見 `batch6_raw_papers.json` 的 provenance 欄位)**這次重新從頭篩選**,不沿用 `20260713_ad-immunopathology` session 的既有篩選結果。

**執行方式**:拆成 6 個約 58 篇的區塊,由 6 個獨立 agent 平行評分(關聯性 0.50 / 方法學品質 0.30 / 新近度影響力 0.20,三軸各 1–5 分,composite = 加權和),之後用第 7 個 agent 做**跨區塊校準稽核**——因為 6 個獨立評分者的納入率原始分佈從 32% 到 67% 不等,差距過大,需要驗證是內容差異還是評分者飄移。

## 校準稽核結果

校準稽核**確認差距主要來自內容本身,不是評分者飄移**:區塊 6(納入率最低,32%)被完整重新評分後,發現其平均 relevance 分數(2.37)遠低於其他區塊,但平均 quality 分數(4.04)反而最高——這是「該區塊論文本身離題多(乳癌體學、狼瘡腎炎、傷口癒合、arXiv 機器學習方法論)但寫得好」的訊號,不是「評分過嚴」的訊號。區塊 2(納入率最高,67%)被完整重新評分後,58 篇全部零改判——確認是該區塊真的集中了較多切題的 red_sea 軸論文(JAK/STAT、IL-4/IL-13/IL-31、OX40)。

區塊 1/3/4/5 各抽樣 10 篇(共 40 篇)覆核,39/40 完全一致,未發現同樣的飄移模式,故未對這 4 區塊做系統性校正。最終校正:納入 177→**179**,邊緣 68→**64**,排除 102→**104**。完整稽核過程見 `data/screening_calibration_report.md`。

## 摘要

| 分類 | 數量 | 百分比 |
|---|---|---|
| **納入 Included** | **179** | **51.6%** |
| 邊緣 Borderline | 64 | 18.4% |
| 排除 Excluded | 104 | 30.0% |

## 四象限覆蓋度(納入論文)

| 象限 | 納入論文數 |
|---|---|
| red_sea | 126 |
| emerging | 13 |
| whitespace | 6 |
| barrier | 27 |
| none | 17 |

⚠️ **whitespace(IL7R/IL6R/IL18R1/CYP24A1)僅 6 篇、emerging(TNFSF4/IL1RL1/INPP5D/IL22)僅 9 篇**——與 `20260713_ad-immunopathology` session 發現的同一個覆蓋度缺口一致(該 session 後續用 Q6 定向補搜解決)。本 session 是否需要同樣補搜,待 Batch 6 機轉表產出後評估,見下方「已知缺口」。

## Tier 1 — 頂級論文(Score ≥ 4.5)

| ID | Title | Authors | Year | Rel | Qual | Rec | **Composite** | Zone |
|---|---|---|---|---|---|---|---|---|
| paper_062 | The Role of Janus Kinase Signaling in the Pathology of Atopic Dermati… | Guttman‐Yassky et al. | 2023 | 5 | 5 | 5 | **5.0** | red_sea |
| paper_290 | Integration of GWAS, QTLs and keratinocyte functional assays reveals … | Oliva et al. | 2025 | 5 | 5 | 5 | **5.0** | barrier |
| paper_331 | Abrocitinib versus Placebo or Dupilumab for Atopic Dermatitis. | Bieber et al. | 2021 | 5 | 5 | 5 | **5.0** | red_sea |
| paper_012 | Efficacy and safety of abrocitinib in adults and adolescents with mod… | Simpson et al. | 2020 | 5 | 5 | 4 | **4.8** | red_sea |
| paper_019 | Efficacy and Safety of Abrocitinib in Patients With Moderate-to-Sever… | Silverberg et al. | 2020 | 5 | 5 | 4 | **4.8** | red_sea |
| paper_046 | European and multi-ancestry genome-wide association meta-analysis of … | Budu‐Aggrey et al. | 2023 | 5 | 5 | 4 | **4.8** | whitespace |
| paper_081 | The JAK/STAT Pathway and Its Selective Inhibition in the Treatment of… | Tsiogka et al. | 2022 | 5 | 5 | 4 | **4.8** | red_sea |
| paper_131 | IL-4-induced decrease in both the number and CTLA-4 expression of Tre… | Wang et al. | 2024 | 5 | 5 | 4 | **4.8** | red_sea |
| paper_185 | Beyond T helper 2 cells: Integrating immune, barrier, microbial, and … | Zhou et al. | 2026 | 5 | 5 | 4 | **4.8** | red_sea |
| paper_236 | High-dimensional immune profiling of atopic dermatitis reveals a dysf… | Bang et al. | 2026 | 5 | 5 | 4 | **4.8** | emerging |
| paper_277 | Dissecting key contributions of TH2 and TH17 cytokines to atopic derm… | Meesters et al. | 2025 | 5 | 5 | 4 | **4.8** | emerging |
| paper_334 | Genetics and Epigenetics of Atopic Dermatitis: An Updated Systematic … | Martin et al. | 2020 | 5 | 5 | 4 | **4.8** | barrier |
| paper_010 | Molecular Mechanisms of Atopic Dermatitis Pathogenesis | Sroka-Tomaszewska et al. | 2021 | 5 | 4 | 5 | **4.7** | barrier |
| paper_068 | OX40 in the Pathogenesis of Atopic Dermatitis—A New Therapeutic Target | Croft et al. | 2024 | 5 | 4 | 5 | **4.7** | emerging |
| paper_024 | Efficacy and Safety of Lebrikizumab, a High-Affinity Interleukin 13 I… | Guttman‐Yassky et al. | 2020 | 5 | 5 | 3 | **4.6** | red_sea |
| paper_089 | Biological Therapies for Atopic Dermatitis: A Systematic Review | Zhou et al. | 2021 | 5 | 5 | 3 | **4.6** | red_sea |
| paper_115 | Short-term efficacy and safety of biologics and Janus kinase inhibito… | Chen et al. | 2023 | 5 | 5 | 3 | **4.6** | red_sea |
| paper_165 | Safety and Efficacy of Anti-OX40 Therapies in Atopic Dermatitis: A Sy… | Oliveira et al. | 2025 | 5 | 5 | 3 | **4.6** | emerging |
| paper_184 | Plasmacytoid dendritic cells alleviate atopic dermatitis by suppressi… | Zhu et al. | 2026 | 5 | 5 | 3 | **4.6** | red_sea |
| paper_208 | Biologic Monotherapies for Moderate-to-Severe Atopic Dermatitis: A Sy… | Babul et al. | 2026 | 5 | 5 | 3 | **4.6** | red_sea |
| paper_009 | Atopic dermatitis: an expanding therapeutic pipeline for a complex di… | Bieber et al. | 2021 | 4 | 5 | 5 | **4.5** | red_sea |
| paper_011 | Single-cell transcriptome analysis of human skin identifies novel fib… | He et al. | 2020 | 5 | 4 | 4 | **4.5** | red_sea |
| paper_018 | Regulation of Filaggrin, Loricrin, and Involucrin by IL-4, IL-13, IL-… | Furue et al. | 2020 | 5 | 4 | 4 | **4.5** | barrier |
| paper_028 | JAK–STAT signaling pathway in the pathogenesis of atopic dermatitis: … | Huang et al. | 2022 | 5 | 4 | 4 | **4.5** | red_sea |
| paper_037 | The translational revolution in atopic dermatitis: the paradigm shift… | Facheris et al. | 2023 | 5 | 4 | 4 | **4.5** | red_sea |
| paper_065 | Keratinocytes: An Enigmatic Factor in Atopic Dermatitis | Das et al. | 2022 | 5 | 4 | 4 | **4.5** | barrier |
| paper_066 | Current and Emerging Strategies to Inhibit Type 2 Inflammation in Ato… | Haddad et al. | 2022 | 5 | 4 | 4 | **4.5** | red_sea |
| paper_071 | The immunological and structural epidermal barrier dysfunction and sk… | Çetinarslan et al. | 2023 | 5 | 4 | 4 | **4.5** | barrier |
| paper_078 | JAK-STAT Inhibitors in Atopic Dermatitis from Pathogenesis to Clinica… | Szalus et al. | 2020 | 5 | 4 | 4 | **4.5** | red_sea |
| paper_093 | Blockage of the IL-31 Pathway as a Potential Target Therapy for Atopi… | Orfali et al. | 2023 | 5 | 4 | 4 | **4.5** | red_sea |
| paper_099 | IL-22 in Atopic Dermatitis | Laska et al. | 2024 | 5 | 4 | 4 | **4.5** | emerging |
| paper_106 | An OX-Tra’Ordinary Tale: The Role of OX40 and OX40L in Atopic Dermati… | Sadrolashrafi et al. | 2024 | 5 | 4 | 4 | **4.5** | emerging |
| paper_126 | IL-31/33 Axis in Atopic Dermatitis | Łacwik et al. | 2025 | 5 | 4 | 4 | **4.5** | red_sea, emerging |
| paper_130 | Biologic Therapies Targeting Type 2 Signaling in Atopic Dermatitis: A… | Bunick et al. | 2025 | 5 | 4 | 4 | **4.5** | red_sea |
| paper_136 | Advancing Therapeutic Strategies in Atopic Dermatitis: Emerging Targe… | Lo et al. | 2025 | 5 | 4 | 4 | **4.5** | emerging, red_sea |
| paper_247 | Systemic therapies for atopic dermatitis. | Yousif et al. | 2026 | 5 | 4 | 4 | **4.5** | red_sea |
| paper_265 | The cytokine-skin barrier axis in health and disease. | Souto-Silva et al. | 2026 | 5 | 4 | 4 | **4.5** | red_sea |
| paper_273 | Ruxolitinib Alleviates Inflammation and Fortifies Skin Barrier Functi… | Koh et al. | 2025 | 5 | 4 | 4 | **4.5** | red_sea, barrier |
| paper_275 | New treatments in atopic dermatitis update. | Gallagher et al. | 2025 | 5 | 4 | 4 | **4.5** | red_sea, emerging |
| paper_337 | Immunopathogenesis of Atopic Dermatitis: Focus on Interleukins as Dis… | Makowska et al. | 2023 | 5 | 4 | 4 | **4.5** | red_sea |

## Tier 2 — 強力支持(Score 4.0–4.49)

| ID | Title | Authors | Year | **Composite** | Zone |
|---|---|---|---|---|---|
| paper_074 | Skin Barrier in Atopic Dermatitis | Schmuth et al. | 2024 | **4.4** | barrier |
| paper_036 | Single-cell transcriptomics combined with interstitial fluid proteomi… | Rojahn et al. | 2020 | **4.3** | red_sea |
| paper_039 | The Role of Th17-Related Cytokines in Atopic Dermatitis | Sugaya et al. | 2020 | **4.3** | emerging |
| paper_041 | Innovation in the treatment of atopic dermatitis: Emerging topical an… | Nakashima et al. | 2021 | **4.3** | red_sea |
| paper_043 | Systemic treatments for atopic dermatitis (eczema): Systematic review… | Chu et al. | 2023 | **4.3** | red_sea |
| paper_044 | Regulation of Skin Barrier Function via Competition between AHR Axis … | Furue et al. | 2020 | **4.3** | barrier |
| paper_047 | The IL-4, IL-13 and IL-31 pathways in atopic dermatitis | Dubin et al. | 2021 | **4.3** | red_sea |
| paper_098 | Potential Natural Biomolecules Targeting JAK/STAT/SOCS Signaling in t… | Kopalli et al. | 2022 | **4.3** | red_sea |
| paper_101 | IL-24 Negatively Regulates Keratinocyte Differentiation Induced by Ta… | Vu et al. | 2020 | **4.3** | barrier |
| paper_109 | Diversity of Atopic Dermatitis and Selection of Immune Targets. | Rothenberg-Lausell et al. | 2023 | **4.3** | red_sea |
| paper_113 | Off-label use of Baricitinib improves moderate and severe atopic derm… | Chen et al. | 2024 | **4.3** | red_sea |
| paper_137 | Cannabichromene as a Novel Inhibitor of Th2 Cytokine and JAK/STAT Pat… | Kim et al. | 2024 | **4.3** | red_sea |
| paper_157 | YTHDF1 regulates the proliferation and differentiation of keratinocyt… | Huang et al. | 2025 | **4.3** | red_sea |
| paper_161 | The role of LINC00114 in atopic dermatitis: modulating inflammation a… | Sun et al. | 2025 | **4.3** | red_sea, barrier |
| paper_188 | IL-4/IL-13-Driven Dysregulation of Epidermal Lipid Metabolism in Atop… | Andrzejczak et al. | 2026 | **4.3** | red_sea |
| paper_220 | Genetic profiling of patients with atopic dermatitis reveals immune a… | Morelli et al. | 2026 | **4.3** | red_sea |
| paper_221 | Targeting keratinocyte DC-SIGN with heparin analogue octaparin restor… | Liu et al. | 2026 | **4.3** | red_sea |
| paper_234 | Acid ceramidase overactivity drives ceramide loss, leading to atopic … | Takada et al. | 2026 | **4.3** | barrier |
| paper_237 | The evaluation of the plasma levels of interleukin 17A, thymic stroma… | Čelakovská et al. | 2026 | **4.3** | whitespace |
| paper_257 | Transcriptomic rewiring of the JAK-STAT pathway in circulating CD4+CL… | Pook et al. | 2026 | **4.3** | red_sea |
| paper_260 | ANKFN1 in skin fibroblasts may modulate mast cell activity and is ass… | Wei et al. | 2026 | **4.3** | red_sea |
| paper_270 | Atopic Dermatitis: Updated Insights Into Pathophysiology and Emerging… | Xie et al. | 2025 | **4.3** | red_sea |
| paper_271 | Comparative short-term efficacy of Janus kinase 1 inhibitors and anti… | Sato et al. | 2025 | **4.3** | red_sea |
| paper_281 | Comparative efficacy of targeted systemic therapies for moderate-to-s… | Xiong et al. | 2026 | **4.3** | red_sea |
| paper_283 | Novel Therapeutic Strategies for Atopic Dermatitis: Biomarker Modulat… | Moreiras-Arias et al. | 2026 | **4.3** | red_sea, barrier |
| paper_335 | Current Understanding of Pathophysiological Mechanisms of Atopic Derm… | Fujii et al. | 2020 | **4.3** | red_sea |
| paper_336 | Long-Term Safety and Disease Control With Ruxolitinib Cream in Atopic… | Papp et al. | 2022 | **4.3** | red_sea |
| paper_340 | Efficacy of biologics in atopic dermatitis | Wu et al. | 2020 | **4.3** | red_sea |
| paper_060 | &lt;p&gt;Targeting IL-4 for the Treatment of Atopic Dermatitis&lt;/p&… | Chiricozzi et al. | 2020 | **4.2** | red_sea |
| paper_061 | Biomarkers in atopic dermatitis | Bakker et al. | 2023 | **4.2** | none |
| paper_084 | OX40L–OX40 Signaling in Atopic Dermatitis | Furue et al. | 2021 | **4.2** | emerging |
| paper_092 | Update on the pathogenesis of atopic dermatitis | Criado et al. | 2024 | **4.2** | barrier |
| paper_095 | The hidden sentinel of the skin: An overview on the role of interleuk… | Napolitano et al. | 2023 | **4.2** | red_sea |
| paper_107 | Blocking the IL-4/IL-13 Axis versus the JAK/STAT Pathway in Atopic De… | Calabrese et al. | 2024 | **4.2** | red_sea |
| paper_117 | The Central Role of Th2 Immune Response in Inflammatory Dermatoses: F… | Pala et al. | 2025 | **4.2** | red_sea |
| paper_025 | Biomarkers in atopic dermatitis—a review on behalf of the Internation… | Renert‐Yuval et al. | 2021 | **4.1** | red_sea |
| paper_054 | Th2 Modulation of Transient Receptor Potential Channels: An Unmet The… | Meng et al. | 2021 | **4.1** | red_sea |
| paper_142 | Baricitinib as monotherapy and with topical corticosteroids in modera… | Almoghayer et al. | 2024 | **4.1** | red_sea |
| paper_162 | Efficacy and safety of systemic targeted therapies for atopic dermati… | Kawamoto et al. | 2025 | **4.1** | red_sea |
| paper_174 | Pediatric Atopic Dermatitis Exhibits Distinctive Patterns in JAK/STAT… | Jeong et al. | 2025 | **4.1** | red_sea |
| paper_177 | Cinobufagin Directly Targets PDE4D to Disrupt Fibroblast–Dendritic Ce… | Li et al. | 2025 | **4.1** | none |
| paper_207 | Efficacy and Safety of Lebrikizumab in Adults with Moderate-to-Severe… | López-Mallama et al. | 2026 | **4.1** | red_sea |
| paper_209 | Efficacy and Safety of IL-4Rα Inhibitors for Atopic Dermatitis: A Sys… | Vieira et al. | 2026 | **4.1** | red_sea |
| paper_212 | The association between atopic dermatitis and rosacea: a comprehensiv… | Zeng et al. | 2026 | **4.1** | red_sea |
| paper_224 | Prolactin drives the pathogenic amplification of atopic dermatitis by… | Li et al. | 2026 | **4.1** | red_sea |
| paper_250 | Genistein alleviates skin inflammation in atopic dermatitis by inhibi… | Du et al. | 2026 | **4.1** | none |
| paper_252 | Micheliolide directly targets keratinocyte Annexin A2 to abrogate STA… | Zhang et al. | 2026 | **4.1** | none |
| paper_296 | The levels of amino acid metabolites in serum induce the pathogenesis… | Zhang et al. | 2024 | **4.1** | none |
| paper_341 | Application of Janus Kinase Inhibitors in Atopic Dermatitis: An Updat… | Tsai et al. | 2021 | **4.1** | red_sea |
| paper_343 | Review and analysis of biologic therapies currently in phase II and p… | Uppal et al. | 2020 | **4.1** | red_sea |
| paper_021 | JAK inhibitors in the treatment of atopic dermatitis | Chovatiya et al. | 2021 | **4.0** | red_sea |
| paper_031 | Novel insights into atopic dermatitis | Schuler et al. | 2022 | **4.0** | red_sea |
| paper_032 | The Immunology of Psoriasis—Current Concepts in Pathogenesis | Siemińska et al. | 2024 | **4.0** | none |
| paper_059 | IL-37 Ameliorating Allergic Inflammation in Atopic Dermatitis Through… | Hou et al. | 2020 | **4.0** | whitespace |
| paper_077 | Overview of Atopic Dermatitis in Different Ethnic Groups | Chiricozzi et al. | 2023 | **4.0** | barrier |
| paper_079 | Air Pollution and Atopic Dermatitis, from Molecular Mechanisms to Pop… | Fadadu et al. | 2023 | **4.0** | barrier |
| paper_094 | Selective IL-13 inhibitors for the treatment of atopic dermatitis | Gonçalves et al. | 2021 | **4.0** | red_sea |
| paper_114 | Toll-like receptors in atopic dermatitis: pathogenesis and therapeuti… | Vafaeian et al. | 2025 | **4.0** | none |
| paper_152 | Unlocking the molecular pathway of atopic dermatitis: journey so far … | Kumar et al. | 2025 | **4.0** | red_sea, emerging, barrier |
| paper_153 | Pulsatilla koreana Nakai Extract Attenuates Atopic Dermatitis-like Sy… | Kim et al. | 2025 | **4.0** | red_sea |
| paper_168 | Targeting the JAK/STAT pathway in atopic dermatitis | Cui et al. | 2026 | **4.0** | red_sea |
| paper_235 | Memory Cells in Atopic Dermatitis: Paving the Way to Disease Modifica… | Dominguez-Lopez et al. | 2026 | **4.0** | red_sea |
| paper_333 | Efficacy and Safety of Ruxolitinib Cream for the Treatment of Atopic … | Shannon et al. | 2022 | **4.0** | red_sea |
| paper_347 | JAK-STAT pathway at 30: much learned, much more to do | Philips et al. | 2022 | **4.0** | red_sea |

## Tier 3 — 情境補充(Score 3.5–3.99)

| ID | Title | Authors | Year | **Composite** | Zone |
|---|---|---|---|---|---|
| paper_170 | The impact of abrocitinib treatment on lesion area and pruritus in pa… | Kou et al. | 2025 | **3.9** | red_sea |
| paper_171 | New topical molecular targeted therapies for atopic dermatitis in chi… | Murai et al. | 2025 | **3.9** | red_sea |
| paper_014 | ETFAD/EADV Eczema task force 2020 position paper on diagnosis and tre… | Wollenberg et al. | 2020 | **3.8** | red_sea |
| paper_017 | European guideline (EuroGuiDerm) on atopic eczema: part I – systemic … | Wollenberg et al. | 2022 | **3.8** | red_sea |
| paper_022 | Signaling pathways and targeted therapies for psoriasis | Guo et al. | 2023 | **3.8** | none |
| paper_027 | Atopic dermatitis (eczema) guidelines: 2023 American Academy of Aller… | Chu et al. | 2023 | **3.8** | red_sea |
| paper_045 | Genetic and Epigenetic Aspects of Atopic Dermatitis | Nedoszytko et al. | 2020 | **3.8** | barrier |
| paper_073 | TYK2 inhibition reduces type 3 immunity and modifies disease progress… | Gracey et al. | 2020 | **3.8** | red_sea |
| paper_088 | Malignant T cells induce skin barrier defects through cytokine-mediat… | Gluud et al. | 2022 | **3.8** | red_sea |
| paper_112 | Myricetin alleviates DNCB-induced atopic dermatitis by modulating mac… | Zhang et al. | 2025 | **3.8** | red_sea |
| paper_138 | Sodium Propionate Alleviates Atopic Dermatitis by Inhibiting Ferropto… | Xie et al. | 2024 | **3.8** | barrier |
| paper_156 | Exploration of the mechanism of Lithospermum erythrorhizon oil in tre… | Hu et al. | 2025 | **3.8** | red_sea |
| paper_166 | Canthaxanthin ameliorates atopic dermatitis in mice by suppressing Th… | Peng et al. | 2025 | **3.8** | red_sea |
| paper_180 | Isochlorogenic acid A ameliorates atopic dermatitis by modulating JAK… | Shin et al. | 2025 | **3.8** | red_sea |
| paper_186 | Tapinarof as a Therapeutic Aryl Hydrocarbon Receptor-Modulating Agent… | Tsuji et al. | 2026 | **3.8** | red_sea |
| paper_187 | Th2 Cytokines Reshape the Transcriptome: Insights from a Canine Organ… | Chen et al. | 2026 | **3.8** | red_sea |
| paper_189 | Corydalis Tuber Extract Alleviates Atopic Dermatitis: Transcriptomics… | Jin et al. | 2025 | **3.8** | red_sea |
| paper_194 | [Mechanism of pathogenesis by a gain-of-function variant of STAT6 cau… | Yanagi et al. | 2025 | **3.8** | red_sea |
| paper_196 | Pathogenetic role of IL-4 and IL-13 in atopic dermatitis: The inhibit… | Macharadze et al. | 2024 | **3.8** | red_sea |
| paper_197 | Convergent Oncostatin M and IL-31 Signaling in Chronic Pruritic Derma… | Tashjian et al. | 2026 | **3.8** | red_sea |
| paper_213 | High-salt diet promotes atopic dermatitis by partially enhancing inte… | Chen et al. | 2026 | **3.8** | red_sea |
| paper_218 | Unique B- and plasma cell signature differentiates hidradenitis suppu… | Smith et al. | 2026 | **3.8** | red_sea |
| paper_225 | Serum proteomic changes in atopic dermatitis patients treated with cy… | Olydam et al. | 2026 | **3.8** | emerging |
| paper_233 | Betacellulin, a member of the EGF family, ameliorates atopic dermatit… | Abudouwanli et al. | 2026 | **3.8** | barrier |
| paper_244 | Targeting the TOPK-STAT3 pathway in keratinocytes and mast cells medi… | Du et al. | 2026 | **3.8** | whitespace |
| paper_246 | Discovery of a Piezo1-targeting polysaccharide from marine squid ink … | Wen et al. | 2026 | **3.8** | barrier |
| paper_258 | iNOS deficiency aggravates DNFB-induced atopic dermatitis in mice. | Guo et al. | 2026 | **3.8** | none |
| paper_262 | Screening of active constituents in camellia oil against atopic derma… | Chen et al. | 2026 | **3.8** | red_sea |
| paper_269 | Sappanone A Exerted Strong Anti-Inflammatory Effects in the Treatment… | Li et al. | 2026 | **3.8** | red_sea |
| paper_274 | Oncostatin M enhances the lengthening of sensory nerves and skin hype… | Ishikawa et al. | 2025 | **3.8** | red_sea |
| paper_279 | Impact of IL-4/IL-13 Blockade with Dupilumab on the Microbiome in Typ… | Mari et al. | 2026 | **3.8** | red_sea |
| paper_284 | Upadacitinib in dermatology: A systematic review of mechanism, curren… | Dogra et al. | 2026 | **3.8** | red_sea |
| paper_286 | Cross Disease Single-Cell Meta-Analysis Deciphers Conserved Pan-Infla… | Xu et al. | 2025 | **3.8** | none |
| paper_288 | Focused update: Guidelines of care for the management of atopic derma… | Davis et al. | 2025 | **3.8** | red_sea |
| paper_342 | Abrocitinib for the treatment of atopic dermatitis | Crowley et al. | 2020 | **3.8** | red_sea |
| paper_344 | Abrocitinib: First Globally Approved Selective Janus Kinase-1 Inhibit… | De et al. | 2023 | **3.8** | red_sea |
| paper_001 | The JAK/STAT signaling pathway: from bench to clinic | Hu et al. | 2021 | **3.7** | red_sea |
| paper_007 | Evolving cognition of the JAK-STAT signaling pathway: autoimmune diso… | Chen et al. | 2023 | **3.7** | red_sea |
| paper_056 | Unraveling the skin; a comprehensive review of atopic dermatitis, cur… | Afshari et al. | 2024 | **3.7** | barrier |
| paper_072 | Targeting Skin Barrier Function in Atopic Dermatitis | Bogaard et al. | 2023 | **3.7** | barrier |
| paper_075 | Viola yedoensis Makino formula alleviates DNCB-induced atopic dermati… | Zeng et al. | 2022 | **3.7** | red_sea |
| paper_076 | Challenges and Future Trends in Atopic Dermatitis | Gatmaitan et al. | 2023 | **3.7** | none |
| paper_082 | Oral Janus kinase inhibitors for atopic dermatitis | Mikhaylov et al. | 2023 | **3.7** | red_sea |
| paper_097 | The IL-4/-13 Axis and Its Blocking in the Treatment of Atopic Dermati… | Pappa et al. | 2022 | **3.7** | red_sea |
| paper_124 | Inhibition of macrophage MAPK/NF-κB pathway and Th2 axis by mangiferi… | Lu et al. | 2024 | **3.7** | none |
| paper_125 | FGF-21 fusion proteins ameliorate atopic dermatitis by inhibiting the… | Wu et al. | 2025 | **3.7** | red_sea, barrier |
| paper_135 | Taraxacum mongolicum Ameliorates DNCB-Induced Atopic Dermatitis-like … | Jiang et al. | 2025 | **3.7** | red_sea |
| paper_139 | N-Heterocyclic functionalized chalcone derivatives as anti-inflammato… | Huang et al. | 2025 | **3.7** | red_sea |
| paper_149 | Therapeutic Effects of Sigesbeckia pubescens Makino Against Atopic De… | Song et al. | 2025 | **3.7** | red_sea |
| paper_332 | Selective JAK1 Inhibitors for the Treatment of Atopic Dermatitis: Foc… | Ferreira et al. | 2020 | **3.7** | red_sea |
| paper_103 | Chijabyukpi-Tang Inhibits Pro-Inflammatory Cytokines and Chemokines v… | Lee et al. | 2020 | **3.6** | none |
| paper_104 | Mesenchymal Stem Cells and Extracellular Vesicles Derived from Canine… | Kim et al. | 2022 | **3.6** | red_sea |
| paper_158 | Jianpi Yangxue Qufeng compound alleviates atopic dermatitis via TLR4/… | Yang et al. | 2023 | **3.6** | barrier, red_sea |
| paper_192 | The efficacy and safety of upadacitinib in atopic dermatitis: A syste… | Molla et al. | 2025 | **3.6** | red_sea |
| paper_292 | Emerging treatments for dermatologic diseases in infants, children, a… | Jafarzadeh et al. | 2025 | **3.6** | red_sea |
| paper_294 | Upadacitinib and Dupilumab Demonstrate Superior Efficacy in the Treat… | Zhao et al. | 2025 | **3.6** | red_sea |
| paper_295 | Comparative efficacy of targeted systemic therapies for pruritus in m… | Xiong et al. | 2024 | **3.6** | red_sea |
| paper_310 | Integrated multi-omics strategies for identifying novel therapies in … | Si et al. | 2026 | **3.6** | whitespace |
| paper_346 | Magnitude and Time Course of Response to Abrocitinib for Moderate-to-… | Reich et al. | 2022 | **3.6** | red_sea |
| paper_064 | The Role of the Environment and Exposome in Atopic Dermatitis | Stefanovic et al. | 2021 | **3.5** | barrier |
| paper_118 | The mechanism of oxymatrine on atopic dermatitis in mice based on SOC… | Han et al. | 2023 | **3.5** | red_sea |
| paper_119 | Expression of histamine receptors H2R and H4R are predominantly regul… | Mommert et al. | 2021 | **3.5** | red_sea |
| paper_132 | Symbiotic bacteria-mediated imbalance and repair of immune homeostasi… | Lai et al. | 2025 | **3.5** | none |
| paper_134 | Monotropein mitigates atopic dermatitis-like skin inflammation throug… | Yang et al. | 2024 | **3.5** | red_sea |
| paper_140 | Biologics and small molecules: the re-evolution in the treatment of a… | D’Auria et al. | 2025 | **3.5** | red_sea |
| paper_160 | Real-World Efficacy and Safety of Dupilumab Use in Japanese Adult Pat… | Ikegami et al. | 2025 | **3.5** | red_sea |
| paper_163 | Overlapping features of atopic dermatitis and alopecia areata: from p… | Cheng et al. | 2025 | **3.5** | none |
| paper_175 | Decoding Cuproptosis-Sphingolipid-Immune Crosstalk in Atopic Dermatit… | Wen et al. | 2025 | **3.5** | none |
| paper_248 | Pharmacogenetic Analysis of Variants in IL-6 Signaling and Response t… | Triantafillidi et al. | 2026 | **3.5** | whitespace |
| paper_253 | Aeroallergens in Atopic Dermatitis and Chronic Urticaria. | Sani et al. | 2026 | **3.5** | red_sea |
| paper_254 | The Therapeutic Potential of Polyphenols in Modulating Barrier Lipids… | Blady et al. | 2026 | **3.5** | barrier |
| paper_264 | The molecular mechanism of the adverse effects of the biological and … | Lemiesz et al. | 2026 | **3.5** | red_sea |
| paper_267 | Current treatment landscape of atopic dermatitis focusing on real-wor… | Boesjes et al. | 2025 | **3.5** | red_sea |
| paper_276 | Infectious complications of atopic dermatitis: An update. | Wang et al. | 2025 | **3.5** | red_sea |
| paper_339 | The Role of New IL-1 Family Members (IL-36 and IL-38) in Atopic Derma… | Tsang et al. | 2020 | **3.5** | none |

## 邊緣論文 (Score 3.0–3.49) — 供人工複核

| ID | Title | Year | **Composite** | Rationale |
|---|---|---|---|---|
| paper_169 | Geographic Differences in Dupilumab Treatment Outcomes… | 2025 | **3.4** | Systematic review/meta-regression (28 studies, 6542 patients) of geographic var… |
| paper_201 | Upadacitinib in the Treatment of Atopic Dermatitis: A … | 2023 | **3.4** | Rigorous PRISMA systematic review/meta-analysis (12 studies, ROBINS-I quality a… |
| paper_206 | Effects of abrocitinib on pruritus and eczema symptoms… | 2024 | **3.4** | Rigorous PRISMA/Cochrane systematic review and meta-analysis (5 RCTs, 1825 pati… |
| paper_023 | Dictionary of immune responses to cytokines at single-… | 2023 | **3.3** | Nature 'Immune Dictionary' mapping >1,400 cytokine-cell type combinations by si… |
| paper_029 | Research Progress in Atopic March | 2020 | **3.3** | Review of the 'atopic march' natural history from AD to asthma/rhinitis; AD-rel… |
| paper_049 | New and Emerging Systemic Treatments for Atopic Dermat… | 2020 | **3.3** | Review of new and emerging systemic AD treatments (abstract unavailable), plaus… |
| paper_067 | Review—Current Concepts in Inflammatory Skin Diseases … | 2020 | **3.3** | Reviews transcriptomic/bioinformatic profiling methodology for classifying infl… |
| paper_087 | Mentha arvensis Essential Oil Exerts Anti-Inflammatory… | 2021 | **3.3** | DNCB-induced AD mouse model plus LPS-stimulated HaCaT keratinocytes and macroph… |
| paper_110 | Interventions for anxiety and depression in patients w… | 2024 | **3.3** | Rigorous PRISMA-guided systematic review/meta-analysis of anxiety/depression in… |
| paper_127 | Malassezia specific IgE in head and neck dermatitis of… | 2024 | **3.3** | Systematic review/meta-analysis of Malassezia-specific IgE prevalence in head-a… |
| paper_145 | Histone deacetylase 3 inhibition alleviates 2,4-dinitr… | 2023 | **3.3** | DNCB mouse study showing HDAC3 inhibition (RGFP966) epigenetically upregulates … |
| paper_159 | Role of LECT2 in exacerbating atopic dermatitis: insig… | 2024 | **3.3** | In vivo (LECT2-KO vs WT mice) + in vitro (HaCaT) study showing LECT2 exacerbate… |
| paper_195 | Unraveling the Pathogenesis of Asian Atopic Dermatitis… | 2025 | **3.3** | Reviews AD pathogenesis with emphasis on Th17/Th22 pathways, genetic variants, … |
| paper_199 | Update on the treatment of atopic dermatitis: biologic… | 2026 | **3.3** | Reviews dupilumab, tralokinumab/lebrikizumab (IL-13), nemolizumab (IL-31), JAK … |
| paper_227 | Comparison of human and canine atopic dermatitis trans… | 2026 | **3.3** | Meta-analysis of human and canine AD transcriptome datasets identifying JAK-STA… |
| paper_229 | Gut Dysbiosis and the Molecular Landscape of the Gut-S… | 2026 | **3.3** | Review directly contrasting AD's Th2/IL-4/IL-13-mediated barrier dysfunction (r… |
| paper_230 | Celastrol attenuates Th1- and Th2-driven skin inflamma… | 2026 | **3.3** | In vitro 2D (HaCaT/fibroblast) and 3D Th2-driven AD skin model testing celastro… |
| paper_241 | Transcriptomic Analysis Reveals Mitochondrial-Driven S… | 2026 | **3.3** | Bioinformatic transcriptomic subgroup analysis (DESeq2/WGCNA/CIBERSORT) identif… |
| paper_242 | Vagus Nerve Stimulation Reduces Cutaneous Inflammation… | 2026 | **3.3** | Well-controlled murine study (imiquimod psoriasis + DNCB AD models) showing vag… |
| paper_255 | BoNT-A amelliorates itch sensitization in atopic derma… | 2026 | **3.3** | Mechanistic murine study (MC903 model + siRNA knockdown + BoNT-A/FITC retrograd… |
| paper_261 | Topical and systemic corticosteroids in the modern Man… | 2026 | **3.3** | Scoping review (PubMed/Embase 2010-2024, prioritizing RCTs/meta-analyses/guidel… |
| paper_280 | Guidelines of care for the primary prevention of atopi… | 2026 | **3.3** | GRADE-based multidisciplinary AAD guideline on primary prevention and comorbidi… |
| paper_282 | The Emerging Role of Gut Microbiota in Inflammatory Sk… | 2026 | **3.3** | Systematic review (62 studies) of gut microbiota alterations in AD, psoriasis a… |
| paper_291 | Angiostatin: a promising therapeutic target for atopic… | 2025 | **3.3** | Bidirectional MR + meta-analysis + transcriptomics linking angiostatin to AD ri… |
| paper_069 | Itch in Atopic Dermatitis – What Is New? | 2021 | **3.2** | General review of AD pruritus and evolving treatments; touches on cytokine/rece… |
| paper_121 | Targeting cytokines and signaling molecules related to… | 2022 | **3.2** | Title-only match ('targeting cytokines and signaling molecules...immune pathway… |
| paper_128 | Living network meta-analysis to compare nemolizumab ag… | 2025 | **3.2** | Living network meta-analysis/perspective comparing nemolizumab (anti-IL-31RA, r… |
| paper_129 | Chlorogenic acid alleviates DNCB-induced atopic dermat… | 2025 | **3.2** | DNCB mouse + HaCaT keratinocyte study showing chlorogenic acid inhibits Akt1/NF… |
| paper_144 | Senecio scandens Buch.-Ham. polysaccharides exert anti… | 2025 | **3.2** | DNCB mouse + HaCaT study showing Senecio scandens polysaccharides modulate gut … |
| paper_150 | Exploring the Common Pathogenic Mechanisms of Psoriasi… | 2024 | **3.2** | Title indicates a mechanistic AD-psoriasis comparison via SGK1-TIGIT signaling … |
| paper_179 | Delgocitinib in dermatology: a topical pan-JAK inhibit… | 2025 | **3.2** | Discusses pan-JAK inhibition and IL-4/IL-13/IL-31/filaggrin relevant to red_sea… |
| paper_181 | Impact of dupilumab and upadacitinib treatment on epig… | 2025 | **3.2** | Title indicates direct relevance (epigenetic/transcriptomic changes in skin-hom… |
| paper_240 | Is Kaposi's sarcoma the end of the OX40/OX40L axis in … | 2026 | **3.2** | Expert perspective/commentary on the OX40/OX40L axis (emerging zone: TNFSF4) di… |
| paper_266 | Beyond the blockade: unmet needs in systemic targeted … | 2025 | **3.2** | Short perspective on unmet needs in AD systemic therapy (JAK inhibitors, IL-4/I… |
| paper_050 | Role of Th22 Cells in the Pathogenesis of Autoimmune D… | 2021 | **3.1** | Review of Th22 cells and IL-22 (emerging zone) across autoimmune diseases broad… |
| paper_086 | Multimodal analyses of vitiligo skin idenitfy tissue c… | 2022 | **3.1** | Rigorous multiphoton-imaging plus scRNA-seq study of keratinocyte subpopulation… |
| paper_105 | A systematic review and meta‐analysis of nutritional a… | 2024 | **3.1** | Rigorous EAACI-task-force systematic review and meta-analysis (27 RCTs, PRISMA … |
| paper_190 | All-cause and cause-specific mortality in atopic derma… | 2026 | **3.1** | Rigorous PRISMA meta-analysis (9 cohort studies, Newcastle-Ottawa quality asses… |
| paper_215 | Synergistic effects of glucocorticoid and N2-gas cold … | 2026 | **3.1** | In vitro (HaCaT, TNFα/IFNγ/HDM stimulation) plus in vivo AD mouse model study e… |
| paper_219 | Tuihong formula attenuates DNCB-induced atopic dermati… | 2026 | **3.1** | DNCB mouse model TCM formula study using IHC/ELISA/qPCR/flow cytometry/Western … |
| paper_278 | Environmental exposures and atopic dermatitis: an umbr… | 2026 | **3.1** | Rigorous AMSTAR 2-assessed umbrella review of 20 systematic reviews/meta-analys… |
| paper_313 | The manipulation of the cedrol metabolism pathway by b… | 2026 | **3.1** | Highly rigorous multi-technique mechanistic pharmacology (docking, MD simulatio… |
| paper_315 | Integrating network pharmacology, transcriptomics, and… | 2026 | **3.1** | Network pharmacology + transcriptomics + IMQ mouse/HaCaT validation showing a C… |
| paper_318 | Targeted dermal delivery of phloretin via thermorespon… | 2026 | **3.1** | Thermoresponsive nanoparticle delivery of phloretin suppressing STAT3/NF-kB-dri… |
| paper_325 | Integrating clinical and multiomics evidence based on … | 2026 | **3.1** | Ising-model comorbidity network analysis of psoriasis vulgaris linking IL-17 si… |
| paper_002 | Deciphering cell–cell interactions and communication f… | 2020 | **3.0** | Nature Reviews Genetics methods review on inferring cell-cell communication fro… |
| paper_008 | Gut–Skin Axis: Current Knowledge of the Interrelations… | 2021 | **3.0** | Gut-skin axis microbiome review that lists AD among several skin diseases influ… |
| paper_057 | The JAK-STAT pathway: from structural biology to cytok… | 2024 | **3.0** | 2024 review of JAK-STAT structural biology and cytokine engineering; relevant t… |
| paper_111 | Anti-inflammatory and antioxidant properties of Camell… | 2025 | **3.0** | In vitro-only study (HaCaT keratinocytes, no animal model) shows Camellia sinen… |
| paper_133 | Rosmarinic Acid Ameliorates Dermatophagoides farinae E… | 2024 | **3.0** | Mouse (house dust mite extract) + keratinocyte study showing rosmarinic acid ac… |
| paper_146 | Natural Products as Modulators of Aryl Hydrocarbon Rec… | 2024 | **3.0** | Review of aryl hydrocarbon receptor (AhR)-modulating natural products (curcumin… |
| paper_148 | Liangxue-Qushi-Zhiyang Decoction Ameliorates DNCB-Indu… | 2024 | **3.0** | Network pharmacology + DNCB mouse study identifying MAPK-pathway hub targets (E… |
| paper_151 | Development of new dehydrocostuslactone derivatives fo… | 2024 | **3.0** | MC903 mouse + RAW264.7 study of dehydrocostuslactone derivatives inhibiting NF-… |
| paper_154 | Role of Antimicrobial Peptides in the Pathogenesis of … | 2025 | **3.0** | Review of antimicrobial peptide dysregulation, Th2-dominant inflammation and S.… |
| paper_178 | The Common Immune Pathological Mechanism and Therapeut… | 2026 | **3.0** | Cross-disease review spanning psoriasis, AD and vitiligo focused on IL-17/TNF-α… |
| paper_193 | Molecular Pathogenesis and Management of Atopic Dermat… | 2025 | **3.0** | Narrative review covering filaggrin mutations and Th2/Th17/Th22 dysregulation r… |
| paper_198 | JAK inhibitors in atopic dermatitis | 2025 | **3.0** | Reviews JAK-STAT pathway centrality to IL-4/IL-5/IL-13/IL-31/TSLP signaling in … |
| paper_238 | Calcineurin Inhibitors in Atopic Dermatitis: Balancing… | 2026 | **3.0** | Narrative review of topical calcineurin inhibitors (tacrolimus/pimecrolimus) as… |
| paper_243 | Efficacy of atopic dermatitis alleviation through tran… | 2026 | **3.0** | DNCB-induced AD mouse model testing transcutaneous auricular vagus nerve stimul… |
| paper_249 | Effects of extended-release topical polyhexanide in a … | 2026 | **3.0** | Murine S. aureus-induced dermatitis model testing extended-release topical poly… |
| paper_251 | Tryptophan Metabolism at the Crossroads of Immunity, B… | 2026 | **3.0** | Narrative review of tryptophan metabolism (kynurenine, indole, serotonin-melato… |
| paper_256 | [Comprehensive characterization of primary ciliated ce… | 2026 | **3.0** | Descriptive immunofluorescence + spatial transcriptomics (Visium HD) study of p… |
| paper_259 | Herbal selaginella extract-derived carbon nanodots: A … | 2026 | **3.0** | In vitro (HaCaT) + in vivo AD mouse model study of herbal carbon nanodots actin… |
| paper_268 | Anti-Cytokine Drugs in the Treatment of Canine Atopic … | 2025 | **3.0** | Review of anti-cytokine drugs (lokivetmab targeting IL-31, JAK inhibitors) in c… |

## 排除論文 (Score < 3.0, 104 篇,依 composite 排序)

<details><summary>展開查看完整排除清單</summary>

| ID | Title | Year | **Composite** | 排除原因 |
|---|---|---|---|---|
| paper_030 | Guidelines for diagnosis, prevention, and treatment of… | 2021 | **2.8** | ESCD hand eczema diagnosis/treatment guideline; a related but distinc… |
| paper_040 | Gut Microbiota, Probiotics, and Their Interactions in … | 2021 | **2.8** | Review of gut microbiota/probiotics in AD prevention and treatment; A… |
| paper_108 | Angelica Yinzi alleviates 1-chloro-2,4-dinitrobenzene-… | 2022 | **2.8** | DNCB-induced AD mouse model shows a TCM formula suppressing NLRP3 inf… |
| paper_155 | Extracts of Grifola frondosa inhibit the MAPK signalin… | 2023 | **2.8** | DNCB/DfE mouse + keratinocyte study of Grifola frondosa suppressing T… |
| paper_214 | Extracellular vesicles in atopic dermatitis: unravelin… | 2026 | **2.8** | Review of extracellular vesicles as pathogenic mediators and therapeu… |
| paper_216 | Ameliorative effects of Chlorophytum borivilianum on a… | 2026 | **2.8** | DNCB mouse model natural-product study showing IL-4/IL-6/IL-13/TNF-α … |
| paper_222 | [The mechanism and research progress of vitamin A in t… | 2026 | **2.8** | Narrative review of vitamin A's immunomodulatory role in AD covering … |
| paper_223 | Atopic dermatitis: Multi-omics insights into microbiot… | 2026 | **2.8** | Review of AD endotypes via gut-skin axis multi-omics (metagenomics, m… |
| paper_231 | Bioprocessed Black Rice Bran and Balloon Flower Root C… | 2026 | **2.8** | In vitro (B cells, mast cells, keratinocytes) plus in vivo DNCB mouse… |
| paper_263 | The E3 ligases Itch and WWP2 regulate autoimmune neuro… | 2026 | **2.8** | Nature Communications study on E3 ligases Itch/WWP2 controlling Th2-t… |
| paper_298 | Berberine-Mangiferin Self-Assembled Carrier-Free Hydro… | 2026 | **2.8** | Berberine-mangiferin hydrogel study in an imiquimod psoriasis mouse m… |
| paper_304 | Smilacis Chinae Rhizoma ethyl acetate fraction allevia… | 2026 | **2.8** | Smilacis Chinae Rhizoma extract study in an imiquimod psoriasis mouse… |
| paper_306 | Deciphering the multi-organ anti-fibrotic mechanisms o… | 2026 | **2.8** | Network pharmacology of pirfenidone/nintedanib across multi-organ fib… |
| paper_324 | Triclosan exposure perturbs skin lipid metabolism and … | 2026 | **2.8** | Network toxicology + transcriptomics + metabolomics study showing der… |
| paper_326 | The skin microbiome and affective symptoms: neuroimmun… | 2026 | **2.8** | Narrative review of the skin-microbiome-brain axis linking inflammato… |
| paper_003 | Targeting integrin pathways: mechanisms and advances i… | 2023 | **2.7** | Comprehensive integrin-pathway drug discovery review spanning many di… |
| paper_004 | Next-Generation Sequencing Technology: Current Trends … | 2023 | **2.7** | Broad review of NGS technology trends and platforms; a sequencing-met… |
| paper_006 | Notch signaling pathway: architecture, disease, and th… | 2022 | **2.7** | Notch signaling architecture/therapeutics review focused on cancer bi… |
| paper_015 | Signaling pathways involved in colorectal cancer: path… | 2024 | **2.7** | Signal transduction review of colorectal cancer pathogenesis and targ… |
| paper_026 | Advancing Precision Medicine: A Review of Innovative I… | 2024 | **2.7** | In silico precision-medicine review covering pharmacometrics, EHRs, a… |
| paper_070 | Immune digital twins for complex human pathologies: ap… | 2024 | **2.7** | Broad review of immune digital-twin modeling methodology across many … |
| paper_122 | JAK-inhibitors as rescue therapy in dupilumab-refracto… | 2023 | **2.7** | Case series (n=6) of JAK-inhibitor rescue therapy in dupilumab-refrac… |
| paper_239 | Upadacitinib in the treatment of a patient with the tr… | 2026 | **2.7** | Single case report (n=1) of upadacitinib (JAK1 inhibitor, red_sea) tr… |
| paper_272 | Spongiotic psoriasiform dermatitis with dual features … | 2025 | **2.7** | Small case series (n=4) characterizing a hybrid AD-psoriasis phenotyp… |
| paper_048 | PI3Kβ controls immune evasion in PTEN-deficient breast… | 2023 | **2.6** | Nature paper on PI3Kβ-mediated immune evasion in PTEN-deficient breas… |
| paper_120 | Effectiveness of atopic dermatitis patient education p… | 2024 | **2.6** | Systematic review of AD patient-education program effectiveness (virt… |
| paper_141 | Effect of Probiotics Containing Lactobacillus plantaru… | 2025 | **2.6** | Systematic review/meta-analysis/network pharmacology of Lactobacillus… |
| paper_143 | Gegen Qinlian Decoction Ameliorates Insulin Resistance… | 2025 | **2.6** | Meta-analysis + molecular docking of Gegen Qinlian Decoction for insu… |
| paper_147 | SLC7A11 as a molecular nexus of prognosis, resistance,… | 2025 | **2.6** | Systematic review/meta-analysis of SLC7A11 in cancer prognosis and fe… |
| paper_172 | Prevalence of Intolerance to Amines and Salicylates in… | 2025 | **2.6** | Systematic review/meta-analysis of amine/salicylate dietary intoleran… |
| paper_202 | Efficacy and safety of omalizumab in patients with ato… | 2025 | **2.6** | Systematic review/meta-analysis (25 studies, PROSPERO-registered) of … |
| paper_226 | Discovery of Highly Potent Phthalazinone Derivatives a… | 2026 | **2.6** | Rigorous structure-based drug discovery of PARP14 inhibitors citing I… |
| paper_285 | Atopic dermatitis and the risk of osteoporosis and fra… | 2026 | **2.6** | Rigorous PRISMA/NOS-assessed meta-analysis (10 cohort studies) of AD … |
| paper_303 | Necroptosis triggers inflammatory interferon signature… | 2026 | **2.6** | Patient-derived breast cancer organoid study of necroptosis-triggered… |
| paper_307 | A STAT1/ETC/GBP1 axis represents a potential therapeut… | 2026 | **2.6** | RE-AUDIT: scRNA-seq + in vitro mechanistic study of a STAT1/ETC/GBP1 … |
| paper_311 | Immunotherapy drug target identification using machine… | 2026 | **2.6** | Nature Machine Intelligence paper introducing MIDAS, a graph neural n… |
| paper_317 | Longitudinal multiomic and spatial transcriptomic prof… | 2026 | **2.6** | Longitudinal spatial transcriptomics of lupus nephritis progression i… |
| paper_322 | Cancer stem cells orchestrate immune evasion through e… | 2026 | **2.6** | Cancer Cell paper on cancer-stem-cell-derived extracellular vesicles … |
| paper_323 | B cell-mediated immune surveillance defines the favora… | 2026 | **2.6** | Multi-omics (SEER n=12,162 + proteomics + scRNA-seq/CellChat) study o… |
| paper_345 | Interaction between functional polymorphisms in FCER1A… | 2020 | **2.6** | RE-AUDIT: genetic epistasis study of FCER1A x TLR2 polymorphism inter… |
| paper_013 | Amyotrophic lateral sclerosis: a neurodegenerative dis… | 2022 | **2.5** | Comprehensive ALS therapeutic-translation review; a different, unrela… |
| paper_038 | Can we predict T cell specificity with digital biology… | 2023 | **2.5** | Nature Reviews Immunology piece on predicting T cell receptor specifi… |
| paper_058 | Therapeutic developments for tuberculosis and nontuber… | 2024 | **2.5** | Review of therapeutic developments for tuberculosis and nontuberculou… |
| paper_080 | The Therapeutic Prospects of Targeting IL-1R1 for the … | 2022 | **2.5** | Reviews IL-1R1 signaling in CNS neuroinflammatory disease (Alzheimer'… |
| paper_096 | The Dual Role of the Innate Immune System in the Effec… | 2023 | **2.5** | Reviews innate immune activation by mRNA therapeutics (vaccines, gene… |
| paper_217 | Therapeutic Potential of Specific Lacticaseibacillus r… | 2026 | **2.5** | Title indicates a DNCB-induced AD mouse model testing probiotic strai… |
| paper_245 | Research on the Mechanisms Involving Endoplasmic Retic… | 2026 | **2.5** | Mouse comorbidity model (CUMS depression + DNFB dermatitis) examining… |
| paper_287 | Infection Risk in Dermatology Patients Receiving Next-… | 2025 | **2.5** | Meta-analysis (per title) of infection risk with JAK inhibitors/biolo… |
| paper_293 | Exploring the Link Between Dupilumab and Cutaneous T-C… | 2025 | **2.5** | Title-only record (no abstract) on a dupilumab-CTCL safety signal; ad… |
| paper_338 | Drugs for the Treatment of Chronic Hand Eczema: Succes… | 2020 | **2.5** | Review of emerging topical/systemic therapeutics for chronic hand ecz… |
| paper_005 | Molecular docking as a tool for the discovery of molec… | 2023 | **2.4** | Narrative review of molecular docking for nutraceutical target discov… |
| paper_173 | Bidirectional association between atopic dermatitis an… | 2025 | **2.4** | Systematic review/meta-analysis (49 studies) of the bidirectional AD-… |
| paper_016 | Histone Deacetylases (HDACs): Evolution, Specificity, … | 2020 | **2.3** | Review of histone deacetylase (HDAC) biology and inhibitors focused o… |
| paper_020 | A guide for the diagnosis of rare and undiagnosed dise… | 2022 | **2.3** | Genomic diagnostics review for rare/undiagnosed disease beyond the ex… |
| paper_033 | Engineering the multiscale complexity of vascular netw… | 2022 | **2.3** | Materials-science review on engineering vascularized tissue networks;… |
| paper_042 | Skin Microbiome in Atopic Dermatitis | 2020 | **2.3** | Narrative review of the AD skin microbiome (S. aureus colonization, f… |
| paper_051 | Colonization With Staphylococcus aureus in Atopic Derm… | 2021 | **2.3** | Review of S. aureus colonization and virulence factors in AD patients… |
| paper_053 | A compromised developmental trajectory of the infant g… | 2020 | **2.3** | Longitudinal infant cohort study (N=63) of gut microbiome/metabolome … |
| paper_055 | Atopic Dermatitis: Identification and Management of Co… | 2020 | **2.3** | Clinical review of AD complicating/trigger factors (irritants, allerg… |
| paper_090 | Network Pharmacology-Based Strategy to Investigate the… | 2022 | **2.3** | Network-pharmacology study (TCMSP, STRING, Cytoscape, molecular docki… |
| paper_100 | A network pharmacology perspective for deciphering pot… | 2021 | **2.3** | Network pharmacology study (TCMSP, STRING, GO/KEGG) on Solanum nigrum… |
| paper_102 | Current Knowledge on Interactions of Plant Materials T… | 2022 | **2.3** | Broad ethnobotanical review of plant-based topical treatments for var… |
| paper_228 | Engineering fast-acting anti-itching multifunctional d… | 2026 | **2.3** | Biomaterials engineering study (quercetin-loaded MOF dressing) tested… |
| paper_299 | Deciphering skin architecture, wound pathophysiology a… | 2026 | **2.3** | Broad review of skin architecture and wound-healing pathophysiology (… |
| paper_300 | Combined Lingzhi Huang capsules and Zeng Jian health t… | 2026 | **2.3** | TCM formulation (Lingzhi Huang + Zeng Jian) study on BMP5-mediated fe… |
| paper_302 | Huayu Wan enhances immune checkpoint inhibitor efficac… | 2026 | **2.3** | TCM formulation (Huayu Wan) study on tumor vasculature normalization … |
| paper_308 | Comprehensive multi-omics analysis reveals prognostic,… | 2026 | **2.3** | Multi-omics bioinformatics characterization of TNFAIP family genes (T… |
| paper_309 | Multi-omics profiling reveals epidermal growth factor … | 2026 | **2.3** | Transcriptomic multi-omics study identifying EGF as a biomarker in lu… |
| paper_314 | MIAAIM: Multi-omics image integration with dimensional… | 2026 | **2.3** | PLoS Computational Biology methods paper (MIAAIM) for aligning multi-… |
| paper_319 | Precision breast oncology: molecular insights and tran… | 2026 | **2.3** | Systematic literature review (2012-2025) of breast cancer molecular s… |
| paper_320 | Ecotypes of triple-negative breast cancer in response … | 2026 | **2.3** | Nature paper on ecotypes of triple-negative breast cancer response to… |
| paper_063 | Bioinformatics and system biology approach to identify… | 2021 | **2.2** | Bioinformatic DEG/PPI network study links SARS-CoV-2 to idiopathic pu… |
| paper_083 | Material matters: exploring the interplay between natu… | 2023 | **2.2** | General review of natural biomaterial-immune system interactions (imp… |
| paper_176 | Experience of using the drug upadacitinib in a child w… | 2025 | **2.2** | Single pediatric case report of upadacitinib (JAK1 inhibitor) success… |
| paper_200 | Abrocitinib: a useful treatment option for CARD14‐muta… | 2024 | **2.2** | Case report/letter linking CARD14 loss-of-function mutation, JAK1-STA… |
| paper_289 | Practical Algorithm on Topical Treatment of Flaring At… | 2025 | **2.2** | Expert-panel consensus algorithm for topical management of flaring AD… |
| paper_297 | Biochemical Changes and Molecular Mechanisms Mediated … | 2026 | **2.2** | Review of sulfur dioxide's biochemical roles in skin and dermatologic… |
| paper_191 | Atopic dermatitis and its associated factors in Ethiop… | 2025 | **2.1** | Systematic review/meta-analysis of AD prevalence and demographic/envi… |
| paper_203 | Effectiveness and Safety of Liuwei Dihuang as an Adjun… | 2026 | **2.1** | Systematic review/meta-analysis and network pharmacology of a TCM for… |
| paper_205 | Age-stratified treatment response in rheumatoid arthri… | 2026 | **2.1** | Concerns rheumatoid arthritis (not AD) despite genetic/single-cell ev… |
| paper_330 | HyperADRs: A Hierarchical Hypergraph Framework for Dru… | 2025 | **2.1** | arXiv preprint on HyperADRs, a hypergraph framework predicting drug-g… |
| paper_085 | Natural product-based pharmacological studies for neur… | 2022 | **2.0** | Reviews natural/herbal products for CNS neurological disorders (anxie… |
| paper_091 | Pharmacological Therapy in Inflammatory Bowel Diseases… | 2023 | **2.0** | Narrative review of 90 years of inflammatory bowel disease pharmacoth… |
| paper_116 | AdipoRon’s Impact on Alzheimer’s Disease—A Systematic … | 2025 | **2.0** | Systematic review/meta-analysis of AdipoRon (adiponectin receptor ago… |
| paper_182 | Molecular immunopharmacology of traditional Chinese me… | 2026 | **2.0** | Focuses on membranous nephropathy (kidney disease, PLA2R/THSD7A), an … |
| paper_232 | A λ-Carrageenan-Enriched Sulfated Galactan from Gigart… | 2026 | **2.0** | Marine natural product (sulfated galactan) reported to attenuate AD v… |
| paper_312 | Integrated Bioinformatics and Structural Assessment Su… | 2026 | **2.0** | Bioinformatics/structural study repurposing doxycycline against MMP7 … |
| paper_316 | Carboxymethyl cellulose-collagen XVII composite hydrog… | 2026 | **2.0** | Carboxymethyl cellulose-collagen XVII composite hydrogel for chronic … |
| paper_321 | Scaffold-free 3D-cell co-culture model system for the … | 2026 | **2.0** | Scaffold-free 3D brain endothelial-cancer co-culture model for studyi… |
| paper_034 | Gait Analysis in Parkinson’s Disease: An Overview of t… | 2020 | **1.8** | Review of gait-analysis technologies for Parkinson's disease diagnosi… |
| paper_035 | The Uniqueness of Tryptophan in Biology: Properties, M… | 2020 | **1.8** | Biochemistry review of tryptophan properties and metabolism; no disea… |
| paper_052 | The Immune Landscape of Visceral Adipose Tissue During… | 2020 | **1.8** | Review of immune landscape in visceral adipose tissue during obesity/… |
| paper_183 | FlyDEGdb knowledge base on differentially expressed ge… | 2025 | **1.8** | Describes a Drosophila gene-expression database/bioinformatics tool w… |
| paper_204 | 704 - Effectiveness of atopic dermatitis patient educa… | 2024 | **1.8** | Systematic review/meta-analysis of AD patient education program effec… |
| paper_210 | AI and network biology for rational polypharmacology i… | 2026 | **1.8** | General review of AI/network-pharmacology methods for oncology drug d… |
| paper_301 | Oncofetal RNA-binding proteins of IGF2BP family suppre… | 2026 | **1.8** | bioRxiv preprint on IGF2BP proteins suppressing RIG-I/NF-kB innate im… |
| paper_328 | NetAurHPD: Network Auralization Hyperlink Prediction M… | 2024 | **1.8** | arXiv preprint on a hyperlink-prediction framework (NetAurHPD) for me… |
| paper_329 | Conversational No-code, Multi-agentic Disease Module I… | 2025 | **1.8** | arXiv preprint describing ChatDRex, a conversational multi-agent syst… |
| paper_123 | Emerging fields for therapeutic targeting of the aldos… | 2022 | **1.7** | Editorial framing a themed issue on aldosterone-mineralocorticoid rec… |
| paper_164 | Ozonated oil alleviates dinitrochlorobenzene-induced a… | 2023 | **1.7** | Study of ozonated oil in DNCB-induced allergic contact dermatitis (no… |
| paper_305 | NF1 loss in estrogen receptor-positive breast cancer i… | 2026 | **1.7** | NF1 loss driving osteoclast formation and immunosuppression in ER+ br… |
| paper_327 | Network-principled deep generative models for designin… | 2020 | **1.6** | 2020 arXiv preprint on a deep generative graph model (HVGAE) for comp… |
| paper_211 | Current Status and Prospects of Combination Drug and I… | 2026 | **1.5** | General narrative review of AI-driven combination-drug discovery usin… |
| paper_167 | Physiology in Perspective: Eat, Sleep, Survive-Natural… | 2021 | **1.0** | General physiology editorial on sleep/eating/metabolic cycles introdu… |

</details>

---

## 補充搜尋 — 白地/新興象限覆蓋度補強(2026-07-14)

347 篇系統性論文池篩選完後,whitespace(IL7R/IL6R/IL18R1/CYP24A1)僅 6 篇、emerging(TNFSF4/IL1RL1/INPP5D/IL22)僅 9 篇納入——覆蓋度過薄,無法支撐這些標的的機轉表列。這與 `20260713_ad-immunopathology` session 發現的同一個缺口一致,但**這次是全新即時搜尋、驗證**(非沿用該 session 的 Q6 清單),找到 24 篇真實可查證論文(PMID 逐一透過 PubMed/PMC 驗證),其中 23 篇通過納入門檻(1 篇邊緣)。IL22 檢查後發現既有 179 篇納入清單裡已有 26 篇涵蓋,不需補強。

| 基因 | 補充論文數(通過門檻) | 代表文獻 |
|---|---|---|
| IL7R | 3 | Berna et al. 2020 (JID, PMID 32712161) — IL7R 變異與 AD 持續性 |
| IL6R | 3 | Esparza-Gordillo et al. 2024 MR 因果證據 (JACI, PMID 38801923) |
| IL18R1 | 4 | Konishi et al. 2002 (PNAS, PMID 12151598) — 奠基性 IgE 非依賴機制 |
| CYP24A1 | 3 | 2025 病灶皮膚轉錄體學 (IJMS, PMID 40649943) |
| TNFSF4/OX40L | 4 | amlitelimab / rocatinlimab 第二期 RCT (2024-2025) |
| IL1RL1/ST2 | 4 | Salimi et al. 2013 (PNAS, PMID 23918359) — keratinocyte IL-33→ST2→ILC2 |
| INPP5D | 2(+1 邊緣) | 多族裔 AD GWAS locus (Nat Commun 2023, PMID 37794016);⚠️ 另兩篇機制論文是過敏性氣道/肺部小鼠模型,非皮膚特異,已在各自 rationale 標註 |

**去重複**:匯出引用時發現補充搜尋的 24 篇中有 3 篇(SadrolashrafiEtAl2024、Budu-AggreyEtAl2023 GWAS、FurueEtAl2021)與 347 篇池中既有論文 DOI 完全重複(補充搜尋的 agent 沒有交叉比對既有納入清單)。已移除重複項,保留池中版本(metadata 較完整)。

**最終納入總數:179(347 篇池)+ 20(補充搜尋去重複後)= 199 篇**,已寫入 `batch6_shortlist.json`。

---

Files / 檔案: `batch6_screening_results.md`, `batch6_shortlist.json`
Next / 下一步: Batch 6 匯出引用(citation keys / APA / BibTeX)