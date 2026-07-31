// ============================================================
// Result / 報告區塊渲染 + 進入下一步按鈕（filter/proposal/report/docstage 共用）
// ============================================================
import { icon, esc } from '../dom.js';

// Result / 報告區塊共用渲染器（doc / figure / table / manual）
export function renderBlocks(blocks) {
  const ic = { doc: 'doc', figure: 'image', table: 'table', manual: 'book' };
  return blocks.map((b) => {
    let inner = '';
    if (b.type === 'figure') inner = `<div class="figure">${b.svg}<figcaption>${esc(b.caption || '')}</figcaption></div>`;
    else if (b.type === 'table') inner = b.html;
    else inner = `<div class="doc">${b.body}</div>`;
    return `<div class="result-block">
      <div class="result-block__head">${icon(ic[b.type] || 'doc')}${esc(b.title)}</div>
      <div class="result-block__body">${inner}</div>
    </div>`;
  }).join('');
}

export function advanceBtn(pid, allowed, label = '進入下一步', pass = false) {
  const dis = allowed ? '' : 'disabled title="需研究員以上權限"';
  return `<div class="btn-row" style="margin-top:16px">
    <button class="btn btn--primary" data-action="advance-stage" data-pid="${pid}" ${pass ? 'data-pass="1"' : ''} ${dis}>${label}${icon('chevron')}</button>
  </div>`;
}
