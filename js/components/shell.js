// ERP 外殼：側邊欄導覽 + 頂部列
import { getState, currentUser, currentRole } from '../store.js';
import { icon, esc, initials } from '../dom.js';
import { KB_INDEX } from '../mock/kbIndex.js';

const NAV = [
  { group: '主功能' },
  { key: 'dashboard', label: '儀表板', icon: 'grid', href: '#/' },
  { key: 'new-pipeline', label: '建立研究', icon: 'plus', href: '#/new-project' },
  { key: 'pipelines', label: '研究流程', icon: 'flow', href: '#/projects', badge: 'activePipelines' },
  { key: 'kb', label: '知識庫', icon: 'book', href: '#/kb', badge: 'kbCards' },
  { group: '系統' },
  { key: 'admin', label: '系統管理', icon: 'shield', href: '#/admin' },
  { key: 'audit', label: '歷史紀錄', icon: 'clock', href: '#/audit' },
];

function badgeValue(name) {
  const s = getState();
  if (name === 'activePipelines') {
    return s.pipelines.filter((p) => p.currentStageIndex < p.stages.length).length;
  }
  if (name === 'kbCards') return KB_INDEX.cards.length;
  return 0;
}

export function renderShell(view, activeKey) {
  const s = getState();
  const u = currentUser();
  const role = currentRole();

  const nav = NAV.map((item) => {
    if (item.group) return `<div class="nav__group">${item.group}</div>`;
    const active = item.key === activeKey ? 'active' : '';
    const badge = item.badge ? `<span class="badge ${active ? '' : 'badge--muted'}">${badgeValue(item.badge)}</span>` : '';
    return `<a class="nav__item ${active}" href="${item.href}">${icon(item.icon)}<span>${item.label}</span>${badge}</a>`;
  }).join('');

  const roleName = (id) => (s.roles.find((r) => r.id === id) || {}).name || id;
  const userOptions = s.users.filter((x) => x.active).map((x) =>
    `<option value="${x.id}" ${x.id === u.id ? 'selected' : ''}>${esc(x.name)}（${esc(roleName(x.roleId))}）</option>`).join('');

  const crumbs = (view.crumbs || []).map((c, i, arr) => {
    const last = i === arr.length - 1;
    const node = last ? `<b>${esc(c.label)}</b>` : (c.href ? `<a href="${c.href}">${esc(c.label)}</a>` : esc(c.label));
    return `${node}${last ? '' : '<span class="sep">/</span>'}`;
  }).join('');

  return `
  <div class="shell">
    <aside class="sidebar">
      <div class="sidebar__brand">
        <div class="sidebar__logo">RF</div>
        <div><b>ResearchFlow</b><span>研究流程平台</span></div>
      </div>
      <nav class="nav">${nav}</nav>
      <div class="sidebar__foot">Demo · v0.1 · 前端模擬</div>
    </aside>
    <div class="main">
      <header class="topbar">
        <div class="crumbs">${crumbs}</div>
        <div class="topbar__right">
          <button class="btn btn--ghost btn--sm" data-action="reset-data" title="還原為範例資料">${icon('refresh')}重置資料</button>
          <div class="role-select" title="切換使用者（扮演不同身分 / 簽核者）">
            ${icon('users')}
            <select data-action="switch-user" aria-label="切換使用者">${userOptions}</select>
          </div>
          <div class="avatar" title="${esc(u.name)}（${esc(role ? role.name : '')}）">${esc(initials(u.name))}</div>
        </div>
      </header>
      <main class="content" id="view-root">${view.body}</main>
    </div>
  </div>`;
}
