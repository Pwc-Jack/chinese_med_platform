// 輕量 toast 提示
import { icon } from '../dom.js';

export function toast(msg, type = 'default') {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `toast toast--${type}`;
  const ic = type === 'success' ? 'check' : type === 'error' ? 'x' : 'info';
  el.innerHTML = `${icon(ic)}<span>${msg}</span>`;
  root.appendChild(el);
  setTimeout(() => {
    el.style.transition = 'opacity .2s, transform .2s';
    el.style.opacity = '0';
    el.style.transform = 'translateX(16px)';
    setTimeout(() => el.remove(), 200);
  }, 2600);
}
