// ============================================================
// 候選化合物清單（複選）—— 接在化合物探索 docstage 的 done 視圖尾端
//   版面沿用「初步假設」/ 適應症 picker 的 .hyp-* 樣式，核取方塊用 checkbox：
//   找化合物本來就會帶多個候選進入後續的作用機轉驗證，單選不符實務。
//
//   依 Step 6 的分級順序（A → B → C → C−）呈現，不依綜合分數重排：
//   分級才是研究的權威判定，綜合分數只是四道門檻的加權說明。
//   D 級（已刷除 / 紅海移出）收在可展開摺疊區，唯讀不可選。
//
//   勾選狀態刻意「不寫 store」：這套文件的 markdown 量很大，每點一次就整頁重繪太貴，
//   還會掉捲動位置。改以模組內 pickState + 純 DOM 操作，比照 indicationPicker。
// ============================================================
import { COMPOUND_CANDIDATES, CMP_WEIGHTS, CMP_VIEW, composite, gradeTag } from '../mock/compoundCandidates.js';
import { scoreCell, pmidList, gateTable, culledBox } from './pickerParts.js';
import { register, icon, esc } from '../dom.js';

const pickState = {}; // pid → Set<候選 id>（純 UI 狀態，不持久化）

export const checkboxName = (pid) => `cmp-pick-${pid}`;
export const confirmId = (pid) => `cmp-confirm-${pid}`;

export function candidateById(id) {
  return COMPOUND_CANDIDATES.find((c) => c.id === id) || null;
}

// 目前勾選（優先取本次操作，其次取已存檔的選擇）
export function pickedIds(pipeline, stage) {
  const live = pickState[pipeline.id];
  if (live) return [...live];
  return (stage && Array.isArray(stage.compoundPicks)) ? stage.compoundPicks.slice() : [];
}

const tierTag = (t) => (t ? `<span class="tag">${esc(t)}</span>` : '');

// 配方組合的成分明細表
function memberTable(c) {
  const rows = (c.members || []).map((m) => `<tr>
    <td><b>${esc(m.herb)}</b></td>
    <td>${esc(m.compound)}</td>
    <td>${tierTag(m.tier)}${m.pchembl != null ? ` <span class="mono">${m.pchembl.toFixed(2)}</span>` : ''}</td>
    <td>${esc(m.target)}</td>
  </tr>`).join('');
  return `<div class="table-wrap"><table class="tbl hyp-score">
    <thead><tr><th style="width:10ch">藥材</th><th>驅動化合物</th><th style="width:14ch">效價</th><th>靶點 / 節點</th></tr></thead>
    <tbody>${rows}</tbody></table></div>`;
}

// 證據摘要（效價 / 方向 / 靶點契合 / 泛活性 / 安全）
function evidenceTable(c) {
  const p = c.potency;
  const potency = p
    ? `<b>${esc(p.tier)}</b>${p.pchembl != null ? ` · pchembl <b>${p.pchembl.toFixed(2)}</b>` : ''} —— ${esc(p.compound)}${p.assay ? `（${esc(p.assay)}）` : ''}`
    : '<span class="muted">無實測效價（純表現型 / 文獻證據）</span>';
  const dir = c.direction
    ? `${esc(c.direction.dir)}${c.direction.pmids && c.direction.pmids.length ? ` · PMID ${pmidList(c.direction.pmids)}` : ''}${c.direction.note ? `<div class="muted" style="font-size:var(--fs-xs)">${esc(c.direction.note)}</div>` : ''}`
    : '—';
  const cov = c.coverage
    ? `${(c.coverage.targets || []).map((t) => `<span class="tag mono">${esc(t)}</span>`).join(' ') || '—'}<div class="muted" style="font-size:var(--fs-xs)">${esc(c.coverage.note)}</div>`
    : '—';
  const prom = c.promiscuity
    ? `${c.promiscuity.activeTargets != null ? `活性靶點數 <b class="mono">${c.promiscuity.activeTargets}</b>` : '<span class="muted">不適用</span>'}<div class="muted" style="font-size:var(--fs-xs)">${esc(c.promiscuity.note)}</div>`
    : '—';
  const safety = c.safety
    ? `${c.safety.flags.length ? c.safety.flags.map((f) => `<span class="tag tag--warning">${esc(f)}</span>`).join(' ') : '<span class="tag tag--success">無旗標</span>'}<div class="muted" style="font-size:var(--fs-xs)">${esc(c.safety.note)}</div>`
    : '—';
  return `<div class="table-wrap"><table class="tbl hyp-score"><tbody>
    <tr><th style="width:12ch">機制軸</th><td>${esc(c.axis)}${c.target && c.target !== '—' ? ` · 靶點 <span class="mono">${esc(c.target)}</span>` : ''}</td></tr>
    <tr><th>① 效價</th><td>${potency}</td></tr>
    <tr><th>② 方向</th><td>${dir}</td></tr>
    <tr><th>③ 靶點契合</th><td>${cov}</td></tr>
    <tr><th>泛活性檢查</th><td>${prom}</td></tr>
    <tr><th>④ 安全</th><td>${safety}</td></tr>
  </tbody></table></div>`;
}

