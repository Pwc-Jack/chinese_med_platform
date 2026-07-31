// ============================================================
// 由真實研究產出的 .md 檔烘焙出三份 docstage 樣板：
//   致病機轉  ← 20260714_ad-pathogenesis-batch/        → js/mock/pathogenesisDocs.js
//   作用機轉  ← 20260714_chinese_medicine_moa/         → js/mock/chineseMoaDocs.js
//   適應症    ← 20260729_qibaisan-indication-expansion/ → js/mock/indicationDocs.js
// 內容改了就重跑：node tools/build_research_docs.mjs
// ============================================================
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8').trim();

// ---- 致病機轉（AD pathogenesis）----
const AD = '20260714_ad-pathogenesis-batch';
const PATHOGENESIS = {
  plan: { id: 'plan', title: '研究計畫（PLAN）', md: read(`${AD}/PLAN.md`) },
  steps: [
    ['batch0', 'Batch 0：Config / PICO 與研究範疇', `${AD}/batch0_config.md`],
    ['batch1', 'Batch 1：Open Targets 靶點骨架', `${AD}/batch1_opentargets.md`],
    ['batch2', 'Batch 2：Pathway 庫（KEGG + Reactome）', `${AD}/batch2_pathways.md`],
    ['batch3', 'Batch 3：證據增補（STRING + GWAS + 文獻）', `${AD}/batch3_evidence.md`],
    ['batch4', 'Batch 4：競品層（ChEMBL + 專利）', `${AD}/batch4_competitive.md`],
    ['batch5', 'Batch 5：六維 Ranking + 知識圖譜', `${AD}/batch5_ranking.md`],
    ['batch6', 'Batch 6：Research Agent — PMID 可追溯機轉表', `${AD}/batch6_mechanism_map.md`],
  ].map(([key, title, rel], i) => ({ id: `step-patho-${i + 1}`, key, title, md: read(rel) })),
  summary: { id: 'summary', title: 'Paper Outline', md: read(`${AD}/paper_outline.md`) },
};

// ---- 作用機轉（中藥六味藥 MoA）----
const CM = '20260714_chinese_medicine_moa';
const CHINESE_MOA = {
  plan: { id: 'plan', title: '研究計畫（PLAN）', md: read(`${CM}/PLAN.md`) },
  steps: [
    ['batch0', 'Batch 0：Config / PICO（六味藥清單）', `${CM}/batch0_session_config.md`],
    ['batch1', 'Batch 1–3：文獻搜尋與篩選', `${CM}/batch3_screening_results.md`],
    ['batch2', 'Batch 4：參考文獻匯出（APA / BibTeX）', `${CM}/batch4_references_apa.md`],
    ['batch3', 'Batch 5–6：SOTA 主題式綜述', `${CM}/batch6_sota_review.md`],
    ['batch4', 'Batch 6：機轉表 + Layer-2 ChEMBL 交叉核對', `${CM}/batch6_mechanism_map.md`],
    ['batch5', 'Batch 6：Recall 驗證對照', `${CM}/batch6_recall_comparison.md`],
  ].map(([key, title, rel], i) => ({ id: `step-cmoa-${i + 1}`, key, title, md: read(rel) })),
  summary: { id: 'summary', title: 'Paper Outline', md: buildHerbOutlines() },
};

