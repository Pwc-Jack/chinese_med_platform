// 登入畫面（整頁，不套 shell）
import { getState } from '../store.js';
import { login, DEMO_PASSWORD } from '../auth.js';
import { register, icon, esc, val, initials, rerender } from '../dom.js';
import { toast } from '../components/toast.js';

// 重繪時要保留使用者已輸入的帳號與錯誤訊息（登入頁本身不進 store）
const ui = { account: '', error: '', showPw: false, remember: true };

const HIGHLIGHTS = [
  ['flow', '三種研究情境', '化合物→適應症、適應症→化合物、兩者已知→機轉'],
  ['cpu', 'Agent 逐步執行', '產生研究計畫 → 逐步核對 → 產出文件，全程 Human-in-the-loop'],
  ['book', '知識庫與圖譜', '研究產出自動沉澱成卡片，跨研究互相引用'],
];

export function render() {
  const s = getState();
  const roleName = (id) => (s.roles.find((r) => r.id === id) || {}).name || id;

  const accounts = s.users.filter((u) => u.active).map((u) => `
    <button type="button" class="login__acct" data-action="login-fill" data-email="${esc(u.email)}">
      <span class="login__acct-avatar">${esc(initials(u.name))}</span>
      <span class="login__acct-text">
        <b>${esc(u.name)}</b>
        <span>${esc(roleName(u.roleId))} · ${esc(u.email)}</span>
      </span>
    </button>`).join('');

  const error = ui.error
    ? `<div class="login__error">${icon('warn')}<span>${esc(ui.error)}</span></div>`
    : '';

  return `
  <div class="login">
    <section class="login__brand">
      <div class="login__brand-top">
        <div class="login__logo">RF</div>
        <div class="login__brand-name"><b>ResearchFlow</b><span>研究流程平台</span></div>
      </div>
      <div class="login__brand-mid">
        <h1>把一條研究，走成一條可稽核的流程。</h1>
        <ul class="login__points">
          ${HIGHLIGHTS.map(([ic, t, d]) => `
            <li>${icon(ic)}<div><b>${t}</b><span>${d}</span></div></li>`).join('')}
        </ul>
      </div>
      <div class="login__brand-foot">Demo · v0.1 · 前端模擬，資料存於本機瀏覽器</div>
    </section>

    <section class="login__panel">
      <div class="login__form">
        <h2>登入</h2>
        <p class="login__sub">請使用平台帳號登入以繼續。</p>
        ${error}

        <div class="field">
          <label for="login-account">帳號（Email）</label>
          <input class="input" id="login-account" type="text" autocomplete="username"
                 placeholder="you@research.io" value="${esc(ui.account)}"
                 data-action-input="login-track" data-action-enter="do-login" />
        </div>

        <div class="field">
          <label for="login-password">密碼</label>
          <div class="login__pw">
            <input class="input" id="login-password" type="${ui.showPw ? 'text' : 'password'}"
                   autocomplete="current-password" placeholder="請輸入密碼"
                   data-action-enter="do-login" />
            <button type="button" class="btn btn--ghost btn--sm login__pw-toggle"
                    data-action="login-toggle-pw">${ui.showPw ? '隱藏' : '顯示'}</button>
          </div>
        </div>

        <label class="login__remember">
          <input type="checkbox" id="login-remember" ${ui.remember ? 'checked' : ''} />
          <span>記住我（關掉瀏覽器仍保持登入）</span>
        </label>

        <button class="btn btn--primary login__submit" data-action="do-login">${icon('lock')}登入</button>

        <div class="login__demo">
          <div class="login__demo-head">
            <b>Demo 帳號</b>
            <span>點一下即可帶入，密碼一律為 <code>${esc(DEMO_PASSWORD)}</code></span>
          </div>
          <div class="login__accts">${accounts}</div>
        </div>
      </div>
    </section>
  </div>`;
}

// 由 app.js 在插入 DOM 後呼叫
export function focusFirstField() {
  const el = document.getElementById(ui.account ? 'login-password' : 'login-account');
  if (el) el.focus();
}

// 重繪前把畫面上的輸入收回 ui，不然使用者打的東西會被沖掉
function capture() {
  ui.account = val('login-account');
  const el = document.getElementById('login-remember');
  if (el) ui.remember = el.checked;
}

register({
  'login-track': capture,

  'login-toggle-pw': () => {
    capture();
    const pwValue = val('login-password');
    ui.showPw = !ui.showPw;
    rerender();                       // 重繪會清空欄位，已輸入的密碼要自己接回去
    const pw = document.getElementById('login-password');
    if (pw) { pw.value = pwValue; pw.focus(); }
  },

  'login-fill': (ds) => {
    capture();
    ui.account = ds.email;
    ui.error = '';
    rerender();
    const pw = document.getElementById('login-password');
    if (pw) { pw.value = DEMO_PASSWORD; pw.focus(); }
  },

  'do-login': () => {
    capture();
    const account = ui.account;
    const password = val('login-password');

    const res = login({ account, password, remember: ui.remember });
    if (!res.ok) {
      ui.error = res.error;
      rerender();
      const pw = document.getElementById('login-password');
      if (pw) { pw.value = ''; pw.focus(); }
      return;
    }
    // 成功：auth 內的 update() 已觸發重繪，這裡只清掉登入頁殘留狀態
    ui.error = '';
    ui.account = '';
    ui.showPw = false;
    toast(`歡迎回來，${res.user.name}`, 'success');
  },
});
