// ============================================================
// 全域狀態 + localStorage 持久化 + 簡易 pub/sub
// ============================================================
import { seedState } from './seed.js';
import { buildDocs, cloneDocSet } from './mock/docTemplates.js';
import { stageConfig } from './config/pipelineStages.js';

// ResearchFlow 通用版：移除外泌體相關（獨立 localStorage KEY）
const KEY = 'rf_demo_state_v5';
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
    if (!p.docs) p.docs = {};
    ['moa', 'indication', 'pathogenesis', 'wetlabProposal', 'rwd', 'clinical'].forEach((k) => { if (!p.docs[k]) p.docs[k] = cloneDocSet(k); });
    // 適應症由「人工填寫」改為文件式步驟前，docs.indication 是 6 步的 AD landscape 佔位樣板；
    // 新樣板（七白散反向適應症探索）是 7 步，步數不符就換掉，否則 docstage 會渲染出舊內容。
    if (!Array.isArray(p.docs.indication.steps) || p.docs.indication.steps.length !== 7) {
      p.docs.indication = cloneDocSet('indication');
    }
    (p.stages || []).forEach((st) => {
      if (st.mode === undefined) st.mode = null;
      if (st.indicationPick === undefined) st.indicationPick = null;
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
