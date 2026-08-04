---
session_id: "20260714_ad-pathogenesis-batch"
run: "A"
batch: 6
date: "2026-07-14"
total_papers_synthesized: 199
themes: 6
full_text_papers: 12
abstract_only_papers: 187
---

# Batch 6 — SOTA 主題綜整：異位性皮膚炎致病機轉
# Batch 6 — Thematic State-of-the-Art Review: Atopic Dermatitis Pathogenesis

> Run: **A — 致病機轉 Pathogenesis** ｜ 配套交付物：`batch6_mechanism_map.md`/`.json`（PMID 機轉表）、`batch6_knowledge_graph.canvas`（Obsidian 知識圖譜）
> 綜整範圍：199 篇納入論文（12 篇完整全文精讀 + 187 篇僅摘要），依機轉軸線分成 6 個主題。

---

## Executive Summary / 執行摘要

English: This review synthesises 199 included papers on atopic dermatitis (AD) pathogenesis into six mechanistic themes, anchored to the four target zones defined in `batch0_config.json` (red_sea: IL13/IL4R/IL31RA/JAK1/JAK2/TYK2; emerging: TNFSF4/IL1RL1/INPP5D/IL22; whitespace: IL7R/IL6R/IL18R1/CYP24A1; barrier: FLG/OVOL1). The dominant and least-contested picture is a Th2/JAK-STAT core: keratinocyte barrier disruption releases the alarmins TSLP, IL-25 and IL-33, which prime dendritic cells and ILC2 to drive Th2 differentiation and the signature cytokines IL-4, IL-13, IL-31 and IL-5 through JAK1/JAK2/TYK2 onto STAT6/STAT3. IL-4 and IL-13 then feed back onto keratinocytes to suppress filaggrin, loricrin and involucrin, closing a self-amplifying loop. Around this validated core, three frontiers are moving fast. First, the OX40/OX40L co-stimulatory axis (emerging zone) offers upstream, T-cell-centric control that reaches beyond Th2 to Th1/Th17/Th22 and memory T cells, with three antibodies (rocatinlimab, amlitelimab, telazorlimab) showing durable, off-treatment responses in phase 2. Second, IL-22 has graduated from a psoriasis cytokine to a genuine AD disease-modifier: mechanistically it is the cytokine that, added to a Th2 milieu, most faithfully reproduces lesional AD in engineered epidermis. Third, the whitespace targets IL-6R, IL-7R, IL-18 and CYP24A1 are now supported by convergent human genetics (multi-ancestry GWAS, QTL colocalisation, Mendelian randomisation) even where drug-grade mechanistic data are still thin. The barrier/keratinocyte and genetics themes supply the causal scaffolding: FLG loss-of-function remains the single largest genetic risk factor, but the 2023-2025 multi-ancestry GWAS reframe AD as a predominantly systemic immune-regulation disorder with a keratinocyte-differentiation overlay. We flag OVOL1, INPP5D, the IL18R1 receptor chain and CYP24A1 as honestly under-mechanised even after synthesis.

繁體中文翻譯：本綜述將 199 篇關於異位性皮膚炎（AD）致病機轉的納入論文，綜整為六個機轉主題，並錨定於 `batch0_config.json` 所定義的四個標的象限（red_sea：IL13/IL4R/IL31RA/JAK1/JAK2/TYK2；emerging：TNFSF4/IL1RL1/INPP5D/IL22；whitespace：IL7R/IL6R/IL18R1/CYP24A1；barrier：FLG/OVOL1）。最主流、爭議最少的圖像是「Th2／JAK-STAT 核心」：角質細胞屏障受損釋放警報素 TSLP、IL-25、IL-33，促發樹突細胞與 ILC2 驅動 Th2 分化，並經 JAK1/JAK2/TYK2 作用於 STAT6/STAT3，分泌標誌性細胞激素 IL-4、IL-13、IL-31、IL-5。IL-4 與 IL-13 再回饋作用於角質細胞，抑制 filaggrin、loricrin、involucrin，形成自我放大迴路。圍繞此已驗證核心，有三條前沿正快速推進。其一，OX40/OX40L 共刺激軸（emerging 象限）提供更上游、以 T 細胞為中心的調控，作用範圍超越 Th2 而涵蓋 Th1/Th17/Th22 與記憶 T 細胞，三支抗體（rocatinlimab、amlitelimab、telazorlimab）在第二期試驗中展現停藥後仍持續的療效。其二，IL-22 已從「乾癬細胞激素」升格為真正的 AD 疾病修飾者：機轉上，它是「加入 Th2 環境後最能忠實重現病灶型 AD」的細胞激素。其三，whitespace 標的 IL-6R、IL-7R、IL-18、CYP24A1，如今已獲人類遺傳學（多族裔 GWAS、QTL 共定位、孟德爾隨機化）的匯聚支持，即使藥物級機轉資料仍薄弱。屏障／角質細胞主題與遺傳學主題提供因果骨架：FLG 功能喪失仍是最大的單一遺傳風險因子，但 2023–2025 的多族裔 GWAS 將 AD 重新定調為「以系統性免疫調控為主、疊加角質細胞分化」的疾病。我們據實標註：即使綜整後，OVOL1、INPP5D、IL18R1 受體鏈與 CYP24A1 的機轉證據仍偏薄。

---

## Theme 1 — JAK-STAT / Th2 核心細胞激素訊號軸（red_sea 象限）
## Theme 1 — JAK-STAT / Th2 Core Cytokine Signalling (red_sea zone)

*Representative papers / 代表論文: ~90 篇（red_sea 主體）— full-text: TsiogkaEtAl2022 (PMID 35956047), Guttman-YasskyEtAl2023 (37536511, abstract-only); key abstract-only: WangEtAl2024 (38556434), MengEtAl2021 (34276687), OrfaliAoki2023 (36839897), SunEtAl2025 (40167775), Furue2020a (32751111)*

### Consensus / 共識

English: There is near-universal agreement that AD is, at its acute core, a Th2-polarised disease and that IL-4 and IL-13 are the two hallmark drivers, signalling predominantly through the type-2 IL-4Rα receptor complex via JAK1 with JAK2 or TYK2 onto STAT6 (and STAT3). This is why a single-node small molecule that blocks JAK1 can simultaneously silence IL-4, IL-13, IL-31, IL-22 and TSLP signalling — a mechanistic rationale the literature treats as settled. Consensus also holds that STAT6 upregulates the master Th2 transcription factor GATA3, drives IgE class-switching, and suppresses Foxp3, and that IL-31 is the principal pruritogenic cytokine acting on IL-31RA-bearing sensory neurons. The cytokine axis and the barrier axis are agreed to be mutually reinforcing rather than sequential.

繁體中文翻譯：學界近乎一致認為，AD 在其急性核心上是一個 Th2 極化疾病，IL-4 與 IL-13 是兩個標誌性驅動因子，主要透過第二型 IL-4Rα 受體複合體、經由 JAK1 搭配 JAK2 或 TYK2 作用於 STAT6（與 STAT3）。這正是為何一個阻斷 JAK1 的單節點小分子，能同時靜默 IL-4、IL-13、IL-31、IL-22 與 TSLP 的訊號——這條機轉理據被文獻視為已定論。共識也認為 STAT6 上調 Th2 主控轉錄因子 GATA3、驅動 IgE 類別轉換、並抑制 Foxp3；而 IL-31 是主要的致癢細胞激素，作用於帶有 IL-31RA 的感覺神經元。細胞激素軸與屏障軸被公認為相互強化，而非線性先後。

