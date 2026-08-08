// ============================================================
// 收集研究文件內被超連結引用的來源檔案：
//   docs/source/**      ← 原始檔（鏡射 PharmAI_KB/ 的階層）+ 每檔一個 .html 檢視頁
//   js/mock/docFiles.js ← manifest，供執行期判斷連結該指向哪、哪些沒收到
//
// 內容改了就重跑：node tools/collect_docs.mjs
//   --check   只驗證不寫檔（連結解析、manifest 與磁碟一致、無孤兒），有問題 exit 1
//   --prune   一併刪除 docs/source/ 內不再被引用的孤兒檔
//
// 與 tools/build_research_docs.mjs 有先後相依：改了來源 .md 要先重跑那支
// 烘焙內容，再跑這支收檔案，反過來會漏收。
//
// 為什麼要產 .html 檢視頁而不直接連原始檔：python3 -m http.server 送
// text/markdown 不帶 charset，直接開 .md 中文會全變亂碼；.bib/.canvas 更被
// 當成 application/octet-stream 直接觸發下載。檢視頁自帶 <meta charset>，
// 任何靜態伺服器都正確，原始檔則照收在旁邊供下載。
// ============================================================
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync, copyFileSync, rmSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative } from 'node:path';
import { createHash } from 'node:crypto';
import { mapDocLinks, normalizeTarget } from '../js/lib/docPath.js';
import { renderMarkdown } from '../js/lib/markdown.js';
import { DOC_SOURCE_BASE, KB_SOURCE_ROOT, DOCS_SERVE_ROOT } from '../js/config/docSources.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, KB_SOURCE_ROOT);
const OUT = join(ROOT, ...DOCS_SERVE_ROOT.split('/'));

const CHECK = process.argv.includes('--check');
const PRUNE = process.argv.includes('--prune');

// 已搬家 / 更名的引用。新增條目請寫清楚對應關係。
const ALIASES = {
  'Research/README 2.md': 'README.md',   // 文件說的「README 八步驟」實際是 PharmAI_KB/README.md
  // 痤瘡 PLAN.md 引用 AD 範本時多寫了一層 session 目錄；目標檔本身是在的
  'Research/20260709_chinese_medicine_demo/20260709_chinese_medicine_demo/20260630_atopic-dermatitis-pathway-landscape/PLAN.md':
    'Research/20260709_chinese_medicine_demo/20260630_atopic-dermatitis-pathway-landscape/PLAN.md',
};

// 來源 repo 內確實不存在、且不打算補的引用 —— 執行期降級成「⚠ …（未收錄）」純文字。
const EXPECTED_MISSING = new Set([
  'Research/.claude/skills/mechanism-mapper/SKILL.md',   // skill 定義不在 KB repo 內
  'Research/.claude/skills/mechanism-mapper/references/pathogenesis.md', // 同上
]);

// 目錄型引用的處置。不用隱式啟發式，一律明確指定。
const DIR_POLICY = {
  // 母 session 根目錄近百 MB → 不整包複製，只產生「本 demo 已收錄」的索引
  'Research/20260709_chinese_medicine_demo': 'index-only',
  // 172 KB / 12 個檔 → 整包收錄後產生索引
  'Research/20260709_chinese_medicine_demo/20260708_baizhi-phellopterin-moa': 'copy',
};

const SKIP_NAMES = /^(\.DS_Store|\._.*|\.git|Thumbs\.db)$/;
const BINARY_EXT = /\.(docx|doc|pptx|ppt|xlsx|xls|pdf|zip|gz|tar|png|jpe?g|gif|webp|ico|woff2?)$/i;
// 檢視頁的嵌入上限。原始檔一律完整複製、「下載原始檔」拿到的永遠是全檔，
// 這裡限的只是「要不要把內容嵌進那張 .html」——把 34.8 MB 的快取檔嵌進 HTML
// 會產生一張開不動的頁面，那對誰都沒好處。4 MB 這個值讓 159 個檔裡的 157 個
// 都完整嵌入，只有 _ot_cache.json 與 indications.json 走摘要 + 下載。
const VIEW_MAX_BYTES = 4 * 1024 * 1024;
const VIEW_MAX_LINES = 4000;
const DIR_COPY_MAX = 64 * 1024 * 1024; // 整包複製上限（適應症 session 單獨就 43 MB）

