// ============================================================
// 步驟產出檔清單 —— 每個研究步驟底下把它實際產出的檔案攤開
//
// 為什麼內容不在 JS 裡：三個 session 合計 50 MB，而 js/mock/ 是靜態 import、
// 開頁就全部載入。所以 js/mock/stepFiles.js 只帶 metadata（路徑、大小、行數、
// 筆數），內容在展開那一刻才從 docs/source/ fetch 回來。檔案是完整的，
// 沒有截斷，只是延後載入。
//
// 大檔的處理：fetch 回來的字串完整留在記憶體，但先只塞前 CHUNK 行進 DOM，
// 其餘按「顯示接下來 N 行」逐段長出來。34.8 MB 的 JSON 一次塞進 DOM 會讓
// 分頁凍住 —— 分段是為了瀏覽器撐得住，不是為了少給內容，所以列首固定標示
// 「目前 X / 共 Y 行」，使用者永遠知道自己看到多少。
// ============================================================
import { register, icon, esc } from '../dom.js';
import { renderMarkdown } from '../lib/markdown.js';
import { STEP_FILES } from '../mock/stepFiles.js';

const CHUNK = 2000;          // 每次塞進 DOM 的行數
const FETCH_WARN = 2 * 1024 * 1024;   // 超過這個大小，展開前先提醒會慢

// 展開狀態與已抓回的內容都放 module-level：app.js 的 render() 會把整個 #app
// 換掉，跟 docStage 的 collapseSet 同一個理由。
const openSet = new Set();               // `${store}:${docId}:${path}`
const cache = new Map();                 // href -> { text, lines }
const shown = new Map();                 // key -> 已塞進 DOM 的行數

const EXT_ICON = {
  md: 'doc', json: 'table', py: 'cpu', bib: 'book', canvas: 'layers', txt: 'doc',
};
const EXT_LABEL = {
  md: 'Markdown', json: 'JSON', py: 'Python', bib: 'BibTeX', canvas: 'Canvas',
};

function fmtBytes(n) {
  if (n < 1024) return `${n} B`;
  if (n < 1048576) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1048576).toFixed(1)} MB`;
}
const num = (n) => n.toLocaleString('en-US');

export function filesFor(store, docId) {
  return (STEP_FILES[store] || {})[docId] || [];
}

// ---- 清單（宣告式，每次重繪重出；展開狀態由 module-level 還原）----
export function renderStepFiles(store, docId) {
  const files = filesFor(store, docId);
  if (!files.length) return '';
  const total = files.reduce((s, f) => s + f.bytes, 0);

  const rows = files.map((f) => {
    const key = `${store}:${docId}:${f.path}`;
    const open = openSet.has(key);
    const meta = [fmtBytes(f.bytes)];
    if (f.lines) meta.push(`${num(f.lines)} 行`);
    if (f.records != null) meta.push(`${num(f.records)} 筆`);
    const d = `data-store="${esc(store)}" data-docid="${esc(docId)}" data-path="${esc(f.path)}"`;
    return `<div class="sf-row ${open ? 'is-open' : ''}" data-sf-key="${esc(key)}">
      <button class="sf-head" data-action="sf-toggle" ${d}>
        <span class="sf-caret">${icon('chevron')}</span>
        <span class="sf-ico">${icon(EXT_ICON[f.ext] || 'doc')}</span>
        <span class="sf-name">${esc(f.path)}</span>
        <span class="sf-kind">${esc(EXT_LABEL[f.ext] || f.ext.toUpperCase())}</span>
        <span class="sf-meta">${esc(meta.join(' · '))}</span>
      </button>
      <a class="sf-dl" href="${esc(f.href)}" download title="下載原始檔（完整）">${icon('upload')}</a>
      <div class="sf-body" data-sf-body="${esc(key)}"></div>
    </div>`;
  }).join('');

  return `<div class="sf">
    <div class="sf__head">${icon('layers')}本步驟產出 ${files.length} 個檔案
      <span class="muted">合計 ${fmtBytes(total)}</span></div>
    ${rows}
  </div>`;
}

// ---- 展開 / 收合 ----
function bodyEl(key) { return document.querySelector(`[data-sf-body="${CSS.escape(key)}"]`); }
function rowEl(key) { return document.querySelector(`[data-sf-key="${CSS.escape(key)}"]`); }

async function toggle(ds) {
  const { store, docid: docId, path } = ds;
  const key = `${store}:${docId}:${path}`;
  const row = rowEl(key);
  const body = bodyEl(key);
  if (!row || !body) return;

  if (openSet.has(key)) {
    openSet.delete(key);
    row.classList.remove('is-open');
    body.innerHTML = '';
    return;
  }
  openSet.add(key);
  row.classList.add('is-open');

  const file = filesFor(store, docId).find((f) => f.path === path);
  if (!file) return;

  if (!cache.has(file.href)) {
    body.innerHTML = `<div class="sf-load">${file.bytes > FETCH_WARN
      ? `載入中…（${fmtBytes(file.bytes)}，可能需要幾秒）` : '載入中…'}</div>`;
    try {
      const res = await fetch(file.href);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.text();
      cache.set(file.href, { text, lines: text.split('\n') });
    } catch (e) {
      // 用 file:// 開會被 CORS 擋，這是最可能的原因，直接講清楚而不是只印錯誤碼
      body.innerHTML = `<div class="sf-err">${icon('warn')}讀不到 <code>${esc(file.href)}</code>
        （${esc(e.message)}）。這個功能需要用 HTTP 伺服器開啟，直接雙擊 index.html 會被瀏覽器擋下。
        <a href="${esc(file.href)}" target="_blank" rel="noreferrer">直接開啟檔案</a></div>`;
      return;
    }
  }
  shown.set(key, 0);
  paint(key, file);
}

function paint(key, file) {
  const body = bodyEl(key);
  const entry = cache.get(file.href);
  if (!body || !entry) return;

  // md 走既有的 markdown 渲染，一次到底 —— 論文全文最大 84 KB，不需要分段
  if (file.ext === 'md') {
    // idPrefix 會被拼進標題錨點的 id，key 裡的 : 與 / 換掉，避免產出難處理的 id
    const pfx = `sf-${key.replace(/[^A-Za-z0-9_-]/g, '-')}`;
    body.innerHTML = `<div class="doc md-body sf-md">${renderMarkdown(entry.text, pfx)}</div>`;
    return;
  }

  const totalLines = entry.lines.length;
  const upto = Math.min(totalLines, (shown.get(key) || 0) + CHUNK);
  shown.set(key, upto);
  const slice = entry.lines.slice(0, upto).join('\n');
  const more = totalLines - upto;

  body.innerHTML = `
    <div class="sf-bar">目前顯示 ${num(upto)} / 共 ${num(totalLines)} 行
      <span class="muted">${fmtBytes(file.bytes)}</span>
      <a class="sf-open" href="${esc(file.href)}" target="_blank" rel="noreferrer">原始檔 →</a></div>
    <pre class="sf-pre"><code>${esc(slice)}</code></pre>
    ${more > 0 ? `<button class="btn btn--sm sf-more" data-action="sf-more"
      data-key="${esc(key)}">顯示接下來 ${num(Math.min(CHUNK, more))} 行（還有 ${num(more)} 行）</button>` : ''}`;
}

register({
  'sf-toggle': (ds) => { toggle(ds); },
  'sf-more': (ds) => {
    const [store, docId, ...rest] = ds.key.split(':');
    const path = rest.join(':');
    const file = filesFor(store, docId).find((f) => f.path === path);
    if (file) paint(ds.key, file);
  },
});
