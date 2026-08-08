// ============================================================
// 文件式步驟渲染（config 驅動；MOA 與 適應症 共用）
//   HITL：產生計畫 → 確認 → 逐步核對 → Result
//   內容取自 pipeline.docs[cfg.storeKey]，可就地編輯、確認並提交、寫入審計
//   卡片可收合展開；左側目錄可點擊平滑捲動；Result 是否附圖由 cfg.figures 決定
// ============================================================
import { findPipeline, update, currentUser, subscribe } from '../store.js';
import { can } from '../config/permissions.js';
import { stageConfig, stageByStore } from '../config/pipelineStages.js';
import { renderDocView, renderDocEditor, collectDocMd } from './docEditor.js';
import { canonMd } from '../lib/markdown.js';
import { entriesFor, openDocHistoryModal } from './auditUI.js';
import { battlefieldScatterSvg, networkIframeHtml } from '../mock/moaFigures.js';
import { advanceBtn } from './hitlStage.js';
import { renderConsole, streamConsole, traceToggle } from './agentConsole.js';
import { traceFor, hasTrace } from '../mock/agentTraces.js';
import { renderStepFiles } from './stepFiles.js';
import { templateFor } from '../mock/docTemplates.js';
import { openBranchModal } from './branchModal.js';
import { toast } from './toast.js';
import { register, rerender, icon, esc, uid, val } from '../dom.js';

const planId = (pid, store) => `p-${pid}-${store}-plan`;
const stepId = (pid, store, i) => `p-${pid}-${store}-s${i}`;
const promptFieldId = (pid, store) => `prompt-${pid}-${store}`;
const promptNote = (stage) => (stage.prompt
  ? `<div class="callout callout--info mb-2">${icon('bulb')}<div><b>使用者指示：</b>「${esc(stage.prompt)}」</div></div>`
  : '');
let editState = null;             // { pid, store, docId }
const collapseSet = new Set();    // 收合 key：`${pid}:${store}:${docOrAnchor}`
const seededCollapse = new Set(); // 已預設收合過的 key（中間步驟預設收合、之後尊重使用者操作）
const tocFoldSet = new Set();     // 執行程序側欄「已收合」的資料夾 key（預設展開）

function withStage(pid, idx, fn) {
  update((s) => { const p = s.pipelines.find((x) => x.id === pid); if (p) { fn(p, p.stages[idx]); p.updatedAt = new Date().toISOString(); } });
}
function docsOf(p, store) { return (p.docs && p.docs[store]) || null; }

// 有效語料：這個環節的文件是哪套語料產的（乾癬 / 痤瘡 / 與環節同名的預設）。
// 檔案清單與執行旁白都以它查表，不能用 storeKey —— 乾癬的檔案掛在 STEP_FILES.psoriasis 底下。
function corpusOf(p, store) {
  const ds = docsOf(p, store);
  return (ds && ds.corpus) || store;
}
function findDoc(p, store, id) {
  const ds = docsOf(p, store);
  if (!ds) return null;
  // 支援具名槽（plan/summary/report/requirements）與 steps 陣列
  return ds[id] || (ds.steps && ds.steps.find((s) => s.id === id)) || null;
}

// 供簽核步驟等其他元件判斷某文件是否正在編輯態
export function isDocEditing(pid, store, docId) {
  return !!(editState && editState.pid === pid && editState.store === store && editState.docId === docId);
}

