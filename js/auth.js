// ============================================================
// 登入 / Session（前端 Demo 模擬，無後端、無真實驗證）
// 帳號來源就是 store 裡的 users；密碼是共用的 demo 密碼。
// remember=true 存 localStorage（關掉瀏覽器仍在），否則存 sessionStorage。
// ============================================================
import { getState, update } from './store.js';

const KEY = 'rf_session_v1';

// Demo 共用密碼。若某個 user 物件自己帶 password，則以該欄位為準。
export const DEMO_PASSWORD = 'demo1234';

function readRaw() {
  for (const st of [localStorage, sessionStorage]) {
    try {
      const raw = st.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* 損毀就當作沒登入 */ }
  }
  return null;
}

function writeRaw(sess, remember) {
  clearRaw();
  try { (remember ? localStorage : sessionStorage).setItem(KEY, JSON.stringify(sess)); } catch (e) { /* 忽略配額錯誤 */ }
}

function clearRaw() {
  try { localStorage.removeItem(KEY); } catch (e) { /* noop */ }
  try { sessionStorage.removeItem(KEY); } catch (e) { /* noop */ }
}

// session 記的是 userId；使用者被停用或刪除時，session 自動失效
export function sessionUser() {
  const sess = readRaw();
  if (!sess || !sess.userId) return null;
  const u = getState().users.find((x) => x.id === sess.userId);
  return u && u.active ? u : null;
}

export function isAuthed() { return !!sessionUser(); }

export function sessionInfo() { return readRaw(); }

export function login({ account, password, remember }) {
  const key = String(account || '').trim().toLowerCase();
  if (!key) return { ok: false, error: '請輸入帳號' };
  if (!password) return { ok: false, error: '請輸入密碼' };

  const u = getState().users.find((x) =>
    (x.email || '').toLowerCase() === key || (x.name || '').toLowerCase() === key);

  if (!u) return { ok: false, error: '查無此帳號' };
  if (!u.active) return { ok: false, error: '此帳號已停用，請聯絡系統管理員' };
  if (password !== (u.password || DEMO_PASSWORD)) return { ok: false, error: '密碼錯誤' };

  writeRaw({ userId: u.id, at: new Date().toISOString() }, !!remember);
  applyToState(u);
  return { ok: true, user: u };
}

export function logout() { clearRaw(); }

// 頂部列「切換身分」也一併換掉 session，重新整理後才不會跳回原本的人
export function setSessionUser(userId) {
  const u = getState().users.find((x) => x.id === userId);
  if (!u || !u.active) return false;
  const remember = !!(() => { try { return localStorage.getItem(KEY); } catch (e) { return null; } })();
  writeRaw({ userId: u.id, at: new Date().toISOString() }, remember);
  applyToState(u);
  return true;
}

// 開機 / 重置資料後：讓 store 的 currentUser 對齊 session
export function syncCurrentUser() {
  const u = sessionUser();
  if (!u) return false;
  const cur = getState().currentUser;
  if (!cur || cur.id !== u.id || cur.roleId !== u.roleId) applyToState(u);
  return true;
}

function applyToState(u) {
  update((s) => { s.currentUser = { id: u.id, name: u.name, roleId: u.roleId }; });
}
