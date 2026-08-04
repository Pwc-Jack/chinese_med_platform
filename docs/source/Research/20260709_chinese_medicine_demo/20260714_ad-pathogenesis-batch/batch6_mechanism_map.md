---
session_id: "20260714_ad-pathogenesis-batch"
run: "A"
batch: 6
date: "2026-07-14"
deliverable: "PMID-traceable mechanism map (cell x inducer x cytokine x disease)"
total_rows: 50
beyond_scope_findings: 8
coverage_gaps: 5
---

# Batch 6 — 機轉圖譜 Mechanism Map（PMID 可追溯）

> Run: **A — 致病機轉 Pathogenesis** ｜ 結構化版本見 `batch6_mechanism_map.json`
> 這是本 pipeline 的**主交付物**：AD 致病機轉的「細胞 × 誘導者 × 分泌細胞激素 × 疾病脈絡」表，每一列都可追溯到一個真實 PMID。

## 讀法 / How to read

English: Each row is one distinct mechanistic claim traced to a specific PubMed ID drawn from the 15 fully-read papers and PMID-verified claims in other included shortlist papers. Fixed columns: **cell type | induced by | cytokine(s) secreted | disease context | PMID | zone**. Cell content stays in English (factual/technical); section headers are bilingual. Rows are organised by the four target zones, then beyond-scope findings, then an honest coverage-gap ledger. No PMID is fabricated — every identifier appears in `batch6_citation_keys.md`.

繁體中文翻譯：每一列代表一個獨立的機轉主張，追溯到一個具體的 PubMed ID，來源為 15 篇完整精讀論文，以及其他納入清單論文中經 PMID 核實的主張。固定欄位為：**細胞類型｜誘導者｜分泌之細胞激素｜疾病脈絡｜PMID｜象限**。儲存格內容維持英文（屬事實／技術性資料），章節標題採雙語。列以四個標的象限分組，之後是超出框架的發現（beyond-scope），最後是誠實揭露的覆蓋缺口帳。所有 PMID 皆為真實識別碼，絕無虛構——每一個都可在 `batch6_citation_keys.md` 中查得。

欄位標題雙語對照：cell type=細胞類型；induced by=誘導者；cytokine(s) secreted=分泌之細胞激素／效應；disease context=疾病脈絡；PMID=PubMed 識別碼；zone=象限。

## Red Sea 象限 — IL13 / IL4R / IL31RA / JAK1 / JAK2 / TYK2

> 13 rows / 列

