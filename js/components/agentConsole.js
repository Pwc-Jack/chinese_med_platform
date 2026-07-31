// ============================================================
// Agent 執行終端（Claude-Code 式黑框）：逐行串流 + 可回看
//   renderConsole(id, lines, {done})  → 黑框 HTML（done=靜態全部；否則空+游標）
//   streamConsole(id, lines, onDone)  → 命令式逐行填入（純 DOM，不觸發重繪）
//   traceToggle(id, lines, label)     → 產出後可展開的「執行紀錄」
// ============================================================
import { register, esc } from '../dom.js';

const PRE = { think: '›', db: '[DB]', tool: '⚙', ok: '✓', warn: '!' };

function lineHtml(l) {
  const t = l.t || 'think';
  return `<div class="ac-line ac-${t}"><span class="ac-pre">${PRE[t] || '›'}</span><span class="ac-txt">${esc(l.text)}</span></div>`;
}

export function renderConsole(id, lines = [], { done = false } = {}) {
  const body = done ? lines.map(lineHtml).join('') : '';
  return `<div class="agent-console ${done ? 'is-done' : ''}" id="ac-${id}">
    <div class="agent-console__bar"><span class="ac-dot r"></span><span class="ac-dot y"></span><span class="ac-dot g"></span>
      <span class="ac-title">agent · ${done ? '執行紀錄' : '執行中'}</span></div>
    <div class="agent-console__body" id="ac-body-${id}">${body}${done ? '' : '<span class="ac-cursor">▋</span>'}</div>
  </div>`;
}

// 逐行串流（純 DOM）；跑完（或中途 DOM 消失）都會呼叫 onDone 收尾
//   opts.pace：每行間隔倍率（>1 更慢）；opts.startDelay：起跑前停頓；opts.tailDelay：最後一行到收尾的停頓
export function streamConsole(id, lines = [], onDone, opts = {}) {
  const { pace = 1, startDelay = 240, tailDelay = 380 } = opts;
  let i = 0;
  const delayFor = (l) => {
    const base = !l ? 220
      : l.t === 'ok' ? 150
        : l.t === 'warn' ? 260
          : l.t === 'db' || l.t === 'tool' ? 200
            : Math.min(520, 130 + (l.text ? l.text.length * 6 : 120)); // think：依長度略停頓，像逐字想
    return Math.round((base + Math.floor(Math.random() * 120)) * pace);
  };
  const finish = () => { if (onDone) onDone(); };
  const tick = () => {
    const body = document.getElementById('ac-body-' + id);
    if (body) {
      const cursor = body.querySelector('.ac-cursor');
      const html = lineHtml(lines[i]);
      if (cursor) cursor.insertAdjacentHTML('beforebegin', html);
      else body.insertAdjacentHTML('beforeend', html);
      body.scrollTop = body.scrollHeight;
    }
    i += 1;
    if (i < lines.length) setTimeout(tick, delayFor(lines[i - 1]));
    else setTimeout(finish, tailDelay);
  };
  setTimeout(tick, startDelay);
}

// 產出後的可展開「執行紀錄」
export function traceToggle(id, lines, label = '執行紀錄') {
  if (!lines || !lines.length) return '';
  return `<div class="trace-wrap">
    <button class="trace-toggle" data-action="toggle-trace" data-t="${id}">${label}（${lines.length} 行）</button>
    <div class="agent-trace" id="trace-${id}" hidden>${renderConsole(id + '-log', lines, { done: true })}</div>
  </div>`;
}

register({
  'toggle-trace': (ds, e) => {
    const box = document.getElementById('trace-' + ds.t);
    const btn = e.target.closest('.trace-toggle');
    if (!box) return;
    const open = box.hasAttribute('hidden');
    if (open) box.removeAttribute('hidden'); else box.setAttribute('hidden', '');
    if (btn) btn.classList.toggle('open', open);
  },
});