const log = (...a) => console.log(...a);
const fail = (msg) => { console.error(`\n✗ ${msg}`); process.exit(1); };

if (!existsSync(SRC)) {
  fail(`找不到 ${KB_SOURCE_ROOT}/（已被 .gitignore 排除）。\n  這支工具需要知識庫來源 repo 才能收檔；只是要跑 demo 的話不需要執行它。`);
}

// ---------- 1. 掃描文件內的連結 ----------
const { DOC_TEMPLATES, DOC_CORPORA } = await import('../js/mock/docTemplates.js');

// 環節的預設模板，加上各語料變體（乾癬 / 痤瘡）。變體不在 DOC_TEMPLATES 裡，
// 漏掉就等於它們的連結完全沒被掃描過。
const ALL_TEMPLATES = [
  ...Object.entries(DOC_TEMPLATES).map(([store, tpl]) => ({ store, tpl })),
  ...Object.entries(DOC_CORPORA).map(([corpus, v]) => ({ store: v.store, corpus, tpl: v.tpl })),
];

// 每份文件的解析基準以它自己帶的 base 為準，DOC_SOURCE_BASE 只是後備 ——
// 與 js/lib/docLinks.js 的執行期規則一致，否則會出現「工具收 A、畫面找 B」。
const baseOf = (doc, store) => doc.base || DOC_SOURCE_BASE[store] || null;

const links = [];   // { store, docId, base, label, target }
for (const { store, tpl } of ALL_TEMPLATES) {
  const docs = [tpl.plan, ...(tpl.steps || []), tpl.summary].filter(Boolean);
  for (const doc of docs) {
    const base = baseOf(doc, store);
    if (!base) continue;                           // 手寫模板：零引用
    mapDocLinks(doc.md, (label, target) => {
      links.push({ store, docId: doc.id, base, label, target });
      return null;                                 // 只收集，不改寫
    });
  }
}

// ---------- 2. 解析成 PharmAI_KB/ 底下的相對路徑 ----------
const resolved = new Map();  // rel → { kind:'file'|'dir', refs:[{store,docId,target}] }
const missing = [];          // { store, docId, target, rel, reason }

for (const l of links) {
  const n = normalizeTarget(l.base, l.target);
  if (!n) { missing.push({ ...l, rel: null, reason: 'escaped-root' }); continue; }
  const rel = ALIASES[n.rel] || n.rel;
  const full = join(SRC, rel);
  let st = null;
  try { st = statSync(full); } catch (e) { /* 不存在 */ }
  if (!st) { missing.push({ ...l, rel, reason: 'not-on-disk' }); continue; }
  const kind = st.isDirectory() ? 'dir' : 'file';
  if (!resolved.has(rel)) resolved.set(rel, { kind, refs: [] });
  resolved.get(rel).refs.push({ store: l.store, docId: l.docId, target: l.target });
}

