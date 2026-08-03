// ============================================================
// 研究專案進度（列表用）：O–O–O–O–O 圓點列
//   完成 / 略過 = 填色；目前階段 = active（外環強調，圓點下方標階段名）；
//   未開始 = 空心；尾端顯示百分比。
// ============================================================
import { stageCfgs } from '../config/pipelineStages.js';
import { esc } from '../dom.js';

export function miniProgress(pipeline) {
  const stages = pipeline.stages;
  const cfgs = stageCfgs(pipeline);
  const total = stages.length;
  const cur = pipeline.currentStageIndex;
  const finished = cur >= total;

  const passed = (st) => st.status === 'done' || st.status === 'skipped' || st.enabled === false;
  const pct = Math.round((stages.filter(passed).length / total) * 100);
  const labelIndex = finished ? total - 1 : cur;
  const labelText = finished ? '已完成' : (cfgs[cur] ? cfgs[cur].short : '');

  const dots = stages.map((st, i) => {
    const cfg = cfgs[i];
    let cls;
    if (st.enabled === false || st.status === 'skipped') cls = 'skipped';
    else if (st.status === 'done' || i < cur) cls = 'done';
    else if (i === cur && !finished) cls = 'active';
    else cls = 'future';
    const label = i === labelIndex ? `<span class="pdots__lbl">${esc(labelText)}</span>` : '';
    return `<span class="pdots__step pdots__step--${cls}" title="${esc(cfg.short)}"><span class="pdots__dot"></span>${label}</span>`;
  }).join('');

  return `<div class="pdots"><span class="pdots__row">${dots}</span><span class="pdots__pct">${pct}%</span></div>`;
}
