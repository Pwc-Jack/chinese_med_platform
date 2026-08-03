// Pipeline 進度條（Steps）— 顯示每個 stage 狀態；已開始的階段可點擊回顧
import { stageCfgAt } from '../config/pipelineStages.js';
import { icon } from '../dom.js';

const CLS = { done: 'step--done', active: 'step--active', skipped: 'step--skipped' };

// 迭代 pipeline.stages（不是情境定義）：各情境步數不同，用定義陣列迭代會多畫或讀到 undefined
export function renderSteps(pipeline, viewIndex, pid) {
  return `<div class="steps">${pipeline.stages.map((st, i) => {
    const cfg = stageCfgAt(pipeline, i);
    const status = st.enabled === false ? 'skipped' : st.status;
    const cls = CLS[status] || '';
    const dot = status === 'done' ? icon('check') : status === 'skipped' ? '—' : String(i + 1);
    const reached = i <= pipeline.currentStageIndex && st.status !== 'locked';
    const viewing = i === viewIndex ? 'box-shadow:0 0 0 3px var(--brand-050);border-radius:8px' : '';
    return `<div class="step ${cls}" ${reached ? `data-action="view-stage" data-pid="${pid}" data-i="${i}" style="cursor:pointer;${viewing}"` : `style="${viewing}"`}>
      <div class="step__dot">${dot}</div>
      <div class="step__body">
        <div class="step__title">${cfg.short}</div>
        <div class="step__meta">${statusLabel(status)}</div>
      </div>
    </div>`;
  }).join('')}</div>`;
}

function statusLabel(s) {
  return { done: '已完成', active: '進行中', skipped: '已略過', locked: '未開始',
    plan_review: '待確認', awaiting_review: '待核對', running: '執行中' }[s] || '';
}