// ---- 卡片 ----
function docCard(pipeline, store, doc, editable = true) {
  const editing = editState && editState.pid === pipeline.id && editState.store === store && editState.docId === doc.id;
  if (editing) return renderDocEditor(doc, { pid: pipeline.id, store });
  return renderDocView(doc, {
    pid: pipeline.id, store, canEdit: editable && can('content.edit'), readOnly: !editable,
    historyCount: entriesFor(pipeline.id, doc.id, store).length,
    collapsed: collapseSet.has(`${pipeline.id}:${store}:${doc.id}`),
  });
}
function collapsibleFigure(pid, store, anchorId, title, inner, caption) {
  const key = `${pid}:${store}:${anchorId}`;
  const collapsed = collapseSet.has(key) ? ' collapsed' : '';
  return `<div class="card doc-card${collapsed}" id="${anchorId}" data-doc="${anchorId}">
    <div class="card__head doc-head">
      <button class="doc-toggle" data-action="doc-toggle" data-key="${key}" title="收合 / 展開">${icon('chevron')}</button>
      <h3 data-action="doc-toggle" data-key="${key}">${esc(title)}</h3>
    </div>
    <div class="card__body"><div class="figure">${inner}<figcaption>${esc(caption)}</figcaption></div></div>
  </div>`;
}
function plainCard(store, sd, rightTag, bodyHtml) {
  return `<div class="card doc-card" id="doc-${store}-${sd.id}" data-doc="${sd.id}">
    <div class="card__head doc-head"><h3 style="margin-left:26px">${esc(sd.title)}</h3><div class="spacer"></div>${rightTag}</div>
    <div class="card__body">${bodyHtml}</div></div>`;
}
const pendingCard = (store, sd) => plainCard(store, sd, '<span class="tag">待執行</span>', '');
const runningCard = (pipeline, store, sd, i) => plainCard(store, sd, '<span class="tag tag--info"><i class="dot"></i>執行中</span>',
  renderConsole(stepId(pipeline.id, store, i), [], { done: false }));

function stepBlock(pipeline, store, sd, st, idx, i) {
  if (st.status === 'pending') return pendingCard(store, sd);
  if (st.status === 'running') return runningCard(pipeline, store, sd, i);
  // done：中間步驟唯讀、預設收合（使用者只看、不用審核）
  const key = `${pipeline.id}:${store}:${sd.id}`;
  if (!seededCollapse.has(key)) { collapseSet.add(key); seededCollapse.add(key); }
  let html = docCard(pipeline, store, sd, false); // 唯讀（不可編輯）
  // 該步驟實際產出的檔案（JSON / 腳本 / 全文論文…）攤在文件卡之後。
  // 傳有效語料而非 storeKey：renderStepFiles 會把它寫進 data-store，展開時再拿去查表，
  // 只改這裡的引數還不夠的話會變成「清單看得到、點下去查錯表」。
  const corpus = corpusOf(pipeline, store);
  html += renderStepFiles(corpus, sd.id);
  html += traceToggle(stepId(pipeline.id, store, i), st.trace || traceOfStep(corpus, sd, i));
  return `<div class="stack" style="gap:10px">${html}</div>`;
}

// 步驟從 20 個拆成 29 個之後，手寫的 agentTraces 只蓋得到前 6–7 步。
// 後面的步驟改用烘焙時依「該步真的產出了什麼」推導出來的 trace，
// 否則執行動畫會跑一個空黑框。
// 沒有手寫旁白的語料（乾癬 / 痤瘡）一律走 fallbackTrace —— traceFor 查不到 key 時
// 會回 MoA 的旁白而不是空陣列，不先問 hasTrace 就會播出白芷/七白散的內容。
function traceOfStep(corpus, sd, i) {
  const hand = hasTrace(corpus) ? traceFor(corpus, 'step', i) : null;
  return (hand && hand.length) ? hand : (sd.fallbackTrace || []);
}

// 計畫卡的旁白：同樣要擋 traceFor 的 MoA fallback。沒有就不顯示執行紀錄（traceToggle 對空陣列回 ''）
function planTraceOf(pipeline, store, stage) {
  if (stage && stage.planTrace) return stage.planTrace;
  const corpus = corpusOf(pipeline, store);
  return hasTrace(corpus) ? traceFor(corpus, 'plan') : [];
}

