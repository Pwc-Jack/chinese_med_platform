// 建立研究：新建研究（先選研究情境，再產生第一條分支）或由既有研究（先選研究、再選分支）的某環節生成新分支
import { getState, update, currentUser } from '../store.js';
import { can } from '../config/permissions.js';
import { makeStageInstances, stagesOf, stagesOfScenario, scenarioOf, SCENARIO_LIST, DEFAULT_SCENARIO } from '../config/pipelineStages.js';
import { buildDocs } from '../mock/docTemplates.js';
import { buildBranch, nextBranchName, branchesOf } from '../config/branch.js';
import { toast } from '../components/toast.js';
import { register, rerender, icon, esc, val, uid } from '../dom.js';

// 由既有研究生成分支：研究 + 來源分支（皆 null＝建立全新研究）；scenarioKey 只在建立全新研究時有意義
const formState = { researchId: null, sourceId: null, scenarioKey: DEFAULT_SCENARIO };

export function render() {
  const s = getState();
  const allowed = can('pipeline.create');

  // 研究清單（每個 researchId 取一筆代表）
  const researches = [...new Map(s.pipelines.map((p) => [p.researchId, p])).values()];
  const chosen = formState.researchId ? researches.find((r) => r.researchId === formState.researchId) : null;
  if (formState.researchId && !chosen) { formState.researchId = null; formState.sourceId = null; }

  // 選了研究 → 解析其分支與來源分支
  let src = null;
  let branchSelect = '';
  if (chosen) {
    const branches = branchesOf(s.pipelines, formState.researchId); // 依更新日期新→舊
    if (!formState.sourceId || !branches.find((b) => b.id === formState.sourceId)) {
      formState.sourceId = branches[0] ? branches[0].id : null;
    }
    src = branches.find((b) => b.id === formState.sourceId) || null;
    const branchOpts = branches.map((b) =>
      `<option value="${b.id}" ${b.id === formState.sourceId ? 'selected' : ''}>${esc(b.branchName)}</option>`).join('');
    branchSelect = `<div class="field"><label>來源分支 *</label>
      <select class="select" id="p-source" data-action="pick-branch-source">${branchOpts}</select></div>`;
  }

  // 目前要預覽的情境：由既有研究開分支＝繼承母研究；否則＝表單上選的
  const activeScenario = src ? scenarioOf(src) : (SCENARIO_LIST.find((x) => x.key === formState.scenarioKey) || SCENARIO_LIST[0]);
  const activeStages = src ? stagesOf(src) : stagesOfScenario(activeScenario.key);

  const researchOptions = `<option value="">（建立全新研究）</option>` +
    researches.map((r) => `<option value="${r.researchId}" ${chosen && r.researchId === chosen.researchId ? 'selected' : ''}>${esc(r.researchName)}</option>`).join('');

  const roleName = (id) => (s.roles.find((r) => r.id === id) || {}).name || id;
  const activeUsers = s.users.filter((u) => u.active);
  const firstAdmin = s.users.find((u) => u.roleId === 'admin');
  const userOpts = (selId) => activeUsers.map((u) =>
    `<option value="${u.id}" ${u.id === selId ? 'selected' : ''}>${esc(u.name)}（${esc(roleName(u.roleId))}）</option>`).join('');
  const ownerOptions = userOpts(s.currentUser.id);
  const labOptions = userOpts(firstAdmin ? firstAdmin.id : s.currentUser.id);

  // 由來源分支生成新分支：起點、名稱（環節清單用母研究的情境）
  let branchFields = '';
  if (src) {
    const maxIdx = Math.min(src.currentStageIndex, src.stages.length - 1);
    const stageOpts = stagesOf(src).slice(0, maxIdx + 1)
      .map((st, i) => `<option value="${i}" ${i === maxIdx ? 'selected' : ''}>${i + 1}. ${esc(st.short)}</option>`).join('');
    branchFields = `
      <div class="callout callout--info mb-2">${icon('layers')}<div>將在研究「<b>${esc(src.researchName)}</b>」內、由分支 <b>${esc(src.branchName)}</b> 生成新分支：選定環節之前繼承為已完成，選定環節帶入來源內容成為進行中，之後清空重跑。</div></div>
      <div class="form-grid">
        <div class="field"><label>分支名稱 *</label>
          <input class="input" id="p-branch-name" value="${esc(nextBranchName(s.pipelines, src.researchId))}" /></div>
        <div class="field"><label>從哪個環節開始 *</label>
          <select class="select" id="p-branch-stage">${stageOpts}</select></div>
      </div>
      <div class="btn-row" style="margin-top:6px">
        <button class="btn btn--primary" data-action="create-pipeline" ${allowed ? '' : 'disabled'}>${icon('layers')}建立分支</button>
      </div>`;
  }

  // 研究情境選擇卡（僅建立全新研究時出現；開分支一律繼承母研究的情境）
  const scenarioCards = SCENARIO_LIST.map((sc) => {
    const picked = sc.key === activeScenario.key;
    const flow = stagesOfScenario(sc.key).map((st) => esc(st.short)).join(' › ');
    return `<button class="scn-card${picked ? ' is-picked' : ''}" data-action="pick-scenario" data-key="${sc.key}"
      aria-pressed="${picked}" ${allowed ? '' : 'disabled'}>
      <span class="scn-card__head">${icon(sc.icon)}<b>${esc(sc.label)}</b>
        <span class="scn-card__n">${stagesOfScenario(sc.key).length} 步</span></span>
      <span class="scn-card__kv"><span class="muted">你已知</span>${esc(sc.known)}</span>
      <span class="scn-card__kv"><span class="muted">你想得到</span>${esc(sc.want)}</span>
      <span class="scn-card__desc">${esc(sc.desc)}</span>
      <span class="scn-card__flow">${flow}</span>
    </button>`;
  }).join('');

  const scenarioBlock = src
    ? `<div class="callout callout--info mb-2">${icon(activeScenario.icon)}<div>此分支沿用研究「<b>${esc(src.researchName)}</b>」的情境：<b>${esc(activeScenario.label)}</b>（共 ${activeStages.length} 步），無法變更。</div></div>`
    : `<div class="field"><label>研究情境 *</label>
        <div class="hint" style="margin:0 0 8px">三種情境的差別不只在順序，更在你手上「已知什麼」——選定後決定整條流程的步驟與長度。</div>
        <div class="scn-grid">${scenarioCards}</div></div>`;

  const stageList = activeStages.map((st, i) => `
    <div class="flex" style="gap:10px;padding:7px 0">
      <div class="step__dot" style="width:26px;height:26px;font-size:12px">${i + 1}</div>
      <div><b style="font-size:var(--fs-sm)">${esc(st.title)}</b>
      <div class="muted" style="font-size:var(--fs-xs)">${esc(st.subtitle)}</div></div>
    </div>`).join('');

  const newResearchFields = `
    <div class="field"><label>研究名稱 *</label>
      <input class="input" id="p-name" placeholder="例：異位性皮膚炎 候選化合物探索" /></div>
    <div class="form-grid">
      <div class="field"><label>第一條分支名稱</label>
        <input class="input" id="p-branch-name" value="branch 1" /></div>
      <div class="field"><label>專案負責人 *</label>
        <select class="select" id="p-owner">${ownerOptions}</select></div>
      <div class="field"><label>實驗室主管 *</label>
        <select class="select" id="p-lab">${labOptions}</select></div>
      <div class="field full"><div class="hint">Wet Lab 提案送審時，將依審核政策依序交由「專案負責人（科學審查）→ 實驗室主管（資源可行性）」核准。</div></div>
    </div>
    <div class="btn-row" style="margin-top:6px">
      <button class="btn btn--primary" data-action="create-pipeline" ${allowed ? '' : 'disabled'}>${icon('flow')}建立並開始</button>
    </div>`;

  const body = `
    <div class="page-head">
      <div><h1>建立研究</h1><div class="sub">先選研究情境，新建研究會自動產生第一條分支；也可由既有研究生成新分支（情境沿用母研究）</div></div>
    </div>
    ${allowed ? '' : `<div class="callout callout--warning mb-2">${icon('warn')}<div>目前身分為「檢視者」，無法建立。請於右上切換為研究員或管理員。</div></div>`}
    <div class="grid cols-3">
      <div class="card" style="grid-column:span 2">
        <div class="card__head"><h3>基本設定</h3></div>
        <div class="card__body">
          <div class="field"><label>由既有研究生成分支（選填）</label>
            <select class="select" id="p-research" data-action="pick-research">${researchOptions}</select>
            <div class="hint">先選研究，再選要從哪一條分支生成；留白則建立全新研究。</div></div>
          ${scenarioBlock}
          ${chosen ? `${branchSelect}${branchFields}` : newResearchFields}
        </div>
      </div>
      <div class="card">
        <div class="card__head"><h3>研究流程總覽</h3>
          <span class="sub">${esc(activeScenario.label)} · 共 ${activeStages.length} 步</span></div>
        <div class="card__body">${stageList}</div>
      </div>
    </div>`;

  return { crumbs: [{ label: '建立研究' }], body };
}

