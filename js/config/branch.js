// ============================================================
// 研究(research) → 分支(branch) 兩層模型
//   每個 pipeline 物件＝一條分支；同一研究的分支共用 researchId。
//   開分支＝在同一研究內、從某環節分出的子分支（parentId＝來源分支）。
//   選定環節之前繼承為已完成（凍結副本），選定環節帶入來源內容成為進行中，之後清空重跑。
// ============================================================
import { stagesOf, makeStageInstances } from './pipelineStages.js';
import { cloneDocSet } from '../mock/docTemplates.js';
import { currentUser } from '../store.js';
import { uid } from '../dom.js';

const clone = (o) => JSON.parse(JSON.stringify(o));

// 某研究底下的所有分支（依更新日期新→舊）
export function branchesOf(pipelines, researchId) {
  return (pipelines || []).filter((p) => p.researchId === researchId)
    .sort((a, b) => (b.updatedAt || b.createdAt || '').localeCompare(a.updatedAt || a.createdAt || ''));
}

// 研究內下一個分支預設名稱（branch 1、branch 2…；可於建立/事後改名）
export function nextBranchName(pipelines, researchId) {
  return `branch ${(pipelines || []).filter((p) => p.researchId === researchId).length + 1}`;
}

// 回傳一條新的分支 pipeline（同研究、不寫入 store，由呼叫端 push）
export function buildBranch(src, chosenIndex, { name } = {}) {
  const defs = stagesOf(src); // 分支永遠沿用母研究的情境（fork 已從 clone 繼承 scenarioKey）
  const fork = clone(src); // 深拷貝（含 docs、stage.approval.versions 快照）
  fork.id = uid('pl');
  fork.researchId = src.researchId;
  fork.researchName = src.researchName;
  fork.branchName = name || '新分支';
  fork.name = `${fork.researchName}｜${fork.branchName}`;
  fork.createdBy = currentUser().name;
  fork.createdAt = new Date().toISOString();
  fork.updatedAt = fork.createdAt;
  fork.parentId = src.id; // 來源分支
  fork.branchFromIndex = chosenIndex;
  fork.branchFromKey = defs[chosenIndex] ? defs[chosenIndex].key : null;
  fork.branchFromLabel = defs[chosenIndex] ? defs[chosenIndex].short : '';
  fork.currentStageIndex = chosenIndex;

  fork.stages.forEach((st, i) => {
    const cfg = defs[i];
    if (i < chosenIndex) {
      // 繼承：凍結為已完成
      st.status = 'done';
      if (st.result == null) st.result = true;
      if (st.output == null) st.output = true;
    } else {
      // 選定環節與其後：重置執行狀態
      // 必須帶 scenarioKey —— 不帶會拿到預設情境的清單，情境 C 的簽核步驟會被塞成 approval:null 而當掉
      const fresh = makeStageInstances(src.scenarioKey)[i];
      Object.assign(st, {
        thinking: false, output: null, result: null, uploads: [],
        steps: [], activeStep: 0, plan: null, approval: fresh.approval,
        indicationPick: null, compoundPicks: [],
      });
      delete st.trace;
      delete st.planTrace;
      if (i === chosenIndex) {
        // docstage：以 plan_review 呈現繼承的計畫（可改可確認）；其餘型別以 active 起步
        st.status = cfg && cfg.type === 'docstage' ? 'plan_review' : 'active';
      } else {
        st.status = 'locked';
        // 之後環節內容重置為模板 —— 要退回「同一套語料」的模板：乾癬研究的分支還是乾癬
        if (cfg && cfg.storeKey) {
          const prev = fork.docs[cfg.storeKey];
          fork.docs[cfg.storeKey] = cloneDocSet(cfg.storeKey, prev && prev.corpus);
        }
      }
    }
  });
  return fork;
}