### Debates / 爭論

English: The debates are about breadth and staging, not about the Th2 core itself. First, how much of AD is Th2 versus Th1/Th17/Th22 is contested and clearly varies by endotype, ethnicity, age and chronicity — Asian AD is more Th17-skewed, chronic lesions accrue Th1/Th22, and pediatric AD is more purely Th2. Second, whether JAK inhibition's superiority over dupilumab in head-to-head trials reflects broader cytokine coverage (a mechanistic claim) or simply higher potency remains unresolved. Third, the safety extrapolation of the tofacitinib boxed warning to selective JAK1 inhibitors is explicitly questioned in the literature as possibly unjustified given differing JAK-selectivity and the lower cardiovascular baseline of AD versus rheumatoid arthritis populations.

繁體中文翻譯：爭論在於「廣度與分期」，而非 Th2 核心本身。其一，AD 中 Th2 相對於 Th1/Th17/Th22 的佔比有爭議，且明顯隨內型、族裔、年齡與慢性化而變——亞洲型 AD 更偏 Th17，慢性病灶累積 Th1/Th22，兒童 AD 則更純粹 Th2。其二，在頭對頭試驗中 JAK 抑制劑優於 dupilumab，究竟反映的是「更廣的細胞激素覆蓋」（一個機轉主張）還是單純更高的效價，尚無定論。其三，將 tofacitinib 黑框警語外推至選擇性 JAK1 抑制劑的安全性，文獻明確質疑其可能不成立，因為 JAK 選擇性不同，且 AD 族群的心血管基線低於類風濕性關節炎族群。

### Dominant Methods / 主流方法

English: This theme is built on systematic reviews of randomised controlled trials (RCTs) synthesising phase 2b/3 efficacy-safety data (the dominant design for JAK inhibitors and biologics), network meta-analyses for cross-drug comparison, and mechanistic mouse models plus in-vitro keratinocyte and T-cell signalling assays. Increasingly, single-cell and bulk transcriptomics of lesional versus non-lesional skin map the cytokine signatures. The epigenetic sub-literature adds DNA-methylation and miRNA (e.g., miR-155→CTLA-4) profiling.

繁體中文翻譯：本主題建立在「隨機對照試驗（RCT）系統性回顧」之上，綜整第二期 b／第三期的療效—安全性資料（JAK 抑制劑與生物製劑的主流設計）、以網絡統合分析進行跨藥比較，以及機轉性小鼠模型加上體外角質細胞與 T 細胞訊號分析。病灶對非病灶皮膚的單細胞與整體轉錄體分析，日益用於描繪細胞激素特徵。表觀遺傳子文獻則加入 DNA 甲基化與 miRNA（如 miR-155→CTLA-4）分析。

### Key Results / 關鍵結果

English: Tsiogka et al. (2022) provide the canonical wiring diagram: IL-4/IL-13→JAK1/TYK2→STAT6/STAT3 downregulates barrier proteins and, notably, blocks OVOL1 nuclear translocation while inducing periostin→IL-24; IL-5→JAK2→STAT1/5 drives eosinophilia; IL-9→STAT3 elicits mast-cell VEGF; SCF→c-kit→JAK2→STAT5/6 governs mast-cell homeostasis. Clinically, upadacitinib 30 mg achieved EASI-75 in ~80% and beat dupilumab head-to-head (Heads Up). Wang et al. (2024) add a mechanistic twist: high IL-4/pSTAT6 recruits DNMT1/HDAC2 to epigenetically silence Foxp3 and CTLA-4, so severe AD features a Treg collapse that blocking IL-4Rα reverses. Meng et al. (2021) show IL-13/IL-31/TSLP directly sensitise TRPV1/TRPA1 on sensory neurons, welding the cytokine axis to itch. Guttman-Yassky et al. (2023, abstract) reinforce JAK1 as the convergent node for IL-4/IL-13/IL-22/IL-31/TSLP/IFN-γ.

繁體中文翻譯：Tsiogka 等人（2022）提供了經典的線路圖：IL-4/IL-13→JAK1/TYK2→STAT6/STAT3 下調屏障蛋白，並且值得注意地阻斷 OVOL1 核轉位、同時誘導 periostin→IL-24；IL-5→JAK2→STAT1/5 驅動嗜酸性球增多；IL-9→STAT3 引發肥大細胞分泌 VEGF；SCF→c-kit→JAK2→STAT5/6 掌控肥大細胞恆定。臨床上，upadacitinib 30 mg 達成 EASI-75 約 80%，並在頭對頭試驗（Heads Up）勝過 dupilumab。Wang 等人（2024）加入一個機轉轉折：高濃度 IL-4/pSTAT6 招募 DNMT1/HDAC2，以表觀遺傳方式靜默 Foxp3 與 CTLA-4，因此重度 AD 呈現 Treg 崩解，而阻斷 IL-4Rα 可逆轉之。Meng 等人（2021）顯示 IL-13/IL-31/TSLP 直接敏化感覺神經元上的 TRPV1/TRPA1，將細胞激素軸與搔癢焊接在一起。Guttman-Yassky 等人（2023，摘要）強化 JAK1 作為 IL-4/IL-13/IL-22/IL-31/TSLP/IFN-γ 的匯聚節點。

---

## Theme 2 — OX40／警報素驅動的新興軸（emerging 象限）
## Theme 2 — OX40 / Alarmin-Driven Emerging Axis (emerging zone)

*Representative papers / 代表論文: ~28 篇 — full-text: CroftEtAl2024 (PMID 38236520), SadrolashrafiEtAl2024 (38607026), WeidingerEtAl2025 (39522654, abstract-only); key: FurueEtAl2021 (34208041), Guttman-YasskyEtAl2024 (38185777), OliveiraEtAl2025 (40229131), LaskaEtAl2024 (39195286), LacwikEtAl2025 (41155460), ImaiEtAl2013 (23918359), GunjiEtAl2025 (40715049), Sugaya2020 (32075269), YeEtAl2021 (33911168)*

### Consensus / 共識

English: There is strong and growing consensus that OX40 (TNFRSF4) on activated T cells and OX40L (TNFSF4) on antigen-presenting cells, ILC2, mast cells and keratinocytes constitute a co-stimulatory axis that sits upstream of the Th2 cytokine cascade. OX40 is expressed only transiently on antigen-activated effector and memory T cells — not naïve or resting cells — so targeting it promises focused immunomodulation without broad immunosuppression. Consensus also holds that the keratinocyte alarmins TSLP, IL-25 and IL-33 are the initiating triggers that induce OX40L on APCs, and that OX40 signalling extends beyond Th2 to sustain Th1, Th17 and Th22 effector and memory pools, contributing to chronicity and flare recurrence.

繁體中文翻譯：越來越強的共識認為，活化 T 細胞上的 OX40（TNFRSF4）與抗原呈現細胞、ILC2、肥大細胞、角質細胞上的 OX40L（TNFSF4），構成一條位於 Th2 細胞激素級聯上游的共刺激軸。OX40 僅短暫表現於抗原活化的效應與記憶 T 細胞——而非初始或靜止細胞——因此靶向它有望達成聚焦式免疫調節，而不造成廣泛免疫抑制。共識也認為，角質細胞警報素 TSLP、IL-25、IL-33 是誘導 APC 表現 OX40L 的起始觸發者，且 OX40 訊號超越 Th2、延續 Th1/Th17/Th22 效應與記憶池，促成慢性化與復發。

