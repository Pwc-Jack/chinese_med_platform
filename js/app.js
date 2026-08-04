// ============================================================
// 進入點：事件委派 + 路由渲染 + 全域動作
// ============================================================
import { subscribe, resetToSeed } from './store.js';
import { currentRoute } from './router.js';
import { renderShell } from './components/shell.js';
import { openModal, closeModal } from './components/modal.js';
import { toast } from './components/toast.js';
import { actions, register, icon } from './dom.js';
import { isAuthed, logout, setSessionUser, syncCurrentUser } from './auth.js';
import * as loginView from './views/login.js';

// ---- 全域動作 ----
register({
  'switch-user': (_ds, e) => {
    if (setSessionUser(e.target.value)) toast('已切換使用者', 'success');
  },
  'logout': () => {
    openModal({
      title: '登出',
      body: `<div class="callout callout--info">${icon('info')}<div>登出後會回到登入畫面。研究資料仍保留在本機瀏覽器，下次登入即可繼續。</div></div>`,
      footer: `<button class="btn" data-action="modal-close">取消</button>
               <button class="btn btn--primary" data-action="confirm-logout">確定登出</button>`,
    });
  },
  'confirm-logout': () => {
    logout();
    closeModal();
    render();
    toast('已登出', 'success');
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
    // 重置後的 users 是 seed 的那批；session 指向的人若不在其中，等同被登出
    syncCurrentUser();
    closeModal();
    location.hash = '#/';
    render();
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

// Enter 送出（登入頁等單一欄位表單用；沿用 data-action-* 的委派慣例）
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' || e.isComposing) return;
  const t = e.target.closest('[data-action-enter]');
  if (!t) return;
  const fn = actions[t.dataset.actionEnter];
  if (fn) { e.preventDefault(); fn({ ...t.dataset }, e); }
});

// ---- 渲染 ----
function render() {
  const root = document.getElementById('app');
  if (!isAuthed()) {                       // 未登入 → 整頁擋在登入畫面，不進路由
    root.innerHTML = loginView.render();
    loginView.focusFirstField();
    return;
  }
  const { navKey, view } = currentRoute();
  root.innerHTML = renderShell(view, navKey);
}

subscribe(render);                                   // store 變更 → 重繪
window.addEventListener('hashchange', render);        // 路由變更 → 重繪
window.addEventListener('app:rerender', render);      // 純 UI 狀態變更 → 重繪

syncCurrentUser(); // 有 session 就先把 currentUser 對齊登入者
render();          // 首次渲染