// 一列可勾選候選
function candidateRow(c, i, pid, { locked, picked }) {
  const comp = composite(c.scores);
  const narr = (c.detail || []).map((t) => `<p>${esc(t)}</p>`).join('');
  const isFormula = c.kind === 'formula';
  const kindTag = isFormula
    ? `<span class="tag tag--info">配方組合 · ${c.herbs.length} 味</span>`
    : `<span class="tag">${esc(c.herb || '—')}</span>`;
  const check = `<input type="checkbox" class="ind-check" name="${checkboxName(pid)}" value="${esc(c.id)}"
    data-action="pick-compound" data-pid="${pid}" ${picked ? 'checked' : ''} ${locked ? 'disabled' : ''}
    aria-label="選取「${esc(c.name)}」作為本研究專案要驗證的化合物" />`;
  return `<div class="hyp-row${picked ? ' is-picked' : ''}">${check}<details class="hyp">
    <summary class="hyp__sum">
      <span class="hyp__rank">${i + 1}</span>
      <span class="hyp__title">${esc(c.name)}${c.recommended ? ' <span class="tag tag--success">AI 最推薦</span>' : ''}</span>
      <span class="hyp__tags">${kindTag}<span class="tag">${esc(c.axis)}</span></span>
      <span class="hyp__score">${scoreCell(comp)}</span>
      <span class="tag ${gradeTag(c.grade)} ind-grade">${esc(c.grade)}</span>
      <span class="hyp__chev">${icon('chevron')}</span>
    </summary>
    <div class="hyp__body">
      ${isFormula ? `<section class="hyp__sec"><h4>組合成分（跨藥材收斂）</h4>${memberTable(c)}</section>` : ''}
      <section class="hyp__sec"><h4>證據摘要（Step 6 四道門檻）</h4>${evidenceTable(c)}</section>
      <section class="hyp__sec"><h4>判讀與誠實限制</h4><div class="hyp__narr">${narr}</div></section>
      <section class="hyp__sec"><h4>綜合分數怎麼得出</h4>${gateTable(CMP_WEIGHTS, c.scores, comp)}</section>
    </div>
  </details></div>`;
}

