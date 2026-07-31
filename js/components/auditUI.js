// 審計 UI 共用：diff 渲染、單筆 modal、單一文件歷史 modal
import { getState } from '../store.js';
import { diffLines } from '../lib/diff.js';
import { canonMd } from '../lib/markdown.js';
import { openModal } from './modal.js';
import { esc, fmtDateTime, initials } from '../dom.js';

export function entriesFor(pipelineId, docId, stageKey) {
  return getState().auditLog.filter((e) =>
    e.pipelineId === pipelineId && e.docId === docId && (!stageKey || (e.stageKey || 'moa') === stageKey));
}

export function renderDiff(before, after) {
  const rows = diffLines(canonMd(before), canonMd(after)); // 忽略純排版差異，只顯示實質改動
  const changed = rows.filter((r) => r.t !== ' ').length;
  if (!changed) return '<div class="muted text-c" style="padding:16px">（內容無變更）</div>';
  const body = rows.map((r) => {
    const cls = r.t === '+' ? 'diff-add' : r.t === '-' ? 'diff-del' : 'diff-ctx';
    return `<div class="diff-line ${cls}"><span class="diff-mark">${r.t === ' ' ? '' : r.t}</span>${esc(r.line) || '&nbsp;'}</div>`;
  }).join('');
  return `<div class="diff">${body}</div>`;
}

function entryMetaLine(e) {
  return `<div class="flex" style="gap:8px;font-size:var(--fs-sm)">
    <div class="avatar" style="width:24px;height:24px;font-size:11px">${esc(initials(e.userName))}</div>
    <b>${esc(e.userName)}</b><span class="muted">·</span>
    <span class="muted">${fmtDateTime(e.ts)}</span></div>`;
}

export const APPROVAL_ACTION = { submit: '送出審核', approve: '核准', reject: '退回', recall: '拉回' };

// 單筆審計 modal（審計總表用）
export function openEntryModal(e) {
  const isApproval = e.kind === 'approval';
  const detail = isApproval
    ? `<dt>動作</dt><dd><span class="tag tag--brand">${esc(APPROVAL_ACTION[e.action] || e.action)}</span>${e.versionNo ? ` <span class="muted">v${e.versionNo}</span>` : ''}</dd>
       <dt>意見</dt><dd>${e.comment ? esc(e.comment) : '<span class="muted">—</span>'}</dd>`
    : `<dt>區塊</dt><dd>${esc(e.docTitle)}</dd>`;
  const body = isApproval ? '' : `<h4 class="mb-2">變更內容</h4>${renderDiff(e.beforeMd, e.afterMd)}`;
  openModal({
    title: isApproval ? '簽核紀錄' : '審計紀錄',
    size: 'lg',
    body: `
      <dl class="kv mb-2">
        <dt>使用者</dt><dd>${esc(e.userName)}</dd>
        <dt>時間</dt><dd>${fmtDateTime(e.ts)}</dd>
        <dt>研究專案</dt><dd>${esc(e.pipelineName)}</dd>
        <dt>步驟</dt><dd><span class="tag tag--brand">${esc(e.stageLabel || 'MOA')}</span></dd>
        ${detail}
      </dl>
      ${body}`,
    footer: `<button class="btn btn--primary" data-action="modal-close">關閉</button>`,
  });
}

// 單一文件的完整修改歷史 modal（區塊「修改紀錄」用）
export function openDocHistoryModal(pipelineName, docTitle, entries) {
  const list = entries.length
    ? [...entries].reverse().map((e) => `
        <div class="result-block">
          <div class="result-block__head between">${entryMetaLine(e)}</div>
          <div class="result-block__body">${renderDiff(e.beforeMd, e.afterMd)}</div>
        </div>`).join('')
    : '<div class="empty">此區塊尚無修改紀錄</div>';
  openModal({
    title: `修改紀錄 — ${docTitle}`,
    size: 'lg',
    body: `<div class="muted mb-2" style="font-size:var(--fs-sm)">${esc(pipelineName)} · 共 ${entries.length} 筆</div>${list}`,
    footer: `<button class="btn btn--primary" data-action="modal-close">關閉</button>`,
  });
}
