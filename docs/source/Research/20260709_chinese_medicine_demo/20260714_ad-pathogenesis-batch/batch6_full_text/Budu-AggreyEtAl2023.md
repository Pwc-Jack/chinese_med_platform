---
citation_key: "Budu-AggreyEtAl2023"
title: "European and multi-ancestry genome-wide association meta-analysis of atopic dermatitis highlights importance of systemic immune regulation"
authors: "Budu-Aggrey A, Kilanowski A, Sobczyk MK, et al."
year: 2023
doi: "10.1038/s41467-023-41180-2"
source: "Europe PMC full-text XML (PMC10550990); Nature Communications, open access (CC BY 4.0)"
access_level: "full-text-html"
retrieved_date: "2026-07-14"
---

# European and multi-ancestry genome-wide association meta-analysis of atopic dermatitis highlights importance of systemic immune regulation

> Note on this note: this file is a structured research summary (not a verbatim reproduction) of the open-access article, organized by the paper's own section headings and preserving key quantitative findings, gene names, and statistics for downstream synthesis. Consult the original article (DOI above, CC BY 4.0) for exact wording and full supplementary data tables.

## Abstract

Atopic dermatitis (AD) is a common inflammatory skin condition; prior GWAS had identified 71 associated loci. This study conducted the largest AD GWAS to date (discovery N = 1,086,394; replication N = 3,604,027), combining previously reported cohorts with additional data. The authors identified 81 loci (29 novel) in the European-only analysis (all replicated in a separate European sample) and 10 additional loci in the multi-ancestry analysis (3 novel). Eight variants from the multi-ancestry analysis replicated in at least one tested population (European, Latino, or African), while two may be specific to individuals of Japanese ancestry. AD loci showed enrichment for DNase I hypersensitivity and eQTL associations in blood. Candidate genes were prioritised at each locus by integrating multi-omic data; implicated genes are predominantly in immune pathways relevant to atopic inflammation, with some offering drug repurposing opportunities.

## Introduction

AD (eczema) affects up to 20% of children and 10% of adults. The 2015 EAGLE consortium meta-analysis had identified 31 AD risk loci; subsequent GWAS confirmed known loci and added novel ones (e.g., a European meta-analysis contributing 5 novel loci, a rare-variant study implicating 3 genes plus 5 novel loci, and a Japanese/trans-ethnic study contributing 8 novel loci), bringing the prior total to 71 reported loci (57 in European ancestry, 18 in non-European ancestry, 29 across multiple ancestries). This study aimed to combine all previously contributing cohorts plus new cohorts into the most comprehensive AD GWAS to date, comparing effects across European, East Asian, Latino, and African ancestry groups, and using multi-omic data to prioritise candidate causal genes and characterise genetic architecture relative to tissue relevance and shared genetic risk with other traits.

## Results

### European GWAS
The discovery European meta-analysis (N = 864,982; 60,653 cases, 804,329 controls, 40 cohorts) identified **81 genome-wide significant independent loci**: 52 at previously reported loci and 29 novel. All 81 replicated in the 23andMe European replication analysis (N = 2,904,664). Genomic inflation was low (lambda 1.06 overall). Conditional analysis found 44 additional secondary independent associations across 21 loci. SNP-based heritability (h²SNP) was estimated at 5.6% (comparable to a prior European estimate of 5.4%, but far below twin-study heritability of ~80%).

Selected known loci (Table 1 of the source, 52 total) span genes including *FLG* (multiple independent skin-barrier variants, largest effect sizes: OR up to 1.78), *IL6R*, *IL18RAP*, *TNFSF4*, *IL7R*, *IL2RA*, *STAT3*, *CCR7*, and *TBX21* — predominantly cytokine-signalling and immune-regulatory genes. Selected novel loci (Table 2, 29 total) implicate genes such as *TNFRSF1B*, *CSF1*, *CTSS* (3 independent novel variants), *RORC*, *S100A7*, *S100A12*, *IL15*, *BACH2*, *DOK2* (including a missense variant, tolerated per SIFT/PolyPhen), *MMP12*, and *PTPN2* — again concentrated in cytokine signalling, antigen presentation, and inflammatory-response pathways.

