// 儀表板
import { getState } from '../store.js';
import { STAGES } from '../config/pipelineStages.js';
import { miniProgress } from '../components/miniProgress.js';
import { icon, esc, fmtDate } from '../dom.js';

function stat(label, value, foot, ic) {
  return `<div class="stat">
    <div class="between"><div class="stat__label">${label}</div><div class="stat__ic">${icon(ic)}</div></div>
    <div class="stat__value">${value}</div>
    <div class="stat__foot">${foot}</div>
  </div>`;
}

export function render() {
  const s = getState();
  const researchCount = new Set(s.pipelines.map((p) => p.researchId)).size;
  const active = s.pipelines.filter((p) => p.currentStageIndex < p.stages.length);
  const doneStages = s.pipelines.reduce((n, p) => n + p.stages.filter((x) => x.status === 'done').length, 0);

  const tiles = [
    stat('研究數量', researchCount, `共 ${s.pipelines.length} 條分支`, 'grid'),
    stat('進行中分支', active.length, `共 ${s.pipelines.length} 條分支`, 'flow'),
    stat('已完成研究步驟', doneStages, '跨所有研究累計', 'check'),
    stat('系統使用者', s.users.length, `${s.roles.length} 種角色`, 'users'),
  ].join('');

  // 各階段分佈
  const dist = STAGES.map((cfg, i) => {
    const cnt = s.pipelines.filter((p) => p.currentStageIndex === i).length;
    return { label: cfg.short, cnt };
  });
  const maxCnt = Math.max(1, ...dist.map((d) => d.cnt));
  const distRows = dist.map((d) => `
    <div class="flex" style="gap:12px">
      <div style="width:88px;font-size:var(--fs-sm);color:var(--text-2)">${d.label}</div>
      <div class="progress" style="flex:1"><i style="width:${(d.cnt / maxCnt) * 100}%"></i></div>
      <div class="mono" style="width:24px;text-align:right;color:var(--text-3)">${d.cnt}</div>
    </div>`).join('');

  const rows = s.pipelines.map((p) => `<tr class="row-link" onclick="location.hash='#/projects/${p.id}'">
      <td><b>${esc(p.name)}</b><div class="muted" style="font-size:var(--fs-xs)">${esc(p.createdBy)}</div></td>
      <td style="min-width:280px">${miniProgress(p)}</td>
      <td class="muted">${fmtDate(p.createdAt)}</td>
    </tr>`).join('');

  const body = `
    <div class="page-head">
      <div><h1>儀表板</h1><div class="sub">研究流程平台總覽</div></div>
      <div class="page-head__actions">
        <a class="btn btn--primary" href="#/new-project">${icon('plus')}建立研究</a>
      </div>
    </div>
    <div class="grid cols-4" style="margin-bottom:16px">${tiles}</div>
    <div class="grid cols-3">
      <div class="card" style="grid-column:span 2">
        <div class="card__head"><h3>研究流程</h3><span class="sub">點擊列可進入研究專案詳情</span></div>
        <div class="card__body tight"><div class="table-wrap"><table class="tbl">
          <thead><tr><th>名稱</th><th>進度</th><th>建立日期</th></tr></thead>
          <tbody>${rows || '<tr><td colspan="3" class="muted text-c" style="padding:24px">尚無研究專案</td></tr>'}</tbody>
        </table></div></div>
      </div>
      <div class="card">
        <div class="card__head"><h3>階段分佈</h3></div>
        <div class="card__body"><div class="stack" style="gap:10px">${distRows}</div></div>
      </div>
    </div>`;

  return { crumbs: [{ label: '儀表板' }], body };
}