// ---------- 3. 展開目錄型引用 ----------
function walk(dir, out = []) {
  for (const name of readdirSync(dir).sort()) {
    if (SKIP_NAMES.test(name)) continue;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const fileRels = new Set();   // 要收的檔案（相對 PharmAI_KB/）
const dirRels = new Map();    // 目錄 → 實際採用的 policy

for (const [rel, info] of resolved) {
  if (info.kind === 'file') { fileRels.add(rel); continue; }
  let policy = DIR_POLICY[rel] || 'index-only';
  if (policy === 'copy') {
    const files = walk(join(SRC, rel));
    const total = files.reduce((s, f) => s + statSync(f).size, 0);
    if (total > DIR_COPY_MAX) {
      log(`  ! ${rel} 共 ${(total / 1048576).toFixed(1)} MB，超過整包上限 → 改為 index-only`);
      policy = 'index-only';
    } else {
      files.forEach((f) => fileRels.add(relative(SRC, f).split(/[\\/]/).join('/')));
    }
  }
  dirRels.set(rel, policy);
}

// ---------- 3b. 三個研究 session 整棵樹無條件收錄 ----------
// 原本只收「被 md 引用到」的檔，所以沒有 md 的步驟（作用機轉 batch1/batch2）
// 產出的 JSON 一個都收不到，前端也就沒得展開。現在每個步驟都要能攤開它的
// 全部產出，收錄範圍就得由 tools/stepMap.mjs 決定，而不是由文內引用決定。
{
  const { SESSIONS } = await import('./stepMap.mjs');
  for (const S of Object.values(SESSIONS)) {
    const abs = join(SRC, S.docsBase);
    if (!existsSync(abs)) { fail(`找不到 ${S.docsBase}/`); }
    let n = 0;
    for (const f of walk(abs)) {
      fileRels.add(relative(SRC, f).split(/[\\/]/).join('/'));
      n += 1;
    }
    log(`  + ${S.docsBase} 整棵樹 ${n} 個檔`);
  }
}

// ---------- 3b-2. 語料變體的 session 也整棵樹收錄 ----------
// 乾癬 / 痤瘡不在 stepMap.mjs 的 SESSIONS 裡（那是產生器的設定，只認得它烘焙的三個），
// 但它們每個步驟的內容就是從自己 session 的 .md 烘焙來的，那些來源檔同樣要能點開。
// base 直接取自模板每份 doc 自帶的欄位；超過整包上限的（例如指向共用母資料夾的那種）跳過。
{
  const bases = new Set();
  for (const v of Object.values(DOC_CORPORA)) {
    for (const d of [v.tpl.plan, ...(v.tpl.steps || []), v.tpl.summary].filter(Boolean)) {
      if (d.base) bases.add(d.base);
    }
  }
  for (const b of [...bases].sort()) {
    const abs = join(SRC, b);
    if (!existsSync(abs)) { log(`  ! 語料 base 不存在：${b}`); continue; }
    const files = walk(abs);
    const total = files.reduce((s, f) => s + statSync(f).size, 0);
    if (total > DIR_COPY_MAX) { log(`  · 跳過 ${b}（${(total / 1048576).toFixed(0)} MB，超過整包上限）`); continue; }
    let n = 0;
    for (const f of files) {
      const rel = relative(SRC, f).split(/[\\/]/).join('/');
      if (!fileRels.has(rel)) { fileRels.add(rel); n += 1; }
    }
    if (n) log(`  + ${b} 整棵樹另外 ${n} 個檔`);
  }
}

// ---------- 3c. STEP_FILES 已列出的檔案一律視為必收 ----------
// stepMap.mjs 是「哪些 session 要整棵樹收錄」的來源，但它只認得由產生器烘焙的三個
// session；乾癬 / 痤瘡的步驟檔清單是另外產的，只存在於 js/mock/stepFiles.js。
// 前端展開步驟時會照 href 去 fetch，所以那裡列到的檔案就是硬需求 ——
// 不把它們納進來，--prune 會把它們當孤兒刪掉，畫面上就變成點開抓不到檔。
{
  const { STEP_FILES } = await import('../js/mock/stepFiles.js');
  const prefix = `${DOCS_SERVE_ROOT}/`;
  let n = 0;
  for (const byDoc of Object.values(STEP_FILES)) {
    for (const files of Object.values(byDoc)) {
      for (const f of files) {
        if (!f.href || !f.href.startsWith(prefix)) continue;
        const rel = decodeURIComponent(f.href.slice(prefix.length));
        if (!existsSync(join(SRC, rel))) { log(`  ! STEP_FILES 指向來源不存在的檔：${rel}`); continue; }
        if (!fileRels.has(rel)) { fileRels.add(rel); n += 1; }
      }
    }
  }
  if (n) log(`  + STEP_FILES 另外需要 ${n} 個檔`);
}

// ---------- 4. 複製 + 產生檢視頁 ----------
function sha1(buf) { return createHash('sha1').update(buf).digest('hex'); }

function ensureDir(p) { mkdirSync(dirname(p), { recursive: true }); }

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const encSeg = (s) => encodeURIComponent(s).replace(/\(/g, '%28').replace(/\)/g, '%29');
const encRel = (rel) => rel.split('/').map(encSeg).join('/');
const fmtBytes = (n) => (n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(1)} MB`);

const PAGE_CSS = `
:root{--brand:#d04a02;--bg:#f5f4f2;--surface:#fff;--surface-2:#faf9f8;--border:#e8e6e3;
  --border-strong:#d1cecb;--neutral-bg:#f0efed;--text:#2d2d2d;--text-2:#545454;--text-3:#8c8c8c;
  --mono:"SF Mono","JetBrains Mono",ui-monospace,Menlo,Consolas,monospace}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);line-height:1.6;
  font-family:"Inter","PingFang TC","Microsoft JhengHei","Noto Sans TC",system-ui,sans-serif}
