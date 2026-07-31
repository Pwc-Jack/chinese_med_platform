// ============================================================
// Agent 執行終端的「思考軌跡」(CoT 風格，前端 mock)
// 型別：think(思考) / db(查資料庫) / tool(呼叫工具) / ok(結果) / warn(注意)
// 內容刻意寫成中英參雜、逐步推理，像真正的 chain-of-thought。
// 之後接真 LLM 時把串流換成 SSE/逐 token 即可，UI 不用動。
// ============================================================

const MOA = {
  plan: [
    { t: 'think', text: '先釐清任務邊界：使用者要的是「這個 exosome 對 target disease 可能的 MOA Top K」。本質上這是一個 target / pathway prioritization 問題，不是要我去跑 wet-lab，而是把「該先做哪個靶點」從主觀直覺變成可複現的量化排序。' },
    { t: 'think', text: '所以策略上要 data-driven，而不是只靠 literature。文獻有 recency / citation bias，資料庫才是 pathway 研究的主力；literature 我放到 Layer 3 當補漏就好。' },
    { t: 'think', text: '把流程拆成 6 層 ETL：L0 disease anchor → L1 pathway → L2 target → L3 evidence 增補 → L4 competitive / safety → L5 ranking。這樣每一維都能對回一個「可程式抓取」的來源，reproducible，別人重跑也拿得到一樣的數字。' },
    { t: 'tool', text: 'list_datasources()' },
    { t: 'ok', text: '可用來源：Open Targets (GraphQL v4)、KEGG、Reactome、STRING、GWAS Catalog、ChEMBL' },
    { t: 'think', text: 'scoring 一定要 multi-dimensional。single metric 很容易被誤導——例如只看 clinical 分數，broad-spectrum 老藥（steroid、antihistamine）會蹭分，看起來 disease-specific 其實根本不是。' },
    { t: 'think', text: '定六維：D1 causal relevance、D2 human evidence、D3 druggability、D4 network centrality、D5 safety（reverse-scored）、D6 competitiveness（reverse-scored）。' },
    { t: 'think', text: 'weight 不能等權。如果 equal-weight，D6（no AD drug = 1.0）會直接壓過 evidence，把一堆 weak-evidence 的冷門靶點推到榜首。要以 evidence (D1+D2) 當 backbone → D1 0.30 / D2 0.15 / D3 0.20 / D4 0.10 / D5 0.10 / D6 0.15。' },
    { t: 'think', text: '再加一個 sanity check：放一條明顯無關的 negative control pathway（Bile secretion）進去。如果它沒有墊底，代表我的 ranking 根本沒有 discriminative power，那整套方法就不能信。' },
    { t: 'ok', text: '研究計畫草擬完成：六層 ETL + 六維 scorecard + 對照組驗證。等使用者確認後開跑。' },
  ],
  steps: [
    [ // step1 Open Targets 骨架
      { t: 'think', text: '第一步要 anchor disease。ontology ID 很容易踩雷，先確認再拉整批，不然會白跑。' },
      { t: 'tool', text: 'opentargets.disease(efo="EFO_0000274")' },
      { t: 'warn', text: '回傳 disease: null 但 HTTP 200 —— 這是 silent failure。EFO_0000274 應該已經 obsolete。' },
      { t: 'think', text: '這種靜默失敗最危險：整批 associatedTargets 會回空，我卻可能以為「這疾病沒什麼關聯靶點」。先換 MONDO 再試一次。' },
      { t: 'tool', text: 'opentargets.disease(mondo="MONDO_0004980")' },
      { t: 'ok', text: 'resolved → atopic eczema；別名 MeSH D003876 / KEGG H01358。之後全批一律用 MONDO_0004980。' },
      { t: 'tool', text: 'opentargets.associatedTargets(disease="MONDO_0004980", size=all)' },
      { t: 'db', text: 'Open Targets ← associationByOverallScore + datatypeScores (genetic / literature / rna / clinical …)' },
      { t: 'ok', text: '取得 3,207 個 associated targets。' },
      { t: 'think', text: '先看 evidence type 分佈，理解手上是什麼樣的證據，再決定怎麼加權。' },
      { t: 'ok', text: 'literature 1805 / rna 940 / genetic_association 501（最硬）/ animal 405 / clinical 125（已有藥＝紅海訊號）/ genetic_literature 3' },
      { t: 'think', text: '依 overallScore 排 Top：FLG 0.815、IL13 0.728、NR3C1 0.610、IL4R 0.610、PDE4 家族、JAK1/2、TYK2、IL31RA…' },
      { t: 'warn', text: '但 NR3C1 (glucocorticoid receptor) 跟 HRH1 排太前面，直覺不對——這兩個是 steroid / antihistamine 老藥在蹭 clinical 分，不是 AD-specific。先 flag 起來，等 Batch 4 用 ChEMBL 限適應症過濾掉。' },
      { t: 'think', text: '另外注意到 FLG：genetic 0.925 是全庫最高，卻沒有藥。這很可能是 barrier axis 的 druggability gap，先記著，之後可能是最有價值的切入點。' },
      { t: 'ok', text: 'skeleton 完成：3,207 靶點 + 證據分數表，往下做 pathway 分層。' },
    ],
    [ // step2 通路分層
      { t: 'think', text: '要把 3,207 個 target 歸類到 pathway，做成「pathway → target」兩層結構。先問 KEGG 有沒有現成的 AD pathway。' },
      { t: 'tool', text: 'kegg.find(pathway, "atopic dermatitis")' },
      { t: 'warn', text: 'KEGG 沒有單一「atopic dermatitis」pathway；AD 在 KEGG 是 disease 條目 H01358，官方只掛 3 條 pathway（NOD-like / TLR / PI3K-Akt），太少。' },
      { t: 'think', text: '單靠官方三條會嚴重 underfit，我補上 13 條領域共識的 AD core pathway（Th1/Th2、JAK-STAT、cytokine-receptor、IL-17、Fc epsilon RI …）一起算。' },
      { t: 'tool', text: 'kegg.get(pathway) → gene lists；join 回 Open Targets 靶點' },
      { t: 'think', text: 'KEGG 對 barrier / filaggrin 這條軸 coverage 很差，這會漏掉 FLG 那群。改用 Reactome 補屏障軸。' },
      { t: 'db', text: 'Reactome ← Formation of the cornified envelope (R-HSA-6809371)、Keratinization (R-HSA-6805567)' },
      { t: 'think', text: 'pathway 怎麼排序？不能用「命中靶點數」——大 pathway 會系統性虛高。改用 Top-5 靶點 overallScore 之和，衡量「高證據靶點是否密集」。' },
      { t: 'tool', text: 'rank_pathways(metric="top5_overallscore_sum")' },
      { t: 'ok', text: 'JAK-STAT 3.10、Th1/Th2 3.10、Cytokine-receptor 2.98、Th17 2.95、PI3K-Akt 2.93…' },
      { t: 'ok', text: 'negative control「Bile secretion」= 0.50 墊底 ✓ → 排序具 discriminative power，方法自證通過。' },
      { t: 'think', text: '四大致病軸自然浮現：免疫/Th2、屏障、癢覺/神經、警報素。屏障軸經 Reactome 補齊後正式成為第四軸（KEGG 原本的盲點）。' },
    ],
    [ // step3 證據強化與三角驗證
      { t: 'think', text: 'overallScore 只是起點。要看一個靶點在 network 裡是不是 hub，這反映它是不是 disease network 的樞紐。' },
      { t: 'tool', text: 'string.network(targets, confidence>=0.7)' },
      { t: 'db', text: 'STRING ← degree centrality（連到幾個其他 AD 靶點）' },
      { t: 'ok', text: 'hub：IL2 (19)、IL13 (16)、IL7R (15)、IL2RA (15)、JAK1 (14)…' },
      { t: 'think', text: 'IL7R 這裡跳出來了：degree 15 很高，而且它 genetic_association 0.903 也很高——high genetics + high centrality，值得追。' },
      { t: 'tool', text: 'gwas.associations(disease=AD)' },
      { t: 'db', text: 'GWAS Catalog ← 2,201 associations / 947 mapped genes / 370 落在 AD 靶點內' },
      { t: 'ok', text: 'GWAS top：EMSY 43、OVOL1 31（皆 barrier）、IL18R1 26、IL1RL1 22（alarmin 軸）、FLG 20…' },
      { t: 'think', text: '現在做 cross-source triangulation：如果同一個靶點被 OT genetics、GWAS、STRING 三個獨立來源反覆點名，訊號就是穩健的，不是單一資料庫的雜訊。' },
      { t: 'ok', text: 'IL7R / IL6R / IL1RL1 三源交叉一致 → 🟢 whitespace 訊號穩健；IL13 / IL4R / JAK1 → 🔴 red ocean。' },
      { t: 'warn', text: '自我校正：舊版把 IL7R 的 0.903 當成 overallScore 是錯的——0.903 是它的 genetic_association 分，overallScore 其實 0.553。但結論不變：IL7R 是白地是建立在「高 D1 + 高 D4 + 零 AD 藥」，不是綜合分。' },
    ],
    [ // step4 競爭與安全
      { t: 'think', text: '要判斷紅海還是白地，得知道每個靶點現在有多少人在做、做到哪一期。查 ChEMBL 的 AD 適應症藥物。' },
      { t: 'tool', text: 'chembl.drugs(indication="atopic dermatitis")' },
      { t: 'db', text: 'ChEMBL ← max_phase / action_type / #drugs' },
      { t: 'ok', text: '拉到 199 個 AD/eczema 適應症藥物。IL13、IL4R、JAK1 都 ph4；TYK2、OX40L、ST2 在 ph2-3。' },
      { t: 'think', text: '回頭處理 step1 flag 的老藥問題：用「限 AD 適應症」重新過濾 NR3C1 / HRH1。' },
      { t: 'db', text: 'Open Targets ← safety flags（reverse-scored 進 D5）' },
      { t: 'warn', text: 'NR3C1 (42)、CHRM3 (40)、HRH1 (34) safety flag 最多，D5 正確把這些 broad-spectrum 老藥壓下去。cytokine/免疫軸普遍 0–少，相對抬高。' },
      { t: 'think', text: '把二維攤開：X 軸 = 證據強度（D1），Y 軸 = 差異化（D6）。這樣自然切成四個象限。' },
      { t: 'tool', text: 'zone_split(x="D1_causal", y="D6_competitive")' },
      { t: 'ok', text: '🔴 紅海：IL13/IL4R/JAK1/2/IL31RA/TYK2/PDE4；🟠 新興：OX40L/ST2/INPP5D/IL22；🟢 白地：IL7R/IL6R；⚪ 屏障：FLG/OVOL1/EMSY（機制硬、難成藥）。' },
    ],
    [ // step5 六維排序
      { t: 'think', text: '六維都齊了，做 normalize 到 0–1 再加權。提醒自己 D5/D6 是 reverse——safety flag 越多、越擁擠，分數要越低。' },
      { t: 'tool', text: 'build_ranking(weights={D1:.30,D2:.15,D3:.20,D4:.10,D5:.10,D6:.15})' },
      { t: 'ok', text: '綜合榜 Top：IL6R 0.709、IL2 0.709、FLG 0.684、IL13 0.673、IL7R 0.673、IL2RA 0.652…' },
      { t: 'think', text: '單一榜不夠用，不同決策要看不同榜。fast-follow 的人要「驗證度高」的；first-mover 的人要「證據高但競爭低」的白地。' },
      { t: 'tool', text: 'derive_boards(["composite","validation","whitespace"])' },
      { t: 'ok', text: '驗證度榜：IL13、IL2、IL22、IL6R、IL7R；白地榜：FLG、IL7R、IL2RA、IL2、IL6R、IL18R1。' },
      { t: 'warn', text: '限制要誠實講：OT literature 分偏保守 → D2 普遍偏低；GLB1、SLC7A10 是靠 D3 預設值撐分，需要人工修剪，不能照單全收。' },
      { t: 'think', text: '整體 sanity check 過了：紅海區帶跟現有上市藥（dupilumab / JAK / PDE4）完全對齊 → 反證管線能重現已知，可信。' },
    ],
    [ // step6 缺口分析
      { t: 'think', text: '最後回頭對照最初的問題，找可行動的缺口（gap），而不是只丟一張榜單。' },
      { t: 'ok', text: 'GAP_001 whitespace：IL7R —— 唯一同時 high genetics (D1 0.71) + high centrality (D4 0.79) + 零 AD 藥，三源交叉佐證。' },
      { t: 'think', text: '不過要留分寸：IL7R 只完成「識別」，single-cell 病灶定位跟 Mendelian randomization 還是 stub，所以措辭是「最值得驗證的白地假說」，不是「已驗證靶點」。' },
      { t: 'warn', text: 'GAP_003 barrier：FLG genetics 全庫第一卻無藥。它是 intracellular structural protein，傳統小分子/抗體打不到。真正的 gap 不是「找靶點」而是「找 modality」。' },
      { t: 'think', text: '而「找 modality」正好對接本平台的差異化資產——exosome 遞送。這條路避開 druggability gap，最推薦。' },
      { t: 'ok', text: '產出三條後續路線：A 驗證 IL7R（MR + 單細胞）／B 屏障軸 × 外泌體遞送（最推薦）／C 警報素軸 IL-33/ST2 或 IL-22 fast-follow。' },
    ],
  ],
};

