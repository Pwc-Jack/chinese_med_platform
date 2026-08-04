// ============================================================
// DOM 小工具 + 事件委派註冊 + 圖示 + 格式化
// ============================================================

// 全域 action 註冊表：view 用 data-action="name" 綁定，於 app.js 委派分派
export const actions = {};
export function register(map) { Object.assign(actions, map); }

export const qs = (sel, root = document) => root.querySelector(sel);
export const qsa = (sel, root = document) => [...root.querySelectorAll(sel)];

export function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

export function uid(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

export function fmtDate(d) {
  if (!d) return '—';
  const dt = new Date(d);
  if (isNaN(dt)) return d;
  const p = (n) => String(n).padStart(2, '0');
  return `${dt.getFullYear()}-${p(dt.getMonth() + 1)}-${p(dt.getDate())}`;
}

export function fmtDateTime(d) {
  if (!d) return '—';
  const dt = new Date(d);
  if (isNaN(dt)) return d;
  const p = (n) => String(n).padStart(2, '0');
  return `${fmtDate(d)} ${p(dt.getHours())}:${p(dt.getMinutes())}`;
}

export function initials(name = '') {
  const t = name.trim();
  return t ? t.slice(0, 2) : '?';
}

// 狀態 → 標籤樣式
const STATUS_TAG = {
  done:            ['tag--success', '已完成'],
  active:          ['tag--info', '進行中'],
  running:         ['tag--info', '執行中'],
  awaiting_plan:   ['tag--warning', '待產生計畫'],
  plan_review:     ['tag--warning', '待確認計畫'],
  awaiting_review: ['tag--warning', '待核對'],
  locked:          ['', '未開始'],
  skipped:         ['', '已略過'],
  draft:           ['', '草稿'],
  released:        ['tag--success', '已發布'],
  qc:              ['tag--warning', 'QC 中'],
};
export function statusTag(status, labelOverride) {
  const [cls, label] = STATUS_TAG[status] || ['', status];
  return `<span class="tag ${cls}"><i class="dot"></i>${esc(labelOverride || label)}</span>`;
}

// 迷你圖示庫（inline SVG，24x24 stroke）
const ICONS = {
  grid: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',
  vial: '<path d="M9 3h6M10 3v7l-4 8a2 2 0 0 0 2 3h8a2 2 0 0 0 2-3l-4-8V3M7 15h10"/>',
  flow: '<path d="M5 6h9M5 12h14M5 18h9"/><circle cx="18" cy="6" r="2"/><circle cx="18" cy="18" r="2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M16 6a3 3 0 0 1 0 6M21 20a6 6 0 0 0-4-5.6"/>',
  shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>',
  chevron: '<path d="M9 6l6 6-6 6"/>',
  back: '<path d="M15 6l-6 6 6 6"/>',
  check: '<path d="M5 12l5 5 9-11"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M8 13h8M8 17h5"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M4 17l5-5 4 4 3-3 4 4"/>',
  table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 5v14"/>',
  flask: '<path d="M9 3v6l-5 9a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-5-9V3M8 3h8"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/>',
  dna: '<path d="M4 4c0 6 16 8 16 16M20 4C20 10 4 12 4 20M7 6h10M7 18h10M9 10h6M9 14h6"/>',
  hospital: '<path d="M4 21V7l8-4 8 4v14M9 21v-5h6v5M12 9v3M10.5 10.5h3"/>',
  chart: '<path d="M4 4v16h16M8 16v-4M12 16V8M16 16v-7"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
  refresh: '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2M18 3v4h-4M6 21v-4h4"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 0 0-4-10z"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4-2v-4z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  warn: '<path d="M12 3l9 16H3zM12 10v4M12 17h.01"/>',
  upload: '<path d="M12 15V4M8 8l4-4 4 4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5"/>',
  edit: '<path d="M4 20h4l10-10-4-4L4 16zM14 6l4 4"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  logout: '<path d="M14 4h5v16h-5M14 12H3M6 9l-3 3 3 3"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 15v2"/>',
};
export function icon(name, cls = '') {
  // 預設 18×18；需要不同尺寸的情境由 CSS class（.btn svg、.empty svg…）覆蓋
  return `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ''}</svg>`;
}

// 讀取表單欄位值（依 id）
export function val(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

// 觸發整頁重繪（不改動 store，用於純 UI 狀態變更）
export function rerender() {
  window.dispatchEvent(new Event('app:rerender'));
}
