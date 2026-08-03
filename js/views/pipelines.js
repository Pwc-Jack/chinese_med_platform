// 研究流程列表：一列一「研究」，可點擊展開其所有分支（分支才有進度，依更新日期排序）
import { getState } from '../store.js';
import { miniProgress } from '../components/miniProgress.js';
import { branchesOf } from '../config/branch.js';
import { scenarioOf } from '../config/pipelineStages.js';
import { register, rerender, icon, esc, fmtDate } from '../dom.js';

const expanded = new Set(); // 已展開的 researchId

export function render() {
  const s = getState();

  // 依 researchId 分組（保留出現順序）
  const groups = new Map();
  s.pipelines.forEach((p) => {
    const rid = p.researchId || p.id;
    if (!groups.has(rid)) groups.set(rid, []);
    groups.get(rid).push(p);
  });

  // 研究依「最近更新的分支」新→舊排序
  const latest = (branches) => branches.reduce((m, b) => {
    const t = b.updatedAt || b.createdAt || '';
    return t > m ? t : m;
  }, '');
  const researches = [...groups.entries()].sort((a, b) => latest(b[1]).localeCompare(latest(a[1])));

  const rows = researches.map(([rid, branches]) => {
    const head = branches[0];
    const open = expanded.has(rid);
    const sorted = branchesOf(s.pipelines, rid); // 依更新日期新→舊

    const sc = scenarioOf(head);
    const researchRow = `<tr class="row-link" data-action="toggle-research" data-rid="${rid}">
      <td><span class="flex" style="gap:8px;align-items:center">
        <span class="doc-toggle" style="transform:rotate(${open ? 90 : 0}deg);transition:transform .15s">${icon('chevron')}</span>
        <span><b>${esc(head.researchName || head.name)}</b>
          <div class="muted" style="font-size:var(--fs-xs)">建立者 ${esc(head.createdBy)}</div></span>
      </span></td>
      <td><span class="tag tag--info" title="已知${esc(sc.known)}，求${esc(sc.want)}">${icon(sc.icon)}${esc(sc.label)}</span>
        <span class="pill" style="margin-left:6px">${icon('layers')} ${branches.length} 條分支</span></td>
      <td class="muted" style="font-size:var(--fs-xs)">${open ? '' : '點擊展開分支'}</td>
      <td class="muted">${fmtDate(latest(branches))}</td>
    </tr>`;

    const branchRows = open ? sorted.map((b) => {
      const from = b.parentId ? branches.find((x) => x.id === b.parentId) : null;
      const fromNote = b.parentId
        ? `<span class="muted" style="font-size:var(--fs-xs)">來自 ${esc(from ? from.branchName : '—')}${b.branchFromLabel ? ` · 從 ${esc(b.branchFromLabel)}` : ''}</span>`
        : `<span class="muted" style="font-size:var(--fs-xs)">起始分支</span>`;
      return `<tr class="row-link branch-row" onclick="location.hash='#/projects/${b.id}'">
        <td style="padding-left:40px"><b>${esc(b.branchName)}</b><div>${fromNote}</div></td>
        <td colspan="2" style="min-width:280px">${miniProgress(b)}</td>
        <td class="muted">更新 ${fmtDate(b.updatedAt || b.createdAt)}</td>
      </tr>`;
    }).join('') : '';

    return researchRow + branchRows;
  }).join('');

  const body = `
    <div class="page-head">
      <div><h1>研究流程</h1><div class="sub">所有進行中與已完成的研究（點擊研究可展開其分支）</div></div>
      <div class="page-head__actions">
        <a class="btn btn--primary" href="#/new-project">${icon('plus')}建立研究</a>
      </div>
    </div>
    <div class="card"><div class="card__body tight"><div class="table-wrap"><table class="tbl">
      <thead><tr><th>研究 / 分支</th><th>情境 / 進度</th><th>狀態</th><th>更新日期</th></tr></thead>
      <tbody>${rows || '<tr><td colspan="4" class="empty">尚無研究</td></tr>'}</tbody>
    </table></div></div></div>`;

  return { crumbs: [{ label: '研究流程' }], body };
}

register({
  'toggle-research': (ds) => {
    if (expanded.has(ds.rid)) expanded.delete(ds.rid); else expanded.add(ds.rid);
    rerender();
  },
});
