// ============================================================
// WYSIWYG 混合文件編輯器（可重用）
//   renderDocView(doc, ctx)   → 唯讀卡片（含「編輯」「修改紀錄」）
//   renderDocEditor(doc, ctx) → 可編輯卡片（文字 contenteditable + 表格逐格/加刪列欄）
//   collectDocMd(editorEl)    → 讀編輯 DOM → 新 md
// 表格結構操作（加/刪列欄）為純 DOM，不觸發重繪；提交才讀 DOM。
// ============================================================
import { renderMarkdown, splitSegments, inline, tableToMd, htmlToMd, inlineToMd } from '../lib/markdown.js';
import { renderDocMd } from '../lib/docLinks.js';
import { register, icon, esc } from '../dom.js';

// ---- 唯讀檢視（可收合） ----
export function renderDocView(doc, ctx = {}) {
  const { pid, store = 'moa', canEdit = false, readOnly = false, historyCount = 0, collapsed = false } = ctx;
  const anchor = `doc-${store}-${doc.id}`;
  const key = `${pid}:${store}:${doc.id}`;
  const d = `data-pid="${pid}" data-store="${store}" data-doc="${doc.id}"`;
  // readOnly：本步驟本身不開放編輯（中間步驟）→ 只標一枚「唯讀」徽章，不顯示「編輯」與「修改紀錄」。
  // 非 readOnly：顯示「修改紀錄」+「編輯」（無權限則 disabled 並提示）。（Plan / Paper Outline）
  const histBtn = readOnly ? '' : `<button class="btn btn--ghost btn--sm" data-action="doc-history" ${d}>${icon('clock')}修改紀錄${historyCount ? ` (${historyCount})` : ''}</button>`;
  const editBtn = readOnly
    ? '<span class="tag">唯讀</span>'
    : `<button class="btn btn--sm" data-action="doc-edit" ${d} ${canEdit ? '' : 'disabled title="需研究員以上權限"'}>${icon('edit')}編輯</button>`;
  return `<div class="card doc-card${collapsed ? ' collapsed' : ''}" id="${anchor}" data-doc="${doc.id}">
    <div class="card__head doc-head">
      <button class="doc-toggle" data-action="doc-toggle" data-key="${key}" title="收合 / 展開">${icon('chevron')}</button>
      <h3 data-action="doc-toggle" data-key="${key}">${esc(doc.title)}</h3>
      <div class="spacer"></div>${histBtn}${editBtn}
    </div>
    <div class="card__body"><div class="doc md-body">${renderDocMd(doc.md, anchor, store, doc.base)}</div></div>
  </div>`;
}

// ---- 可編輯 ----
function tableEditor(seg) {
  const align = seg.align || [];
  const headTh = seg.header.map((h, j) =>
    `<th><div class="cell" contenteditable="true">${inline(h)}</div><button class="cellctl" data-action="tbl-del-col" title="刪除此欄">×</button></th>`).join('');
  const body = seg.rows.map((r) =>
    `<tr>${seg.header.map((_, j) => `<td><div class="cell" contenteditable="true">${inline(r[j] || '')}</div></td>`).join('')}<td class="rowctl"><button class="cellctl" data-action="tbl-del-row" title="刪除此列">×</button></td></tr>`).join('');
  return `<div class="doc-seg" data-seg="table">
    <div class="table-wrap"><table class="tbl edit-tbl" data-align="${(seg.header.map((_, j) => align[j] || '')).join(',')}">
      <thead><tr>${headTh}<th class="rowctl"><button class="cellctl add" data-action="tbl-add-col" title="新增欄">＋</button></th></tr></thead>
      <tbody>${body}</tbody>
    </table></div>
    <button class="btn btn--sm" data-action="tbl-add-row">${icon('plus')}新增列</button>
  </div>`;
}

