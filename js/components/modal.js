// 簡易 Modal：openModal 回傳 close 函式，並提供全域 closeModal
import { register } from '../dom.js';

let onCloseCb = null;

export function closeModal() {
  const root = document.getElementById('modal-root');
  if (root) root.innerHTML = '';
  if (onCloseCb) { const cb = onCloseCb; onCloseCb = null; cb(); }
}

// opts: { title, body(html), footer(html), size:'lg'|'', onClose }
export function openModal(opts) {
  const root = document.getElementById('modal-root');
  onCloseCb = opts.onClose || null;
  root.innerHTML = `
    <div class="modal-overlay" data-action="modal-overlay">
      <div class="modal ${opts.size || ''}" data-stop="1">
        <div class="modal__head">
          <h3>${opts.title || ''}</h3>
          <button class="close" data-action="modal-close" aria-label="關閉">×</button>
        </div>
        <div class="modal__body">${opts.body || ''}</div>
        ${opts.footer ? `<div class="modal__foot">${opts.footer}</div>` : ''}
      </div>
    </div>`;
  return closeModal;
}

register({
  'modal-close': () => closeModal(),
  'modal-overlay': (_ds, e) => {
    // 只在點到 overlay 空白處才關閉
    if (e.target.classList.contains('modal-overlay')) closeModal();
  },
});

// ESC 關閉
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});