// 致病機轉（AD pathogenesis batch，Batch 0–6）：中段沿用 AD landscape 的 OT/pathway/evidence/competitive/ranking，
// 前補 Batch 0 config、後補 Batch 6 research agent（PMID 可追溯機轉表）。
const PATHOGENESIS = {
  plan: [
    { t: 'think', text: '任務：AD 致病機轉的 pathway landscape。會議決議這版要「從 Batch 0 完整重跑」，不沿用舊 session 產出——所有 API 拉取與文獻篩選都重新執行，讓前端拿到的每一步都是這次真實產生、格式一致、可獨立驗證的資料。' },
    { t: 'think', text: '沿用的只有研究範疇定義本身（disease anchors、PICO、四象限標的、6 維評分方法論），但所有分數都用這次新拉的資料重算。' },
    { t: 'tool', text: 'list_datasources()' },
    { t: 'ok', text: '可用來源：Open Targets、KEGG、Reactome、STRING、GWAS Catalog、ChEMBL；文獻走 PubMed / Europe PMC。' },
    { t: 'think', text: '前端定版為 Batch 0–6 共 7 個檢查點：Batch 0 config → 1 OT 骨架 → 2 pathway → 3 evidence → 4 competitive → 5 六維 ranking → 6 research agent（search→screen→export→fulltext→sota→機轉表）。' },
    { t: 'think', text: 'Batch 6 是這版新增的重點：不只做 ranking，還要把每條機轉宣稱綁回真實 PMID，產出「cell × induced by × cytokine × disease × PMID」機轉表。' },
    { t: 'ok', text: '研究計畫草擬完成。等使用者確認後一次跑完 Batch 0–6。' },
  ],
  steps: [
    [ // Batch 0 config / PICO
      { t: 'think', text: 'Batch 0 先鎖定研究範疇，不拉資料。確認 disease anchor 與別名 ID，避免後面整批用到 obsolete ID 靜默失敗。' },
      { t: 'ok', text: 'anchors：Open Targets/MONDO = MONDO:0004980（EFO_0000274 已 obsolete）、KEGG H01358、MeSH D003876。' },
      { t: 'think', text: '四象限標的當研究範疇起點（非最終結果）：red_sea（IL13/IL4R/JAK…）、emerging（OX40L/ST2/INPP5D…）、whitespace（IL7R/IL6R/IL18R1…）、barrier（FLG/OVOL1）。' },
      { t: 'think', text: '六維權重定版：D1 因果 0.30 / D2 人類證據 0.15 / D3 可成藥 0.20 / D4 中心性 0.10 / D5 安全 0.10 / D6 競品 0.15。分數 Batch 5 用新資料重算。' },
      { t: 'ok', text: 'Batch 0 config 完成：PICO、anchors、四象限起點、6 維方法論鎖定。' },
    ],
    MOA.steps[0], // Batch 1 Open Targets 骨架
    MOA.steps[1], // Batch 2 pathway 分層
    MOA.steps[2], // Batch 3 證據增補
    MOA.steps[3], // Batch 4 競品/安全
    MOA.steps[4], // Batch 5 六維排序
    [ // Batch 6 research agent — PMID 可追溯機轉表
      { t: 'think', text: 'Batch 6 起 research agent：不做獨立 mechanism-mapper skill，直接串標準 pipeline search→screen→export→fulltext→sota，再整理成固定欄位機轉表。' },
      { t: 'tool', text: 'research.search(queries) → europepmc / pubmed' },
      { t: 'ok', text: '以 347 篇系統性搜尋論文池為篩選輸入（+近兩週新論文 24 篇）。' },
      { t: 'tool', text: 'research.screen() → 跨區塊校準稽核 + 去重' },
      { t: 'ok', text: '347+24 → 納入 199 篇 → 全文精讀 15 篇（80% 取得率）。' },
      { t: 'tool', text: 'research.fulltext() → 從 Results 逐句萃取機轉；research.sota() 主題式綜整' },
      { t: 'db', text: '產出機轉表：cell type | induced by | cytokine(s) | disease | PMID（50 列可追溯）' },
      { t: 'warn', text: '誠實缺口：OVOL1 / INPP5D / IL18R1 / CYP24A1 / IL7R 效應端 機轉證據仍薄弱；骨架與機轉尚未融合成單一圖結構。' },
      { t: 'ok', text: 'Batch 6 完成：50 列 PMID 可追溯機轉表 + 8 項 beyond-scope 發現 + 5 項誠實缺口。等待專業人士驗證後才可 promote。' },
    ],
  ],
};

