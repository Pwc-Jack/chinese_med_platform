// ============================================================
// 適應症候選清單（單選）—— 接在適應症 docstage 的 done 視圖尾端
//   版面沿用「初步假設」那張可展開清單的 .hyp-* 樣式，但核取方塊換成 radio。
//   依 Step 6 的分級順序（A → B → C → C−）呈現，不依綜合分數重排：
//   分級才是研究的權威判定，綜合分數只是四道門檻的加權說明。
//   D 級（已刷除）收在可展開摺疊區，唯讀不可選 —— 刷除清單本身也是交付物。
//
//   選取狀態刻意「不寫 store」：適應症這套文件約 90 KB markdown / 9 張卡，
//   每點一次 radio 就整頁重繪太貴，還會掉捲動位置。改以模組內 pickState +
//   純 DOM 操作，比照 pipelineDetail 的 viewState。
// ============================================================
import { INDICATION_CANDIDATES, IND_WEIGHTS, IND_VIEW, composite, gradeTag } from '../mock/indicationCandidates.js';
import { register, icon, esc } from '../dom.js';

const pickState = {}; // pid → 候選 id（純 UI 狀態，不持久化）

export const radioName = (pid) => `ind-pick-${pid}`;
export const confirmId = (pid) => `ind-confirm-${pid}`;

// 目前選取（優先取本次操作，其次取已存檔的選擇）
export function pickedId(pipeline, stage) {
  return pickState[pipeline.id] ?? (stage && stage.indicationPick) ?? null;
}

// 供 pipelineDetail 的 confirm 動作查表
export function candidateById(id) {
  return INDICATION_CANDIDATES.find((c) => c.id === id) || null;
}

const scoreCell = (v) => `<div class="flex" style="gap:8px"><div class="progress" style="width:70px"><i style="width:${v * 100}%"></i></div><span class="mono muted" style="font-size:var(--fs-xs)">${v.toFixed(2)}</span></div>`;

const pmidLink = (id) => `<a class="mono" href="https://pubmed.ncbi.nlm.nih.gov/${esc(id)}/" target="_blank" rel="noopener">${esc(id)}</a>`;

