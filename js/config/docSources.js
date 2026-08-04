// ============================================================
// 研究文件的來源 session 資料夾
//
// 各文件模板的 markdown 是從真實研究 session 烘焙來的，內文的相對連結
// （step1_plan.md、../REPORT_layer3_docking.md、data/targets.json…）
// 一律以此表的 base 為基準解析。路徑相對於 PharmAI_KB/。
//
// 放這裡而不是放 mock 檔：indicationDocs.js / pathogenesisDocs.js /
// chineseMoaDocs.js 都是 AUTO-GENERATED，要它們 export base 就得動烘焙管線；
// 而 base 屬於部署設定，不屬於文件內容。
// ============================================================

// 收集來源（被 .gitignore 排除，只有重跑 tools/collect_docs.mjs 時需要）
export const KB_SOURCE_ROOT = 'PharmAI_KB';

// 服務目錄（進版控；連結最終指向這裡）
export const DOCS_SERVE_ROOT = 'docs/source';

const DEMO = 'Research/20260709_chinese_medicine_demo';

// null = 該模板為手寫、內文零檔案引用，解析直接放行
export const DOC_SOURCE_BASE = {
  moa:            `${DEMO}/20260714_chinese_medicine_moa`,
  indication:     `${DEMO}/20260729_qibaisan-indication-expansion`,
  pathogenesis:   `${DEMO}/20260714_ad-pathogenesis-batch`,
  compound:       null,
  wetlabProposal: null,
  rwd:            null,
  clinical:       null,
};
