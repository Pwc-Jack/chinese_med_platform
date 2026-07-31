// ============================================================
// 初始範例資料（可按「重置為範例資料」還原到此狀態）
// ============================================================
import { makeStageInstances } from './config/pipelineStages.js';
import { buildDocs } from './mock/docTemplates.js';

// 依 currentStageIndex 設定各 stage 狀態：之前=done、當前=active、之後=locked
// 研究(research)→分支(branch)：name＝研究名；每筆＝一條分支（branchName），同研究共用 researchId
function buildPipeline({ id, name, researchId, branchName = 'branch 1', parentId = null,
  branchFromLabel = null, branchFromIndex = null,
  createdBy, ownerId, labManagerId, createdAt, updatedAt, currentStageIndex }) {
  const stages = makeStageInstances();
  stages.forEach((s, i) => {
    if (i < currentStageIndex) { s.status = 'done'; s.result = true; s.output = true; }
    else if (i === currentStageIndex) { s.status = 'active'; }
    else { s.status = 'locked'; }
  });
  const researchName = name;
  const rid = researchId || id;
  // 專案角色指派：ownerId=專案負責人、labManagerId=實驗室主管（審核鏈由此解析）
  return {
    id, researchId: rid, researchName, branchName, parentId, branchFromLabel, branchFromIndex,
    name: `${researchName}｜${branchName}`,
    createdBy, ownerId, labManagerId,
    createdAt, updatedAt: updatedAt || createdAt, currentStageIndex,
    stages, docs: buildDocs(),
  };
}

export function seedState() {
  return {
    currentUser: { id: 'u_sam', name: 'Sam Liao', roleId: 'admin' },

    roles: [
      { id: 'admin', name: '系統管理員', desc: '完整權限，含使用者與權限管理' },
      { id: 'researcher', name: '研究員', desc: '可建立與執行研究流程、編輯資料庫' },
      { id: 'viewer', name: '檢視者', desc: '僅能檢視，不能執行或修改' },
    ],

    users: [
      { id: 'u_sam', name: 'Sam Liao', email: 'sam.liao.dev@gmail.com', roleId: 'admin', active: true },
      { id: 'u_chen', name: '陳詩涵', email: 'chen@research.io', roleId: 'researcher', active: true },
      { id: 'u_wang', name: '王柏睿', email: 'wang@research.io', roleId: 'researcher', active: true },
      { id: 'u_lin', name: '林于潔', email: 'lin@research.io', roleId: 'viewer', active: true },
    ],

    pipelines: [
      buildPipeline({ id: 'pl_2401', researchId: 're_2401', name: '抗發炎適應症研究',
        createdBy: 'Sam Liao', ownerId: 'u_sam', labManagerId: 'u_chen', createdAt: '2026-05-18T09:20:00', currentStageIndex: 2 }),
      buildPipeline({ id: 'pl_2402', researchId: 're_2402', name: '神經保護探索',
        createdBy: '陳詩涵', ownerId: 'u_sam', labManagerId: 'u_chen', createdAt: '2026-06-28T14:05:00', currentStageIndex: 0 }),
      // 研究「骨關節炎 臨床前提案」branch 1：停在「Wet Lab 提案與審核」；審核鏈＝陳詩涵(負責人)→Sam(主管)
      buildPipeline({ id: 'pl_2403', researchId: 're_2403', name: '骨關節炎 臨床前提案',
        createdBy: '王柏睿', ownerId: 'u_chen', labManagerId: 'u_sam', createdAt: '2026-07-02T10:30:00', updatedAt: '2026-07-11T16:40:00', currentStageIndex: 4 }),
      // 同研究的「branch 2」：由 branch 1 於 作用機轉 分岔重做，目前進行到作用機轉（展示分組/來源）
      buildPipeline({ id: 'pl_2403b', researchId: 're_2403', name: '骨關節炎 臨床前提案',
        branchName: 'branch 2', parentId: 'pl_2403', branchFromLabel: '作用機轉', branchFromIndex: 2,
        createdBy: '王柏睿', ownerId: 'u_chen', labManagerId: 'u_sam', createdAt: '2026-07-09T11:15:00', currentStageIndex: 2 }),
    ],

    auditLog: [], // 內容編輯的歷史紀錄
  };
}