| Cell type 細胞 | Induced by 誘導者 | Cytokine(s) / effect 細胞激素或效應 | Disease context 疾病脈絡 | PMID | Citation key |
|---|---|---|---|---|---|
| Th2 cell | TSLP-primed dendritic cell activation after allergen entry through disrupted barrier | IL-4; IL-5; IL-13; IL-31 | Acute AD lesion; robust Th2/Th22 activation drives type-2 inflammation | 35956047 | `TsiogkaEtAl2022` |
| Keratinocyte | IL-4/IL-13 via type-2 IL-4Ra receptor -> JAK1/TYK2 -> STAT6/STAT3 | periostin; IL-24 (induced downstream) | Downregulation of filaggrin/loricrin/involucrin; barrier protein loss in AD | 35956047 | `TsiogkaEtAl2022` |
| Eosinophil | IL-31 binding IL-31RA -> STAT3 | pro-inflammatory cytokines/chemokines (delayed eosinophil apoptosis) | AD inflammation; eosinophil survival | 35956047 | `TsiogkaEtAl2022` |
| Eosinophil | IL-5 via JAK2 -> STAT1/STAT5 | (eosinophilia: proliferation/survival/function) | AD blood and tissue eosinophilia | 35956047 | `TsiogkaEtAl2022` |
| Mast cell | Stem cell factor -> c-kit -> JAK2 -> STAT5/STAT6; also IL-3 | (development, survival, proliferation) | Mast-cell homeostasis in AD skin | 35956047 | `TsiogkaEtAl2022` |
| Mast cell | IL-9 -> STAT3 | VEGF | Lesional AD skin (angiogenesis) | 35956047 | `TsiogkaEtAl2022` |
| Regulatory T cell (Treg) | High IL-4 / pSTAT6 recruiting DNMT1 + HDAC2 to Foxp3/CTLA-4 loci | (loss of CTLA-4 suppression -> Th2 expansion) | Severe AD; reduced Treg number/CTLA-4 correlates with serum IL-4 | 38556434 | `WangEtAl2024` |
| Sensory neuron (DRG) | IL-31 via IL-31RA -> TRPV1/TRPA1 activation; nerve fiber elongation/branching | (pruritus signal transduction) | Non-histaminergic itch in AD; itch-scratch cycle | 33923629 | `Sroka-TomaszewskaTrzeciak2021` |
| Sensory neuron (DRG) | IL-13 (raises TRPV1/TRPA1 transcription), IL-31 (sensitizes TRPV1), TSLP (raises TRPA1) | (neuroimmune itch potentiation) | Th2 cutaneous sensitization of TRP channels in AD | 34276687 | `MengEtAl2021` |
| Keratinocyte / peripheral nerve / inflammatory cell | IL-31RA upregulated by S. aureus toxins and Th2 cytokines; blocked by nemolizumab | IL-31 pathway (pruritus, barrier impairment) | Pruritus and barrier damage in AD | 36839897 | `OrfaliAoki2023` |
| Keratinocyte | IL-4/IL-13 -> JAK/STAT induces lncRNA LINC00114 (sponges miR-128) | (enhanced JAK/STAT; downregulates filaggrin/involucrin) | Lesional AD; LINC00114 correlates with severity | 40167775 | `SunEtAl2025` |
| CD4+ T cell | miR-155 overexpression downregulating CTLA-4 | (chronic inflammation maintenance) | AD lesion; epigenetic T-cell activation | 33923629 | `Sroka-TomaszewskaTrzeciak2021` |
| Multiple immune cells (via JAK1) | IL-4, IL-13, IL-22, IL-31, TSLP, IFN-gamma all signal via JAK-STAT (JAK1 central) | (convergent JAK1-dependent signaling) | AD pathology; JAK1 as convergent node (abstract-only, weighted lower) | 37536511 | `Guttman-YasskyEtAl2023` |

## Emerging 象限 — TNFSF4(OX40L) / IL1RL1(ST2) / INPP5D / IL22

> 13 rows / 列

