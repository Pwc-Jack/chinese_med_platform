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
//
// ⚠ 目前被鎖住 —— 見下方的 throw。產物已經領先這支程式：js/mock/psoriasisDocs.js、
//   acneDocs.js 以及 stepFiles.js 的 psoriasis / acne 區塊都不是它產的，
//   corpus / groups / base 這三個欄位它也還不認得。現在重跑會把它們全部抹掉。
// ============================================================
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative } from 'node:path';
import { createHash } from 'node:crypto';
import { SESSIONS, KB_ROOT } from './stepMap.mjs';
import { DOCS_SERVE_ROOT } from '../js/config/docSources.js';

// 之前這裡有一道閘門，擋的是「重跑會抹掉不在 SESSIONS 裡的語料」。
// 三個顧慮現在都在程式裡處理掉了，所以閘門拿掉：
//   1. psoriasisDocs.js / acneDocs.js —— 本檔只寫 OUT 列出的檔，不在裡面的不會被碰
//   2. stepFiles.js 的 psoriasis / acne 區塊 —— emit 時與既有內容合併（見下方 mergeStepFiles）
//   3. 模板的 corpus / base 欄位 —— 已重新輸出
// SESSIONS 之後補回 psoriasis / acne 時，它們會自然覆蓋合併進來的舊資料。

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
// 一個 session 可以分組，各組來自不同資料夾：作用機轉分成「白芷 POC」
// （20260708_baizhi-phellopterin-moa）與「七白散正式」（20260714_chinese_medicine_moa）。
// groupDefs 裡有 docsBase 就用它的，沒分組或沒指定就用 session 的。
const baseOf = (S, group) => {
  const g = (S.groupDefs || []).find((x) => x.key === group);
  return (g && g.docsBase) || S.docsBase;
};
const srcDir = (S, group) => join(KB_ROOT, baseOf(S, group));

// 一份文件的來源資料夾（KB 相對路徑）—— 存進模板供執行期解析文內相對連結。
// 跟著文件走而不是跟著 stage 走：不同 session 都有 step0_session_config.json
// 這種同名檔，若以 stage 為準會靜默連到別的疾病的檔案。
function docBaseOf(S, spec) {
  const root = baseOf(S, spec.group);
  const ref = spec.md || (spec.files || [])[0] || '';
  const d = ref ? posix(dirname(ref)) : '.';
  return d === '.' ? root : `${root}/${d}`;
}

