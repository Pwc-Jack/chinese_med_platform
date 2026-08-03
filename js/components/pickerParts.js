// ============================================================
// 候選清單 picker 的共用零件（適應症 picker / 化合物 picker 共用）
//   兩個 picker 的版面沿用「初步假設」那張可展開清單的 .hyp-* 樣式；
//   證據表格因為判準不同（跨藥材 vs 靶點契合）而各自實作，
//   分數表與小工具則抽到這裡共用。
// ============================================================
import { icon, esc } from '../dom.js';

export const scoreCell = (v) => `<div class="flex" style="gap:8px"><div class="progress" style="width:70px"><i style="width:${v * 100}%"></i></div><span class="mono muted" style="font-size:var(--fs-xs)">${v.toFixed(2)}</span></div>`;

export const pmidLink = (id) => `<a class="mono" href="https://pubmed.ncbi.nlm.nih.gov/${esc(id)}/" target="_blank" rel="noopener">${esc(id)}</a>`;

export const pmidList = (ids) => (ids && ids.length ? ids.map(pmidLink).join('、') : '');

// 四道門檻的得分明細表（weights 由各 picker 傳入：IND_WEIGHTS / CMP_WEIGHTS）
export function gateTable(weights, scores, comp) {
  const rows = weights.map((d) => {
    const s = scores[d.k] ?? 0;
    return `<tr>
      <td>${esc(d.gate)}</td>
      <td>${esc(d.dim)}<div class="muted" style="font-size:var(--fs-xs)">${esc(d.src)}</div></td>
      <td class="num">${d.w.toFixed(2)}</td>
      <td class="num">${s.toFixed(2)}</td>
      <td class="num">${(d.w * s).toFixed(3)}</td>
    </tr>`;
  }).join('');
  return `<div class="table-wrap"><table class="tbl hyp-score">
    <thead><tr><th>門檻</th><th>判準（來源）</th><th>權重</th><th>該候選得分</th><th>加權貢獻</th></tr></thead>
    <tbody>${rows}
      <tr class="hyp-score__sum"><td colspan="2"><b>綜合分數</b></td><td class="num">1.00</td><td class="num">—</td><td class="num"><b>${comp.toFixed(2)}</b></td></tr>
    </tbody></table></div>`;
}

// 已刷除候選的摺疊區外框（內容由各 picker 提供）
export function culledBox(count, rowsHtml, note = '刷除清單本身也是交付物，不做靜默截斷') {
  if (!count) return '';
  return `<details class="hyp ind-culled">
    <summary class="hyp__sum">
      <span class="hyp__title">已刷除 / 移出 ${count} 條（唯讀，不可選）</span>
      <span class="hyp__tags"><span class="tag">${esc(note)}</span></span>
      <span class="hyp__chev">${icon('chevron')}</span>
    </summary>
    <div class="hyp__body"><div class="hyp-list" style="margin-top:12px">${rowsHtml}</div></div>
  </details>`;
}