| Cell type 細胞 | Induced by 誘導者 | Cytokine(s) / effect 細胞激素或效應 | Disease context 疾病脈絡 | PMID | Citation key |
|---|---|---|---|---|---|
| Effector/memory T cell (Th2, Th1, Th17, Th22) | OX40L-OX40 ligation -> TRAF -> NF-kB + PI3K/Akt | IL-4; IL-13; IL-31; IFN-gamma; IL-17; IL-22 | Acute-to-chronic AD; T-cell expansion, survival, memory formation | 38236520 | `CroftEtAl2024` |
| Antigen-presenting cell (DC, Langerhans, B cell), ILC2, mast cell, keratinocyte | Keratinocyte-derived TSLP (primarily), IL-25, IL-33 | OX40L expression (co-stimulatory) | AD priming; TSLP induces OX40L on APCs -> Th2 skewing | 38607026 | `SadrolashrafiEtAl2024` |
| ILC2 | IL-33 / IL-25 / TSLP via ST2 / IL-25R / TSLPR | IL-4; IL-5; IL-9; IL-13 | Type-2 initiation in AD; ILC2 infiltrate lesional skin | 33923629 | `Sroka-TomaszewskaTrzeciak2021` |
| ILC2 (group-2 innate lymphoid cell) | Skin-specific IL-33 (ST2) | (ILC2 activation -> AD-like inflammation) | IL-33-driven AD-like dermatitis (mouse model) | 23918359 *(title-only)* | `ImaiEtAl2013` |
| Basophil | IL-33-primed NLRP3 inflammasome | IL-4 | AD; basophil IL-4 amplifies type-2 response | 40715049 *(title-only)* | `GunjiEtAl2025` |
| Keratinocyte (damaged) / Th2 cell | Barrier disruption -> IL-33 alarmin (ST2) -> Th2 -> IL-31 | IL-33; IL-4; IL-5; IL-13; IL-31 | Synergistic IL-31/IL-33 axis; itch-scratch loop, barrier disruption | 41155460 | `LacwikEtAl2025` |
| Th22 cell | OX40 co-stimulation; alarmin-primed differentiation | IL-22 | Epidermal hyperplasia, keratinocyte proliferation, microbiome/barrier alteration; IL-22 correlates with severity | 39195286 | `LaskaEtAl2024` |
| Effector T cell (Th1 and Th2) | OX40L-OX40 axis (effector/effector-memory, not naive/resting) | (accelerates Th1 and Th2 effector differentiation) | AD; sustained effector T-cell activation/expansion | 34208041 | `FurueEtAl2021` |
| OX40+ activated pathogenic T cell | Anti-OX40 antibody (rocatinlimab) blockade | reduces TARC/CCL17 (Th2), IL-22 (Th17/Th22) | Moderate-to-severe AD; depletes OX40+ pathogenic T cells (phase 2b RCT) | 38185777 *(title-only)* | `Guttman-YasskyEtAl2024` |
| Hematopoietic/myeloid cells | SHIP-1 (INPP5D) deletion in hematopoietic cells | (enhanced allergic skin inflammation) | AD-like disease (mouse); INPP5D as negative regulator | 33911168 | `YeEtAl2021` |
| Th17 cell | Barrier dysfunction / IL-23 | IL-17 (low in AD vs psoriasis); IL-22 (predominant) | AD skin; low IL-17 -> low antimicrobial peptide -> bacterial infection susceptibility | 32075269 | `Sugaya2020` |
| T cell (Th1/Th2/Th17/Treg) + keratinocyte | AD GWAS heritability enrichment (multi-ancestry, 56,146 cases) | loci: IL6ST, IL6R, IL22, IL22RA2, IL7R, INPP5D, SOCS3, FLG, ITK, BATF | AD genetic architecture: T-cell open chromatin + lesional keratinocyte enrichment; 101 loci (16 novel) | 40164604 | `OlivaEtAl2025` |
| T cell / systemic immune | AD GWAS enrichment (1.08M discovery); Th2 DNase hypersensitivity > Th1 | loci: TNFSF4 (OX40L), IL7R, IL2RA, IL6R, IL18RAP, IL15, STAT3 | AD as systemic immune-regulation disease; blood top-enriched tissue; 91 loci total | 37794016 | `Budu-AggreyEtAl2023` |

## Whitespace 象限 — IL7R / IL6R / IL18R1 / CYP24A1

> 13 rows / 列