// ---- 適應症（七白散反向適應症探索：配方 → 化合物 → 靶點 → 反推適應症）----
// 只烘焙每一步的「產出」；step*_plan.md（各步的執行前規劃）、step0_session_config.json
// 與 data/（含 36 MB API cache）刻意不進樣板。
const QB = '20260729_qibaisan-indication-expansion';
const INDICATION = {
  plan: { id: 'plan', title: '研究計畫（PLAN）', md: read(`${QB}/PLAN.md`) },
  steps: [
    ['step0', 'Step 0：反向框架定型與判準凍結', `${QB}/step0_design_notes.md`],
    ['step1', 'Step 1：化合物池（七味藥 35 個化合物）', `${QB}/step1_compound_pool.md`],
    ['step2', 'Step 2：靶點譜（T1–T5 分級與雜訊攔截）', `${QB}/step2_target_space.md`],
    ['step3', 'Step 3：靶點 → 疾病反查（候選適應症生成）', `${QB}/step3_candidate_indications.md`],
    ['step4', 'Step 4：泛靶點過濾（存活判定）', `${QB}/step4_filtered_shortlist.md`],
    ['step5', 'Step 5：機轉背書 × 三元組歸因', `${QB}/step5_moa_disease_crosswalk.md`],
    ['step6', 'Step 6：適應症分級總表（核心交付物）', `${QB}/step6_indication_landscape.md`],
  ].map(([key, title, rel], i) => ({ id: `step-ind-${i + 1}`, key, title, md: read(rel) })),
  summary: { id: 'summary', title: 'Paper Outline', md: read(`${QB}/paper_outline.md`) },
};

// 把七味藥各自的 paper_outline_*.md「完整內容」收在同一份 Paper Outline 下，各成為一個子節（## 藥材）。
// 每篇內部的標題整體降一級（原 # → 併成 ## 藥材標題；原 ## → ###…）以正確巢狀，最深不超過 h6。
function buildHerbOutlines() {
  const herbs = [
    ['baizhu', '白朮'], ['baiji', '白芨'], ['bailian', '白蘞'],
    ['baifuling', '白茯苓'], ['baifuzi', '白附子'], ['xixin', '細辛'], ['baizhi', '白芷'],
  ];
  const parts = [
    '# Paper Outline — 六味藥 MoA 論文大綱',
    '',
    '> 本 session 未產出單一合併大綱；以下完整收錄七味藥各自的 Paper Outline（六味新跑 + 白芷 POC 基準），各列為本大項底下的子節。',
    '',
  ];
  for (const [slug, zh] of herbs) {
    parts.push(demoteHerbOutline(read(`${CM}/paper_outline_${slug}.md`), zh, slug));
    parts.push('');
  }
  return parts.join('\n').trim();
}

// 去 YAML frontmatter；首個標題 → 「## 藥材　標題」；其餘標題各降一級（clamp 到 h6）；略過 code fence 內的 #。
function demoteHerbOutline(raw, zh, slug) {
  const body = raw.replace(/^﻿?---\n[\s\S]*?\n---\n/, '');
  const out = [];
  let inFence = false;
  let seenH1 = false;
  for (const line of body.split('\n')) {
    if (/^\s*```/.test(line)) inFence = !inFence;
    const h = !inFence && line.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      if (!seenH1) {
        seenH1 = true;
        const title = h[2].replace(/^Paper Outline\s*[—\-–]\s*/, '').trim();
        out.push(`## ${zh}　${title}　\`(${slug})\``);
      } else {
        const hashes = Math.min(6, h[1].length + 1);
        out.push(`${'#'.repeat(hashes)} ${h[2]}`);
      }
    } else {
      out.push(line);
    }
  }
  return out.join('\n').trim();
}

function emit(rel, name, obj) {
  const banner = `// ============================================================
// AUTO-GENERATED — 由 tools/build_research_docs.mjs 從研究產出 .md 烘焙而成。
// 請勿手改；要更新內容請改來源 .md 後重跑：node tools/build_research_docs.mjs
// 每條 Pipeline 會深拷貝此模板作為自己可編輯的副本。
// ============================================================
`;
  const body = `export const ${name} = ${JSON.stringify(obj, null, 2)};\n`;
  writeFileSync(join(ROOT, rel), banner + body);
  // 往返驗證
  JSON.parse(JSON.stringify(obj));
  const steps = obj.steps.length;
  console.log(`✓ ${rel}  (plan + ${steps} steps + summary)`);
}

emit('js/mock/pathogenesisDocs.js', 'PATHOGENESIS_DOC_TEMPLATE', PATHOGENESIS);
emit('js/mock/chineseMoaDocs.js', 'CHINESE_MOA_DOC_TEMPLATE', CHINESE_MOA);
emit('js/mock/indicationDocs.js', 'INDICATION_DOC_TEMPLATE', INDICATION);
console.log('done.');