// 編輯態刻意用 renderMarkdown 而非 renderDocMd（唯讀檢視才改寫來源檔案連結）：
// 提交時 htmlToMd 會從 <a href> 反推回 [文字](href)，若編輯態也改寫，使用者一按
// 「確認並提交」就會把 docs/source/… 這種部署路徑寫死進文件內容。
export function renderDocEditor(doc, ctx = {}) {
  const { pid, store = 'moa' } = ctx;
  const anchor = `doc-${store}-${doc.id}`;
  const segs = splitSegments(doc.md).map((s) =>
    s.type === 'table'
      ? tableEditor(s)
      : `<div class="doc-seg" data-seg="prose"><div class="prose-edit doc" contenteditable="true">${renderMarkdown(s.md)}</div></div>`).join('');
  return `<div class="card doc-card editing" id="${anchor}" data-doc="${doc.id}">
    <div class="card__head"><h3>${icon('edit')}編輯：${esc(doc.title)}</h3><div class="spacer"></div>
      <button class="btn btn--sm" data-action="doc-cancel">取消</button>
      <button class="btn btn--success btn--sm" data-action="doc-submit" data-pid="${pid}" data-store="${store}" data-doc="${doc.id}">${icon('check')}確認並提交</button>
    </div>
    <div class="card__body">
      <div class="callout callout--info mb-2">${icon('info')}<div>文字可直接點選修改；表格可逐格編輯、加/刪列與欄。改完按「確認並提交」才會存檔並寫入審計。</div></div>
      <div class="doc-editor" data-doc-editor="${store}-${doc.id}">${segs}</div>
    </div>
  </div>`;
}

// ---- 讀編輯 DOM → md ----
export function collectDocMd(editorEl) {
  const parts = [];
  editorEl.querySelectorAll(':scope > .doc-seg').forEach((seg) => {
    if (seg.dataset.seg === 'prose') {
      parts.push(htmlToMd(seg.querySelector('.prose-edit')).trim());
    } else {
      const table = seg.querySelector('table');
      const align = (table.dataset.align || '').split(',').map((a) => a || null);
      const header = [...table.querySelectorAll('thead th')].filter((th) => !th.classList.contains('rowctl'))
        .map((th) => inlineToMd(th.querySelector('.cell')));
      const rows = [...table.querySelectorAll('tbody tr')].map((tr) =>
        [...tr.querySelectorAll('td')].filter((td) => !td.classList.contains('rowctl'))
          .map((td) => inlineToMd(td.querySelector('.cell'))));
      parts.push(tableToMd(header, align, rows));
    }
  });
  return parts.join('\n\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

// ---- 表格結構操作（純 DOM） ----
function newProseCell(tag) {
  const el = document.createElement(tag);
  el.innerHTML = '<div class="cell" contenteditable="true"></div>';
  return el;
}
function colIndexOf(th) {
  const dataThs = [...th.parentElement.children].filter((x) => !x.classList.contains('rowctl'));
  return dataThs.indexOf(th);
}

register({
  'tbl-add-row': (_ds, e) => {
    const seg = e.target.closest('.doc-seg');
    const table = seg.querySelector('table');
    const cols = table.querySelectorAll('thead th').length - 1; // 扣掉控制欄
    const tr = document.createElement('tr');
    let html = '';
    for (let j = 0; j < cols; j++) html += '<td><div class="cell" contenteditable="true"></div></td>';
    html += '<td class="rowctl"><button class="cellctl" data-action="tbl-del-row" title="刪除此列">×</button></td>';
    tr.innerHTML = html;
    table.querySelector('tbody').appendChild(tr);
  },
  'tbl-del-row': (_ds, e) => {
    const tr = e.target.closest('tr');
    const tbody = tr.parentElement;
    if (tbody.children.length > 1) tr.remove(); // 至少留一列
  },
  'tbl-add-col': (_ds, e) => {
    const table = e.target.closest('table');
    const headRow = table.querySelector('thead tr');
    const th = newProseCell('th');
    th.insertAdjacentHTML('beforeend', '<button class="cellctl" data-action="tbl-del-col" title="刪除此欄">×</button>');
    headRow.insertBefore(th, headRow.querySelector('.rowctl'));
    table.querySelectorAll('tbody tr').forEach((tr) => {
      tr.insertBefore(newProseCell('td'), tr.querySelector('.rowctl'));
    });
    table.dataset.align = (table.dataset.align ? table.dataset.align + ',' : ',');
  },
  'tbl-del-col': (_ds, e) => {
    const th = e.target.closest('th');
    const table = th.closest('table');
    const idx = colIndexOf(th);
    const dataCols = table.querySelectorAll('thead th').length - 1;
    if (dataCols <= 1) return; // 至少留一欄
    th.remove();
    table.querySelectorAll('tbody tr').forEach((tr) => {
      const tds = [...tr.children].filter((x) => !x.classList.contains('rowctl'));
      if (tds[idx]) tds[idx].remove();
    });
    const al = (table.dataset.align || '').split(','); al.splice(idx, 1); table.dataset.align = al.join(',');
  },
});