| Cell type 細胞 | Induced by 誘導者 | Cytokine(s) / effect 細胞激素或效應 | Disease context 疾病脈絡 | PMID | Citation key |
|---|---|---|---|---|---|
| Keratinocyte / epithelial cell | TSLP signaling via IL-7Ra (IL7R) / TSLPR (CRLF2) heterodimer | (promotes Th2 differentiation) | AD persistence; IL7R rs11567725 and TSLP variants associate with persistent disease | 32712161 | `BernaEtAl2020` |
| Dendritic cell | TSLP via TSLPR/IL-7Ra receptor complex | (DC activation -> Th2 priming; downstream IL-4/IL-5/IL-13) | AD immunopathology; TSLP as master Th2 switch | 21672057 *(title-only)* | `JariwalaEtAl2011` |
| Keratinocyte / T-follicular-helper cell | IL-6 / IL-6R / IL6ST (gp130) signaling at AD risk loci (eQTL/pQTL) | IL-6 pathway (chronic inflammation; SOCS3 feedback) | AD susceptibility; IL6ST/IL6R/SOCS3 are novel/prioritized GWAS loci | 40164604 | `OlivaEtAl2025` |
| Systemic (genetic proxy) | Genetically-proxied IL-6R inhibition (Mendelian randomization) | IL-6R signaling causally implicated | Increased AD risk (OR 1.89, multi-ancestry) -> IL-6R signaling causal in AD susceptibility | 38801923 | `ZhaoYiu2024` |
| Genetic association (IL6R Asp358Ala) | Functional IL6R coding variant altering receptor shedding | IL-6 trans-signaling modulation | IL6R variant is a risk factor for AD | 23582566 *(title-only)* | `Esparza-GordilloEtAl2013` |
| Keratinocyte (basal, K14+) | Keratinocyte-specific mature IL-18 overexpression | drives Th2 skewing: IL-3/IL-4/IL-5; systemic IgE + histamine; mastocytosis | Spontaneous AD-like skin lesion, IgE/stat6-INDEPENDENT (transgenic mouse) | 12151598 | `KonishiEtAl2002` |
| T cell / mast cell / basophil | IL-18 (+IL-3) direct stimulation, IgE-independent (innate-type) | IFN-gamma; IL-4; histamine | Innate-type allergic arm of AD; IL-1 accelerates onset | 12151598 | `KonishiEtAl2002` |
| Keratinocyte | NLRP3 inflammasome activation (caspase-1), triggered by house dust mite/UVB/pesticides | IL-18; IL-1beta | AD innate immune activation from keratinocytes | 35626720 | `DasEtAl2022` |
| Systemic (plasma) | Disease activity in AD patients | IL-18; IL-18BP (elevated in plasma) | Enhanced IL-18/IL-18BP in AD plasma | 28839348 *(title-only)* | `HuEtAl2017` |
| Keratinocyte (lesional) | Local inflammation upregulating vitamin D metabolism enzymes | CYP27B1 (up ~3.7x), CYP24A1 (up ~3.5x), CAMP/cathelicidin (up ~5x) | Lesional AD skin; coordinated CYP27B1-barrier gene co-expression is LOST in lesions | 40649943 | `GriecoEtAl2025` |
| Genetic association (CYP24A1 / VDR) | CYP24A1 promoter polymorphism / VDR polymorphism | (altered vitamin D catabolism / VDR signaling) | CYP24A1 and VDR polymorphisms associate with AD | 37632926 *(title-only)* | `Gonzalez-TaranconEtAl2023` |
| Eosinophil + dermal fibroblast (co-culture) | IL-31 + IL-33 stimulation (inhibited by IL-37b via AMPK/mTOR autophagy) | IL-6; TNF-alpha; CXCL8; CCL2; CCL5 | Allergic AD inflammation; IL-37 (IL-18-family) is anti-inflammatory brake | 32411145 | `HouEtAl2020` |
| Keratinocyte (HaCaT) + mast cell | TOPK kinase directly phosphorylating STAT3 at Ser727 | IgE; IL-6; IL-8; IL-33 | AD pathogenesis; TOPK-STAT3 axis upregulated in AD patients | 42237026 | `DuEtAl2026b` |

## Barrier 象限 — FLG / OVOL1（角質細胞屏障生物學）

> 11 rows / 列

