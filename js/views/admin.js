// 系統管理：使用者管理 + 角色權限矩陣
import { getState, update } from '../store.js';
import { can, ACTIONS, ROLE_ACTIONS, roleHas } from '../config/permissions.js';
import { WETLAB_APPROVAL_POLICY } from '../config/approvalPolicy.js';
import { openModal, closeModal } from '../components/modal.js';
import { toast } from '../components/toast.js';
import { register, icon, esc, uid, val, initials } from '../dom.js';

export function render() {
  const s = getState();
  const manage = can('admin.manage');

  const roleName = (id) => (s.roles.find((r) => r.id === id) || {}).name || id;

  const userRows = s.users.map((u) => {
    const roleSel = s.roles.map((r) => `<option value="${r.id}" ${r.id === u.roleId ? 'selected' : ''}>${esc(r.name)}</option>`).join('');
    return `<tr>
      <td><div class="flex"><div class="avatar">${esc(initials(u.name))}</div>
        <div><b>${esc(u.name)}</b>${u.id === s.currentUser.id ? ' <span class="tag tag--brand">目前登入</span>' : ''}
        <div class="muted" style="font-size:var(--fs-xs)">${esc(u.email)}</div></div></div></td>
      <td><select class="select" style="max-width:150px" data-action="change-user-role" data-user="${u.id}" ${manage ? '' : 'disabled'}>${roleSel}</select></td>
      <td>${u.active ? '<span class="tag tag--success"><i class="dot"></i>啟用</span>' : '<span class="tag"><i class="dot"></i>停用</span>'}</td>
      <td style="text-align:right">
        <button class="btn btn--ghost btn--sm" data-action="toggle-user" data-user="${u.id}" ${manage ? '' : 'disabled'}>${u.active ? '停用' : '啟用'}</button>
      </td>
    </tr>`;
  }).join('');

  // 權限矩陣
  const matrixHead = s.roles.map((r) => `<th class="text-c">${esc(r.name)}</th>`).join('');
  const matrixRows = ACTIONS.map((a) => `<tr>
    <td><b>${esc(a.label)}</b><div class="muted mono" style="font-size:var(--fs-xs)">${a.key}</div></td>
    ${s.roles.map((r) => `<td class="text-c">${roleHas(r.id, a.key)
      ? `<span style="color:var(--success)">${icon('check')}</span>`
      : `<span class="muted">${icon('x')}</span>`}</td>`).join('')}
  </tr>`).join('');

  const roleCards = s.roles.map((r) => `
    <div class="flex" style="align-items:flex-start;gap:10px;padding:8px 0">
      ${icon('shield')}
      <div><b>${esc(r.name)}</b><div class="muted" style="font-size:var(--fs-xs)">${esc(r.desc)}</div>
      <div class="muted" style="font-size:var(--fs-xs);margin-top:2px">可執行 ${ROLE_ACTIONS[r.id].length} 項動作</div></div>
    </div>`).join('');

  const body = `
    <div class="page-head">
      <div><h1>系統管理</h1><div class="sub">使用者與角色權限管理</div></div>
      <div class="page-head__actions">
        <button class="btn btn--primary" data-action="add-user" ${manage ? '' : 'disabled title="需管理員權限"'}>${icon('plus')}新增使用者</button>
      </div>
    </div>
    ${manage ? '' : `<div class="callout callout--warning mb-2">${icon('warn')}<div>目前身分無「使用者與權限管理」權限，以下內容僅供檢視。</div></div>`}
    <div class="grid cols-3">
      <div class="card" style="grid-column:span 2">
        <div class="card__head">${icon('users')}<h3>使用者</h3><span class="sub">${s.users.length} 位</span></div>
        <div class="card__body tight"><div class="table-wrap"><table class="tbl">
          <thead><tr><th>使用者</th><th>角色</th><th>狀態</th><th></th></tr></thead>
          <tbody>${userRows}</tbody>
        </table></div></div>
      </div>
      <div class="card">
        <div class="card__head">${icon('shield')}<h3>角色</h3></div>
        <div class="card__body">${roleCards}</div>
      </div>
    </div>
    <div class="card" style="margin-top:16px">
      <div class="card__head">${icon('flow')}<h3>審核政策</h3><span class="sub">提案 / 申請 / 驗證各步驟共用的必經關卡順序（改政策請編輯 config/approvalPolicy.js）</span></div>
      <div class="card__body">
        <div class="muted mb-2" style="font-size:var(--fs-sm)">適用於：Wet Lab 提案、學術型 IRB 提案、臨床驗證提案（審核只在提案送出時觸發）。</div>
        <div class="flex" style="gap:8px;flex-wrap:wrap;margin-bottom:8px">
          <span class="tag">提案人 送出</span>
          ${WETLAB_APPROVAL_POLICY.map((s, i) => `${icon('chevron', 'muted')}<span class="tag tag--brand">${i + 1}. ${esc(s.label)}</span>`).join('')}
          ${icon('chevron', 'muted')}<span class="tag tag--success">核准 → 進下一步</span>
        </div>
        <div class="muted" style="font-size:var(--fs-sm)">實際簽核者由各專案指派的「專案負責人 / 實驗室主管」解析；提案人送出時可加會辦，但不能移除必經關卡。若某關卡即提案人本人，該關自動通過（職責分離）。</div>
      </div>
    </div>
    <div class="card" style="margin-top:16px">
      <div class="card__head">${icon('shield')}<h3>權限矩陣</h3><span class="sub">角色 × 可執行動作（改權限請編輯 config/permissions.js）</span></div>
      <div class="card__body tight"><div class="table-wrap"><table class="tbl">
        <thead><tr><th>動作</th>${matrixHead}</tr></thead>
        <tbody>${matrixRows}</tbody>
      </table></div></div>
    </div>`;

  return { crumbs: [{ label: '系統管理' }], body };
}

register({
  'add-user': () => {
    openModal({
      title: '新增使用者',
      body: `<div class="field"><label>姓名 *</label><input class="input" id="u-name" placeholder="姓名" /></div>
        <div class="field"><label>Email</label><input class="input" id="u-email" placeholder="name@example.com" /></div>
        <div class="field"><label>角色</label><select class="select" id="u-role">
          <option value="researcher">研究員</option><option value="viewer">檢視者</option><option value="admin">系統管理員</option>
        </select></div>`,
      footer: `<button class="btn" data-action="modal-close">取消</button>
               <button class="btn btn--primary" data-action="save-user">新增</button>`,
    });
  },
  'save-user': () => {
    const name = val('u-name');
    if (!name) { toast('請填寫姓名', 'error'); return; }
    update((s) => s.users.push({ id: uid('u'), name, email: val('u-email'), roleId: val('u-role'), active: true }));
    closeModal();
    toast('已新增使用者', 'success');
  },
  'change-user-role': (ds, e) => {
    const roleId = e.target.value;
    update((s) => {
      const u = s.users.find((x) => x.id === ds.user);
      if (u) u.roleId = roleId;
      if (ds.user === s.currentUser.id) s.currentUser.roleId = roleId; // 同步目前登入者
    });
    toast('已更新角色', 'success');
  },
  'toggle-user': (ds) => {
    update((s) => { const u = s.users.find((x) => x.id === ds.user); if (u) u.active = !u.active; });
  },
});