register({
  'pick-research': (_ds, e) => { formState.researchId = e.target.value || null; formState.sourceId = null; rerender(); },
  'pick-branch-source': (_ds, e) => { formState.sourceId = e.target.value || null; rerender(); },
  'pick-scenario': (ds) => { formState.scenarioKey = ds.key; rerender(); },
  'create-pipeline': () => {
    // 由既有研究生成分支
    if (formState.sourceId) {
      const src = getState().pipelines.find((x) => x.id === formState.sourceId);
      if (!src) { toast('找不到來源分支', 'error'); return; }
      const name = val('p-branch-name') || nextBranchName(getState().pipelines, src.researchId);
      const chosenIdx = Number(val('p-branch-stage'));
      let newId = null;
      update((s) => {
        const s0 = s.pipelines.find((x) => x.id === src.id);
        const fork = buildBranch(s0, chosenIdx, { name });
        s.pipelines.push(fork);
        newId = fork.id;
      });
      formState.researchId = null; formState.sourceId = null;
      toast('已建立分支', 'success');
      location.hash = `#/projects/${newId}`;
      return;
    }
    // 全新研究（第一條分支）
    const name = val('p-name');
    if (!name) { toast('請填寫研究名稱', 'error'); return; }
    const scenarioKey = formState.scenarioKey || DEFAULT_SCENARIO;
    const branchName = val('p-branch-name') || 'branch 1';
    const id = uid('pl');
    const researchId = uid('re');
    const ownerId = val('p-owner') || currentUser().id;
    const labManagerId = val('p-lab') || currentUser().id;
    const now = new Date().toISOString();
    update((s) => {
      s.pipelines.push({
        id, researchId, scenarioKey, researchName: name, branchName, parentId: null,
        branchFromLabel: null, branchFromIndex: null, name: `${name}｜${branchName}`,
        ownerId, labManagerId, compoundName: null, indicationName: null,
        createdBy: currentUser().name, createdAt: now, updatedAt: now,
        currentStageIndex: 0, stages: makeStageInstances(scenarioKey),
        docs: buildDocs(),
      });
    });
    toast('已建立研究', 'success');
    location.hash = `#/projects/${id}`;
  },
});
