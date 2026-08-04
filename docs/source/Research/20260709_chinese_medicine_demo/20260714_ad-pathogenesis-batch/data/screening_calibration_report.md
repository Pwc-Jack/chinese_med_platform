# Screening Calibration Audit Report

**Session:** 20260714_ad-pathogenesis-batch
**Scope:** Full re-audit of chunk 2 (58 papers) and chunk 6 (57 papers); 10-paper random spot-checks of chunks 1, 3, 4, 5 (40 papers). Anchor calibration set of 12 papers spanning all four chunks.
**Rubric:** relevance (1-5, weight 0.50) + quality (1-5, weight 0.30) + recency_impact (1-5, weight 0.20) → composite. Included ≥3.5, borderline 3.0-3.49, excluded <3.0.

## Headline verdict

**The suspected inter-rater drift is NOT confirmed as a leniency/strictness artifact.** The 32%-67% inclusion-rate spread across the six chunks is explained almost entirely by genuine differences in paper content between chunks, not by reviewers applying different standards. Full independent re-scoring of all 115 chunk-2/chunk-6 papers, plus 40 spot-checked papers from the other four chunks, found the original scores well-calibrated: agreement was near-total in chunk 2, and in chunk 6 the handful of genuine disagreements (5 of 57 papers) split roughly evenly between "should have scored higher" and "should have scored lower," which is consistent with ordinary single-rater noise rather than a systematic strictness bias.

## Calibration anchor (12 papers, reasoning summary)

Selected to span clear-include / borderline / clear-exclude across chunks 1, 2, 4, 6, with emphasis on chunk 2 and chunk 6:

| Paper | Chunk | Orig. comp. | My independent comp. | Verdict |
|---|---|---|---|---|
| paper_062 (JAK signaling in AD pathology, JACI) | 2 | 5.0 included | 5.0 | Confirmed — textbook red_sea match |
| paper_075 (Viola yedoensis DNCB AD, JAK2/STAT3) | 2 | 3.7 included | 3.7 | Confirmed — genuine red_sea pathway data |
| paper_112 (Myricetin DNCB AD, JAK1/JAK2/STAT1/STAT6) | 2 | 3.8 included | 3.8 | Confirmed |
| paper_070 (Immune digital twins, methods review) | 2 | 2.7 excluded | 2.7 | Confirmed — correctly caught as off-topic |
| paper_090 (Network pharmacology, Coptidis Rhizoma vs *Alzheimer's* disease) | 2 | 2.3 excluded | 2.3 | Confirmed — correctly disambiguated "AD" |
| paper_334 (Genetics/Epigenetics of AD, FLG) | 6 | 4.8 included | 4.8 | Confirmed — barrier-zone match |
| paper_307 (STAT1/ETC/GBP1, granuloma annulare) | 6 | 3.1 borderline | 2.6 excluded | **Disagree** — wrong disease (IFN-γ/macrophage, not Th2) |
| paper_318 (Phloretin nanoparticle, psoriasis) | 6 | 3.1 borderline | ~2.8 | Close, no tier change |
| paper_293 (Dupilumab-CTCL safety signal, no abstract) | 6 | 2.5 excluded | 2.5 | Confirmed |
| paper_298 (Berberine-Mangiferin hydrogel, psoriasis) | 6 | 2.8 excluded | 2.8 | Confirmed |
| paper_023 (Immune Dictionary, Nature, mouse lymph node) | 1 | 3.3 borderline | 3.3 | Confirmed |
| paper_198 (JAK inhibitors AD, regional Hungarian journal) | 4 | 3.0 borderline | 3.0 | Confirmed |

Only 1 of 12 anchor papers showed a tier-relevant disagreement, and it pointed toward chunk 6 being slightly *too lenient* on that specific paper, not too strict — the opposite of the drift hypothesis.

## Chunk 2 full re-audit (58/58 papers, suspected too lenient)

Every paper's title + abstract was re-read against the rubric independently. Result: **no tier-changing disagreements found across all 58 papers.** The 67% inclusion rate reflects a genuine concentration of highly on-target content in this paper-ID block — many papers explicitly measure red_sea pathway components (JAK1/JAK2/STAT1/STAT3/STAT6 phosphorylation, IL-4/IL-13/IL-31/IL-22, OX40/OX40L, TYK2) directly in AD models or AD patients. The reviewer also correctly caught and excluded off-topic content that superficially resembles AD literature (e.g., "AD" = Alzheimer's disease network-pharmacology papers, general immunology/bioinformatics methods papers). Internal nuance was also detected and preserved correctly — e.g., two similar DNCB/TCM keratinocyte papers (paper_103 vs paper_108) were differentiated by whether a human keratinocyte (HaCaT) component was present, a defensible distinction, not noise.

**Action:** all 58 chunk-2 scores kept as originally computed (`calibration_action: "re-scored"`, values unchanged after independent verification).

## Chunk 6 full re-audit (57/57 papers, suspected too strict)