### Multi-ancestry GWAS
A multi-ancestry analysis (European, Japanese, Latino, African; N = 1,086,394; 65,107 cases, 1,021,287 controls) identified 89 associated loci; 75 overlapped with the European-only signals. Of the remaining 14 loci significant only in the multi-ancestry discovery, 8 replicated in at least one replication population (Bonferroni P < 3.6×10⁻³). Three loci had not previously been reported in AD GWAS of any ancestry: rs9247 (near *INPP5D*), rs34599047 (near *ATG5*), and rs7773987 (near *AHI1*) — each associated in two or more populations. Two index SNPs (rs9864845 near *CCDC80*, rs4312054 near *NLRP10*) appeared driven predominantly by the Japanese (RIKEN/Biobank Japan) cohort, consistent with ancestry-specific allele-frequency differences at nearby, previously reported variants. A further 5 loci newly showed association extending into Latino (and, for one locus, African) ancestry beyond their previously reported European/Japanese associations.

### Comparison of associations between ancestries
Effect sizes were remarkably similar between European and Latino ancestry (only 2 SNPs with marginal, likely chance, differences). Comparison with African ancestry showed greater divergence — 17 SNPs showed some evidence of being European-specific. Japanese-ancestry comparisons had wider confidence intervals but supported 2 SNPs (rs4312054, rs9864845) as likely Japanese-specific.

### Established associations
Of 202 previously reported unique AD-associated variants, the study found evidence for all but 7 (81% nominally associated in European analysis, 96% in multi-ancestry analysis); the 7 non-replicating variants were rare (MAF<0.01) or indels excluded from this analysis.

### Genetic correlation between AD and other traits
LD score regression showed high genetic correlation with related allergic traits: asthma (rg=0.53, P=2×10⁻³²), hay fever (rg=0.51, P=7×10⁻¹⁷), eosinophil count (rg=0.27, P=1×10⁻⁷). Notable correlations were also found with depression/anxiety (rg=0.17, P=2×10⁻⁷) and gastritis (rg=0.31, P=1×10⁻⁵), the latter possibly reflecting shared inflammatory/microbiome mechanisms or corticosteroid treatment side effects.

### Tissue, cell and gene-set enrichment
Blood was consistently the top-enriched tissue across multiple methods. GARFIELD analysis found strongest enrichment (OR>5.5, P<1×10⁻¹⁰) for T-cell, B-cell, and NK lymphocyte DNase I hypersensitivity sites; Th2 enrichment (OR=4.3) exceeded Th1 (OR=2.3), consistent with AD's Th2-skewed pathology. MAGMA gene-expression enrichment also topped out at whole blood (P=2×10⁻¹⁴), with spleen, EBV-transformed lymphocytes, sun-exposed/unexposed skin, small intestine, and lung also passing Bonferroni correction. DEPICT pathway analysis found 420 enriched GO terms (FDR<5%), the strongest being "hemopoietic or lymphoid organ development" (P=1×10⁻¹⁶), broadly reflecting immune system development/signalling themes.