// 一列已刷除 / 移出候選（唯讀）
function culledRow(c) {
  const narr = (c.detail || []).map((t) => `<p>${esc(t)}</p>`).join('');
  const p = c.potency;
  const prom = c.promiscuity && c.promiscuity.activeTargets != null
    ? `<span class="tag">活性靶點 ${c.promiscuity.activeTargets}</span>` : '';
  return `<div class="hyp-row"><input type="checkbox" class="ind-check" disabled aria-hidden="true" tabindex="-1" /><details class="hyp">
    <summary class="hyp__sum">
      <span class="hyp__rank">—</span>
      <span class="hyp__title">${esc(c.name)}</span>
      <span class="hyp__tags"><span class="tag tag--warning">${esc(c.reason)}</span>${prom}${p ? `<span class="tag">最高效價 ${p.pchembl.toFixed(2)}</span>` : ''}</span>
      <span class="tag ind-grade">D</span>
      <span class="hyp__chev">${icon('chevron')}</span>
    </summary>
    <div class="hyp__body"><section class="hyp__sec"><h4>刷除 / 移出理由</h4><div class="hyp__narr">${narr}</div></section></div>
  </details></div>`;
}

// ---- 主渲染：回傳一張 doc-card（刻意不放 .doc-toggle，故不受「全部收合 / 展開」影響）----
export function renderCompoundPicker(pipeline, idx, { locked = false, allowed = true } = {}) {
  const pid = pipeline.id;
  const stage = pipeline.stages[idx];
  const sel = COMPOUND_CANDIDATES.filter((c) => !c.culled);
  const culled = COMPOUND_CANDIDATES.filter((c) => c.culled);
  const picked = pickedIds(pipeline, stage);
  const pickedSet = new Set(picked);

  const head = locked
    ? `<div class="callout callout--success mb-2">${icon('check')}<div>本研究專案已選定的化合物標的為 <b>${esc(pipeline.compoundName || '—')}</b>。下列為當時的完整候選清單，供回顧比較。</div></div>`
    : `<div class="callout callout--info mb-2">${icon('info')}<div>${esc(CMP_VIEW.note)}<br>依分級順序（A → B → C → C−）排列，非依綜合分數重排——<b>分級才是四道門檻的權威判定</b>。點各列可展開證據與誠實限制。</div></div>`;

  const rows = sel.map((c, i) => candidateRow(c, i, pid, { locked, picked: pickedSet.has(c.id) })).join('');

  const btnRow = locked ? '' : `<div class="btn-row" style="margin-top:16px">
    <button class="btn btn--primary" id="${confirmId(pid)}" data-action="confirm-compound" data-pid="${pid}" data-idx="${idx}"
      ${picked.length && allowed ? '' : 'disabled'} ${!allowed ? 'title="需研究員以上權限"' : (picked.length ? '' : 'title="請至少勾選一個候選"')}>
      ${icon('check')}確認選取的化合物並進入下一步${icon('chevron')}
    </button>
    <span class="muted" id="${confirmId(pid)}-n" style="font-size:var(--fs-xs);align-self:center">已選 ${picked.length} 項</span>
  </div>`;

  return `<div class="card doc-card" id="pick-compound" data-doc="pick-compound">
    <div class="card__head"><h3 style="margin-left:26px">選定候選化合物（${sel.length} 條候選，可複選）</h3></div>
    <div class="card__body">${head}<div class="hyp-list cmp-list">${rows}</div>${culledBox(culled.length, culled.map(culledRow).join(''))}${btnRow}</div>
  </div>`;
}

// ---- 動作：只改 DOM，不寫 store、不重繪 ----
register({
  'pick-compound': (ds, e) => {
    const set = pickState[ds.pid] || (pickState[ds.pid] = new Set(
      [...document.querySelectorAll(`.cmp-list input[name="${checkboxName(ds.pid)}"]:checked`)].map((el) => el.value),
    ));
    if (e.target.checked) set.add(e.target.value); else set.delete(e.target.value);
    const row = e.target.closest('.hyp-row');
    if (row) row.classList.toggle('is-picked', e.target.checked);
    const btn = document.getElementById(confirmId(ds.pid));
    if (btn) {
      btn.disabled = set.size === 0;
      if (set.size) btn.removeAttribute('title'); else btn.title = '請至少勾選一個候選';
    }
    const n = document.getElementById(`${confirmId(ds.pid)}-n`);
    if (n) n.textContent = `已選 ${set.size} 項`;
  },
});