| Cell type 細胞 | Induced by 誘導者 | Cytokine(s) / effect 細胞激素或效應 | Disease context 疾病脈絡 | PMID | Citation key |
|---|---|---|---|---|---|
| Keratinocyte | FLG loss-of-function mutation (2282del4, R501X) | (impaired cornified envelope; raised TEWL/pH; S. aureus colonization) | AD major genetic risk; early-onset, severe phenotype | 33923629 | `Sroka-TomaszewskaTrzeciak2021` |
| Keratinocyte | IL-4/IL-13/IL-22-JAK-STAT6/STAT3 blocks AHR-mediated barrier program AND blocks OVOL1 cytoplasm-to-nucleus translocation | downregulates filaggrin + loricrin; induces periostin -> IL-24 | Barrier dysfunction; the single mechanistic node linking cytokine signaling to OVOL1 in this batch | 35956047 | `TsiogkaEtAl2022` |
| Keratinocyte | AHR activation (tapinarof) inducing IL-24 -> JAK-STAT3; IL-4 opposes | IL-24 (downregulates filaggrin/loricrin) | Barrier repair mechanism; IL-24/STAT3 as negative regulator of differentiation | 33321923 | `VuEtAl2020` |
| Keratinocyte | Activation by IFN-gamma, TNF-alpha, IL-17 / barrier disruption / allergen | IL-1beta; IL-6; IL-8; IL-18; IL-25; IL-33; TSLP; TARC/CCL17; GM-CSF; CCL5; CCL27; CXCL10 | AD; keratinocyte as innate-immune amplifier and alarmin source | 35626720 | `DasEtAl2022` |
| Keratinocyte | IL-13 | MMP-9 (leukocyte migration); downregulates filaggrin | AD epidermis; leukocyte infiltration | 35626720 | `DasEtAl2022` |
| Keratinocyte | IL-4, IL-13, IL-22, IL-17A via STAT6/STAT3 (oxidative stress); AHR/NRF2 ligands reverse | downregulate filaggrin, loricrin, involucrin | AD barrier dysfunction; AHR agonists (coal tar, tapinarof) restore | 32751111 | `Furue2020a` |
| Keratinocyte (upper epidermis, granular/spinous) | TH2 cytokines + IL-22 -> raise TP63, IRF6, ZNF750; STAT3 | downregulate IVL, FLG, KRT2; raise KRT16, GJB2, CCL2, CCL26, IL1B | Acute AD hallmark: hyperproliferation, differentiation defect, spongiosis, barrier dysfunction; TH2+IL-22 best mimics lesional AD | 40409379 | `MeestersEtAl2025` |
| Keratinocyte (upper epidermis) | Acid ceramidase overactivity -> ceramide loss (involucrin-promoter transgene) | raises Il17a, S100a7/8/9; lowers Il13, Il33, Cxcl10, Ifng; raises epidermal innervation | AD-like barrier defect (mouse); ceramide deficiency as primary driver | 41873507 | `TakadaEtAl2026` |
| Keratinocyte (differentiated / keratinized / granular) | AD risk alleles at RORA, CEBPA, AQP3, ANK3 (keratinocyte eQTL, IL-13/IL-22 stimulation) | (altered keratinocyte differentiation and barrier programs) | AD functional genomics; keratinocyte-subtype-specific barrier candidate genes | 40164604 | `OlivaEtAl2025` |
| Langerhans cell (epidermal myeloid DC) | CD207 AD-risk eQTL (rs4852714-A) | (decreased CD207 in skin; increased in DCs) | AD susceptibility; skin-resident DC as causal cell of origin | 40164604 | `OlivaEtAl2025` |
| Keratinocyte | Epigenetic: TSLP 5'CpG hypomethylation, FLG, S100A methylation; FOXP3 methylation (Treg) | raises TSLP; dysregulates barrier/immune genes | AD epigenetics; environment-genome bridge | 32325630 | `MartinEtAl2020` |

> **標記說明**：標 *(title-only)* 的列，其 shortlist 摘要欄為空，機轉主張以論文標題（本身即一個可追溯到該 PMID 的事實陳述）為據，並由已完整精讀的論文交叉佐證；其餘列均有摘要或全文支持。

## Beyond-scope findings / 超出四象限框架的發現

