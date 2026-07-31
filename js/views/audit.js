// 系統管理：歷史紀錄總表（全站所有內容編輯）
import { getState } from '../store.js';
import { openEntryModal, APPROVAL_ACTION } from '../components/auditUI.js';
import { register, icon, esc, fmtDateTime, initials } from '../dom.js';

export function render() {
  const log = [...getState().auditLog].reverse(); // 最新在上
  const editors = new Set(log.map((e) => e.userId)).size;
  const pipes = new Set(log.map((e) => e.pipelineId)).size;

  const rows = log.map((e) => `
    <tr class="row-link" data-action="audit-view" data-id="${e.id}">
      <td class="muted" style="white-space:nowrap">${fmtDateTime(e.ts)}</td>
      <td><div class="flex"><div class="avatar" style="width:26px;height:26px;font-size:11px">${esc(initials(e.userName))}</div><b>${esc(e.userName)}</b></div></td>
      <td>${esc(e.pipelineName)}</td>
      <td><span class="tag">${esc(e.stageLabel || 'MOA')}</span></td>
      <td>${e.kind === 'approval'
        ? `<span class="tag tag--warning">簽核 · ${esc(APPROVAL_ACTION[e.action] || e.action)}</span>`
        : `<span class="tag tag--brand">${esc(e.docTitle)}</span>`}</td>
      <td style="text-align:right">${icon('chevron', 'muted')}</td>
    </tr>`).join('');

  const body = `
    <div class="page-head">
      <div><h1>歷史紀錄</h1><div class="sub">所有內容編輯的變更紀錄（誰、何時、在哪個區塊、改了什麼）</div></div>
    </div>
    <div class="grid cols-3" style="margin-bottom:16px">
      <div class="stat"><div class="between"><div class="stat__label">變更筆數</div><div class="stat__ic">${icon('clock')}</div></div><div class="stat__value">${log.length}</div></div>
      <div class="stat"><div class="between"><div class="stat__label">參與編輯者</div><div class="stat__ic">${icon('users')}</div></div><div class="stat__value">${editors}</div></div>
      <div class="stat"><div class="between"><div class="stat__label">涉及研究專案</div><div class="stat__ic">${icon('flow')}</div></div><div class="stat__value">${pipes}</div></div>
    </div>
    <div class="card"><div class="card__head">${icon('shield')}<h3>變更紀錄</h3><span class="sub">點擊任一列查看前後差異</span></div>
      <div class="card__body tight"><div class="table-wrap"><table class="tbl">
        <thead><tr><th>時間</th><th>使用者</th><th>研究專案</th><th>步驟</th><th>區塊</th><th></th></tr></thead>
        <tbody>${rows || '<tr><td colspan="6" class="empty">尚無任何內容編輯紀錄</td></tr>'}</tbody>
      </table></div></div>
    </div>`;

  return { crumbs: [{ label: '歷史紀錄' }], body };
}

register({
  'audit-view': (ds) => {
    const e = getState().auditLog.find((x) => x.id === ds.id);
    if (e) openEntryModal(e);
  },
});