header{background:var(--surface);border-bottom:1px solid var(--border);padding:14px 24px;
  display:flex;align-items:center;gap:16px;flex-wrap:wrap;position:sticky;top:0;z-index:5}
.tag{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--text-3)}
h1.fname{margin:2px 0 0;font-size:17px;font-weight:650;word-break:break-all}
.path{font-size:12px;color:var(--text-3);word-break:break-all;margin-top:3px}
.spacer{margin-left:auto}
a.btn,button.btn{display:inline-flex;align-items:center;gap:6px;padding:7px 13px;border-radius:7px;
  background:var(--brand);color:#fff;text-decoration:none;font-size:13px;font-weight:550;
  white-space:nowrap;border:none;cursor:pointer;font-family:inherit}
.seg{display:flex;border:1px solid var(--border-strong);border-radius:7px;overflow:hidden}
.seg button{background:var(--surface);color:var(--text-2);border:none;padding:7px 14px;
  font-size:13px;font-family:inherit;cursor:pointer}
.seg button+button{border-left:1px solid var(--border)}
.seg button.on{background:var(--brand);color:#fff}
main{padding:28px 24px 64px;max-width:960px;margin:0 auto}
.note{background:#fdf2e0;border:1px solid #f3d9a8;color:#8a5a00;border-radius:8px;
  padding:11px 15px;font-size:13px;margin-bottom:18px}

/* 原始碼檢視 */
pre.raw{background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:20px;
  overflow-x:auto;font-size:12.5px;line-height:1.65;white-space:pre-wrap;word-break:break-word;
  font-family:var(--mono)}

/* 閱讀檢視（比照 app 的 .md-body） */
.md-body{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:32px 36px}
.md-body>:first-child{margin-top:0}
.md-body h1{font-size:23px;margin:22px 0 10px}
.md-body h2{font-size:18px;margin:22px 0 8px;padding-bottom:6px;border-bottom:1px solid var(--border)}
.md-body h3{font-size:15.5px;margin:18px 0 6px}
.md-body h4,.md-body h5,.md-body h6{font-size:14px;margin:14px 0 4px}
.md-body p{margin:0 0 11px;color:var(--text-2)}
.md-body ul,.md-body ol{margin:8px 0 12px;padding-left:24px;color:var(--text-2)}
.md-body li{margin:4px 0}
.md-body blockquote{border-left:3px solid var(--border-strong);margin:12px 0;padding:8px 16px;
  color:var(--text-3);background:var(--surface-2);border-radius:0 8px 8px 0}
.md-body hr{border:none;border-top:1px solid var(--border);margin:22px 0}
.md-body a{color:var(--brand);text-decoration:underline}
.md-body code{font-family:var(--mono);font-size:.88em;background:var(--neutral-bg);
  padding:1px 5px;border-radius:4px}
.md-body pre.code-block{background:#0f1729;color:#e6edf7;padding:14px 16px;border-radius:8px;
  overflow:auto;font-family:var(--mono);font-size:12px;margin:12px 0;line-height:1.6}
.md-body pre.code-block code{background:none;padding:0;color:inherit}
.md-body .table-wrap{overflow-x:auto;margin:12px 0}
.md-body table.tbl{width:100%;border-collapse:collapse;font-size:13px}
.md-body table.tbl th,.md-body table.tbl td{border:1px solid var(--border);padding:7px 11px;
  text-align:left;vertical-align:top}
.md-body table.tbl th{background:var(--surface-2);font-weight:600;white-space:nowrap}
.md-body table.tbl tr:nth-child(even) td{background:#fcfcfb}

/* 兩種檢視切換 */
body:not(.raw-mode) #raw{display:none}
body.raw-mode #read{display:none}

ul.files{list-style:none;padding:0;margin:0;background:var(--surface);
  border:1px solid var(--border);border-radius:10px;overflow:hidden}
ul.files li{border-bottom:1px solid var(--border)}
ul.files li:last-child{border-bottom:none}
ul.files a{display:flex;gap:12px;padding:11px 18px;text-decoration:none;color:var(--text);font-size:13.5px}
ul.files a:hover{background:var(--bg)}
ul.files .sz{margin-left:auto;color:var(--text-3);font-size:12px}
`.trim();

const TOGGLE_JS = `
(function(){
  var b=document.body, r=document.getElementById('t-raw'), d=document.getElementById('t-read');
  if(!r||!d) return;
  function set(raw){ b.classList.toggle('raw-mode',raw); r.classList.toggle('on',raw); d.classList.toggle('on',!raw); }
  r.onclick=function(){set(true)}; d.onclick=function(){set(false)};
})();
`.trim();

function page(title, headerHtml, bodyHtml, withToggle = false) {
  return `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<style>${PAGE_CSS}</style>
</head>
<body>
<header>${headerHtml}</header>
<main>${bodyHtml}</main>
${withToggle ? `<script>${TOGGLE_JS}</script>` : ''}
</body>
</html>
`;
}

// 從 fromDir 指到 toRel 的相對 href（檢視頁彼此互連用，與部署路徑深度無關）
function relHref(fromDir, toRel) {
  const from = fromDir ? fromDir.split('/') : [];
  const to = toRel.split('/');
  let i = 0;
  while (i < from.length && i < to.length && from[i] === to[i]) i++;
  return [...Array(from.length - i).fill('..'), ...to.slice(i)].map(encSeg).join('/');
}

// 被收錄的 .md 內部也會互相引用（step2 提到 step2_plan.md…）。渲染成閱讀格式後
// 那些連結若不處理，點下去會落到原始檔（中文亂碼）或 404，等於同一個問題往下一層搬。
// 這裡把它們一併導到鄰居的檢視頁。
//
// 沒收錄的目標保留純文字標籤、不加 ⚠ 記號：檢視頁呈現的是來源文件本身，
// 灑滿記號會扭曲原文；app 內的研究文件才需要那個記號來標示「引用的來源沒帶進來」。
let innerLinked = 0, innerPlain = 0;
function linkifyInside(rel, md) {
  const baseDir = rel.split('/').slice(0, -1).join('/');
  return mapDocLinks(md, (label, target) => {
    const n = normalizeTarget(baseDir, target);
    if (!n) { innerPlain++; return label; }
    const t = ALIASES[n.rel] || n.rel;
    if (manifestFiles[t] !== undefined) { innerLinked++; return `[${label}](${relHref(baseDir, t)}.html${n.hash})`; }
    if (dirRels.has(t)) { innerLinked++; return `[${label}](${relHref(baseDir, t)}/index.html)`; }
    innerPlain++;
    return label;
  });
}

// 檔案檢視頁：docs/source/<rel>.html，與原始檔並排。
// .md 預設以排版後的閱讀格式呈現（沿用 app 的 markdown 引擎與 .md-body 樣式），
// 可切換回原始碼；其餘型別維持等寬原文。
function viewerHtml(rel, bytes, buf) {
  const name = rel.split('/').pop();
  const dir = rel.split('/').slice(0, -1).join('/');
  const isMd = /\.md$/i.test(rel);
  const dl = `<a class="btn" href="${encSeg(name)}" download>下載原始檔</a>`;
  const meta = `<div>
      <div class="tag">來源檔案 · ${fmtBytes(bytes)}</div>
      <h1 class="fname">${esc(name)}</h1>
      <div class="path">${esc(dir || KB_SOURCE_ROOT)}</div>
    </div><div class="spacer"></div>`;

  if (buf === null) {
    return page(name, meta + dl, '<div class="note">此為二進位檔案，無法在瀏覽器內呈現內容。請使用上方「下載原始檔」取得。</div>');
  }

  const text = buf.toString('utf8');
  const lines = text.split('\n');
  const truncated = bytes > VIEW_MAX_BYTES && lines.length > VIEW_MAX_LINES;
  const shown = truncated ? lines.slice(0, VIEW_MAX_LINES).join('\n') : text;
  const note = truncated
    ? `<div class="note">檔案較大（${fmtBytes(bytes)}／共 ${lines.length} 行），此處僅顯示前 ${VIEW_MAX_LINES} 行。完整內容請下載原始檔。</div>`
    : '';

  if (!isMd) return page(name, meta + dl, `${note}<pre class="raw">${esc(shown)}</pre>`);

  const toggle = `<div class="seg">
      <button id="t-read" class="on" type="button">閱讀</button>
      <button id="t-raw" type="button">原始碼</button>
    </div>`;
  const body = `${note}
<div id="read" class="md-body">${renderMarkdown(linkifyInside(rel, shown))}</div>
<pre id="raw" class="raw">${esc(shown)}</pre>`;
  return page(name, meta + toggle + dl, body, true);
}

// 目錄索引頁：列出本 demo 已收錄的後代
function indexHtml(rel, entries, policy) {
  const name = rel.split('/').pop();
  const items = entries.map(([r, bytes]) => {
    const sub = r.slice(rel.length + 1);
    return `<li><a href="${encRel(sub)}.html">${esc(sub)}<span class="sz">${fmtBytes(bytes)}</span></a></li>`;
  }).join('');
  const head = `<div>
      <div class="tag">來源目錄 · ${entries.length} 個檔案</div>
      <h1>${esc(name)}</h1>
      <div class="path">${esc(rel)}</div>
    </div>`;
  const note = policy === 'index-only'
    ? '<div class="note">本頁只列出這份 demo 有引用到、已一併收錄的檔案，並非來源目錄的完整內容。</div>'
    : '';
  return page(name, head, `${note}<ul class="files">${items || '<li><a>（無已收錄檔案）</a></li>'}</ul>`);
}

// 冪等寫檔：內容相同就不動，回傳 'new' | 'update' | 'same'
const written = new Set();
let nNew = 0, nUpd = 0, nSame = 0;

function writeIfChanged(absPath, buf) {
  written.add(absPath);
  if (existsSync(absPath)) {
    const cur = readFileSync(absPath);
    if (cur.length === buf.length && sha1(cur) === sha1(buf)) { nSame++; return 'same'; }
    if (!CHECK) { writeFileSync(absPath, buf); }
    nUpd++; return 'update';
  }
  if (!CHECK) { ensureDir(absPath); writeFileSync(absPath, buf); }
  nNew++; return 'new';
}

const manifestFiles = {};
const sortedFiles = [...fileRels].sort();

// 先把清單填滿，linkifyInside 才知道哪些鄰居檔有被收錄、可以互連
for (const rel of sortedFiles) manifestFiles[rel] = statSync(join(SRC, rel)).size;

for (const rel of sortedFiles) {
  const dest = join(OUT, ...rel.split('/'));
  writeIfChanged(dest, readFileSync(join(SRC, rel)));

  const buf = BINARY_EXT.test(rel) ? null : readFileSync(join(SRC, rel));
  writeIfChanged(`${dest}.html`, Buffer.from(viewerHtml(rel, manifestFiles[rel], buf), 'utf8'));
}

const manifestDirs = {};
for (const [rel, policy] of [...dirRels].sort()) {
  manifestDirs[rel] = policy;
  const entries = sortedFiles.filter((f) => f.startsWith(`${rel}/`)).map((f) => [f, manifestFiles[f]]);
  writeIfChanged(join(OUT, ...rel.split('/'), 'index.html'), Buffer.from(indexHtml(rel, entries, policy), 'utf8'));
}

// ---------- 5. 孤兒檔 ----------
const stale = existsSync(OUT)
  ? walk(OUT).filter((f) => !written.has(f))
  : [];
if (stale.length && PRUNE && !CHECK) {
  for (const f of stale) {
    if (!f.startsWith(OUT)) continue;   // 刪除範圍硬鎖在 docs/source/ 內
    rmSync(f);
  }
}

// ---------- 6. manifest ----------
const unexpected = missing.filter((m) => !EXPECTED_MISSING.has(m.rel));

const manifest = {
  root: DOCS_SERVE_ROOT,
  files: manifestFiles,
  dirs: manifestDirs,
  aliases: ALIASES,
  missing: missing.map((m) => ({ store: m.store, doc: m.docId, target: m.target, rel: m.rel, reason: m.reason }))
    .sort((a, b) => `${a.store}${a.target}`.localeCompare(`${b.store}${b.target}`)),
  stats: {
    links: links.length,
    unique: resolved.size + new Set(missing.map((m) => m.rel)).size,
    files: sortedFiles.length,
    bytes: Object.values(manifestFiles).reduce((s, n) => s + n, 0),
  },
};

function emit(rel, name, obj) {
  const banner = `// ============================================================
// AUTO-GENERATED — 由 tools/collect_docs.mjs 掃描研究文件的檔案引用後產生。
// 請勿手改；要更新請重跑：node tools/collect_docs.mjs
// ============================================================
`;
  const body = `export const ${name} = ${JSON.stringify(obj, null, 2)};\n`;
  const buf = Buffer.from(banner + body, 'utf8');
  const abs = join(ROOT, rel);
  if (!CHECK) writeFileSync(abs, buf);
  JSON.parse(JSON.stringify(obj)); // 往返驗證
  log(`✓ ${rel}  (${(buf.length / 1024).toFixed(1)} KB)`);
  return buf;
}

// ---------- 7. 報告 ----------
log('研究文件的來源檔案收集');
log(`  掃描 ${Object.values(DOC_SOURCE_BASE).filter(Boolean).length} 個模板 · 連結 ${links.length} 條 · 解析出 ${resolved.size} 個目標`);
log(`  檔案 ${sortedFiles.length} 個 / ${fmtBytes(manifest.stats.bytes)}（新增 ${nNew} · 更新 ${nUpd} · 未變 ${nSame}）`);
log(`  目錄索引 ${dirRels.size} 個：${[...dirRels].map(([r, p]) => `${r.split('/').pop()}(${p})`).join(' · ') || '無'}`);
log(`  .md 檢視頁的內部連結：接通 ${innerLinked} 條 · 未收錄留純文字 ${innerPlain} 條`);
if (Object.keys(ALIASES).length) {
  log(`  別名 ${Object.keys(ALIASES).length} 個：${Object.entries(ALIASES).map(([a, b]) => `${a} → ${b}`).join(' · ')}`);
}
if (missing.length) {
  log(`  未收錄 ${missing.length} 個（執行期降級成「⚠ …（未收錄）」純文字）：`);
  for (const m of missing) {
    const mark = EXPECTED_MISSING.has(m.rel) ? '·' : '!';
    log(`    ${mark} [${m.store}/${m.docId}] ${m.target}  → ${m.rel || '(逃出根)'}  ${m.reason}`);
  }
}
if (stale.length) {
  log(`  孤兒檔 ${stale.length} 個${PRUNE && !CHECK ? '（已移除）' : '（加 --prune 移除）'}：`);
  stale.slice(0, 10).forEach((f) => log(`    - ${relative(ROOT, f)}`));
  if (stale.length > 10) log(`    …另有 ${stale.length - 10} 個`);
}

const manifestBuf = emit('js/mock/docFiles.js', 'DOC_FILES', manifest);

if (CHECK) {
  const problems = [];
  if (unexpected.length) problems.push(`${unexpected.length} 個未預期的斷鏈（不在 EXPECTED_MISSING 白名單內）`);
  if (stale.length) problems.push(`${stale.length} 個孤兒檔（跑 --prune 清除）`);
  if (nNew || nUpd) problems.push(`${nNew + nUpd} 個檔案與磁碟不一致（需重跑收集）`);
  const curManifest = existsSync(join(ROOT, 'js/mock/docFiles.js')) ? readFileSync(join(ROOT, 'js/mock/docFiles.js')) : null;
  if (!curManifest || sha1(curManifest) !== sha1(manifestBuf)) problems.push('js/mock/docFiles.js 過期（需重跑收集）');
  if (problems.length) fail(`--check 未通過：\n  - ${problems.join('\n  - ')}`);
  log('\n✓ --check 通過：每個連結都指到真的存在的檔案，manifest 與磁碟一致。');
} else if (unexpected.length) {
  log(`\n! 有 ${unexpected.length} 個未預期的斷鏈，請確認是否要補進 ALIASES 或 EXPECTED_MISSING。`);
}

log('done.');