English: Mechanisms found that genuinely extend past the four-gene-zone cytokine framework — microbiome, neuroimmune/pruritus, neuro-endocrine, protective cell subtypes, and pharmacogenomic resistance. Each is a real addition, not a re-label of an in-zone row.

繁體中文翻譯：以下為真正超出「四基因象限細胞激素框架」的機轉——微生物體、神經免疫／搔癢、神經內分泌、保護性細胞亞群，以及藥物基因體學抗藥性。每一項都是實質的新增，而非象限內列的換名。

| Finding 發現 | PMID | Citation key | Why it is a genuine addition 為何是實質新增 |
|---|---|---|---|
| S. aureus dysbiosis drives type-2 inflammation: delta-toxin induces mast-cell degranulation + IgE -> Th2; alpha-toxin pores trigger cytokine release; enterotoxins act as superantigens; SEB raises IL-31 and inhibits filaggrin/AMP | 38607026 | `SadrolashrafiEtAl2024` | Microbiome axis sits outside the 4-gene-zone cytokine framework but is a first-class inducer of the Th2/IL-31 mechanisms the zones describe; corroborated by Sroka-Tomaszewska PMID 33923629. |
| Oncostatin M (OSM) induces DRG sensory-neuron neurite outgrowth via JAK/STAT3, MEK/ERK and p38/MAPK, exceeding the effect of IL-31 and NGF -> structural neural remodeling and itch hypersensitivity | 40677708 | `IshikawaEtAl2025` | Neuroimmune/pruritus axis: OSM (IL-6 family) is a non-red_sea cytokine that anatomically remodels nerves, a mechanism class absent from the cytokine-secretion zones. |
| Convergent OSM + IL-31 signaling through shared OSMRbeta and JAK1-STAT3 across AD and other pruritic dermatoses | 42220857 | `TashjianEtAl2026` | Links whitespace-adjacent IL-6-family biology (OSMRbeta) to red_sea IL-31 itch axis via a shared receptor/kinase node. |
| Prolactin (PRL)/PRLR neuro-endocrine axis activates keratinocyte PI3K-AKT-NF-kB -> CCL17/TARC; PRL correlates with disease severity and psychological stress | 42009143 | `LiEtAl2026a` | Neuro-endocrine-immune mechanism (a hormone, not a cytokine) amplifying AD; genuinely beyond the cytokine-zone framework. |
| Plasmacytoid dendritic cells (pDCs) are PROTECTIVE: FLT3L-driven pDC expansion suppresses Th2 (IL-4/IL-13) and IgE and restores epidermal barrier via type-I interferon | 42292369 | `ZhuEtAl2026` | A regulatory/protective cell subtype (opposite direction to the pathogenic rows), broadening the cell repertoire beyond the four zones. |
| Treg heterogeneity re-examined by 39-parameter CyTOF: AD patients show increased circulating Tregs with altered activation and OX40 expression | 41813518 | `BangEtAl2026` | High-dimensional single-cell immunophenotyping reframes Treg role and ties OX40 (emerging zone) to a systemic Treg state. |
| Dupilumab resistance: ANKFN1 in skin fibroblasts modulates mast-cell activation and predicts non-response (AUC 0.938) | 42062651 | `WeiEtAl2026` | Pharmacogenomic/resistance mechanism (fibroblast-mast cell crosstalk) relevant to the IL-4/IL-13 red_sea axis but about treatment failure, not primary pathogenesis. |
| OX40 emerges as a serum biomarker of AD severity (CCL17/TARC and OX40 correlate with severity during cyclosporine treatment) | 42008513 | `OlydamEtAl2026` | Biomarker translation of the emerging OX40 zone rather than a new mechanism; supports OX40 pathway centrality. |

## Coverage gaps (honest disclosure) / 覆蓋缺口（誠實揭露）

English: Where mechanism-level evidence is thin even after this synthesis, we say so rather than pad the table with weak rows.

繁體中文翻譯：即使經過本次綜整，仍屬證據薄弱之處，我們據實揭露，而非以牽強的列填充表格。