### Debates / 爭論

English: The central debate is durability versus depletion mechanism. Anti-OX40 antibodies (rocatinlimab, telazorlimab) deplete OX40+ pathogenic T cells, whereas the anti-OX40L antibody amlitelimab is non-depleting and blocks ligation — and it is unresolved whether depletion is necessary for, or merely one route to, the striking off-treatment durability (>80% of amlitelimab responders maintained response 28 weeks after stopping). A second debate concerns which cell provides OX40L during the chronic phase (mast cells, ILC2, DCs, Langerhans cells and keratinocytes are all candidates). A third, unresolved for the whole emerging zone, is the true weight of IL-22 versus IL-17 in AD: the field now agrees IL-22 predominates over IL-17 (contrary to psoriasis), but IL-17's causal role is downgraded by some to a barrier-dysfunction bystander.

繁體中文翻譯：核心爭論是「持久性 vs 清除機制」。抗 OX40 抗體（rocatinlimab、telazorlimab）清除 OX40+ 致病 T 細胞，而抗 OX40L 抗體 amlitelimab 為非清除型、僅阻斷結合——而「清除」究竟是驚人停藥後持久性的必要條件，還是眾多途徑之一，尚無定論（amlitelimab 反應者中 >80% 在停藥 28 週後仍維持反應）。第二個爭論是慢性期由哪種細胞提供 OX40L（肥大細胞、ILC2、DC、Langerhans 細胞、角質細胞皆為候選）。第三個貫穿整個 emerging 象限的未解問題，是 IL-22 相對 IL-17 在 AD 中的真實權重：學界如今同意 IL-22 主導、超過 IL-17（與乾癬相反），但 IL-17 的因果角色被部分人降格為屏障功能障礙的旁觀者。

### Dominant Methods / 主流方法

English: This theme mixes narrative and mechanistic reviews of the OX40 pathway with phase 1/2a/2b RCTs reporting EASI-based efficacy plus biomarker modulation (TARC/CCL17, IL-22, IL-31), and a systematic review/meta-analysis pooling five anti-OX40 RCTs. Alarmin biology rests on transgenic and MC903-induced mouse models (e.g., skin-specific IL-33 activating ILC2), in-vitro co-culture, and increasingly high-dimensional immune profiling (CyTOF, single-cell RNA-seq) and serum proteomics that surface OX40 itself as a severity biomarker.

繁體中文翻譯：本主題混合了 OX40 通路的敘述性與機轉性回顧、報告 EASI 療效加生物標記調節（TARC/CCL17、IL-22、IL-31）的第一／二 a／二 b 期 RCT，以及一篇匯集五項抗 OX40 RCT 的系統性回顧／統合分析。警報素生物學則建立在轉基因與 MC903 誘導的小鼠模型（如皮膚專一性 IL-33 活化 ILC2）、體外共培養，以及日益增多的高維免疫圖譜（CyTOF、單細胞 RNA-seq）與血清蛋白體學（後者使 OX40 本身浮現為嚴重度生物標記）。

### Key Results / 關鍵結果

English: Croft et al. (2024) and Sadrolashrafi et al. (2024) converge on the same wiring: barrier disruption→TSLP/IL-25/IL-33→OX40L on APCs→OX40 on T cells→NF-κB + PI3K/Akt→effector expansion, memory formation and anti-apoptosis, with OX40 signalling reducing Th1/Th2/Th17/Th22 signatures when blocked. Phase 2b results are consistent across all three antibodies (rocatinlimab, telazorlimab, amlitelimab: ~48–61% EASI reductions), and Weidinger et al. (2025) show amlitelimab's benefit and biomarker suppression persist to week 52 including 28 weeks off-drug. Laska et al. (2024) elevate IL-22 as a severity-correlated driver of keratinocyte proliferation and barrier impairment, and Łacwik et al. (2025) formalise a synergistic IL-31/IL-33 axis where IL-33 alarmin→Th2→IL-31→neuronal itch. Ye et al. (2021) supply the INPP5D functional anchor (SHIP-1 deletion worsens allergic skin inflammation).

繁體中文翻譯：Croft 等人（2024）與 Sadrolashrafi 等人（2024）匯聚於同一線路：屏障破壞→TSLP/IL-25/IL-33→APC 上 OX40L→T 細胞上 OX40→NF-κB＋PI3K/Akt→效應細胞擴增、記憶形成與抗凋亡，且阻斷 OX40 訊號可同時降低 Th1/Th2/Th17/Th22 特徵。三支抗體（rocatinlimab、telazorlimab、amlitelimab：約 48–61% EASI 下降）第二期 b 結果一致，Weidinger 等人（2025）顯示 amlitelimab 的療效與生物標記抑制持續至第 52 週，含停藥 28 週。Laska 等人（2024）將 IL-22 提升為與嚴重度相關的角質細胞增生與屏障損害驅動者，Łacwik 等人（2025）正式化「IL-31/IL-33 協同軸」：IL-33 警報素→Th2→IL-31→神經性搔癢。Ye 等人（2021）提供 INPP5D 的功能錨點（SHIP-1 缺失加重過敏性皮膚發炎）。

---

## Theme 3 — 白地標的：IL-6R / IL-7R / IL-18R1 / CYP24A1（whitespace 象限）
## Theme 3 — Whitespace Targets: IL-6R / IL-7R / IL-18R1 / CYP24A1 (whitespace zone)

*Representative papers / 代表論文: ~19 篇 — full-text: BernaEtAl2020 (PMID 32712161), GriecoEtAl2025 (40649943), ZhaoYiu2024 (38801923, abstract-only), KonishiEtAl2002 (12151598); key: HouEtAl2020 (32411145), DuEtAl2026b (42237026), HuEtAl2017 (28839348), Esparza-GordilloEtAl2013 (23582566), Gonzalez-TaranconEtAl2023 (37632926), JariwalaEtAl2011 (21672057)*

### Consensus / 共識

English: The unifying consensus for this zone is that these four are genuine, mechanism-plausible, but under-drugged nodes in AD — none has an approved AD-specific biologic, yet each has convergent human-genetic support. There is agreement that TSLP signals through a heterodimeric IL-7Rα/TSLPR receptor to drive Th2 priming (linking IL7R to the alarmin axis); that IL-18 is an innate-immune, keratinocyte/inflammasome-derived cytokine elevated in AD; that IL-6-family signalling is causally implicated by genetics; and that local vitamin-D metabolism (CYP27B1/CYP24A1) is transcriptionally activated in lesional skin. These are treated as high-value "first-mover" opportunities precisely because the biology is real but the therapeutic space is open.

繁體中文翻譯：本象限的統一共識是：這四者是 AD 中真實、機轉合理、但「藥物開發不足」的節點——沒有一個具有已核准的 AD 專屬生物製劑，但每個都有匯聚的人類遺傳學支持。學界同意：TSLP 透過 IL-7Rα/TSLPR 異二聚體受體驅動 Th2 促發（將 IL7R 連上警報素軸）；IL-18 是源自角質細胞／發炎體的先天免疫細胞激素，在 AD 中升高；IL-6 家族訊號經遺傳學證實具因果關聯；局部維生素 D 代謝（CYP27B1/CYP24A1）在病灶皮膚中被轉錄活化。這些被視為高價值的「先行者」機會，正因為其生物學為真、而治療空間仍空白。

### Debates / 爭論

