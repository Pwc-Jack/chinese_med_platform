// ============================================================
// 由真實研究 session 烘焙出三份 docstage 樣板與一份檔案清單：
//   致病機轉  ← 20260714_ad-pathogenesis-batch/        → js/mock/pathogenesisDocs.js
//   作用機轉  ← 20260714_chinese_medicine_moa/         → js/mock/chineseMoaDocs.js
//   適應症    ← 20260729_qibaisan-indication-expansion/ → js/mock/indicationDocs.js
//   每個步驟的產出檔清單（只有 metadata）              → js/mock/stepFiles.js
//
// 步驟怎麼切、哪個檔屬於哪一步，全部由 tools/stepMap.mjs 決定。
//
// 檔案「內容」刻意不進 JS：三個 session 合計 50.8 MB，而 js/mock/ 是靜態
// import、開頁就全部載入。內容走 docs/source/ 靜態服務，展開時才 fetch
// （見 js/components/stepFiles.js）。這裡只烘焙路徑、大小、行數這些 metadata。
//
// 內容改了就重跑：node tools/build_research_docs.mjs
// ============================================================
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative } from 'node:path';
import { SESSIONS, KB_ROOT } from './stepMap.mjs';
import { DOCS_SERVE_ROOT } from '../js/config/docSources.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8').trim();