| Zone / gene 象限或基因 | Gap description 缺口說明 |
|---|---|
| **OVOL1 (barrier zone)** | Only ONE genuine mechanism-level claim exists across the whole synthesis: IL-13/IL-4-STAT6/STAT3 blocks the cytoplasm-to-nucleus translocation of OVOL1, which normally promotes filaggrin/loricrin (TsiogkaEtAl2022, PMID 35956047). Worse, Budu-Aggrey et al. (PMID 37794016) prioritized MAP3K11 OVER OVOL1 at the chr11 locus by TWAS, and Batch 5 flagged OVOL1 outside the top-150 scoring window. OVOL1 remains a thin, contested node - not padded here. |
| **INPP5D (emerging zone)** | Mechanism evidence is limited to one mouse functional study (SHIP-1/INPP5D deletion enhances allergic skin inflammation, YeEtAl2021 PMID 33911168) plus GWAS/QTL locus signals (Budu-Aggrey rs9247 near INPP5D; Oliva INPP5D as an all-QTL-supported gene). No human AD-specific cell x cytokine secretion data - the evidence is genetic/regulatory, not a defined cytokine mechanism. |
| **IL18R1 (whitespace zone)** | Evidence targets the IL-18 LIGAND (KonishiEtAl2002 transgenic mouse; HuEtAl2017 plasma) and the IL18RAP GWAS locus (Budu-Aggrey), NOT the IL18R1 receptor chain specifically. Receptor-subunit-level mechanism is inferred, not directly demonstrated in these papers. |
| **CYP24A1 (whitespace zone)** | CYP24A1 is a vitamin-D-catabolizing enzyme, not a cytokine-axis node, so it does not fit the cell x inducer x cytokine schema cleanly. Real evidence is transcriptomic upregulation in lesional skin (GriecoEtAl2025) plus polymorphism associations (Gonzalez-TaranconEtAl2023, HallauEtAl2016). Its causal direction (compensatory vs pathogenic) is explicitly unresolved by the authors. |
| **IL7R (whitespace zone) functional cytokine output** | IL7R evidence is strong genetically (BernaEtAl2020 persistence variants; Oliva/Budu-Aggrey loci; OMIM eczema phenotype) and mechanistically plausible as the TSLPR co-receptor, but no paper in this batch measures a distinct IL-7R-driven cytokine-secretion event in an AD cell type - the row is receptor-signaling-level, not effector-cytokine-level. |

## PICO Outcome 交叉檢核 / Cross-check

English: `batch0_config.json` names the Outcome as a "PMID-traceable cell x inducer x cytokine x disease mechanism table." This deliverable answers it directly: 50 rows across all four zones, every row carrying a real PMID and a cell-type / inducer / cytokine / disease-context tuple, plus 8 beyond-scope mechanisms and 5 explicit gaps. Red Sea, Emerging and Whitespace each carry 13 rows; Barrier carries 11. The thinnest genes (OVOL1, INPP5D, IL18R1-receptor, CYP24A1) are flagged, not inflated.

繁體中文翻譯：`batch0_config.json` 將 Outcome 定義為「PMID 可追溯的『細胞 × 誘導者 × 細胞激素 × 疾病』機轉表」。本交付物直接回應此目標：50 列橫跨全部四象限，每列都帶有真實 PMID 與「細胞類型／誘導者／細胞激素／疾病脈絡」四元組，另加 8 個超框架機轉與 5 個明確缺口。Red Sea、Emerging、Whitespace 各 13 列，Barrier 11 列。證據最薄的基因（OVOL1、INPP5D、IL18R1 受體、CYP24A1）均據實標註，未予灌水。

---
Files / 檔案: `batch6_mechanism_map.md`, `batch6_mechanism_map.json`
Next / 下一步: fuse with Batch 5 into `knowledge_system/body/B_draft_AD_pathogenesis_pathway_v2.md`