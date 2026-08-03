// ============================================================
// 進入點：事件委派 + 路由渲染 + 全域動作
// ============================================================
import { subscribe, update, resetToSeed } from './store.js';
import { currentRoute } from './router.js';
import { renderShell } from './components/shell.js';
import { openModal, closeModal } from './components/modal.js';
import { toast } from './components/toast.js';
import { actions, register, icon } from './dom.js';

// ---- 全域動作 ----
register({
  'switch-user': (_ds, e) => {
    const uid = e.target.value;
    update((s) => {
      const u = s.users.find((x) => x.id === uid);
      if (u) s.currentUser = { id: u.id, name: u.name, roleId: u.roleId };
    });
    toast('已切換使用者', 'success');
  },
  'reset-data': () => {
    openModal({
      title: '重置為範例資料',
      body: `<div class="callout callout--warning">${icon('warn')}<div>這會清除目前所有變更（研究、分支、使用者），還原成初始範例資料。此動作無法復原。</div></div>`,
      footer: `<button class="btn" data-action="modal-close">取消</button>
               <button class="btn btn--danger" data-action="confirm-reset">確定重置</button>`,
    });
  },
  'confirm-reset': () => {
    resetToSeed();
    closeModal();
    location.hash = '#/';
    toast('已重置為範例資料', 'success');
  },
});

// ---- 事件委派 ----
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-action]');
  if (!t) return;
  const tag = t.tagName;
  if (tag === 'SELECT' || tag === 'INPUT' || tag === 'TEXTAREA') return; // 表單控制項走 change
  const fn = actions[t.dataset.action];
  if (fn) fn({ ...t.dataset }, e);
});

document.addEventListener('change', (e) => {
  const t = e.target.closest('[data-action]');
  if (!t) return;
  const fn = actions[t.dataset.action];
  if (fn) fn({ ...t.dataset }, e);
});

// 即時輸入（搜尋框邊打邊查）。用不同的屬性名，避免與上面的 change 委派雙重觸發。
document.addEventListener('input', (e) => {
  const t = e.target.closest('[data-action-input]');
  if (!t) return;
  const fn = actions[t.dataset.actionInput];
  if (fn) fn({ ...t.dataset }, e);
});

// ---- 渲染 ----
function render() {
  const { navKey, view } = currentRoute();
  document.getElementById('app').innerHTML = renderShell(view, navKey);
}

subscribe(render);                                   // store 變更 → 重繪
window.addEventListener('hashchange', render);        // 路由變更 → 重繪
window.addEventListener('app:rerender', render);      // 純 UI 狀態變更 → 重繪

render(); // 首次渲染