// 四道門檻的得分明細（沿用初步假設的 .hyp-score 表格版型）
function gateTable(c) {
  const comp = composite(c.scores);
  const rows = IND_WEIGHTS.map((d) => {
    const s = c.scores[d.k] ?? 0;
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

// 證據摘要（效價 / 方向 / 跨藥材 / 安全）
function evidenceTable(c) {
  const p = c.potency;
  const potency = p
    ? `<b>${esc(p.tier)}</b> · pchembl <b>${p.pchembl.toFixed(2)}</b> —— ${esc(p.compound)}（${esc(p.herb)}）`
    : '<span class="muted">無實測效價（純表現型或無分子靶點）</span>';
  const dir = c.direction
    ? `${esc(c.direction.dir)}${c.direction.pmids && c.direction.pmids.length ? ` · PMID ${c.direction.pmids.map(pmidLink).join('、')}` : ''}${c.direction.note ? `<div class="muted" style="font-size:var(--fs-xs)">${esc(c.direction.note)}</div>` : ''}`
    : '—';
  const conv = c.convergence
    ? `${c.convergence.herbs.map((h) => esc(h)).join('、')}（${c.convergence.herbs.length} 味）<div class="muted" style="font-size:var(--fs-xs)">${esc(c.convergence.note)}</div>`
    : '—';
  const safety = c.safety
    ? `${c.safety.flags.length ? c.safety.flags.map((f) => `<span class="tag tag--warning">${esc(f)}</span>`).join(' ') : '<span class="tag tag--success">無旗標</span>'}<div class="muted" style="font-size:var(--fs-xs)">${esc(c.safety.note)}</div>`
    : '—';
  return `<div class="table-wrap"><table class="tbl hyp-score"><tbody>
    <tr><th style="width:12ch">機制軸</th><td>${esc(c.axis)}${c.target && c.target !== '—' ? ` · 靶點 <span class="mono">${esc(c.target)}</span>` : ''}</td></tr>
    <tr><th>① 效價</th><td>${potency}</td></tr>
    <tr><th>② 方向</th><td>${dir}</td></tr>
    <tr><th>③ 跨藥材</th><td>${conv}</td></tr>
    <tr><th>④ 安全</th><td>${safety}</td></tr>
  </tbody></table></div>`;
}

// 一列可選候選
function candidateRow(c, i, pid, { locked, picked }) {
  const comp = composite(c.scores);
  const narr = (c.detail || []).map((t) => `<p>${esc(t)}</p>`).join('');
  const also = (c.alsoFor || []).length
    ? `<span class="tag">同軸 · ${esc(c.alsoFor.join('、'))}</span>` : '';
  const radio = `<input type="radio" class="ind-check" name="${radioName(pid)}" value="${esc(c.id)}"
    data-action="pick-indication" data-pid="${pid}" ${picked ? 'checked' : ''} ${locked ? 'disabled' : ''}
    aria-label="選擇「${esc(c.name)}」作為本研究專案的適應症" />`;
  return `<div class="hyp-row${picked ? ' is-picked' : ''}">${radio}<details class="hyp">
    <summary class="hyp__sum">
      <span class="hyp__rank">${i + 1}</span>
      <span class="hyp__title">${esc(c.name)}${c.recommended ? ' <span class="tag tag--success">AI 最推薦</span>' : ''}</span>
      <span class="hyp__tags"><span class="tag">${esc(c.axis)}</span>${also}</span>
      <span class="hyp__score">${scoreCell(comp)}</span>
      <span class="tag ${gradeTag(c.grade)} ind-grade">${esc(c.grade)}</span>
      <span class="hyp__chev">${icon('chevron')}</span>
    </summary>
    <div class="hyp__body">
      <section class="hyp__sec"><h4>證據摘要（Step 6 四道門檻）</h4>${evidenceTable(c)}</section>
      <section class="hyp__sec"><h4>判讀與誠實限制</h4><div class="hyp__narr">${narr}</div></section>
      <section class="hyp__sec"><h4>綜合分數怎麼得出</h4>${gateTable(c)}</section>
    </div>
  </details></div>`;
}

// 一列已刷除候選（唯讀）
function culledRow(c, i) {
  const narr = (c.detail || []).map((t) => `<p>${esc(t)}</p>`).join('');
  const p = c.potency;
  return `<div class="hyp-row"><input type="radio" class="ind-check" disabled aria-hidden="true" tabindex="-1" /><details class="hyp">
    <summary class="hyp__sum">
      <span class="hyp__rank">—</span>
      <span class="hyp__title">${esc(c.name)}</span>
      <span class="hyp__tags"><span class="tag tag--warning">${esc(c.reason)}</span>${p ? `<span class="tag">最高效價 ${p.pchembl.toFixed(2)} · ${esc(p.compound)}</span>` : ''}</span>
      <span class="tag ind-grade">D</span>
      <span class="hyp__chev">${icon('chevron')}</span>
    </summary>
    <div class="hyp__body"><section class="hyp__sec"><h4>刷除理由</h4><div class="hyp__narr">${narr}</div></section></div>
  </details></div>`;
}

// ---- 主渲染：回傳一張 doc-card（刻意不放 .doc-toggle，故不受「全部收合 / 展開」影響）----
export function renderIndicationPicker(pipeline, idx, { locked = false, allowed = true } = {}) {
  const pid = pipeline.id;
  const stage = pipeline.stages[idx];
  const sel = INDICATION_CANDIDATES.filter((c) => !c.culled);
  const culled = INDICATION_CANDIDATES.filter((c) => c.culled);
  const picked = pickedId(pipeline, stage);
  const chosen = picked ? candidateById(picked) : null;

  const head = locked
    ? `<div class="callout callout--success mb-2">${icon('check')}<div>本研究專案的適應症已選定為 <b>${esc((chosen && chosen.name) || pipeline.indicationName || '—')}</b>。下列為當時的完整候選清單，供回顧比較。</div></div>`
    : `<div class="callout callout--info mb-2">${icon('info')}<div>${esc(IND_VIEW.note)}<br>依分級順序（A → B → C → C−）排列，非依綜合分數重排——<b>分級才是四道門檻的權威判定</b>。點各列可展開證據與誠實限制。</div></div>`;

  const rows = sel.map((c, i) => candidateRow(c, i, pid, { locked, picked: picked === c.id })).join('');

  const culledBox = culled.length ? `<details class="hyp ind-culled">
    <summary class="hyp__sum">
      <span class="hyp__title">已刷除 ${culled.length} 條（唯讀，不可選）</span>
      <span class="hyp__tags"><span class="tag">刷除清單本身也是交付物，不做靜默截斷</span></span>
      <span class="hyp__chev">${icon('chevron')}</span>
    </summary>
    <div class="hyp__body"><div class="hyp-list" style="margin-top:12px">${culled.map(culledRow).join('')}</div></div>
  </details>` : '';

  const btnRow = locked ? '' : `<div class="btn-row" style="margin-top:16px">
    <button class="btn btn--primary" id="${confirmId(pid)}" data-action="confirm-indication" data-pid="${pid}" data-idx="${idx}"
      ${picked && allowed ? '' : 'disabled'} ${!allowed ? 'title="需研究員以上權限"' : (picked ? '' : 'title="請先選擇一個適應症"')}>
      ${icon('check')}確認此適應症並進入下一步${icon('chevron')}
    </button>
  </div>`;

  return `<div class="card doc-card" id="pick-indication" data-doc="pick-indication">
    <div class="card__head"><h3 style="margin-left:26px">選定適應症（${sel.length} 條候選擇一）</h3></div>
    <div class="card__body">${head}<div class="hyp-list ind-list">${rows}</div>${culledBox}${btnRow}</div>
  </div>`;
}

// ---- 動作：只改 DOM，不寫 store、不重繪 ----
register({
  'pick-indication': (ds, e) => {
    pickState[ds.pid] = e.target.value;
    const btn = document.getElementById(confirmId(ds.pid));
    if (btn) { btn.disabled = false; btn.removeAttribute('title'); }
    document.querySelectorAll('.ind-list > .hyp-row')
      .forEach((r) => r.classList.toggle('is-picked', r.contains(e.target)));
  },
});