English: The debates are directional and mechanistic. For IL-6R, the Mendelian-randomisation finding is counter-intuitive: genetically-proxied IL-6R inhibition increases AD risk (OR ~1.89), implying IL-6R signalling may be net-protective in the skin even as IL-6R inhibitors used for other diseases can trigger dermatitis — the opposite of a naïve "block-the-cytokine" logic. For CYP24A1, whether its lesional upregulation is compensatory (degrading active vitamin D to restrain inflammation) or pathogenic (depleting barrier-supporting vitamin D) is explicitly unresolved. For IL-18, the KonishiEtAl2002 finding that IL-18 drives AD-like disease independently of IgE/stat6 challenges the IgE-centric model but its human relevance versus the mouse transgenic system is still debated. IL-7R's own effector-cytokine output in AD skin is essentially uncharacterised.

繁體中文翻譯：爭論是「方向性與機轉性」的。對 IL-6R，孟德爾隨機化的發現反直覺：基因替代的 IL-6R 抑制反而增加 AD 風險（OR 約 1.89），暗示 IL-6R 訊號在皮膚中可能淨保護，即使用於其他疾病的 IL-6R 抑制劑會誘發皮膚炎——與天真的「阻斷細胞激素」邏輯相反。對 CYP24A1，其病灶上調究竟是代償性（分解活性維生素 D 以抑制發炎）還是致病性（耗盡支持屏障的維生素 D），明確未解。對 IL-18，KonishiEtAl2002 發現 IL-18 可獨立於 IgE/stat6 驅動 AD 樣疾病，挑戰以 IgE 為中心的模型，但其人類相關性相對於小鼠轉基因系統仍有爭議。IL-7R 本身在 AD 皮膚中的效應細胞激素輸出，基本上尚未被描繪。

### Dominant Methods / 主流方法

English: This is the most genetics- and inference-heavy theme. Methods include next-generation sequencing of candidate genes in longitudinal cohorts (TSLP/IL7R persistence variants), Mendelian randomisation with colocalisation (IL-6R causal inference), candidate-gene polymorphism association (CYP24A1, IL6R, VDR), transgenic mouse models isolating a single cytokine (keratinocyte-specific IL-18/caspase-1 overexpression), bulk RNA-seq of paired lesional/perilesional biopsies (vitamin-D axis), and in-vitro co-culture (eosinophil–fibroblast IL-31/IL-33). Pharmacogenetic cohorts probing the IL-6/JAK/STAT axis add treatment-response stratification.

繁體中文翻譯：這是最倚重遺傳學與推論的主題。方法包括：縱貫世代中候選基因的次世代定序（TSLP/IL7R 持久性變異）、含共定位的孟德爾隨機化（IL-6R 因果推論）、候選基因多型性關聯（CYP24A1、IL6R、VDR）、隔離單一細胞激素的轉基因小鼠模型（角質細胞專一性 IL-18/caspase-1 過表現）、配對病灶／病灶周圍切片的整體 RNA-seq（維生素 D 軸），以及體外共培養（嗜酸性球—纖維母細胞 IL-31/IL-33）。探討 IL-6/JAK/STAT 軸的藥物基因體世代則加入治療反應分層。

### Key Results / 關鍵結果

English: Berna et al. (2020) sequenced TSLP and IL7R across 703 children and found three TSLP variants and one IL7R variant (rs11567725) associated with AD persistence, with an IL7R×TSLP interaction — grounding IL7R clinically. Zhao & Yiu (2024) show, across three ancestries, that genetically-proxied IL-6R inhibition raises AD risk (pooled OR 1.89, P=2.7×10⁻¹¹), a clean causal signal. Konishi et al. (2002) remain the foundational IL-18 result: keratinocyte IL-18 overexpression spontaneously produces AD-like disease with Th2 skewing, IgE and mastocytosis, but IL-18-deficiency abolishes it while stat6-deficiency does not — IL-18 initiates, IL-1 accelerates. Grieco et al. (2025) show CYP27B1/CYP24A1/CAMP are ~3.5–5-fold upregulated in lesional skin, but the coordinated CYP27B1–barrier-gene co-expression seen in perilesional skin collapses in lesions. Hou et al. (2020) position IL-37 as an IL-18-family brake, and Du et al. (2026b) identify a TOPK→STAT3(Ser727) axis raising IgE/IL-6/IL-8/IL-33 in keratinocytes and mast cells.

繁體中文翻譯：Berna 等人（2020）在 703 名兒童中定序 TSLP 與 IL7R，發現三個 TSLP 變異與一個 IL7R 變異（rs11567725）與 AD 持久性相關，且存在 IL7R×TSLP 交互作用——為 IL7R 提供臨床立足點。Zhao 與 Yiu（2024）跨三族裔顯示，基因替代的 IL-6R 抑制升高 AD 風險（合併 OR 1.89，P=2.7×10⁻¹¹），為乾淨的因果訊號。Konishi 等人（2002）仍是 IL-18 的奠基結果：角質細胞 IL-18 過表現自發產生 AD 樣疾病，伴隨 Th2 偏移、IgE 與肥大細胞增多，但 IL-18 缺失可廢除之、而 stat6 缺失不能——IL-18 啟動、IL-1 加速。Grieco 等人（2025）顯示 CYP27B1/CYP24A1/CAMP 在病灶皮膚上調約 3.5–5 倍，但病灶周圍所見的 CYP27B1—屏障基因協同表現，在病灶中崩解。Hou 等人（2020）將 IL-37 定位為 IL-18 家族的煞車，Du 等人（2026b）指出 TOPK→STAT3(Ser727) 軸在角質細胞與肥大細胞中升高 IgE/IL-6/IL-8/IL-33。

---

## Theme 4 — 屏障／角質細胞生物學（barrier 象限）
## Theme 4 — Barrier / Keratinocyte Biology (barrier zone)

*Representative papers / 代表論文: ~27 篇 — full-text: DasEtAl2022 (PMID 35626720), MeestersEtAl2025 (40409379), Sroka-TomaszewskaTrzeciak2021 (33923629); key: Furue2020a (32751111), VuEtAl2020 (33321923), TakadaEtAl2026 (41873507), SunEtAl2025 (40167775)*

### Consensus / 共識

English: Consensus treats the keratinocyte as a dual-natured actor — both the first-line barrier and, once activated, an active driver of inflammation. It is agreed that IL-4, IL-13, IL-22 and IL-17A downregulate the terminal differentiation proteins filaggrin, loricrin and involucrin (via STAT6/STAT3), that FLG loss-of-function is the largest single genetic risk factor, and that barrier disruption releases the alarmins TSLP/IL-25/IL-33 that launch the Th2 response ("outside-in"), while cytokine-driven barrier suppression ("inside-out") sustains it. Aryl-hydrocarbon-receptor (AHR) activation is agreed to be a genuine, opposing barrier-repair pathway upregulating the same differentiation genes. IL-22's role in driving keratinocyte hyperproliferation and differentiation defects is now firmly established.

繁體中文翻譯：共識將角質細胞視為雙重角色——既是第一線屏障，一旦活化又是發炎的主動驅動者。學界同意：IL-4、IL-13、IL-22、IL-17A 經 STAT6/STAT3 下調終末分化蛋白 filaggrin、loricrin、involucrin；FLG 功能喪失是最大的單一遺傳風險因子；屏障破壞釋放警報素 TSLP/IL-25/IL-33 而啟動 Th2 反應（「由外而內」），而細胞激素驅動的屏障抑制（「由內而外」）維持之。芳香烴受體（AHR）活化被公認為真實、相反的屏障修復途徑，上調同一批分化基因。IL-22 驅動角質細胞過度增生與分化缺陷的角色，如今已牢固確立。

