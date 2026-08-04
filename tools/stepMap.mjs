// ============================================================
// 研究 session 的「檔案 → 步驟」歸位表
//
// 為什麼要有這張表：來源 session 裡有 159 個檔，其中只有 44 個帶
// batchN_ / stepN_ 前綴可以自動歸位；其餘 115 個（data/、scripts/、
// full_text/、paper_outline_*）得靠判讀。與其寫啟發式去猜，不如把判斷
// 寫死在這裡並附上理由 —— 猜錯一個，demo 現場就會講錯話。
//
// 致病機轉那份的 batch 標題與 note 直接取自 session 自帶的
// batch_manifest.json（權威來源），不是我編的。另外兩份沒有 manifest，
// 標題依 PLAN.md 裡宣告的管線階段命名。
//
// 路徑一律相對於 PharmAI_KB/<docsBase>/。專案根目錄下雖然也有一份 2026* 的副本
// （build_research_docs.mjs 以前讀那份），但兩邊已經漂掉了 —— 致病機轉的
// PLAN_withReasonsAndReference.md 只存在於 PharmAI_KB。既然 docs/source/ 是從
// PharmAI_KB 收的，烘焙也讀同一份，才不會出現「清單上有、服務端沒有」。
//
// 欄位：
//   md     步驟的主文件；沒有就是 null（那正是原本被合併掉的那些步驟）
//   note   沒有 md 時卡片上要顯示的一句話說明
//   files  明確列出的附加檔
//   dirs   整個資料夾收進來（全文論文那種一次 16–18 篇的）
// ============================================================

export const KB_ROOT = 'PharmAI_KB';