### Gene prioritisation and biological interpretation in silico
Using a composite evidence score (colocalisation with eQTL/pQTL data, TWAS/SMR, differential expression studies, pathway/ontology annotation, and machine-learning gene-mapping tools), the study prioritised candidate genes at each locus. Notably, at a chromosome 11 locus, *MAP3K11* (JNK signalling) was prioritised over the previously implicated *OVOL1*, driven mainly by TWAS evidence. Three loci implicated additional novel genes alongside established ones: *S100A9* (TLR4 signalling, alongside *FLG*/*IL6R*), *AGER* (alongside *HLA-DRA*), and *CDC42SE2* (T-cell activation, alongside *SLC22A5*).

Among novel loci, the highest-scoring prioritised genes were *GPR132* (score 24; proton-sensing GPCR implicated in immune regulation, colocalising with eQTL in macrophages, neutrophils, T-cells, and upregulated in AD lesional/nonlesional skin), *NEU4* (score 22; sialidase, competing candidate with *PDCD1* at the same locus), *TNFRSF1B* (score 19; TNF receptor, colocalising in T cells/macrophages/fibroblasts/platelets, upregulated in AD skin), and *RGS14* (score 19; G-protein signalling regulator, with *LMAN2* as a plausible co-candidate at the same locus).

### Network analysis
STRING protein-protein interaction analysis of the 70 proteins encoded by known+novel European loci showed strong enrichment (P<1×10⁻¹⁶); the top GO biological-process term was "Regulation of immune system process" (GO:0002682, FDR P=1×10⁻⁹). Extending the network with multi-ancestry-analysis genes strengthened this signal further (FDR P=5×10⁻¹³).

## Discussion

The study reports 91 total associated loci (81 European + 10 additional multi-ancestry, of which 8 replicated across populations and 2 may be Japanese-specific pending further replication). Most loci are shared across ancestries, but the authors highlight population-specific signals (e.g., a likely deleterious *NLRP10* missense variant common in Japanese but rare in Europeans; a *CCDC80* enhancer variant) and 17 SNPs showing evidence of being European-specific relative to African ancestry — speculatively linked to known clinical phenotype differences in AD presentation across ancestries (e.g., lichenification/nodular prurigo patterns).

Blood's dominance as the enriched tissue underscores the systemic/immune nature of AD and its known multisystem comorbidities, while also supporting blood as a practical tissue for biomarker work; however, skin remains critical for barrier genes such as *FLG* and *CD207*, for which the evidence is skin-derived rather than blood-derived. The gene-prioritisation approach recovered several experimentally validated genes at known loci (*FLG*, *TNF*, *IL22*), lending confidence to the method, though the authors caution that colocalisation-based evidence indicates correlation, not necessarily causality, and that the pipeline was restricted to European-ancestry resources due to data availability.

Four prioritised genes at novel loci are existing drug targets with directionally consistent evidence: *CSF1* (anti-CSF1 antibody, phase II for cancer/rheumatoid arthritis/cutaneous lupus), *CTSS* (small-molecule cathepsin S inhibitor, phase I–II for coeliac disease/Sjögren syndrome), *IL15* (anti-IL-15 antibody, phase II for vitiligo/psoriasis), and *MMP12* (small-molecule MMP inhibitors, phase III cancer / phase II COPD/cystic fibrosis) — offering potential drug-repurposing leads. Overall the study expands single-study AD GWAS hits from 31 to 91 loci and provides well-powered summary statistics for downstream work such as Mendelian randomisation.

## Methods (summary)

Cases were defined as "ever had AD" (doctor-diagnosis preferred); controls never had AD. GWAS was run separately across 40 European cohorts (60,653 cases / 804,329 controls) plus Japanese (Biobank Japan), African American (SAGE II, SAPPHIRE), Latino (GALA II), and mixed-ancestry (Generation R) cohorts (total 65,107 cases / 1,021,287 controls), most imputed against the HRC r1.1 panel (some against 1000 Genomes Phase 1), filtered to MAF>1% and imputation quality>0.5, with an additional expected-minor-allele-count (EMAC>50) filter for small cohorts. European discovery meta-analysis used GWAMA (fixed effects, 12,147,822 variants); multi-ancestry meta-analysis used MR-MEGA (modelling ancestry-correlated heterogeneity, 8,684,278 variants). Genome-wide significance threshold: P<5×10⁻⁸. PLINK 1.90 clumping (±500kb, r²>0.001) defined independent loci. GCTA-COJO identified secondary independent signals. Replication used 23andMe European (N=2,904,664), Latino (N=525,348), and African (N=174,015) cohorts. LDSC estimated SNP heritability and genetic correlations (via CTG-VL, Bonferroni threshold 4×10⁻⁵ across 1,376 traits). Tissue/cell/pathway enrichment used DEPICT, GARFIELD, MAGMA (via FUMA, GTEx v8), and MendelVar. Gene prioritisation combined coloc colocalisation (>95% posterior probability) across eQTL Catalogue/Open GWAS datasets, pQTL data, S-MultiXcan/SMR TWAS methods, OMIM/HPO/Disease Ontology keyword annotation, machine-learning mapping tools (DEPICT, PoPs, POSTGAP, Open Targets Genetics V2G), differential-expression literature mining, and VEP coding-region annotation, summed into a "total evidence score" with a minimum "evidence type" (method diversity) threshold of 3. Network analysis used STRING v11.5 (interaction score threshold 0.4).

## Data/Code availability

Summary statistics and code availability details are provided in the original article's Data/Code Availability statements; supplementary data files (Supplementary Data 1–13) contain full locus tables, replication statistics, and gene-prioritisation evidence not reproduced in this summary.