### Debates / 爭論

English: The key mechanistic debate — sharpened by this batch — is which cytokine actually produces the defining epidermal AD hallmarks. Meesters et al. (2025) argue directly that TH2 cytokines alone drive proliferation and inflammation but do NOT reproduce spongiosis, differentiation defects or barrier failure; IL-22 (and to a lesser extent IL-17A) added to the TH2 milieu is required, with TH2+IL-22 transcriptionally closest to lesional AD. This partially reframes AD as a TH2/TH22 (not purely Th2) epidermal disease. A second debate concerns OVOL1: whether it is a true causal barrier gene (its cytokine-blocked nuclear translocation is mechanistically described) or a GWAS bystander eclipsed by the neighbouring MAP3K11. A third is the causal primacy of lipid/ceramide loss versus protein-barrier loss.

繁體中文翻譯：本批次凸顯的關鍵機轉爭論是：究竟哪種細胞激素真正產生了 AD 的決定性表皮特徵。Meesters 等人（2025）直接主張：單獨的 TH2 細胞激素驅動增生與發炎，但「無法」重現海綿樣水腫（spongiosis）、分化缺陷或屏障失效；必須在 TH2 環境中加入 IL-22（及較次要的 IL-17A），而 TH2+IL-22 在轉錄體上最接近病灶型 AD。這在一定程度上將 AD 重新定調為 TH2/TH22（而非純 Th2）的表皮疾病。第二個爭論關於 OVOL1：它究竟是真正的因果屏障基因（其受細胞激素阻斷的核轉位有機轉描述），還是被鄰近 MAP3K11 蓋過的 GWAS 旁觀者。第三個爭論是脂質／神經醯胺流失相對於蛋白屏障流失的因果優先性。

### Dominant Methods / 主流方法

English: The workhorse method here is the organotypic human epidermal equivalent (HEE) built from primary or immortalised (N/TERT) keratinocytes and stimulated with defined cytokine cocktails, read out by morphology, immunohistochemistry, electrical impedance spectroscopy (barrier function), bulk and single-cell spatial transcriptomics, and benchmarked against in-vivo lesional scRNA-seq/meta-analysed patient cohorts. Alongside are mechanistic reviews of keratinocyte immunology, transgenic mouse models isolating a barrier lesion (acid-ceramidase overactivity), and lncRNA/siRNA functional dissection.

繁體中文翻譯：此處的主力方法是「類器官人類表皮等效物（HEE）」，由原代或永生化（N/TERT）角質細胞構建、以定義好的細胞激素雞尾酒刺激，並以形態學、免疫組化、電阻抗頻譜（屏障功能）、整體與單細胞空間轉錄體學讀出，再與體內病灶 scRNA-seq／統合分析的病人世代對標。輔以角質細胞免疫學的機轉性回顧、隔離單一屏障病變的轉基因小鼠模型（酸性神經醯胺酶過度活性），以及 lncRNA/siRNA 功能解剖。

### Key Results / 關鍵結果

English: Das et al. (2022) catalogue the keratinocyte as an alarmin factory (TSLP, IL-25, IL-33, IL-1β, IL-6, IL-8, IL-18, GM-CSF, TARC, CCL5/27, CXCL10) and NLRP3-inflammasome source of IL-18/IL-1β. Meesters et al. (2025) deliver the theme's standout result: in HEEs, TH2+IL-22 (not TH2 alone) reproduces spongiosis, FLG/IVL/KRT2 loss and barrier failure, upregulates TP63/IRF6/ZNF750, and best matches lesional AD; combining the AHR ligand tapinarof with the JAK inhibitor tofacitinib fully restored barrier function — a mechanistic rationale for combination therapy. Furue (2020a) confirms IL-4/13/22/17A→STAT6/STAT3 barrier-protein suppression reversible by AHR/NRF2 ligands, and Vu et al. (2020) pin the AHR→IL-24→STAT3 negative feedback. Takada et al. (2026) show ceramide loss alone triggers AD-like barrier defects with raised IL-17a/S100s. Sroka-Tomaszewska & Trzeciak (2021) integrate the FLG/EDC genetics, epigenetics (TSLP hypomethylation), pruritus and microbiome strands.

繁體中文翻譯：Das 等人（2022）將角質細胞編目為警報素工廠（TSLP、IL-25、IL-33、IL-1β、IL-6、IL-8、IL-18、GM-CSF、TARC、CCL5/27、CXCL10）與 IL-18/IL-1β 的 NLRP3 發炎體來源。Meesters 等人（2025）交出本主題的標誌性結果：在 HEE 中，TH2+IL-22（而非單獨 TH2）重現海綿樣水腫、FLG/IVL/KRT2 流失與屏障失效，上調 TP63/IRF6/ZNF750，並最匹配病灶型 AD；將 AHR 配體 tapinarof 與 JAK 抑制劑 tofacitinib 合併，可完全恢復屏障功能——為合併治療提供機轉理據。Furue（2020a）證實 IL-4/13/22/17A→STAT6/STAT3 的屏障蛋白抑制可被 AHR/NRF2 配體逆轉，Vu 等人（2020）釘出 AHR→IL-24→STAT3 負回饋。Takada 等人（2026）顯示單獨的神經醯胺流失即可觸發 AD 樣屏障缺陷，伴隨 IL-17a/S100 升高。Sroka-Tomaszewska 與 Trzeciak（2021）整合 FLG/EDC 遺傳、表觀遺傳（TSLP 低甲基化）、搔癢與微生物體各條線索。

---

## Theme 5 — 遺傳學 / GWAS 架構（跨象限因果骨架）
## Theme 5 — Genetics / GWAS Architecture (cross-zone causal scaffold)

*Representative papers / 代表論文: ~15 篇 — full-text: OlivaEtAl2025 (PMID 40164604), Budu-AggreyEtAl2023 (37794016), MartinEtAl2020 (32325630), BernaEtAl2020 (32712161); with ZhaoYiu2024 (38801923) as the MR bridge*

### Consensus / 共識

English: Consensus is that AD is highly heritable (twin-study heritability ~75–80%) but that common GWAS variants explain only ~5–15% of liability (the "missing heritability" gap), and that the genetic architecture is dominated by immune-regulation genes with a distinct skin-barrier arm led by FLG. The largest 2023-2025 multi-ancestry meta-analyses agree on ~91–101 loci, with blood/T-cells as the top-enriched tissue (Th2 > Th1) and keratinocytes as a secondary, lesion-specific enrichment node. There is agreement that AD shares most of its genetic architecture with the atopic march (asthma, allergic rhinitis) and that multi-ancestry cohorts are essential to detect ancestry-enriched causal variants (e.g., NLRP10 in East Asians, TESPA1 in Finns).

繁體中文翻譯：共識認為 AD 高度遺傳（雙胞胎研究遺傳率約 75–80%），但常見 GWAS 變異僅解釋約 5–15% 的易感性（「遺傳率缺失」缺口），且遺傳架構由免疫調控基因主導、並有一條以 FLG 為首的獨特皮膚屏障分支。最大型的 2023–2025 多族裔統合分析在約 91–101 個基因座上取得一致，血液／T 細胞為最富集組織（Th2 > Th1），角質細胞為次要、病灶專一的富集節點。共識也認為 AD 與過敏進行曲（氣喘、過敏性鼻炎）共享大部分遺傳架構，且多族裔世代對偵測族裔富集的因果變異至關重要（如東亞人的 NLRP10、芬蘭人的 TESPA1）。