// 作用機轉（中藥六味藥 MoA）：標準 /research 管線 search→screen→export→sota→機轉表→recall
const CHINESE_MOA = {
  plan: [
    { t: 'think', text: '任務：把 Task B 六味藥（白朮/白芨/白蘞/白茯苓/白附子/細辛）的 MoA 完成度拉平到白芷 POC 同等深度——完整 pipeline，而非只到摘要層。' },
    { t: 'think', text: '方法論關鍵：PICO 的 Intervention 一定要用「化合物名」而不是藥材名——用藥材名會搜到藥典綜述而非分子機制論文，這是 Task B 最容易翻車的點。' },
    { t: 'ok', text: '化合物對照：白朮=Atractylenolide III、白芨=coelonin/militarine、白蘞=gallic acid/Ampelopsis 萃取、白茯苓=Pachymic acid、白附子/細辛=待查。' },
    { t: 'warn', text: '白附子/細辛「純賦形劑」判定從未被查證，本次要重新查證；毒性但書（烏頭鹼/safrole/馬兜鈴酸類似物）必須與機制並陳。' },
    { t: 'think', text: '三層 MoA 驗證：第 1 層文獻（全跑）、第 2 層 ChEMBL 交叉核對（僅原 4 化合物）、第 3 層 docking（POC 不實作）。另加 recall 對照 Word §2 ground truth。' },
    { t: 'ok', text: '研究計畫草擬完成。等使用者確認後一次跑完 search→screen→export→sota→機轉表→recall。' },
  ],
  steps: [
    [ // Batch 0 config / PICO（六味藥清單）
      { t: 'think', text: 'Batch 0 鎖定六味藥清單、各自化合物與目標深度，套用共用 PICO 模板（keratinocyte/mast cell/murine AD model，2010–2026）。' },
      { t: 'tool', text: 'websearch("白附子 禹白附 关白附 anti-inflammatory") / ("細辛 atopic dermatitis")' },
      { t: 'ok', text: '重新查證：白附子/細辛皆有真實抗發炎機制文獻，細辛甚至有直接 AD 動物模型證據 →「純賦形劑」判定推翻。' },
      { t: 'ok', text: 'Batch 0 完成：六味藥 × 化合物 × 目標深度 × GT 來源鎖定。' },
    ],
    [ // Batch 1–3 文獻搜尋與篩選
      { t: 'think', text: '對六味藥各自以化合物名設計查詢（比照白芷 5 條 query 邏輯），跑 search → screen。' },
      { t: 'tool', text: 'research.search(compound-level queries) → europepmc / pubmed' },
      { t: 'db', text: '搜到 52 篇候選，逐篇看是否命中「分子標的 + 方向 + 下游路徑 + cytokine」。' },
      { t: 'tool', text: 'research.screen(include if Results-level mechanism)' },
      { t: 'ok', text: '38 篇機制論文納入，標記 18 篇高分待全文精讀。' },
    ],
    [ // Batch 4 參考文獻匯出
      { t: 'think', text: '把納入文獻匯出成可引用格式，供大綱與機轉表回溯。' },
      { t: 'tool', text: 'research.export(format=[apa, bibtex, citation_keys])' },
      { t: 'ok', text: '產出 references_apa.md / references.bib / citation_keys.md，每條機轉宣稱都能回指 PMID。' },
    ],
    [ // Batch 5–6 SOTA 主題式綜述
      { t: 'think', text: '把六味藥的機制證據做主題式綜整（非逐篇流水帳），找跨藥材收斂訊號。' },
      { t: 'tool', text: 'research.sota(themes)' },
      { t: 'ok', text: 'STAT 家族跨藥材收斂假說：由白芷起點，本次擴展到白朮、白蘞第 3 味（Ampelopsis 抑 STAT3 + gallic acid 上調 SOCS3）。' },
    ],
    [ // Batch 6 機轉表 + Layer-2 ChEMBL
      { t: 'think', text: '把 Results 逐句萃取的機制整理成固定欄位機轉表，並用 ChEMBL 對原 4 核心化合物做結構化活性交叉核對（Layer-2）。' },
      { t: 'db', text: '機轉表：compound | target | direction | pathway | cytokine | PMID' },
      { t: 'tool', text: 'chembl.activities(compound in [ATL III, coelonin, pachymic acid, gallic acid])' },
      { t: 'warn', text: '中藥天然物在 ChEMBL 覆蓋稀疏：4 化合物僅 2 條有效佐證。誠實回報為「資料庫覆蓋稀疏」而非「機制不成立」，不強行湊佐證。' },
      { t: 'ok', text: 'Batch 6 機轉表完成（含 Layer-2 誠實結論）。' },
    ],
    [ // Batch 6 recall 驗證對照
      { t: 'think', text: '對 Word §2 ground truth（8 條原子化 claim，僅涵蓋白朮/白芨/白蘞/白茯苓）做 recall 對照；白附子/細辛不在 GT 內，改質性立場評估。' },
      { t: 'tool', text: 'recall_compare(fulltext_mechanisms, ground_truth)' },
      { t: 'ok', text: '嚴格 recall 75% → 87.5%（1 條 ⚠️→✅、1 條 ⚠️→✅、1 條誠實下修 ✅→⚠️，淨 +1）。' },
      { t: 'warn', text: '白附子不建議列入 documented MoA（品種身分 + 促發炎方向 + 心臟毒性）；細辛有條件納入（唯一直接 AD 動物模型證據，但需毒性揭露，需藥師/毒理複核）。' },
      { t: 'ok', text: 'Recall 對照完成，六味藥完成度拉平。' },
    ],
  ],
};