// ---- 單一檔案的 metadata ----
// records 只在 JSON 頂層真的是陣列 / 物件時才算得出來；算不出就不給欄位，
// 不要為了版面整齊編一個數字出來。
function fileMeta(S, rel, group) {
  const full = join(ROOT, srcDir(S, group), rel);
  const bytes = statSync(full).size;
  const ext = (rel.match(/\.([A-Za-z0-9]+)$/) || [, ''])[1].toLowerCase();
  const meta = {
    path: rel,
    name: rel.split('/').pop(),
    ext,
    bytes,
    href: `${DOCS_SERVE_ROOT}/${posix(join(baseOf(S, group), rel)).split('/').map(encodeURIComponent).join('/')}`,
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
  const g = spec.group;
  const rels = [...(spec.files || [])];
  for (const d of spec.dirs || []) {
    const abs = join(ROOT, srcDir(S, g), d);
    if (!existsSync(abs)) throw new Error(`${srcDir(S, g)}/${d} 不存在`);
    for (const f of walk(abs)) rels.push(posix(relative(join(ROOT, srcDir(S, g)), f)));
  }
  return rels.map((rel) => fileMeta(S, rel, g));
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

// PLAN 卡片的內文。stepMap 有 prepend 就插在第一個標題之後 ——
// 刻意在這裡插，而不是去改 PharmAI_KB/…/PLAN.md：那是另一個 repo 裡的真實研究
// 紀錄，事後改它等於竄改。插入的內容全部是那份 PLAN 本身就有的事實。
function planMd(S) {
  const raw = read(join(srcDir(S, S.plan.group), S.plan.md));
  if (!S.plan.prepend) return raw;
  const lines = raw.split('\n');
  let at = lines.findIndex((l) => /^#\s/.test(l));
  at = at < 0 ? 0 : at + 1;
  return [...lines.slice(0, at), '', S.plan.prepend, '', ...lines.slice(at)].join('\n').trim();
}

// 把別份文件的某一節整段插進來（目前用於 AD Paper Outline 的三病 cytokine 對照表）。
// 抓來源而不是手抄：手抄的複本會跟來源漂掉，而這張表的權威版本在 TASK_A 那份重建報告。
// 錨點或章節找不到就讓建置失敗 —— 靜默跳過會讓表悄悄消失，那比壞掉更糟。
function sectionOf(kbRel, heading) {
  const raw = read(join(KB_ROOT, kbRel));
  const lines = raw.split('\n');
  const at = lines.findIndex((l) => l.startsWith(heading));
  if (at < 0) throw new Error(`${kbRel} 裡找不到章節「${heading}」`);
  const body = [];
  for (let i = at + 1; i < lines.length; i++) {
    if (/^##\s/.test(lines[i]) || /^---\s*$/.test(lines[i])) break;
    body.push(lines[i]);
  }
  return body.join('\n').trim();
}

function applyInserts(raw, inserts) {
  let out = raw;
  for (const ins of inserts || []) {
    const at = out.indexOf(ins.before);
    if (at < 0) throw new Error(`找不到插入錨點「${ins.before}」`);
    const block = [
      ins.heading,
      '',
      sectionOf(ins.fromKbFile, ins.section),
      ...(ins.note ? ['', `> ${ins.note}`] : []),
      '',
      '---',
      '',
    ].join('\n');
    out = `${out.slice(0, at)}${block}${out.slice(at)}`;
  }
  return out;
}

// ---- 建立一份 docstage 樣板 + 它的檔案清單 ----
function buildSession(store, S, summaryMd) {
  const stepFiles = {};
  const docId = (i) => `${S.idPrefix}-${i + 1}`;

  const steps = S.steps.map((st, i) => {
    const id = docId(i);
    // 沒有 md 的步驟（原本被合併掉的那些）用 stepMap 裡寫的一句話說明當卡片本體，
    // 這樣「每個步驟拆開」才拆得徹底，不會出現空卡。
    const md = st.md ? read(join(srcDir(S, st.group), st.md)) : `> ${st.note}`;
    const metas = collectFiles(S, st);
    stepFiles[id] = metas;
    return {
      id, key: st.key, title: st.title, md, hasMd: !!st.md,
      group: st.group, base: docBaseOf(S, st),
      fallbackTrace: derivedTrace(st, metas),
    };
  });

  stepFiles.plan = collectFiles(S, S.plan);
  stepFiles.summary = collectFiles(S, S.summary);

  const tpl = {
      // 步驟分組（目前只有作用機轉有：白芷 POC / 七白散正式）。
      // 執行程序側欄依此分區；內容區不分區，仍是一條連續的清單。
      // corpus：這份模板出自哪個 session。執行期用它查步驟產出檔清單（STEP_FILES）。
      corpus: store,
      groups: S.groupDefs || null,
      plan: {
        id: 'plan', title: '研究計畫（PLAN）', md: planMd(S),
        hasMd: !!S.plan.md, base: docBaseOf(S, S.plan),
      },
      steps,
      summary: {
        id: 'summary',
        title: 'Paper Outline',
        md: applyInserts(summaryMd || read(join(srcDir(S, S.summary.group), S.summary.md)), S.summary.inserts),
        base: docBaseOf(S, S.summary),
      },
  };
  // 內容指紋。store.js 用它判斷「localStorage 裡那份 clone 是不是舊模板產的」——
  // 原本只比步數，所以改標題、改內文（步數沒變）在既有資料上永遠不會生效。
  tpl.rev = createHash('sha1').update(JSON.stringify(tpl)).digest('hex').slice(0, 12);
  return { tpl, files: stepFiles };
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
// 分組的 session（作用機轉）路徑是相對於各自分組的來源根，所以「實際檔案」與
// 「已歸位」都要按 group 分開比。兩個 session 都有 step0_session_config.json
// 這種同名檔，混成一個平坦集合會互相抵銷、假裝有歸位。
function assertCoverage(S, files) {
  const buckets = (S.groupDefs || []).length ? S.groupDefs.map((g) => g.key) : [undefined];

  const actualOf = new Map();
  for (const g of buckets) {
    const root = join(ROOT, srcDir(S, g));
    actualOf.set(g, new Set(walk(root).map((f) => posix(relative(root, f)))));
  }

  // key 用「分組::路徑」，同名檔才不會跨組互相抵銷
  const seen = new Map();
  const mark = (g, path, where) => {
    const k = `${g || ''}::${path}`;
    if (seen.has(k)) throw new Error(`${S.docsBase}：${path} 同時掛在 ${seen.get(k)} 與 ${where}`);
    seen.set(k, where);
  };
  for (const [where, list] of Object.entries(files)) {
    const st = S.steps.find((x, i) => `${S.idPrefix}-${i + 1}` === where);
    const g = where === 'plan' ? S.plan.group
      : where === 'summary' ? S.summary.group
        : (st && st.group);
    for (const m of list) mark(g, m.path, where);
  }
  // 步驟的主 md 不列在 files 裡（它是卡片本體），但也算已歸位
  for (const st of S.steps) if (st.md) mark(st.group, st.md, st.key);
  mark(S.plan.group, S.plan.md, 'plan');
  if (S.summary.md) mark(S.summary.group, S.summary.md, 'summary');

  let total = 0;
  for (const g of buckets) {
    const actual = actualOf.get(g);
    total += actual.size;
    const missing = [...actual].filter((x) => !seen.has(`${g || ''}::${x}`));
    if (missing.length) {
      const label = g ? `${S.docsBase}[${g}]` : S.docsBase;
      throw new Error(`${label}：${missing.length} 個檔沒有歸位\n  ${missing.join('\n  ')}`);
    }
  }
  const ghost = [...seen.keys()].filter((k) => {
    const i = k.indexOf('::');
    return !actualOf.get(k.slice(0, i) || undefined)?.has(k.slice(i + 2));
  });
  if (ghost.length) throw new Error(`${S.docsBase}：對照表列了不存在的檔\n  ${ghost.join('\n  ')}`);
  return total;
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

// 不在 SESSIONS 裡的語料（psoriasis / acne）保留既有內容 —— 整份覆蓋會把
// 別人已經產好的區塊抹掉，而那些來源定義目前不在這張對照表裡。
async function mergeStepFiles(next) {
  try {
    const prev = (await import('../js/mock/stepFiles.js')).STEP_FILES;
    const kept = Object.keys(prev).filter((k) => !(k in next));
    if (kept.length) console.log(`  · 保留既有語料的檔案清單：${kept.join('、')}`);
    return { ...Object.fromEntries(kept.map((k) => [k, prev[k]])), ...next };
  } catch { return next; }
}
emit('js/mock/stepFiles.js', 'STEP_FILES', await mergeStepFiles(STEP_FILES));
const manifestBytes = statSync(join(ROOT, 'js/mock/stepFiles.js')).size;
console.log(`✓ js/mock/stepFiles.js  (${(manifestBytes / 1024).toFixed(0)} KB — 只有 metadata，內容走 ${DOCS_SERVE_ROOT}/)`);
console.log(`done. 共 ${grandFiles} 個來源檔 / ${(grandBytes / 1048576).toFixed(1)} MB`);