### Debates / 爭論

English: The debates are about gene assignment and mechanism, not locus existence. At the chr11 locus, Budu-Aggrey et al. (2023) prioritise MAP3K11 (JNK signalling) over the long-assumed OVOL1 by TWAS — a direct challenge to OVOL1's causal status. More broadly, colocalisation gives correlation, not causation, and gene prioritisation pipelines built on European-ancestry QTL resources may misassign causal genes in other ancestries. The IL-6R Mendelian-randomisation result (Theme 3) shows genetics can invert the expected therapeutic direction. There is also open debate on why African-ancestry cohorts, despite large case numbers, remain underpowered — genetic admixture, environmental exposure, and phenotype-definition heterogeneity are all proposed.

繁體中文翻譯：爭論在於「基因指派與機轉」，而非基因座是否存在。在 chr11 基因座，Budu-Aggrey 等人（2023）以 TWAS 將 MAP3K11（JNK 訊號）優先於長期假定的 OVOL1——直接挑戰 OVOL1 的因果地位。更廣泛地說，共定位給出的是相關而非因果，而建立在歐洲族裔 QTL 資源上的基因優先化流程，可能在其他族裔中錯誤指派因果基因。IL-6R 的孟德爾隨機化結果（主題三）顯示遺傳學能顛倒預期的治療方向。另有未解爭論：為何非洲族裔世代儘管病例數龐大仍檢定力不足——遺傳混雜、環境暴露、表型定義異質性皆被提出。

### Dominant Methods / 主流方法

English: The methods are large-scale multi-ancestry GWAS meta-analysis (up to 1.08M discovery individuals), statistical fine-mapping and credible-set analysis, QTL colocalisation across eQTL/sQTL/pQTL/mQTL catalogues, LD-score-regression and MAGMA cell-type/tissue enrichment, and — increasingly — integration with functional genomics: keratinocyte eQTL mapping, gene silencing under IL-13/IL-22 stimulation, 3D epidermal differentiation timecourses, and cross-body single-cell atlases. Mendelian randomisation with colocalisation provides causal inference, and systematic reviews compile candidate-gene and epigenetic (DNA-methylation, miRNA) studies.

繁體中文翻譯：方法包括大規模多族裔 GWAS 統合分析（探索期達 108 萬人）、統計精細定位與可信集分析、跨 eQTL/sQTL/pQTL/mQTL 目錄的 QTL 共定位、LD-score 迴歸與 MAGMA 細胞型／組織富集，以及日益增多的功能基因體整合：角質細胞 eQTL 定位、IL-13/IL-22 刺激下的基因靜默、3D 表皮分化時間序列、跨身體部位單細胞圖譜。含共定位的孟德爾隨機化提供因果推論，系統性回顧則彙編候選基因與表觀遺傳（DNA 甲基化、miRNA）研究。

### Key Results / 關鍵結果

English: Oliva et al. (2025) meta-analysed 56,146 cases across five ancestries to report 101 loci (16 novel), prioritise IL6ST/IL6R/SOCS3 (IL-6 pathway) and IL22/IL22RA2 (IL-22 pathway) at novel loci, and — crucially for this pipeline — identify IL6R, IL7R and INPP5D as supported by all QTL molecular phenotypes, tying three of the four whitespace/emerging genes to a single functional-genomics dataset. Their keratinocyte assays flag RORA/CEBPA/AQP3/ANK3 as barrier-linked. Budu-Aggrey et al. (2023) expand AD to 91 loci, confirm blood/Th2 enrichment, list TNFSF4/IL7R/IL2RA/IL6R/IL18RAP among associations, and prioritise MAP3K11 over OVOL1. Martin et al. (2020) confirm FLG as the key determinant across 62 genes and formalise the epigenetic layer (TSLP-promoter hypomethylation, FOXP3 methylation, miR-155). Together with Zhao & Yiu's MR, the genetics theme causally underwrites every other theme.

繁體中文翻譯：Oliva 等人（2025）統合分析五族裔 56,146 名病例，報告 101 個基因座（16 個新穎），在新穎基因座上優先化 IL6ST/IL6R/SOCS3（IL-6 通路）與 IL22/IL22RA2（IL-22 通路），並且——對本 pipeline 至關重要地——指出 IL6R、IL7R、INPP5D 受全部 QTL 分子表型支持，將四個 whitespace/emerging 基因中的三個綁定到單一功能基因體資料集。其角質細胞分析標出 RORA/CEBPA/AQP3/ANK3 與屏障相關。Budu-Aggrey 等人（2023）將 AD 擴展至 91 個基因座、確認血液／Th2 富集、列出 TNFSF4/IL7R/IL2RA/IL6R/IL18RAP 於關聯之中，並將 MAP3K11 優先於 OVOL1。Martin 等人（2020）在 62 個基因中確認 FLG 為關鍵決定因子，並正式化表觀遺傳層（TSLP 啟動子低甲基化、FOXP3 甲基化、miR-155）。連同 Zhao 與 Yiu 的 MR，遺傳學主題為其他每個主題提供因果背書。

---

## Theme 6 — 生物製劑與小分子的臨床試驗證據
## Theme 6 — Clinical Trial Evidence for Biologics and Small Molecules

*Representative papers / 代表論文: ~45 篇（療效導向的 red_sea + emerging 交集）— full-text: TsiogkaEtAl2022 (PMID 35956047), CroftEtAl2024 (38236520), SadrolashrafiEtAl2024 (38607026), WeidingerEtAl2025 (39522654), MeestersEtAl2025 (40409379); key: OliveiraEtAl2025 (40229131), OrfaliAoki2023 (36839897)*

### Consensus / 共識

English: The therapeutic consensus mirrors the mechanistic one: block the Th2/JAK-STAT core and disease improves. The IL-4Rα antibody dupilumab and IL-13 antibodies (tralokinumab, lebrikizumab) are established, and the oral selective JAK1 inhibitors (upadacitinib, abrocitinib) plus JAK1/2 (baricitinib) and topical ruxolitinib/delgocitinib are approved and efficacious, with rapid itch relief a consistent class feature. There is agreement that no single-cytokine biologic clears the majority of patients (>60% fail to reach clear/almost-clear on dupilumab/tralokinumab at 16 weeks), motivating both broader-acting mechanisms and combination strategies. The nemolizumab (IL-31RA) itch data and the maturing OX40/OX40L programmes are agreed to be genuine expansions of the armamentarium.

繁體中文翻譯：治療共識映照機轉共識：阻斷 Th2/JAK-STAT 核心，疾病即改善。IL-4Rα 抗體 dupilumab 與 IL-13 抗體（tralokinumab、lebrikizumab）已確立，口服選擇性 JAK1 抑制劑（upadacitinib、abrocitinib）加 JAK1/2（baricitinib）與外用 ruxolitinib/delgocitinib 已核准且有效，快速止癢是一致的類別特徵。共識認為沒有單一細胞激素生物製劑能清除多數病人（>60% 在 dupilumab/tralokinumab 治療 16 週時未達清除／幾乎清除），促成「更廣作用機轉」與「合併策略」兩條路線。nemolizumab（IL-31RA）的止癢資料與成熟中的 OX40/OX40L 計畫，被公認為軍火庫的實質擴充。