// 適應症（七白散反向適應症探索）：方向是反的 —— 配方 → 化合物 → 靶點 → 反推能治什麼病。
// 反向流程沒有 ground truth 可比對，所以紀律全靠「事前把判準寫死，再看資料」。
const INDICATION = {
  plan: [
    { t: 'think', text: '先確認這次的方向是**反的**。母 session 是正向：疾病 → 找致病機轉 → 看藥材打不打得中。這次使用者拿到的是一個配方，問的是「這方到底還能治什麼、有多少潛能」——起點是七味藥的全化合物池，終點是候選適應症清單。技術名稱是 indication expansion / drug repositioning。' },
    { t: 'think', text: '所以鏈條倒過來跑：七味藥 → 化合物池 → 靶點譜 → 靶點-疾病反查 → 候選適應症 → 回頭跑正向 pathogenesis 背書。但**證據方向不能跟著倒**。' },
    { t: 'warn', text: '反向鏈有一個致命弱點：第 3 步「靶點 → 疾病」給的是 association 不是 causation。TNF-α、IL-6 這類泛發炎靶點幾乎關聯到所有發炎疾病，照單全收會得到一張「七白散能治 200 種病」的表——這是此類分析最典型的失敗模式：**看起來成果豐碩，實際毫無資訊量**。' },
    { t: 'think', text: '而且反向流程的失敗**看不出來**。正向有 GT 可比對，漏抓論文會反映在 recall 上；反向沒有基準說「這 200 個是錯的」，可能永遠不會發現。結論：唯一的紀律來自事前承諾（pre-commitment）——先寫死判準，再看資料。否則每個看起來有趣的適應症，都能事後找到理由留下來。' },
    { t: 'think', text: '把四道門檻現在就凍結進 config：① 效價 pchembl ≥ 5（E1/E2）② 方向經文獻查明（PMID）③ ≥2 味藥材有效價命中同一機制軸 ④ 驅動成分無毒性 / 光毒 / 禁藥旗標。刷除清單本身也是交付物，不做靜默截斷。' },
    { t: 'tool', text: 'list_datasources()' },
    { t: 'ok', text: '可用來源：PubChem、ChEMBL、UniProt、Ensembl、Open Targets (GraphQL)；文獻走 PubMed / Europe PMC。' },
    { t: 'think', text: '藥材涵蓋要全跑七味，包含母 session 明確排除的白附子與細辛。母 session 排除的理由是「Word 中僅作賦形劑」——但那是**配方決策**（原作者的用藥意圖），不是**化合物事實**。反向探索問的是化合物有什麼潛能，依原作者意圖預先排除等於在畫潛能空間之前先閹割它。' },
    { t: 'think', text: '內部效度檢查也要先想好：跑完若乾癬 / 異位性皮膚炎 / 痤瘡（母 session 的正向結果）**沒有自己浮上來**，代表方法失效。母 session 正好當這條 pipeline 的對照組。' },
    { t: 'ok', text: '研究計畫草擬完成：七步反向 pipeline + 四道門檻 + A/B/C/C−/D 分級 + 對照組自證。等使用者確認後開跑。' },
  ],
  steps: [
    [ // Step 0 反向框架定型與判準凍結
      { t: 'think', text: 'Step 0 在反向 pipeline 裡地位特殊。母 session 的 Step 0 很輕（定 PICO、生 query、記元資料）是合理的，因為正向的難點在後面。反向的難點恰恰在前面——所以 Step 0 必須承載 PLAN 沒明說的東西：可執行的**數值**判準。' },
      { t: 'think', text: '反向 PICO 的 Outcome 要換軸：母 session 全是 cytokine / pathway，但 cytokine 在反向流程裡是中間變數不是終點。這次 O = 候選適應症 + 理據等級。' },
      { t: 'warn', text: '而 P **不預設疾病**——這是與母 session 最根本的差異。一旦 P 寫死疾病，答案就被寫死了。配方的傳統用途（美白、皮膚發炎）一律套同一套門檻，無豁免、無「已知」標籤。' },
      { t: 'think', text: '泛靶點判準必須定義成數字，否則 Step 4 就是我看完結果再決定——那不叫過濾，叫合理化。同理 Query 的角色要降級：Step 1–3 是資料庫驅動，query 只在 Step 1 補漏（白附子/細辛）與 Step 5 背書用到；Step 5 的 query 無法預先寫死，只能定模板——假裝現在就能寫出來是自欺。' },
      { t: 'ok', text: 'Step 0 完成：反向 PICO、四道門檻數值化、泛靶點判準、資產分級 C1/C2/C3、風險登錄表全部凍結。' },
    ],
    [ // Step 1 化合物池
      { t: 'think', text: '逐味藥建化合物池。母 session 已建的 5 味核心化合物直接繼承不重跑，只做擴充；白附子、細辛要從零建立，靠文獻補。' },
      { t: 'tool', text: 'pubmed.esearch/esummary(七味藥 × 成分分析) → 414 篇文獻標題' },
      { t: 'tool', text: 'pubchem.name→CID → chembl.lookup(活性筆數)' },
      { t: 'ok', text: '35 個化合物 included，七味藥 7/7 全覆蓋。全部成功解析到 PubChem CID（零 no_cid），33 個有 ChEMBL ID。' },
      { t: 'warn', text: '3 筆標記 not_single_entity：是真實活性成分但非單一分子（萃取物 / 多醣），Step 2 的 ChEMBL 活性查詢處理不了，誠實標記而非硬塞。' },
      { t: 'warn', text: '2 筆物種混淆排除並明文記錄。另外 α/β-asarone 常被掛在細辛下，實際是石菖蒲成分——這類污染若不攔，後面整條靶點譜都會歪。' },
      { t: 'think', text: '先記著一件事：白茯苓 pachymic acid、白芨 coelonin / militarine 在 ChEMBL 幾乎沒有活性紀錄。這是資料庫盲區，不是「機制不成立」——之後分級時不能把資料庫覆蓋稀疏誤讀成證據不足。' },
      { t: 'ok', text: 'Step 1 完成，待 Checkpoint 1 人工確認化合物池覆蓋度。' },
    ],
    [ // Step 2 靶點譜
      { t: 'think', text: '逐化合物查 ChEMBL 實測活性。但先做一件事：把回傳的「靶點」逐一查 /target/{id} 取權威 target_type 再分類——ChEMBL 的 target 欄位混了太多不是治療性靶點的東西。' },
      { t: 'tool', text: 'chembl.activity(limit=1000) → 807 個不重複靶點 → chembl.target(id) 逐一取 target_type' },
      { t: 'db', text: 'T1 治療性靶點（人類）679 對 / 306 個不重複靶點 · T2 細胞株/表現型 909 · T5 非人類物種 212 · T4 非蛋白/未確認 97 · T3 ADMET/代謝 66' },
      { t: 'warn', text: '關鍵數字：1,284 / 1,963 = **65% 的「活性紀錄」被擋在 Step 3 之外**。若照原訂計畫把 ChEMBL 活性直接送進疾病反查，三分之二是雜訊——而且雜訊會在 Step 3 一對多展開成假適應症。' },
      { t: 'think', text: 'T2 那 909 筆是細胞毒性篩選，不是靶點；T3 的 CYP450 / ABCB1 是交互作用議題不是適應症。只有 T1 能送下一步。效價另分 E1–E4（pchembl 分級），實測與預測分欄不混寫。' },
      { t: 'ok', text: 'Step 2 完成：306 個人類 T1 靶點 + E1–E4 效價分級，往下做疾病反查。' },
    ],
    [ // Step 3 靶點 → 疾病反查
      { t: 'think', text: '把靶點映射到疾病。UniProt → Ensembl → Open Targets associatedDiseases，然後在疾病層級聚合。' },
      { t: 'tool', text: 'uniprot.rest → ensembl 映射（299/299 = 100%，零失敗）' },
      { t: 'tool', text: 'opentargets.associatedDiseases(299 targets)' },
      { t: 'db', text: 'Open Targets ← 3,089 個去重候選適應症；泛靶點雙軌判定 64/299 = 21%' },
      { t: 'ok', text: '✅ 內部效度檢查通過 3/3——三個對照適應症自己浮上來了：乾癬第 73 名、異位性皮膚炎第 149 名、痤瘡第 389 名（共 3,089）。方法沒有失效。' },
      { t: 'warn', text: '問題一：排序被「傘狀泛稱」霸佔。前十名有 neurodegenerative disease、hereditary disease、neoplasm、cancer、cardiovascular disorder——這些是疾病本體的上層節點，不是可操作的適應症。' },
      { t: 'warn', text: '問題二：癌症類佔 27%。多半來自天然物的弱細胞毒性活性，不是 disease-specific 訊號。' },
      { t: 'think', text: '本步刻意不做存活判定——產物含大量雜訊，這是**預期行為**。判定是 Step 4 的職責，而且規則已經在 Step 0 凍結了，現在不能改。' },
      { t: 'ok', text: 'Step 3 完成：3,089 候選 + 泛靶點旗標，交給 Step 4 過濾。' },
    ],
    [ // Step 4 泛靶點過濾
      { t: 'think', text: '這是全流程唯一「有動機作弊」的一步——看到結果再放寬規則，就能留下任何想留的候選。所以規則在 Step 0 就凍結，這裡只執行不調整。' },
      { t: 'tool', text: 'filter_shortlist(X1..X4)  # 規則於執行前定案' },
      { t: 'db', text: '漏斗：X2 無特異高分靶點 刷 2,531 → X1 傘狀泛稱（descendants > 100）刷 153 → X3 化合物端偏差（僅泛植物成分貢獻）刷 76 → X4 體細胞突變主導 刷 1' },
      { t: 'ok', text: '3,089 → 328 存活（存活率 10.6%）；P1 級 84、P2 級 244。刷除的 2,761 筆全部帶理由碼寫進 shortlist.json，不靜默截斷。' },
      { t: 'ok', text: '✅ 內部效度正式判定通過 3/3：乾癬 P1（PDE4A 0.64、AHR 0.63）、異位性皮膚炎 P1（PDE4A 0.60、AHR 0.52）、痤瘡 P2（MMP1 0.61）。' },
      { t: 'warn', text: '發現第三個結構性偏差：**靶點家族計數**。富集率榜首 paroxysmal tachycardia 6.38% 是 ADORA1/2A/3 三個家族成員撐的、altitude sickness 6.15% 是 CA1/2/4/12 四個、Lambert-Eaton 2.77% 是六個鉀通道——同一條生物學被算了好幾次。所以不能用富集率排序，要先折疊家族。' },
      { t: 'warn', text: '另一個要誠實講的：275 / 328 = 84% 的存活候選帶 safety_dominated 旗標（命中的化合物含 AA-I / Safrole / Methyleugenol / Higenamine）。這個比例高到不能當附註，必須進分級門檻。' },
      { t: 'warn', text: '還有：0.5 這道門檻把有 E1 效價的 asthma / ALOX5 與 CTCL 刷掉了。如實回報，並補一組「次級候選」把它們撈回來評估——不能因為門檻是自己訂的就假裝沒看到。' },
      { t: 'ok', text: 'Step 4 完成：328 存活 + 完整刷除清單。待 Checkpoint 2 人工確認過濾強度。' },
    ],
    [ // Step 5 機轉背書 × 三元組歸因
      { t: 'think', text: '要對存活候選跑正向 pathogenesis 背書，但先查一件事：Step 4 說某些疾病「7 味藥、23 個化合物命中」——這個數字站得住腳嗎？' },
      { t: 'tool', text: 'build_crosswalk(unit="(compound, target, disease) triple")' },
      { t: 'warn', text: '站不住腳。Step 3 聚合時把「命中該疾病任一靶點的所有化合物」union 起來，所以池中任一化合物碰到任一靶點，整池都進清單。type 2 diabetes 的「7 味藥 23 化合物」真實歸因只有 **DPP4 一個靶點、Gallic acid 一個化合物**；asthma 的「5 味藥 16 化合物」真實只有 ALOX5(Quercetin) + PDE4A(Xanthotoxin)。' },
      { t: 'think', text: '這直接否證了我自己 config 裡的 S2/S3（多化合物 / 跨藥材協同）判定——幾乎所有候選都「跨藥材」是**結構保證**的，不是發現。歸因單位必須從疾病改成三元組。' },
      { t: 'db', text: '1,449 個（化合物 × 靶點 × 疾病）三元組取代 328 個疾病層級聚合；其中只有 288 個（20%）有 E1/E2 效價，其餘 80% 是「知道有測、不知多強」。' },
      { t: 'think', text: '再把 328 個疾病名聚類成 97 條**機制軸**。因為「13 個疾病名」常常不是 13 個預測，而是 1 條機制的 13 種臨床表現——用疾病名列舉會系統性虛報潛能。' },
      { t: 'tool', text: 'resolve_direction(axes) → pubmed 逐軸查抑制/活化' },
      { t: 'ok', text: '97 條軸只有 4 條方向查明：ALOX5（抑制）、F2/F10（抗凝）、ACHE（抑制）、CA（抑制）。' },
      { t: 'warn', text: 'MAPT（tau）軸須反轉為 TOXICITY_NOT_INDICATION：最高效價 7.15 來自 Safrole（IARC 列管致癌物），且方向文獻檢索 **0 篇**。這不是「可治 tau 蛋白病」，是毒性關聯。DRD 軸同理降級——由 Higenamine（WADA 禁藥）驅動。' },
      { t: 'warn', text: 'TSHR 要特別小心：活化與抑制對應**相反的疾病**（Graves 症 vs 甲低）。方向不明就無法判定，不能兩邊都算上。' },
      { t: 'ok', text: 'Step 5 完成：97 條機制軸 + 方向判定 + 零靶點化合物的文獻救回（白茯苓 pachymic acid 抑 LTB4 只能靠文獻建立）。' },
    ],
    [ // Step 6 分級總表
      { t: 'think', text: '最後一步的風險不是分析錯誤，是**修辭**——很容易把 22 條有效價的軸寫成「發現 22 個新適應症」。所以先把分級門檻與必寫的限制章節鎖死，再填內容。' },
      { t: 'tool', text: 'grade(axes, gates=[potency, direction, cross_herb, safety])' },
      { t: 'ok', text: '97 條機制軸中 22 條有效價證據 → A 級 1 條、B 級 3 條、C 級 5 條、C− 級 1 條、D 級 12 條。' },
      { t: 'ok', text: '🎯 A 級唯一：類花生酸（5-LOX）軸 → 氣喘、類風濕性關節炎、潰瘍性結腸炎。三味藥從不同化合物獨立收斂到同一條脂質介質軸、方向一致（抑制）：白蘞 Quercetin → ALOX5（E1 6.10）、白茯苓 Pachymic acid → 抑 LTB4、白朮 Atractylenolide → ALOX5。' },
      { t: 'think', text: '但誠實限制要並陳：Quercetin 是泛植物成分，其「為白蘞主成分」的成分學證據只有 2 篇；zileuton 已上市治氣喘。所以新意在於「此配方含三味收斂到同一軸的藥材」，不是 ALOX5 本身。' },
      { t: 'ok', text: '🎯 B 級痛風 / 高尿酸（XDH，Quercetin 5.58，抑制 168 篇）是本次最被低估的一條：資料庫路徑與文獻路徑**雙重命中**，且是白蘞成分學支持最強的方向，目前完全未被開發，與傳統「白蘞清熱解毒」也不衝突。' },
      { t: 'warn', text: '🔴 皮膚適應症出現反推薦訊號。乾癬 / 異位性皮膚炎只到 C 級（方向未查明、跨藥材未過），痤瘡是 D 級（零效價）。實質理由是**風險與適應症同源於同一個成分**：唯一有效價的支柱是 Xanthotoxin＝methoxsalen，一個光敏劑；唯一無旗標的 Resveratrol → AHR 沒有效價數據。' },
      { t: 'warn', text: '而且劑型救不了——不像凝血軸可用「外用達不到系統濃度」降低關注，光毒性恰恰是外用加曝曬才觸發。D 級的皮膚癌反轉與 C 級乾癬/AD 的支柱是同一個成分。' },
      { t: 'warn', text: '歸因信心也要講：撐起 59% 結論的那個歸因（白蘞以 Quercetin / Resveratrol 為主成分）只建立在 2 篇文獻上。第一順位的後續行動因此不是做濕實驗，是先驗證白蘞成分學。' },
      { t: 'ok', text: 'Step 6 完成：分級總表 + 證據歸因 + 七個結構性限制 + 獨立安全性章節（細辛 4/7 成分帶旗標、白芷光毒性、CYP450 廣泛抑制）。候選清單已可供人工擇一。' },
    ],
  ],
};