export const SESSIONS = {
  // ────────────────────────────────────────────────────────
  // 致病機轉 —— 標題與 note 取自 batch_manifest.json
  // ────────────────────────────────────────────────────────
  pathogenesis: {
    dir: '20260714_ad-pathogenesis-batch',
    idPrefix: 'step-patho',
    docsBase: 'Research/20260709_chinese_medicine_demo/20260714_ad-pathogenesis-batch',
    plan: {
      md: 'PLAN.md',
      // 給合作方審閱用的加長版計畫書（含每步的理由與公式），只存在於 PharmAI_KB
      files: ['batch_manifest.json', 'PLAN_withReasonsAndReference.md'],
    },
    summary: {
      md: 'paper_outline.md',
      // manifest 的 final_deliverable 指向這份，屬於總結不屬於任何單一 batch
      files: ['knowledge_system/body/B_draft_AD_pathogenesis_pathway_v2.md'],
    },
    steps: [
      {
        key: 'batch0', title: 'Batch 0：Config / PICO 與研究範疇', md: 'batch0_config.md',
        files: ['batch0_config.json'],
      },
      {
        key: 'batch1', title: 'Batch 1：Open Targets 靶點骨架', md: 'batch1_opentargets.md',
        files: [
          'batch1_opentargets.json',
          'scripts/fetch_opentargets.py',        // 產生本批的腳本
          'data/opentargets_targets.json',       // 精簡版靶點表
          'data/opentargets_targets_full.json',  // 完整 API 回應（1.5 MB）
        ],
      },
      {
        key: 'batch2', title: 'Batch 2：Pathway 庫（KEGG + Reactome）', md: 'batch2_pathways.md',
        files: [
          'batch2_pathways.json',
          'scripts/fetch_pathways.py',
          'data/kegg_pathways.json',
          'data/reactome_pathways.json',
          'data/target_to_pathway.json',         // 靶點↔通路對照，本批的中間產物
        ],
      },
      {
        key: 'batch3', title: 'Batch 3：證據增補（STRING + GWAS + 文獻）', md: 'batch3_evidence.md',
        files: ['batch3_evidence.json', 'scripts/fetch_evidence.py', 'data/evidence_batch3.json'],
      },
      {
        key: 'batch4', title: 'Batch 4：競品層（ChEMBL + 專利 + MoA 方向）', md: 'batch4_competitive.md',
        files: [
          'batch4_competitive.json',
          'scripts/fetch_competitive.py',
          'scripts/fetch_moa_direction.py',
          'data/competitive_batch4.json',
          'data/moa_direction.json',
        ],
      },
      {
        key: 'batch5', title: 'Batch 5：六維 Ranking + 知識圖譜', md: 'batch5_ranking.md',
        files: [
          'batch5_ranking.json',
          'batch5_knowledge_graph.canvas',
          'scripts/build_ranking.py',
          'scripts/build_pathway_network.py',
          'scripts/build_canvas.py',
          'data/ranking_scored.json',
          'data/network_centrality.json',
          'data/pathway_network_cytoscape.json',   // 前端互動網路圖的資料來源
          'data/pathway_network_viz.json',
        ],
      },
      // ── batch6 原本整包只顯示 mechanism_map.md，這裡依它實際的六個階段拆開 ──
      {
        key: 'batch6a', title: 'Batch 6-1：檢索式設計', md: 'batch6_search_queries.md',
        files: [],
      },
      {
        key: 'batch6b', title: 'Batch 6-2：原始文獻池', md: null,
        note: 'Research Agent 依檢索式抓回的原始文獻池，未經篩選。此步驟沒有 md 報告，產出即為下列原始資料。',
        files: ['batch6_raw_papers.json'],
      },
      {
        key: 'batch6c', title: 'Batch 6-3：篩選與校準', md: 'batch6_screening_results.md',
        files: [
          'batch6_shortlist.json',
          'data/_included.json', 'data/_excluded.json', 'data/_borderline.json',
          'data/screening_merged_raw.json',
          'data/screening_calibrated_final.json',
          'data/screening_calibration_report.md',
          'data/screening_chunks/chunk_1.json', 'data/screening_chunks/chunk_2.json',
          'data/screening_chunks/chunk_3.json', 'data/screening_chunks/chunk_4.json',
          'data/screening_chunks/chunk_5.json', 'data/screening_chunks/chunk_6.json',
          'data/supplementary_scored.json',
          'data/supplementary_whitespace_papers.json',
        ],
      },
      {
        key: 'batch6d', title: 'Batch 6-4：參考文獻匯出（APA / BibTeX）', md: 'batch6_references_apa.md',
        files: ['batch6_citation_keys.md', 'batch6_references.bib', 'data/_papers_with_keys.json'],
      },
      {
        key: 'batch6e', title: 'Batch 6-5：全文取得（16 篇）', md: null,
        note: '對高分文獻取全文（PDF fallback，避免摘要層蓋掉 Results 細節）。每篇全文如下，_access_log.md 記錄取得方式。',
        files: ['data/fulltext_priority_list.json'],
        dirs: ['batch6_full_text'],
      },
      {
        key: 'batch6f', title: 'Batch 6-6：SOTA 綜述', md: 'batch6_sota_review.md',
        files: [],
      },
      {
        key: 'batch6g', title: 'Batch 6-7：PMID 可追溯機轉表', md: 'batch6_mechanism_map.md',
        files: ['batch6_mechanism_map.json', 'batch6_knowledge_graph.canvas'],
      },
    ],
  },

  // ────────────────────────────────────────────────────────
  // 作用機轉 —— PLAN.md 宣告：batch0–batch6 為
  // search → screen → export → fulltext → sota → recall 標準管線
  // 原本 batch1／batch2／batch5 因為沒有 md 而整個消失，這裡補回來
  // ────────────────────────────────────────────────────────
  moa: {
    dir: '20260714_chinese_medicine_moa',
    idPrefix: 'step-cmoa',
    docsBase: 'Research/20260709_chinese_medicine_demo/20260714_chinese_medicine_moa',
    plan: { md: 'PLAN.md', files: [] },
    summary: {
      md: null,                                  // 由 buildHerbOutlines() 合成
      // 七味藥各自的大綱＝PLAN 裡說的 batch7_per_herb_outlines
      files: [
        'paper_outline_baizhu.md', 'paper_outline_baiji.md', 'paper_outline_bailian.md',
        'paper_outline_baifuling.md', 'paper_outline_baifuzi.md', 'paper_outline_xixin.md',
        'paper_outline_baizhi.md',
        'FINAL_taskB_v2_report.md',              // 本 session 的總結報告
      ],
    },
    steps: [
      {
        key: 'batch0', title: 'Batch 0：Config / PICO（六味藥清單）', md: 'batch0_session_config.md',
        files: ['batch0_session_config.json'],
      },
      {
        key: 'batch1', title: 'Batch 1：文獻搜尋（逐藥材 × 化合物）', md: null,
        note: '對六味藥各自的代表化合物跑 PubMed 檢索。此步驟沒有 md 報告，產出是三份依藥材分組的原始檢索結果。',
        files: [
          'data_lit_baizhu_baiji.json',
          'data_lit_bailian_baifuling.json',
          'data_lit_baifuzi_xixin.json',
        ],
      },
      {
        key: 'batch2', title: 'Batch 2：原始文獻池彙整', md: null,
        note: '把三份檢索結果合併去重成單一文獻池，作為下一步篩選的輸入。此步驟沒有 md 報告。',
        files: ['batch2_raw_papers.json'],
      },
      {
        key: 'batch3', title: 'Batch 3：文獻篩選', md: 'batch3_screening_results.md',
        files: ['batch3_shortlist.json'],
      },
      {
        key: 'batch4', title: 'Batch 4：參考文獻匯出（APA / BibTeX）', md: 'batch4_references_apa.md',
        files: ['batch4_citation_keys.md', 'batch4_references.bib', 'data/_papers_with_keys.json'],
      },
      {
        key: 'batch5', title: 'Batch 5：全文取得（18 篇）', md: null,
        note: 'PLAN.md 明載「18 篇全文皆存檔於 batch5_full_text/ 可回查」——高分文獻走 PDF fallback 取真全文，避免 WebFetch 摘要化蓋掉 Results 細節。',
        files: ['data/fulltext_priority_list.json'],
        dirs: ['batch5_full_text'],
      },
      {
        key: 'batch6a', title: 'Batch 6-1：SOTA 主題式綜述', md: 'batch6_sota_review.md',
        files: [],
      },
      {
        key: 'batch6b', title: 'Batch 6-2：機轉表 + Layer-2 ChEMBL 交叉核對',
        md: 'batch6_mechanism_map.md',
        files: [
          'batch6_mechanism_map.json',
          'batch6_knowledge_graph.canvas',
          'data/_mechanism_excluded.json',        // Layer-2 核對時被排除的項目
        ],
      },
      {
        key: 'batch6c', title: 'Batch 6-3：Recall 驗證對照', md: 'batch6_recall_comparison.md',
        files: ['data/_safety_papers.json'],
      },
    ],
  },

  // ────────────────────────────────────────────────────────
  // 適應症 —— 每個 step 都有 md，缺的是 step*_plan.md（各步的執行前規劃）
  // 與 data/、scripts/。原本刻意排除，現在依「全部都收」補上。
  // data/ 的歸位有 md 佐證：step1 引用 compounds.json 與 lit_raw.json、
  // step5 引用 crosswalk.json。
  // ────────────────────────────────────────────────────────
  indication: {
    dir: '20260729_qibaisan-indication-expansion',
    idPrefix: 'step-ind',
    docsBase: 'Research/20260709_chinese_medicine_demo/20260729_qibaisan-indication-expansion',
    plan: { md: 'PLAN.md', files: [] },
    summary: { md: 'paper_outline.md', files: [] },
    steps: [
      {
        key: 'step0', title: 'Step 0：反向框架定型與判準凍結', md: 'step0_design_notes.md',
        files: ['step0_session_config.json'],
      },
      {
        key: 'step1', title: 'Step 1：化合物池（七味藥 35 個化合物）', md: 'step1_compound_pool.md',
        files: [
          'step1_plan.md',
          'scripts/resolve_compounds.py',
          'scripts/fetch_compound_lit.py',
          'data/compounds.json',                  // step1 的 md 直接引用
          'data/lit_raw.json',                    // 同上
        ],
      },
      {
        key: 'step2', title: 'Step 2：靶點譜（T1–T5 分級與雜訊攔截）', md: 'step2_target_space.md',
        files: [
          'step2_plan.md',
          'scripts/fetch_targets.py',
          'data/targets.json',
          'data/_target_cache.json',
          'data/_ensembl_cache.json',             // 基因 ID 解析快取，屬於靶點解析階段
        ],
      },
      {
        key: 'step3', title: 'Step 3：靶點 → 疾病反查（候選適應症生成）',
        md: 'step3_candidate_indications.md',
        files: [
          'step3_plan.md',
          'scripts/fetch_indications.py',
          'data/indications.json',
          'data/_disease_cache.json',
          'data/_ot_cache.json',                  // Open Targets 原始快取（34.8 MB）
        ],
      },
      {
        key: 'step4', title: 'Step 4：泛靶點過濾（存活判定）', md: 'step4_filtered_shortlist.md',
        files: ['step4_plan.md', 'scripts/filter_shortlist.py', 'data/shortlist.json'],
      },
      {
        key: 'step5', title: 'Step 5：機轉背書 × 三元組歸因', md: 'step5_moa_disease_crosswalk.md',
        files: [
          'step5_plan.md',
          'scripts/build_crosswalk.py',
          'data/crosswalk.json',                  // step5 的 md 直接引用
        ],
      },
      {
        key: 'step6', title: 'Step 6：適應症分級總表（核心交付物）',
        md: 'step6_indication_landscape.md',
        files: ['step6_plan.md'],
      },
    ],
  },
};