### Debates / 爭論

English: The debates are comparative and about positioning. Whether JAK1 inhibitors' head-to-head superiority over dupilumab justifies their boxed-warning risk is unsettled and patient-dependent. Whether OX40-directed durability (off-treatment remission) will translate from phase 2 to phase 3 and reposition these agents as disease-modifying rather than symptom-suppressing is the field's biggest open question. The relative merit of depleting (anti-OX40) versus non-depleting (anti-OX40L) mechanisms, of monotherapy versus combination (e.g., AHR-ligand + JAK inhibitor per Meesters et al.), and of biologic versus small-molecule for a given endotype, all remain actively contested with limited head-to-head data.

繁體中文翻譯：爭論是「比較性與定位性」的。JAK1 抑制劑對 dupilumab 的頭對頭優越性是否足以正當化其黑框警語風險，未定且因病人而異。OX40 導向的持久性（停藥緩解）能否從第二期延續到第三期，並將這些藥物重新定位為「疾病修飾」而非「症狀抑制」，是本領域最大的未解問題。清除型（抗 OX40）相對非清除型（抗 OX40L）機轉的優劣、單一治療相對合併治療（如 Meesters 等人的 AHR 配體＋JAK 抑制劑）、以及對特定內型該用生物製劑或小分子，皆在有限的頭對頭資料下持續爭論。

### Dominant Methods / 主流方法

English: The evidence base is dominated by double-blind placebo-controlled phase 2b/3 RCTs reporting EASI-75/EASI-90, IGA 0/1 and itch NRS endpoints, systematic reviews and network meta-analyses for indirect cross-drug comparison, and mechanistic biomarker sub-studies (lesional-skin mRNA signatures, serum TARC/IL-22/IL-31) embedded in trials. Long-term extension studies and off-treatment follow-up designs (especially for OX40 agents) probe durability, and the pre-clinical HEE combination-therapy work supplies mechanistic justification for regimen design.

繁體中文翻譯：證據基礎由「雙盲安慰劑對照第二期 b／第三期 RCT」主導，報告 EASI-75/EASI-90、IGA 0/1 與搔癢 NRS 終點，並以系統性回顧與網絡統合分析進行間接跨藥比較，以及嵌入試驗中的機轉性生物標記子研究（病灶皮膚 mRNA 特徵、血清 TARC/IL-22/IL-31）。長期延伸研究與停藥後追蹤設計（尤其 OX40 藥物）探測持久性，臨床前 HEE 合併治療研究則為療程設計提供機轉正當性。

### Key Results / 關鍵結果

English: Tsiogka et al. (2022) systematise the JAK-inhibitor RCT landscape: upadacitinib 30 mg reached EASI-75 in ~80% and beat dupilumab (Heads Up), abrocitinib and baricitinib met phase-3 endpoints, with a consistent rapid-itch-relief and a class safety signal (herpes, CPK, the boxed warning). Croft et al. (2024) and Oliveira et al. (2025, meta-analysis of five RCTs, 1,118 patients) show anti-OX40/OX40L agents deliver ~48–61% EASI reductions with significant SCORAD improvement and no excess adverse-event burden; Weidinger et al. (2025) demonstrate amlitelimab's responses persist to week 52 including 28 weeks off-drug — the durability signal. Meesters et al. (2025) translate mechanism into a combination rationale: tapinarof + tofacitinib fully restored barrier function in engineered AD epidermis, and the authors explicitly link IL-22's centrality to why JAK1 inhibitors outperform IL-4Rα-only dupilumab. Orfali & Aoki (2023) anchor nemolizumab's IL-31RA itch mechanism.

繁體中文翻譯：Tsiogka 等人（2022）系統化了 JAK 抑制劑的 RCT 版圖：upadacitinib 30 mg 達 EASI-75 約 80% 並勝過 dupilumab（Heads Up），abrocitinib 與 baricitinib 達到第三期終點，具一致的快速止癢與類別安全訊號（皰疹、CPK、黑框警語）。Croft 等人（2024）與 Oliveira 等人（2025，五項 RCT、1,118 病人的統合分析）顯示抗 OX40/OX40L 藥物帶來約 48–61% 的 EASI 下降、SCORAD 顯著改善，且無額外不良事件負擔；Weidinger 等人（2025）證明 amlitelimab 的反應持續至第 52 週，含停藥 28 週——即持久性訊號。Meesters 等人（2025）將機轉轉化為合併理據：tapinarof＋tofacitinib 在工程化 AD 表皮中完全恢復屏障功能，作者並明確將 IL-22 的核心地位，連結到「為何 JAK1 抑制劑優於僅作用 IL-4Rα 的 dupilumab」。Orfali 與 Aoki（2023）錨定 nemolizumab 的 IL-31RA 止癢機轉。

---

## Cross-Theme Analysis / 跨主題分析

### Methodological trends over time / 方法學的時間趨勢

English: A clear methodological arc runs across the 2002-2026 span of this collection. The earliest foundational work (Konishi et al. 2002) relied on single-gene transgenic mouse models to isolate one cytokine's causal contribution. The 2020-2022 midpoint is dominated by mechanistic narrative reviews and candidate-gene/RCT synthesis (Tsiogka, Das, Sroka-Tomaszewska, Martin, Berna). The 2023-2026 frontier is defined by three converging high-resolution technologies: multi-ancestry GWAS at million-scale with QTL colocalisation (Budu-Aggrey, Oliva), single-cell and spatial transcriptomics of both patients and engineered tissue (Meesters, and the Rojahn dataset several papers reuse), and Mendelian randomisation for causal inference (Zhao & Yiu). The field is visibly moving from "which cytokine correlates with AD" to "which variant, in which cell, causally alters which gene programme."

繁體中文翻譯：本合集橫跨 2002–2026，方法學有一條清晰弧線。最早的奠基工作（Konishi 等人 2002）倚賴單基因轉基因小鼠模型，以隔離單一細胞激素的因果貢獻。2020–2022 的中段由機轉性敘述回顧與候選基因／RCT 綜整主導（Tsiogka、Das、Sroka-Tomaszewska、Martin、Berna）。2023–2026 的前沿由三項匯聚的高解析技術定義：百萬級多族裔 GWAS 加 QTL 共定位（Budu-Aggrey、Oliva）、病人與工程化組織的單細胞與空間轉錄體學（Meesters，以及多篇論文重複使用的 Rojahn 資料集）、以及用於因果推論的孟德爾隨機化（Zhao 與 Yiu）。本領域明顯從「哪個細胞激素與 AD 相關」邁向「哪個變異、在哪個細胞、因果地改變哪個基因程式」。

### Converging vs diverging findings / 收斂與分歧的發現

English: The strongest convergence is the alarmin→ILC2/DC→OX40L/Th2→IL-4/IL-13→keratinocyte-barrier-suppression loop: every full-text review (Croft, Sadrolashrafi, Das, Sroka-Tomaszewska, Tsiogka) independently reconstructs it, and the genetics (Oliva, Budu-Aggrey) and functional (Meesters) papers converge on the same gene set. IL-22's promotion from bystander to driver is a second convergence, corroborated experimentally (Meesters), clinically (Laska, and OX40 trials showing IL-22 biomarker drops), and genetically (IL22/IL22RA2 loci). The clearest divergence is directional and concerns the whitespace zone: the IL-6R Mendelian-randomisation result (inhibition raises AD risk) diverges from the naïve expectation that IL-6R blockade should help, and the CYP24A1 compensatory-versus-pathogenic question splits the vitamin-D literature. OVOL1 is a divergence within genetics (MAP3K11 prioritised over it). Ethnicity/endotype-dependent Th17 weighting is a recurring axis of controlled disagreement.

