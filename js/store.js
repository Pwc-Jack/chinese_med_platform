// ============================================================
// 全域狀態 + localStorage 持久化 + 簡易 pub/sub
// ============================================================
import { seedState } from './seed.js';
import { cloneDocSet, templateFor, DOC_KEYS } from './mock/docTemplates.js';
import { stageConfig, stagesOfScenario, makeStageInstances, inferScenarioKey } from './config/pipelineStages.js';

// ResearchFlow 通用版：移除外泌體相關（獨立 localStorage KEY）
// v6：導入三種研究情境（scenarioKey），各情境的 stage 陣列長度與順序不同，
//     v5 的 5 步陣列與任一新情境都對不上位置，故換 KEY 讓舊 state 失效重新 seed。
const KEY = 'rf_demo_state_v6';
const subs = new Set();

function clone(o) { return JSON.parse(JSON.stringify(o)); }

// 同版相容性守衛：確保新欄位存在
function migrate(s) {
  if (!Array.isArray(s.auditLog)) s.auditLog = [];
  const firstAdmin = (s.users || []).find((u) => u.roleId === 'admin');
  const fallback = firstAdmin ? firstAdmin.id : ((s.users[0] && s.users[0].id) || null);
  (s.pipelines || []).forEach((p) => {
    if (!p.ownerId) p.ownerId = fallback;
    if (!p.labManagerId) p.labManagerId = fallback;
    // 研究(research)→分支(branch)：補齊分支欄位（相容舊資料）
    if (!p.researchId) p.researchId = p.id;
    if (!p.researchName) p.researchName = (p.name || '未命名研究').split('｜')[0];
    if (!p.branchName) p.branchName = 'branch 1';
    if (!p.parentId) p.parentId = p.parentId || null;
    if (!p.updatedAt) p.updatedAt = p.createdAt || new Date().toISOString();
    if (!p.name) p.name = `${p.researchName}｜${p.branchName}`;
    if (p.compoundName === undefined) p.compoundName = null;
    if (p.indicationName === undefined) p.indicationName = null;
    if (!p.docs) p.docs = {};
    DOC_KEYS.forEach((k) => {
      const cur = p.docs[k];
      // 這份文件用的是哪套語料（乾癬 / 痤瘡 / 預設）—— 唯一真相在文件本身。
      // 先讀出來，下面「整份換掉」時才會換成同一套語料的新版本，而不是掉回預設。
      const corpus = (cur && cur.corpus) || null;
      const tpl = templateFor(k, corpus);
      // 文件模板在開發期會改步數；步數不符就整份換掉，否則 docstage 會渲染出舊內容。
      // 只在「模板本身有 steps」時才比 —— wetlabProposal / rwd / clinical 是具名槽
      //（report / requirements / irb / plan），本來就沒有 steps 陣列；拿 steps 當判準
      // 會讓它們每次載入都被還原，Wet Lab 提案的產出與編輯就會在重整後消失。
      const tplSteps = !!(tpl && Array.isArray(tpl.steps));
      // rev 是模板的內容指紋（烘焙時算的）。原本只比步數，所以「改標題、改內文
      // 但步數沒變」在既有的 localStorage 上永遠不會生效 —— 分區標籤、Paper Outline
      // 新增小節都踩過這個坑。比 rev 才是這條規則本來的用意：模板變了就換新的。
      // 手寫模板（proposalDocs / compoundDocs）沒有 rev，這條自動略過、行為不變。
      const staleRev = !!(tpl && tpl.rev && cur && cur.rev !== tpl.rev);
      const bad = !cur
        || staleRev
        || (tplSteps && (!Array.isArray(cur.steps) || cur.steps.length !== tpl.steps.length));
      if (bad) p.docs[k] = cloneDocSet(k, corpus);
    });

    // 研究情境：舊資料沒有 scenarioKey，依 stage key 集合反推
    if (!p.scenarioKey) p.scenarioKey = inferScenarioKey(p);
    // stage 陣列與情境定義不符（手動搬資料 / SCENARIOS 改版）→ 依 key 重建，保留跑過的狀態
    const want = stagesOfScenario(p.scenarioKey);
    if (!Array.isArray(p.stages) || p.stages.length !== want.length
        || p.stages.some((st, i) => st.key !== want[i].key)) {
      const byKey = new Map((p.stages || []).map((st) => [st.key, st]));
      p.stages = makeStageInstances(p.scenarioKey).map((fresh) => ({ ...fresh, ...(byKey.get(fresh.key) || {}) }));
      p.currentStageIndex = Math.min(p.currentStageIndex || 0, p.stages.length);
    }

    p.stages.forEach((st) => {
      delete st.mode; // v5 的適應症「AI 協助 / 自行輸入」模式，已由情境選擇取代
      if (st.indicationPick === undefined) st.indicationPick = null;
      if (!Array.isArray(st.compoundPicks)) st.compoundPicks = [];
      if (stageConfig(st.key) && stageConfig(st.key).type === 'approval' && !st.approval) {
        st.approval = { status: 'draft', versionNo: 1, chain: [], currentIndex: 0, submittedBy: null, submittedByName: null, submittedAt: null, versions: [] };
      }
    });
  });
  return s;
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return migrate(JSON.parse(raw));
  } catch (e) { /* 損毀則回退到 seed */ }
  return clone(seedState());
}

let state = load();

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* 忽略配額錯誤 */ }
}

function notify() { subs.forEach((fn) => fn()); }

export function getState() { return state; }

// 就地修改：fn(state) 內直接改動巢狀資料，之後自動存檔 + 通知重繪
export function update(fn) {
  fn(state);
  save();
  notify();
}

export function subscribe(fn) { subs.add(fn); return () => subs.delete(fn); }

export function resetToSeed() {
  state = clone(seedState());
  save();
  notify();
}

// ---- 便捷查詢 ----
export function findPipeline(id) { return state.pipelines.find((p) => p.id === id); }
export function currentUser() { return state.currentUser; }
export function currentRole() { return state.roles.find((r) => r.id === state.currentUser.roleId); }