export const TRACES = {
  moa: CHINESE_MOA, // 作用機轉：中藥六味藥 MoA
  pathogenesis: PATHOGENESIS, // 致病機轉：AD pathogenesis batch
  indication: INDICATION, // 適應症：七白散反向適應症探索（Step 0–6）
  hypothesis: [
    { t: 'think', text: '這一步要把兩條上游 pipeline 的結果合起來：致病機轉（AD pathogenesis 的靶點/通路/機轉圖）× 作用機轉（六味藥化合物 MoA）。兩邊都是 AD 情境，所以假說一律圍繞 AD。' },
    { t: 'tool', text: 'cross_join(pathogenesis.targets ⨯ moa.compounds)' },
    { t: 'db', text: '致病機轉 ← 六維 ranking + Batch 6 PMID 機轉圖（cell×cytokine）；作用機轉 ← 機轉表 + Layer-2 ChEMBL' },
    { t: 'think', text: '配對邏輯：找「作用機轉的化合物剛好打在致病機轉點名的節點」上——最漂亮的收斂是 STAT 軸（STAT3/STAT6）與 TSLP/IL-33 警報素，兩個 session 各自獨立指到同一批節點。' },
    { t: 'ok', text: '收斂命中：白朮 ATL III→STAT6/TSLP–肥大細胞、白芷 phellopterin→STAT3–TSLP/IL-33、白蘞→STAT3+SOCS3、白芨 coelonin→NF-κB/PTEN-AKT。' },
    { t: 'warn', text: '誠實標註缺口與否定：IL7R 白地無對應天然物；FLG 屏障需 modality；白附子機制方向不利＋毒性不建議；IL18R1/OVOL1/CYP24A1 機轉層證據薄弱。' },
    { t: 'think', text: '這一層只做 breadth（廣度）與配對，不做深度判定——把驗證留給後面的 Wet Lab。' },
    { t: 'ok', text: '產生 AD 初步假設，依綜合分數（證據×機制契合×可檢驗性）排序。' },
  ],
  wetlab: [
    { t: 'think', text: '讀進使用者上傳的 wet-lab 結果，先確認資料完整性（有沒有缺對照組、n 夠不夠）。' },
    { t: 'tool', text: 'parse_results(uploads)' },
    { t: 'think', text: '把 in-silico 預測跟實測命中率對起來看：哪些 in-silico 說會、實驗也 confirm；哪些 in-silico 高分但實驗 miss（false positive，要往下修）。' },
    { t: 'tool', text: 'reconcile(in_silico_score, wet_hit_rate)' },
    { t: 'think', text: '以實測為主、in-silico 為輔重新加權，保留最有 translational potential 的。' },
    { t: 'ok', text: '再次篩選假設，保留最具轉譯潛力者。' },
  ],
  rwd: [
    { t: 'think', text: '要把假設推到臨床提案，得看真實世界資料 —— 這個路徑對應的病人族群長什麼樣、現在都用什麼藥、outcome 如何。' },
    { t: 'db', text: 'RWD ← 病患族群 / 用藥史 / 檢驗 / outcome（去識別化）' },
    { t: 'think', text: '用 Digital Twins 為每條路徑假設建 in-silico cohort，模擬「哪種 endpoint、在哪個 subpopulation 最可能看到 effect」。' },
    { t: 'tool', text: 'digital_twins.simulate(cohort, endpoint_candidates)' },
    { t: 'think', text: '挑「effect size 大 + 可招募 + endpoint 可量測」三者平衡的假設，避免設計出漂亮但招不到人的試驗。' },
    { t: 'ok', text: '產出臨床試驗提案：路徑假設 × 對應藥物 × 有效受試族群 × 主要 endpoint。' },
  ],
  clinical: [
    { t: 'think', text: '讀進臨床試驗結果，先跑 PK/PD —— 濃度-時間曲線、Tmax、t½、AUC，看暴露量合不合理。' },
    { t: 'tool', text: 'analyze_pkpd(clinical_data)' },
    { t: 'db', text: '計算 biodistribution / PKPD 參數' },
    { t: 'think', text: '再看 efficacy：主要 endpoint 有沒有達標、劑量-效應關係、有沒有 plateau effect（決定 RP2D）。' },
    { t: 'think', text: 'safety / immunogenicity 一起看：SAE、ADA 陽轉率與中和活性、cytokine release——exosome 產品尤其要盯免疫原性。' },
    { t: 'ok', text: '產出臨床報告：biodistribution + PKPD、藥效/效力、安全性與免疫原性評估。' },
  ],
};

// key：docstage 用 storeKey（indication/pathogenesis/moa）；filter/analysis 用 stageKey
// kind：'plan' | 'step'(+i) | 'run'
export function traceFor(key, kind, i = 0) {
  if (kind === 'plan') return (TRACES[key] || MOA).plan;
  if (kind === 'step') return ((TRACES[key] || MOA).steps[i]) || [];
  return TRACES[key] || [];
}
