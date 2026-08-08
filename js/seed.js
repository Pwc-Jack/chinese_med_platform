// ============================================================
// 初始範例資料（可按「重置為範例資料」還原到此狀態）
//   三種研究情境各有種子資料，讓儀表板一眼看得出流程長度與順序的差異。
// ============================================================
import { makeStageInstances } from './config/pipelineStages.js';
import { buildDocs } from './mock/docTemplates.js';
import { COMPOUND_CANDIDATES } from './mock/compoundCandidates.js';

// 依 currentStageIndex 設定各 stage 狀態：之前=done、當前=active、之後=locked
// 研究(research)→分支(branch)：name＝研究名；每筆＝一條分支（branchName），同研究共用 researchId
//   corpora    ：指定某環節要用哪套語料（{ pathogenesis: 'psoriasis' }）。只在建構時消費，
//                不寫進 pipeline 物件 —— 語料的唯一真相是文件自己的 corpus 欄位。
//   stagePatch ：逐 stage 微調（{ 2: { compoundPicks: [...] } }）。status 一刀切之後才套用，
//                所以也蓋得掉 status。
function buildPipeline({ id, name, researchId, scenarioKey, branchName = 'branch 1', parentId = null,
  branchFromLabel = null, branchFromIndex = null,
  compoundName = null, indicationName = null,
  createdBy, ownerId, labManagerId, createdAt, updatedAt, currentStageIndex,
  corpora = null, stagePatch = null }) {
  const stages = makeStageInstances(scenarioKey);
  stages.forEach((s, i) => {
    if (i < currentStageIndex) { s.status = 'done'; s.result = true; s.output = true; }
    else if (i === currentStageIndex) { s.status = 'active'; }
    else { s.status = 'locked'; }
  });
  if (stagePatch) for (const [i, patch] of Object.entries(stagePatch)) Object.assign(stages[i], patch);
  const researchName = name;
  const rid = researchId || id;
  // 專案角色指派：ownerId=專案負責人、labManagerId=實驗室主管（審核鏈由此解析）
  return {
    id, researchId: rid, scenarioKey, researchName, branchName, parentId, branchFromLabel, branchFromIndex,
    name: `${researchName}｜${branchName}`,
    createdBy, ownerId, labManagerId, compoundName, indicationName,
    createdAt, updatedAt: updatedAt || createdAt, currentStageIndex,
    stages, docs: buildDocs(corpora),
  };
}

const QIBAISAN = '七白散（白朮、白芨、白蘞、白茯苓、白附子、白芷、細辛）';

// 情境 B 的「化合物探索」是產出而非輸入：跑完之後，畫面上的標題讀 pipeline.compoundName、
// 勾選狀態讀 stages[i].compoundPicks。兩者必須同源，否則標題與被勾起來的列會互相矛盾。
// 這裡照 confirm-compound 的寫法從 id 推導出名稱。
const cmpLabel = (ids) => ids
  .map((id) => (COMPOUND_CANDIDATES.find((c) => c.id === id) || {}).name)
  .filter(Boolean).join('、');