繁體中文翻譯：最強的收斂是「警報素→ILC2/DC→OX40L/Th2→IL-4/IL-13→角質細胞屏障抑制」迴路：每一篇全文回顧（Croft、Sadrolashrafi、Das、Sroka-Tomaszewska、Tsiogka）都獨立重建之，遺傳學（Oliva、Budu-Aggrey）與功能學（Meesters）論文亦收斂於同一基因集。IL-22 從旁觀者升格為驅動者是第二個收斂，獲實驗（Meesters）、臨床（Laska，及 OX40 試驗顯示 IL-22 生物標記下降）與遺傳（IL22/IL22RA2 基因座）三方佐證。最清晰的分歧是方向性的，且關乎 whitespace 象限：IL-6R 孟德爾隨機化結果（抑制反增 AD 風險）與「IL-6R 阻斷應有幫助」的天真預期分歧，而 CYP24A1 的代償相對致病之問，使維生素 D 文獻分裂。OVOL1 是遺傳學內部的分歧（MAP3K11 被優先於它）。族裔／內型相依的 Th17 權重，是反覆出現的受控分歧軸。

### Theme interactions & bridge papers / 主題交互與橋接論文

English: Several papers are load-bearing bridges. Meesters et al. (2025) is the central bridge, connecting Theme 1 (JAK/Th2, via tofacitinib), Theme 2 (IL-22, emerging), Theme 4 (barrier/keratinocyte) and Theme 6 (combination therapy) in one experimental system. Tsiogka et al. (2022) bridges Theme 1 and Theme 6 (mechanism + JAK RCT landscape) and uniquely supplies the only OVOL1 cytokine-mechanism link into Theme 4. Oliva et al. (2025) bridges Theme 3 and Theme 5, tying IL6R/IL7R/INPP5D genetics to keratinocyte function. Budu-Aggrey et al. (2023) bridges Theme 5 to Themes 2/3 by placing TNFSF4, IL18RAP, IL7R and IL6R on the GWAS map, and Zhao & Yiu (2024) bridges Theme 5 (MR method) to Theme 3 (IL-6R causal claim). Croft/Sadrolashrafi bridge Theme 2 to Theme 6 via the OX40 trials. The alarmins (TSLP/IL-25/IL-33) are the connective tissue linking Themes 2, 3 and 4.

繁體中文翻譯：數篇論文是承重橋接。Meesters 等人（2025）是核心橋接，在單一實驗系統中連接主題一（JAK/Th2，經 tofacitinib）、主題二（IL-22，emerging）、主題四（屏障／角質細胞）與主題六（合併治療）。Tsiogka 等人（2022）橋接主題一與主題六（機轉＋JAK RCT 版圖），並獨家提供進入主題四的唯一 OVOL1 細胞激素機轉連結。Oliva 等人（2025）橋接主題三與主題五，將 IL6R/IL7R/INPP5D 遺傳綁到角質細胞功能。Budu-Aggrey 等人（2023）將 TNFSF4、IL18RAP、IL7R、IL6R 置於 GWAS 圖上，橋接主題五與主題二／三，Zhao 與 Yiu（2024）以 MR 方法橋接主題五與主題三（IL-6R 因果主張）。Croft／Sadrolashrafi 經 OX40 試驗橋接主題二與主題六。警報素（TSLP/IL-25/IL-33）是連接主題二、三、四的結締組織。

---

## Methodology Legend / 方法學圖例

English: The colour codes below are used in the companion `batch6_knowledge_graph.canvas` to classify each full-text paper by its dominant methodology.

繁體中文翻譯：以下顏色代碼用於配套的 `batch6_knowledge_graph.canvas`，依主流方法學分類每篇全文論文。

| Code 代碼 | Colour 顏色 | Methodology 方法學 | Full-text papers in this batch 本批全文論文 |
|---|---|---|---|
| 1 | red 紅 | Experimental / RCT 實驗或隨機對照試驗 | MeestersEtAl2025 (HEE experiments), WeidingerEtAl2025 (phase 2b RCT), KonishiEtAl2002 (transgenic mouse) |
| 2 | orange 橙 | Computational 計算 | —（本批無純計算論文；GWAS 歸類為 genetic） |
| 3 | yellow 黃 | Review 回顧 | TsiogkaEtAl2022, CroftEtAl2024, SadrolashrafiEtAl2024, DasEtAl2022, Sroka-TomaszewskaTrzeciak2021, MartinEtAl2020, Guttman-YasskyEtAl2023 |
| 4 | green 綠 | Observational / genetic 觀察或遺傳 | OlivaEtAl2025 (GWAS+QTL+functional), Budu-AggreyEtAl2023 (GWAS meta), BernaEtAl2020 (NGS cohort), GriecoEtAl2025 (RNA-seq), ZhaoYiu2024 (Mendelian randomisation) |
| 5 | cyan 青 | Engineering 工程 | —（本批無） |
| 6 | purple 紫 | Theoretical 理論 | —（本批無） |

> Note / 說明: MartinEtAl2020 is a systematic review of genetic studies; it is coloured as a review (3) by method, though its subject matter is genetics. GriecoEtAl2025 and BernaEtAl2020 are observational human studies coloured genetic/observational (4).

---

## Provenance & honesty note / 出處與誠實性說明

English: All 15 full-text files in `batch6_full_text/` were read in full for this synthesis; three (Guttman-YasskyEtAl2023, WeidingerEtAl2025, ZhaoYiu2024) are abstract-only and are weighted lower and flagged wherever cited. Additional mechanistic claims were drawn only from PMID-verified abstract/title text of other included papers in `batch6_shortlist.json`. Paper counts per theme are approximate primary-assignment groupings (themes are mechanistic axes and many papers contribute to more than one); the four target-zone tag totals across the 199 papers are red_sea 126, barrier 27, emerging 20, whitespace 19, none 17. The companion mechanism table (`batch6_mechanism_map.md`) carries 50 PMID-traceable rows and an explicit coverage-gap ledger for OVOL1, INPP5D, IL18R1 and CYP24A1.

繁體中文翻譯：本綜整完整精讀了 `batch6_full_text/` 中全部 15 個全文檔；其中三篇（Guttman-YasskyEtAl2023、WeidingerEtAl2025、ZhaoYiu2024）僅有摘要，權重較低並在引用處標註。額外機轉主張僅取自 `batch6_shortlist.json` 中其他納入論文經 PMID 核實的摘要／標題文字。各主題論文數為近似的主要歸屬分組（主題為機轉軸線，許多論文同時貢獻多個主題）；199 篇論文的四象限標籤總計為 red_sea 126、barrier 27、emerging 20、whitespace 19、none 17。配套機轉表（`batch6_mechanism_map.md`）含 50 列 PMID 可追溯資料，並對 OVOL1、INPP5D、IL18R1、CYP24A1 列出明確的覆蓋缺口帳。

---

Files / 檔案: `batch6_sota_review.md`, `batch6_mechanism_map.md`, `batch6_mechanism_map.json`, `batch6_knowledge_graph.canvas`
Next / 下一步: fuse Batch 5 (ranking) + Batch 6 (mechanism) into `knowledge_system/body/B_draft_AD_pathogenesis_pathway_v2.md`