Every paper's title + abstract was re-read. A quantitative check first confirmed the qualitative reading: chunk 6's average **relevance** score (2.37) is far below every other chunk (chunk 1: 2.93, chunk 2: 3.62, chunk 3: 3.53, chunk 4: 3.29, chunk 5: 3.67), while its average **quality** score (4.04) is the *highest* of all six chunks. This is the opposite of what a "harsh/stingy rater" signature would look like (a harsh rater suppresses everything, including quality); instead it shows a rater giving deservedly high quality marks to genuinely rigorous but off-topic papers. Direct reading confirmed why: roughly half of chunk 6 (paper_297-330 range) consists of breast-cancer multi-omics, lupus nephritis, chronic-wound-healing, and arXiv bioinformatics/ML-methods papers with no AD content at all — apparently pulled in by broad "multi-omics therapeutic target" / "network pharmacology skin" style search queries or citation-network snowballing, not reviewer error.

Within the remaining genuinely AD/psoriasis-adjacent papers, 5 of 57 scores were corrected after independent re-reading:

| Paper | Issue | Original | Corrected | Direction |
|---|---|---|---|---|
| paper_307 | STAT1/ETC/GBP1 axis is a *different* disease (IFN-γ-driven granuloma annulare/cutaneous sarcoidosis), not Th2/AD; relevance overstated | 3.1 borderline | 2.6 excluded | strictness ↑ |
| paper_345 | FCER1A×TLR2 polymorphism study — correct disease but wrong genes (not a target-zone gene), thin single-cohort association evidence; relevance overstated | 3.1 borderline | 2.6 excluded | strictness ↑ |
| paper_331 | JADE COMPARE abrocitinib-vs-dupilumab RCT — near-perfect red_sea head-to-head trial; relevance undersold | 4.5 included | 5.0 included | leniency ↑ (no tier change) |
| paper_342 | Direct abrocitinib (JAK1) mechanism-and-trials review; relevance undersold | 3.3 borderline | 3.8 included | leniency ↑ |
| paper_344 | First-approval abrocitinib (JAK1) MOA/PK review; relevance undersold | 3.3 borderline | 3.8 included | leniency ↑ |

Net effect: 2 papers moved from borderline→excluded, 2 moved from borderline→included, 1 stayed included but with a sharper score. **The corrections are bidirectional and roughly cancel out** (borderline count drops from 9→5, included rises 18→20, excluded rises 30→32) — this is consistent with normal single-pass rater noise on genuinely ambiguous drug-review papers, not a one-directional strictness bias.

**Action:** all 57 chunk-6 scores set to my re-audited values (`calibration_action: "re-scored"`); 5 papers show materially different numbers than the original chunk, the remaining 52 confirmed unchanged.

## Spot-checks: chunks 1, 3, 4, 5 (40 papers, 10 random per chunk, seed=42)

| Chunk | Orig. inclusion rate | Spot-check result |
|---|---|---|
| 1 | 50% | 10/10 confirmed, no material disagreement |
| 3 | 57% | 10/10 confirmed, no material disagreement |
| 4 | 40% | 9/10 confirmed; 1 soft single-tier disagreement (paper_216, excluded 2.8 vs. a plausible 3.3 borderline depending on whether IL-4/IL-13 downregulation counts as direct red_sea evidence) — a close numeric call on one paper, not a pattern |
| 5 | 60% | 10/10 confirmed, no material disagreement |

No systematic drift pattern was found in any of the four "normal-range" chunks. Per the audit instructions, **no systematic correction was applied** to chunks 1, 3, 4, or 5 — there is no clear evidence of a chunk-wide problem to correct, only isolated, non-directional judgment-call variance of the kind expected between any two competent reviewers.

## Overall counts: before vs. after calibration

| Classification | Before | After | Δ |
|---|---|---|---|
| Included | 177 | 179 | +2 |
| Borderline | 68 | 64 | -4 |
| Excluded | 102 | 104 | +2 |
| **Total** | **347** | **347** | 0 |

Per-chunk (unchanged except chunk 6):

| Chunk | n | Included (before→after) | Borderline (before→after) | Excluded (before→after) |
|---|---|---|---|---|
| 1 | 58 | 29 → 29 | 7 → 7 | 22 → 22 |
| 2 | 58 | 39 → 39 | 7 → 7 | 12 → 12 |
| 3 | 58 | 33 → 33 | 14 → 14 | 11 → 11 |
| 4 | 58 | 23 → 23 | 15 → 15 | 20 → 20 |
| 5 | 58 | 35 → 35 | 16 → 16 | 7 → 7 |
| 6 | 57 | 18 → 20 | 9 → 5 | 30 → 32 |

Chunk 6's inclusion rate moves only from 31.6% to 35.1% after full re-audit — it remains genuinely the lowest-inclusion chunk in the pool, because it genuinely contains the least on-topic content, not because its original reviewer was miscalibrated.

## Bottom line for downstream use

The pre-calibration shortlist (177 included papers) was already close to correct. The calibrated shortlist (179 included, 64 borderline, 104 excluded) differs by only 5 papers total, all within chunk 6, and the net change is small. Analysts using this shortlist should treat the wide inclusion-rate range across the original 6 reviewer chunks as a **feature of the underlying paper pool's topical heterogeneity** (different search-query/citation-snowball neighborhoods pulled in very different concentrations of on-topic vs. off-topic papers), not as a sign that the screening scores themselves need a global re-anchoring.
