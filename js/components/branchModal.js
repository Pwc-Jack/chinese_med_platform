// ============================================================
// 共用「開分支」對話框 — 供詳情頁「開分支」按鈕與 docstage「改 Plan → 開分支」共用
// ============================================================
import { findPipeline, getState, update } from '../store.js';
import { stagesOf } from '../config/pipelineStages.js';
import { buildBranch, nextBranchName } from '../config/branch.js';
import { openModal, closeModal } from './modal.js';
import { register, icon, esc, val } from '../dom.js';

let branchCtx = null; // { planEdit: { store, planStageIdx, md } | null }

// pid：來源專案；defaultIdx：預設分支起點；opts.onlyDone：只列已完成環節；opts.planEdit：改 Plan 帶入
export function openBranchModal(pid, defaultIdx, { onlyDone = false, planEdit = null } = {}) {
  const p = findPipeline(pid);
  if (!p) return;
  branchCtx = { planEdit };
  const maxIdx = Math.min(p.currentStageIndex, p.stages.length - 1);
  const options = stagesOf(p)
    .map((cfg, i) => ({ cfg, i, st: p.stages[i] }))
    .filter(({ i, st }) => (onlyDone ? (st.status === 'done' || i === defaultIdx) : i <= maxIdx))
    .map(({ cfg, i }) => `<option value="${i}" ${i === defaultIdx ? 'selected' : ''}>${i + 1}. ${esc(cfg.short)}</option>`)
    .join('');

  openModal({
    title: '在此研究內開子分支',
    body: `
      <div class="callout callout--info mb-2">${icon('layers')}<div>新分支與目前分支同屬研究「<b>${esc(p.researchName)}</b>」，來源分支：<b>${esc(p.branchName)}</b>。<br>選定環節<b>之前</b>的步驟繼承為已完成；<b>選定環節</b>帶入目前內容成為進行中；<b>之後</b>的步驟清空重跑。</div></div>
      <div class="field"><label>分支名稱</label><input class="input" id="br-name" value="${esc(nextBranchName(getState().pipelines, p.researchId))}" /></div>
      <div class="field"><label>從哪個環節開始</label><select class="select" id="br-stage">${options}</select></div>
      ${planEdit ? `<div class="callout callout--warning">${icon('bulb')}<div>你剛修改的新 Plan 會帶入此分支。</div></div>` : ''}`,
    footer: `<button class="btn" data-action="modal-close">取消</button>
      <button class="btn btn--primary" data-action="create-branch" data-pid="${pid}">${icon('layers')}建立分支</button>`,
  });
}

register({
  'create-branch': (ds) => {
    const src0 = findPipeline(ds.pid);
    if (!src0) return;
    const name = val('br-name') || nextBranchName(getState().pipelines, src0.researchId);
    const chosenIdx = Number(val('br-stage'));
    const planEdit = branchCtx && branchCtx.planEdit;
    let newId = null;
    update((s) => {
      const src = s.pipelines.find((x) => x.id === ds.pid);
      const fork = buildBranch(src, chosenIdx, { name });
      if (planEdit) {
        const set = fork.docs[planEdit.store];
        if (set && set.plan) set.plan.md = planEdit.md; // 新 Plan 一律帶入該 docstage（覆蓋模板重置）
        if (chosenIdx === planEdit.planStageIdx) fork.stages[chosenIdx].status = 'plan_review';
      }
      s.pipelines.push(fork);
      newId = fork.id;
    });
    branchCtx = null;
    closeModal();
    if (newId) location.hash = `#/projects/${newId}`;
  },
});