// 掃 md 的 level-2 標題 → 目錄子項（id 與 renderMarkdown 的標題流水號一致）
function outlineChildren(md, anchor) {
  const lines = String(md || '').split('\n');
  let n = 0, inFence = false;
  const out = [];
  for (const line of lines) {
    if (/^\s*```/.test(line)) { inFence = !inFence; continue; }
    const m = !inFence && line.match(/^(#{1,6})\s+(.*)$/);
    if (!m) continue;
    n += 1;
    if (m[1].length !== 2) continue;
    let label = m[2].replace(/`[^`]*`/g, '').split('　')[0].trim();
    if (label.length > 22) label = `${label.slice(0, 22)}…`;
    const id = `${anchor}-h${n}`;
    out.push({ a: id, l: label, key: id });
  }
  return out;
}

// groups：步驟分組（目前只有作用機轉有：白芷 POC / 七白散正式）。
// 內容區不分區、仍是一條連續的清單，這裡只是把側欄依 group 折成兩段。
function toc(entries, groups = null, foldPrefix = '') {
  const item = (t) => `<button class="moa-toc__item" data-action="doc-scroll" data-target="${t.a}" data-key="${t.key}">${t.n != null ? `<span class="moa-toc__n">${t.n}</span>` : '<span class="moa-toc__dot"></span>'}<span>${esc(t.l)}</span></button>`;

  // 既有的「一個項目底下掛子項」資料夾（Paper Outline 的七味藥子節）
  const folder = (t, parent) => {
    const closed = tocFoldSet.has(t.fold) ? ' collapsed' : '';
    return `<li class="moa-toc__folder${closed}">
      <div class="moa-toc__frow">
        <button class="moa-toc__fold" data-action="toc-fold" data-fkey="${t.fold}" title="收合 / 展開">${icon('chevron')}</button>
        ${item(parent)}
      </div>
      <ul class="moa-toc__children">${t.children.map((c) => `<li>${item(c)}</li>`).join('')}</ul>
    </li>`;
  };
  const row = (t, n) => {
    const parent = { ...t, n };
    return (t.children && t.children.length >= 2) ? folder(t, parent) : `<li>${item(parent)}</li>`;
  };

  let k = 0;
  const out = [];
  let i = 0;
  while (i < entries.length) {
    const g = entries[i].group;
    const def = g && (groups || []).find((x) => x.key === g);
    if (!def) { k += 1; out.push(row(entries[i], k)); i += 1; continue; }

    // 同一個 group 的連續項目折成一段
    const chunk = [];
    while (i < entries.length && entries[i].group === g) { k += 1; chunk.push(row(entries[i], k)); i += 1; }
    const fkey = `${foldPrefix}group:${g}`;
    const closed = tocFoldSet.has(fkey) ? ' collapsed' : '';
    // 分區標題刻意不是 .moa-toc__item —— updateActiveToc() 是查那個 class 的，
    // 標題沒有對應的卡片，混進去會有兩個項目搶同一個捲動目標、高亮亂跳。
    out.push(`<li class="moa-toc__folder moa-toc__group${closed}">
      <div class="moa-toc__frow">
        <button class="moa-toc__fold" data-action="toc-fold" data-fkey="${esc(fkey)}" title="收合 / 展開">${icon('chevron')}</button>
        <div class="moa-toc__ghead">
          <span class="moa-toc__glabel">${esc(def.label)}</span>
          ${def.sub ? `<span class="moa-toc__gsub">${esc(def.sub)}</span>` : ''}
        </div>
      </div>
      <ul class="moa-toc__children">${chunk.join('')}</ul>
    </li>`);
  }

  return `<nav class="moa-toc">
    <div class="moa-toc__head">${icon('flow')}執行程序</div>
    <div class="moa-toc__tools">
      <button class="btn btn--ghost btn--sm" data-action="stage-collapse-all">全部收合</button>
      <button class="btn btn--ghost btn--sm" data-action="stage-expand-all">全部展開</button>
    </div>
    <ul class="moa-toc__list">${out.join('')}</ul>
  </nav>`;
}

// ---- 執行程序側欄的 scroll-spy：捲動時高亮目前檢視中的檔案 ----
function updateActiveToc() {
  const items = document.querySelectorAll('.moa-toc__item');
  if (!items.length) return;
  const line = 150; // 視窗頂端往下 150px 當「目前檢視」判定線
  let active = null;
  items.forEach((item) => {
    const card = document.getElementById(item.dataset.target);
    if (!card) return;
    if (card.getBoundingClientRect().top - line <= 0) active = item; // 取最後一個已越過判定線者
  });
  if (!active) active = items[0]; // 全部都還在下方 → 高亮第一個
  items.forEach((i) => i.classList.toggle('is-active', i === active));
}
let tocRaf = 0;
function scheduleActiveToc() {
  if (tocRaf) return;
  tocRaf = requestAnimationFrame(() => { tocRaf = 0; updateActiveToc(); });
}
if (typeof window !== 'undefined') {
  document.addEventListener('scroll', scheduleActiveToc, true); // capture：接住任何捲動容器
  window.addEventListener('resize', scheduleActiveToc);
  // 各種重繪路徑後（rAF 於 render 完成後才跑）重算高亮，避免高亮在重繪時被清掉
  window.addEventListener('app:rerender', scheduleActiveToc);
  window.addEventListener('hashchange', scheduleActiveToc);
  subscribe(scheduleActiveToc); // store 變更 → 重繪 → 重算高亮
}

// ---- 主渲染 ----
// opts.doneTail?  { html, entry? } — done 視圖：接在 summary / 圖表之後、進入下一步之前插入
//                                    （entry 會成為左側「執行程序」目錄的最後一項）
// opts.hideAdvance? boolean        — 不畫「進入下一步」，由呼叫端自備前進按鈕
export function renderDocStage(pipeline, idx, cfg, opts = {}) {
  const store = cfg.storeKey;
  const stage = pipeline.stages[idx];
  const pid = pipeline.id;
  const docs = docsOf(pipeline, store);
  if (!docs) return '<div class="empty">此研究專案尚未初始化文件（請重置為範例資料）。</div>';
  const runAllowed = can('pipeline.run');
  const isCurrent = idx === pipeline.currentStageIndex;
  const dis = runAllowed ? '' : 'disabled title="需研究員以上權限"';
  const figs = cfg.figures || [];

  if (stage.status === 'active') {
    if (stage.thinking) return renderConsole(planId(pid, store), [], { done: false });
    return `<div class="callout callout--info mb-2">${icon('info')}<div>${esc(cfg.subtitle)}。可先給 Agent 一段研究指示，或直接讓它自行規劃，確認計畫後一次執行到底。</div></div>
      <div class="field"><label>給 Agent 的研究指示（選填）</label>
        <textarea class="textarea" id="${promptFieldId(pid, store)}" placeholder="若已有想法，可指定研究方向 / 限制 / 偏好（例如：聚焦特定通路、排除已上市紅海靶點）；留白則由 Agent 自行規劃。">${esc(stage.prompt || '')}</textarea>
        <div class="hint">此指示會納入 Agent 的思考，並記錄於執行紀錄。</div></div>
      <div class="btn-row"><button class="btn btn--primary" data-action="doc-gen-plan" data-pid="${pid}" data-store="${store}" data-idx="${idx}" ${dis}>${icon('bulb')}產生研究計畫</button></div>`;
  }
  if (stage.status === 'plan_review') {
    return `<div class="stack">${promptNote(stage)}${docCard(pipeline, store, docs.plan)}${traceToggle(planId(pid, store), planTraceOf(pipeline, store, stage))}
      <div class="btn-row">
        <button class="btn btn--success" data-action="doc-confirm" data-pid="${pid}" data-store="${store}" data-idx="${idx}" ${dis}>${icon('check')}確認計畫，開始執行</button>
        <button class="btn" data-action="doc-replan" data-pid="${pid}" data-store="${store}" data-idx="${idx}" ${dis}>${icon('refresh')}重新產生（可改指示）</button>
      </div></div>`;
  }

  // running / done —— 目錄 + 可收合卡片；執行中每個步驟各自一個黑框，跑完先出檔案再跑下一個
  const planBranchHint = `<div class="callout callout--info mb-2">${icon('layers')}<div>此計畫已確認執行；<b>修改 Plan 將建立新分支</b>（可選從哪個已完成環節起），不影響本專案。</div></div>`;
  const runningNote = stage.status === 'running'
    ? `<div class="callout callout--info mb-2">${icon('info')}<div>Agent 正依計畫逐步執行，中間無需人工確認；每個步驟跑完會先展開該步產出，再自動接著下一步。</div></div>`
    : '';
  const parts = [promptNote(stage) + docCard(pipeline, store, docs.plan) + planBranchHint + runningNote
    + traceToggle(planId(pid, store), planTraceOf(pipeline, store, stage))];
  const entries = [{ a: `doc-${store}-plan`, l: '研究計畫', key: `${pid}:${store}:plan` }];
  const tplSteps = templateFor(store, docs.corpus)?.steps || [];
  docs.steps.forEach((sd, i) => {
    const st = (stage.steps && stage.steps[i]) || (stage.status === 'done' ? { status: 'done' } : { status: 'pending' });
    parts.push(stepBlock(pipeline, store, sd, st, idx, i));
    // group 同樣以模板為準（理由同下方 groups）—— clone 的 group 可能是舊的
    const g = (tplSteps[i] || sd).group;
    entries.push({ a: `doc-${store}-${sd.id}`, l: sd.title, key: `${pid}:${store}:${sd.id}`, group: g });
  });
  if (stage.status === 'done') {
    parts.push(docCard(pipeline, store, docs.summary));
    const sumAnchor = `doc-${store}-summary`;
    // Paper Outline 有分節者（作用機轉的七味藥各一份、化合物探索的論文章節）做成可展開資料夾
    const sumEntry = { a: sumAnchor, l: docs.summary.title, key: `${pid}:${store}:summary` };
    if (store === 'moa' || store === 'compound') {
      sumEntry.children = outlineChildren(docs.summary.md, sumAnchor);
      sumEntry.fold = `${pid}:${store}:summary-fold`;
    }
    entries.push(sumEntry);
    if (figs.includes('scatter')) {
      const a = `fig-${store}-scatter`;
      parts.push(collapsibleFigure(pid, store, a, '四象限戰場圖（D1 因果 × D6 差異化）', battlefieldScatterSvg(),
        '點大小 = D4 網路中心性、顏色 = 競爭象限；右上為白地機會、右下為紅海。'));
      entries.push({ a, l: '四象限戰場圖', key: `${pid}:${store}:fig-${store}-scatter` });
    }
    if (figs.includes('network')) {
      const a = `fig-${store}-network`;
      parts.push(collapsibleFigure(pid, store, a, '互動式 Pathway–Target 網路圖', networkIframeHtml(),
        '16 條核心通路 × 48 個 AD 靶點 bipartite 網路（64 節點 / 169 邊）；可拖曳、縮放、點選節點。'));
      entries.push({ a, l: '互動網路圖', key: `${pid}:${store}:fig-${store}-network` });
    }
    // doneTail 要排在目錄與 DOM 的最後：updateActiveToc() 取「最後一個越過判定線者」，順序必須一致
    if (opts.doneTail) {
      parts.push(opts.doneTail.html);
      if (opts.doneTail.entry) entries.push(opts.doneTail.entry);
    }
    if (isCurrent && !opts.hideAdvance) parts.push(advanceBtn(pid, runAllowed));
  }
  // 分組定義一律讀「活的模板」，不讀 pipeline 自己那份 clone。
  // clone 只有在步數改變時才會被 store.js 換掉，所以改標題（步數沒變）在
  // 既有的 localStorage 上永遠不會生效 —— 而分組是純呈現用的中繼資料、
  // 使用者不會編輯它，本來就不該跟著可編輯的內容一起被凍在 clone 裡。
  const groups = templateFor(store, docs.corpus)?.groups || docs.groups;
  return `<div class="moa-layout">${toc(entries, groups, `${pid}:${store}:`)}<div class="moa-content stack" id="doc-stage-content">${parts.join('')}</div></div>`;
}

// ---- 動作 ----
register({
  'doc-gen-plan': (ds) => {
    const idx = +ds.idx;
    const prompt = val(promptFieldId(ds.pid, ds.store)); // 讀取選填的使用者指示
    const base = traceFor(ds.store, 'plan');
    const lines = prompt
      ? [{ t: 'think', text: `收到使用者指示：「${prompt}」，將據此調整研究方向與側重。` }, ...base]
      : base;
    withStage(ds.pid, idx, (p, st) => { st.thinking = true; st.prompt = prompt || null; });
    streamConsole(planId(ds.pid, ds.store), lines, () => withStage(ds.pid, idx, (p, st) => { st.thinking = false; st.status = 'plan_review'; st.planTrace = lines; }));
  },
  // 重新產生：回到 active，保留已填的指示供調整後再產生
  'doc-replan': (ds) => {
    withStage(ds.pid, +ds.idx, (p, st) => { st.status = 'active'; st.thinking = false; });
  },
  'doc-confirm': (ds) => {
    const idx = +ds.idx;
    withStage(ds.pid, idx, (p, st) => {
      st.status = 'running';
      st.steps = docsOf(p, ds.store).steps.map((s) => ({ key: s.key, status: 'pending' }));
      st.steps[0].status = 'running';
    });
    runStep(ds.pid, ds.store, idx, 0);
  },
  // ---- 收合 / 目錄捲動 ----
  'doc-toggle': (ds, e) => {
    const card = e.target.closest('.doc-card');
    if (!card) return;
    const collapsed = card.classList.toggle('collapsed');
    if (collapsed) collapseSet.add(ds.key); else collapseSet.delete(ds.key);
  },
  'doc-scroll': (ds) => {
    const el = document.getElementById(ds.target);
    if (!el) return;
    const card = el.closest('.doc-card') || el; // target 可能是卡片本身，或卡內的某個標題
    card.classList.remove('collapsed');
    const t = card.querySelector('.doc-toggle');
    if (t && t.dataset.key) collapseSet.delete(t.dataset.key);
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  },
  // 執行程序側欄：資料夾（Paper Outline）折疊 / 展開
  'toc-fold': (ds, e) => {
    const folder = e.target.closest('.moa-toc__folder');
    if (!folder) return;
    const closed = folder.classList.toggle('collapsed');
    if (closed) tocFoldSet.add(ds.fkey); else tocFoldSet.delete(ds.fkey);
  },
  'stage-collapse-all': () => {
    document.querySelectorAll('#doc-stage-content .doc-card').forEach((c) => {
      const t = c.querySelector('.doc-toggle');
      if (!t) return;
      c.classList.add('collapsed');
      if (t.dataset.key) collapseSet.add(t.dataset.key);
    });
  },
  'stage-expand-all': () => {
    document.querySelectorAll('#doc-stage-content .doc-card').forEach((c) => {
      const t = c.querySelector('.doc-toggle');
      if (!t) return;
      c.classList.remove('collapsed');
      if (t.dataset.key) collapseSet.delete(t.dataset.key);
    });
  },

  // ---- 編輯 / 提交 / 歷史 ----
  'doc-edit': (ds) => { editState = { pid: ds.pid, store: ds.store, docId: ds.doc }; rerender(); },
  'doc-cancel': () => { editState = null; rerender(); },
  'doc-submit': (ds) => {
    const editor = document.querySelector(`[data-doc-editor="${ds.store}-${ds.doc}"]`);
    if (!editor) { editState = null; rerender(); return; }
    const newMd = collectDocMd(editor);
    const p = findPipeline(ds.pid);
    const doc = findDoc(p, ds.store, ds.doc);
    const before = (doc && doc.md) || '';
    const changed = canonMd(before) !== canonMd(newMd);
    // 改「已確認執行」的 Plan → 不就地覆蓋，改為開新分支（起點可選）
    if (ds.doc === 'plan' && changed) {
      const planStageIdx = p.stages.findIndex((s) => (stageConfig(s.key) || {}).storeKey === ds.store);
      const started = planStageIdx >= 0 && ['running', 'done'].includes(p.stages[planStageIdx].status);
      if (started) {
        editState = null;
        openBranchModal(ds.pid, planStageIdx, { onlyDone: true, planEdit: { store: ds.store, planStageIdx, md: newMd } });
        return;
      }
    }
    if (changed) { // 只有實質內容變更才存檔+寫審計（純排版差異不算）
      const u = currentUser();
      const label = (stageByStore(ds.store) || stageConfig(ds.store) || {}).short || ds.store;
      update((s) => {
        const pp = s.pipelines.find((x) => x.id === ds.pid);
        findDoc(pp, ds.store, ds.doc).md = newMd;
        pp.updatedAt = new Date().toISOString();
        s.auditLog.push({
          id: uid('au'), ts: new Date().toISOString(), userId: u.id, userName: u.name,
          pipelineId: pp.id, pipelineName: pp.name, stageKey: ds.store, stageLabel: label,
          docId: ds.doc, docTitle: doc.title, beforeMd: before, afterMd: newMd,
        });
      });
      toast('已提交並寫入審計', 'success');
    } else {
      toast('內容無變更', 'default');
    }
    editState = null;
    rerender();
  },
  'doc-history': (ds) => {
    const p = findPipeline(ds.pid);
    const doc = findDoc(p, ds.store, ds.doc);
    openDocHistoryModal(p.name, doc ? doc.title : '', entriesFor(ds.pid, ds.doc, ds.store));
  },
});

// 逐步：黑框放慢串流 → 跑完先讓「該步文件」出現，稍作停頓後再自動接下一步（使用者只看不審）
const STEP_PACE = 1.8;       // 每行間隔倍率（越大越慢）
const STEP_TAIL = 800;       // 最後一行到黑框收尾的停頓
const BETWEEN_STEPS = 1100;  // 文件出現後、下一個黑框開跑前的停頓
function runStep(pid, store, idx, i) {
  const p = findPipeline(pid);
  const sd = (docsOf(p, store)?.steps || [])[i];
  const lines = traceOfStep(store, sd || {}, i);
  streamConsole(stepId(pid, store, i), lines, () => {
    let next = -1;
    withStage(pid, idx, (p, st) => {
      st.steps[i].status = 'done'; st.steps[i].trace = lines; // 先讓這步文件出現
      if (i + 1 < st.steps.length) next = i + 1;
      else { st.status = 'done'; st.result = true; }
    });
    if (next >= 0) {
      // 停頓一下，讓剛產出的文件被看到，再開始下一個黑框
      setTimeout(() => {
        withStage(pid, idx, (p, st) => { st.steps[next].status = 'running'; });
        runStep(pid, store, idx, next);
      }, BETWEEN_STEPS);
    } else {
      toast('本階段研究完成，可進入下一步', 'success');
    }
  }, { pace: STEP_PACE, startDelay: 420, tailDelay: STEP_TAIL });
}