const PSO_PICKS = ['CMP-A1', 'CMP-B1'];
const ACNE_PICKS = ['CMP-A2', 'CMP-B2'];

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
      // 情境 A（化合物 → 適應症）：標的已設定，停在旗艦的反向適應症探索
      buildPipeline({ id: 'pl_2401', researchId: 're_2401', name: '七白散 適應症潛能探索',
        scenarioKey: 'compound_to_indication', compoundName: QIBAISAN,
        createdBy: 'Sam Liao', ownerId: 'u_sam', labManagerId: 'u_chen',
        createdAt: '2026-05-18T09:20:00', currentStageIndex: 1 }),

      // 情境 B（適應症 → 化合物）：從第一步開始，示範 B 的標的設定表單
      buildPipeline({ id: 'pl_2402', researchId: 're_2402', name: '異位性皮膚炎 候選化合物探索',
        scenarioKey: 'indication_to_compound',
        createdBy: '陳詩涵', ownerId: 'u_sam', labManagerId: 'u_chen',
        createdAt: '2026-06-28T14:05:00', currentStageIndex: 0 }),

      // 情境 B：已跑完致病機轉，停在化合物探索（新步驟直接可看）
      buildPipeline({ id: 'pl_2404', researchId: 're_2404', name: '異位性皮膚炎 中藥反查',
        scenarioKey: 'indication_to_compound', indicationName: '異位性皮膚炎 (AD)',
        createdBy: '王柏睿', ownerId: 'u_wang', labManagerId: 'u_sam',
        createdAt: '2026-07-21T09:10:00', updatedAt: '2026-07-30T15:20:00', currentStageIndex: 2 }),

      // 情境 C（化合物＋適應症 → 機轉）branch 1：停在「Wet Lab 提案與審核」（C 共 5 步，index 4 為最後一步）
      // 審核鏈＝陳詩涵(負責人)→Sam(主管)
      buildPipeline({ id: 'pl_2403', researchId: 're_2403', name: '異位性皮膚炎 × 七白散 機轉解析',
        scenarioKey: 'mechanism_elucidation', compoundName: QIBAISAN, indicationName: '異位性皮膚炎 (AD)',
        createdBy: '王柏睿', ownerId: 'u_chen', labManagerId: 'u_sam',
        createdAt: '2026-07-02T10:30:00', updatedAt: '2026-07-11T16:40:00', currentStageIndex: 4 }),

      // 同研究的「branch 2」：由 branch 1 於 作用機轉 分岔重做（C 的 index 2 即作用機轉）
      buildPipeline({ id: 'pl_2403b', researchId: 're_2403', name: '異位性皮膚炎 × 七白散 機轉解析',
        scenarioKey: 'mechanism_elucidation', compoundName: QIBAISAN, indicationName: '異位性皮膚炎 (AD)',
        branchName: 'branch 2', parentId: 'pl_2403', branchFromLabel: '作用機轉', branchFromIndex: 2,
        createdBy: '王柏睿', ownerId: 'u_chen', labManagerId: 'u_sam',
        createdAt: '2026-07-09T11:15:00', currentStageIndex: 2 }),

      // 情境 B ×2：乾癬與痤瘡。致病機轉各自有真實語料（corpora 指定），
      // 作用機轉沿用中藥 MoA。停在 Wet Lab 提案（B 共 6 步，index 5 為最後一步）。
      // 化合物探索已完成 → 必須同時給 compoundName 與該步的 compoundPicks。
      buildPipeline({ id: 'pl_2405', researchId: 're_2405', name: '乾癬 中藥反查',
        scenarioKey: 'indication_to_compound', indicationName: '乾癬 (Psoriasis)',
        compoundName: cmpLabel(PSO_PICKS),
        corpora: { pathogenesis: 'psoriasis' },
        stagePatch: { 2: { compoundPicks: PSO_PICKS } },
        createdBy: '陳詩涵', ownerId: 'u_chen', labManagerId: 'u_sam',
        createdAt: '2026-07-08T09:40:00', updatedAt: '2026-07-24T17:05:00', currentStageIndex: 5 }),

      buildPipeline({ id: 'pl_2406', researchId: 're_2406', name: '痤瘡 中藥反查',
        scenarioKey: 'indication_to_compound', indicationName: '痤瘡 (Acne vulgaris)',
        compoundName: cmpLabel(ACNE_PICKS),
        corpora: { pathogenesis: 'acne' },
        stagePatch: { 2: { compoundPicks: ACNE_PICKS } },
        createdBy: '王柏睿', ownerId: 'u_wang', labManagerId: 'u_chen',
        createdAt: '2026-07-08T14:20:00', updatedAt: '2026-07-26T11:30:00', currentStageIndex: 5 }),
    ],

    auditLog: [], // 內容編輯的歷史紀錄
  };
}