function walk(dir, out = []) {
  for (const name of readdirSync(dir).sort()) {
    if (name === '.DS_Store' || name.startsWith('._')) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const posix = (p) => p.split(/[\\/]/).join('/');

// 來源根目錄：PharmAI_KB/<docsBase>。不用專案根目錄下那份 2026* 副本 ——
// 兩邊已經漂掉，而 docs/source/ 是從 PharmAI_KB 收的，讀同一份才不會不一致。
const srcDir = (S) => join(KB_ROOT, S.docsBase);

// ---- 單一檔案的 metadata ----
// records 只在 JSON 頂層真的是陣列 / 物件時才算得出來；算不出就不給欄位，
// 不要為了版面整齊編一個數字出來。
function fileMeta(S, rel) {
  const full = join(ROOT, srcDir(S), rel);
  const bytes = statSync(full).size;
  const ext = (rel.match(/\.([A-Za-z0-9]+)$/) || [, ''])[1].toLowerCase();
  const meta = {
    path: rel,
    name: rel.split('/').pop(),
    ext,
    bytes,
    href: `${DOCS_SERVE_ROOT}/${posix(join(S.docsBase, rel)).split('/').map(encodeURIComponent).join('/')}`,
  };
  // 超大檔不讀進來數行數 —— 34.8 MB 的快取檔光讀就要好幾秒，而且行數對它也沒有意義
  if (bytes <= 4 * 1024 * 1024) {
    const text = readFileSync(full, 'utf8');
    meta.lines = text.split('\n').length;
    if (ext === 'json') {
      try {
        const v = JSON.parse(text);
        if (Array.isArray(v)) meta.records = v.length;
        else if (v && typeof v === 'object') meta.records = Object.keys(v).length;
      } catch { /* 不是合法 JSON 就不給 records */ }
    }
  }
  return meta;
}

function collectFiles(S, spec) {
  const rels = [...(spec.files || [])];
  for (const d of spec.dirs || []) {
    const abs = join(ROOT, srcDir(S), d);
    if (!existsSync(abs)) throw new Error(`${srcDir(S)}/${d} 不存在`);
    for (const f of walk(abs)) rels.push(posix(relative(join(ROOT, srcDir(S)), f)));
  }
  return rels.map((rel) => fileMeta(S, rel));
}

const kb = (b) => (b >= 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${(b / 1024).toFixed(1)} KB`);
const num = (n) => n.toLocaleString('en-US');

// 拆完之後步驟數從 20 變成 29，但 js/mock/agentTraces.js 只手寫到第 6–7 步，
// 後面的步驟執行動畫會跑一個空黑框。這裡用該步驟「真的產出了什麼」補一段 trace ——
// 檔名、大小、行數、筆數全部來自實際檔案，不是編出來的劇本。
function derivedTrace(step, metas) {
  const lines = [{ t: 'think', text: `執行「${step.title}」。` }];
  if (step.note) lines.push({ t: 'think', text: step.note });
  const scripts = metas.filter((m) => m.ext === 'py');
  for (const s of scripts) lines.push({ t: 'tool', text: `python ${s.path}` });
  for (const m of metas.filter((x) => x.ext !== 'py').slice(0, 8)) {
    const bits = [kb(m.bytes)];
    if (m.lines) bits.push(`${num(m.lines)} 行`);
    if (m.records != null) bits.push(`${num(m.records)} 筆`);
    lines.push({ t: 'db', text: `→ ${m.path}　${bits.join(' · ')}` });
  }
  const total = metas.reduce((s, m) => s + m.bytes, 0);
  lines.push({ t: 'ok', text: `產出 ${metas.length} 個檔，合計 ${kb(total)}。` });
  return lines;
}

// ---- 建立一份 docstage 樣板 + 它的檔案清單 ----
function buildSession(store, S, summaryMd) {
  const stepFiles = {};
  const docId = (i) => `${S.idPrefix}-${i + 1}`;

  const steps = S.steps.map((st, i) => {
    const id = docId(i);
    // 沒有 md 的步驟（原本被合併掉的那些）用 stepMap 裡寫的一句話說明當卡片本體，
    // 這樣「每個步驟拆開」才拆得徹底，不會出現空卡。
    const md = st.md ? read(join(srcDir(S), st.md)) : `> ${st.note}`;
    const metas = collectFiles(S, st);
    stepFiles[id] = metas;
    return {
      id, key: st.key, title: st.title, md, hasMd: !!st.md,
      fallbackTrace: derivedTrace(st, metas),
    };
  });

  stepFiles.plan = collectFiles(S, S.plan);
  stepFiles.summary = collectFiles(S, S.summary);

  return {
    tpl: {
      plan: { id: 'plan', title: '研究計畫（PLAN）', md: read(join(srcDir(S), S.plan.md)) },
      steps,
      summary: {
        id: 'summary',
        title: 'Paper Outline',
        md: summaryMd || read(join(srcDir(S), S.summary.md)),
      },
    },
    files: stepFiles,
  };
}

// 把七味藥各自的 paper_outline_*.md「完整內容」收在同一份 Paper Outline 下，各成為一個子節（## 藥材）。
// 每篇內部的標題整體降一級（原 # → 併成 ## 藥材標題；原 ## → ###…）以正確巢狀，最深不超過 h6。
function buildHerbOutlines() {
  const CM = join(KB_ROOT, SESSIONS.moa.docsBase);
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

// ---- 覆蓋率驗證：每個來源檔都要恰好被歸到一處 ----
// 這是「全部都收」唯一能被證明的方式，數字不對就讓建置失敗。
function assertCoverage(S, files) {
  const actual = new Set(walk(join(ROOT, srcDir(S))).map((f) => posix(relative(join(ROOT, srcDir(S)), f))));
  const seen = new Map();
  for (const [where, list] of Object.entries(files)) {
    for (const m of list) {
      if (seen.has(m.path)) {
        throw new Error(`${S.docsBase}：${m.path} 同時掛在 ${seen.get(m.path)} 與 ${where}`);
      }
      seen.set(m.path, where);
    }
  }
  // 步驟的主 md 不列在 files 裡（它是卡片本體），但也算已歸位
  for (const st of S.steps) if (st.md) seen.set(st.md, st.key);
  seen.set(S.plan.md, 'plan');
  if (S.summary.md) seen.set(S.summary.md, 'summary');

  const missing = [...actual].filter((x) => !seen.has(x));
  const ghost = [...seen.keys()].filter((x) => !actual.has(x));
  if (missing.length) throw new Error(`${S.docsBase}：${missing.length} 個檔沒有歸位\n  ${missing.join('\n  ')}`);
  if (ghost.length) throw new Error(`${S.docsBase}：對照表列了不存在的檔\n  ${ghost.join('\n  ')}`);
  return actual.size;
}

function emit(rel, name, obj) {
  const banner = `// ============================================================
// AUTO-GENERATED — 由 tools/build_research_docs.mjs 從研究產出烘焙而成。
// 請勿手改；要更新內容請改來源檔後重跑：node tools/build_research_docs.mjs
// 步驟怎麼切、哪個檔屬於哪一步，見 tools/stepMap.mjs。
// ============================================================
`;
  writeFileSync(join(ROOT, rel), banner + `export const ${name} = ${JSON.stringify(obj, null, 2)};\n`);
  JSON.parse(JSON.stringify(obj));   // 往返驗證
}

// ---- 執行 ----
const SUMMARY_MD = { moa: buildHerbOutlines() };
const OUT = {
  pathogenesis: ['js/mock/pathogenesisDocs.js', 'PATHOGENESIS_DOC_TEMPLATE'],
  moa: ['js/mock/chineseMoaDocs.js', 'CHINESE_MOA_DOC_TEMPLATE'],
  indication: ['js/mock/indicationDocs.js', 'INDICATION_DOC_TEMPLATE'],
};

const STEP_FILES = {};
let grandFiles = 0;
let grandBytes = 0;

for (const [store, S] of Object.entries(SESSIONS)) {
  const { tpl, files } = buildSession(store, S, SUMMARY_MD[store]);
  const n = assertCoverage(S, files);
  STEP_FILES[store] = files;
  const [rel, name] = OUT[store];
  emit(rel, name, tpl);

  const bytes = Object.values(files).flat().reduce((s, m) => s + m.bytes, 0);
  grandFiles += n;
  grandBytes += bytes;
  const noMd = tpl.steps.filter((s) => !s.hasMd).length;
  console.log(`✓ ${rel}`);
  console.log(`    ${tpl.steps.length} 個步驟（其中 ${noMd} 個沒有 md，以說明＋檔案呈現）`
    + `　${n} 個來源檔全部歸位　${(bytes / 1048576).toFixed(1)} MB`);
}

emit('js/mock/stepFiles.js', 'STEP_FILES', STEP_FILES);
const manifestBytes = statSync(join(ROOT, 'js/mock/stepFiles.js')).size;
console.log(`✓ js/mock/stepFiles.js  (${(manifestBytes / 1024).toFixed(0)} KB — 只有 metadata，內容走 ${DOCS_SERVE_ROOT}/)`);
console.log(`done. 共 ${grandFiles} 個來源檔 / ${(grandBytes / 1048576).toFixed(1)} MB`);
