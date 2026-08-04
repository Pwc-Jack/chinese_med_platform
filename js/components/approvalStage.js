// ============================================================
// 審核步驟（版本化，Git 式前進）— 泛型：可用於多個 store
//   「可編輯提案文件」→ 安排審核者 → 送出 → 專案負責人→實驗室主管 核准
//   退回/拉回＝前進新版本；全部核准 → stage done → 進下一步
//   （分析產出改在獨立的「結果上傳」步驟；審核只在提案送出時）
// ============================================================
import { getState, findPipeline, update, currentUser } from '../store.js';
import { can } from '../config/permissions.js';
import { resolveRequiredChain, missingSlots } from '../config/approvalPolicy.js';
import { stageByStore } from '../config/pipelineStages.js';
import { renderDocView, renderDocEditor } from './docEditor.js';
import { isDocEditing } from './docStage.js';
import { entriesFor } from './auditUI.js';
import { renderDocMd } from '../lib/docLinks.js';
import { advanceBtn } from './hitlStage.js';
import { openModal, closeModal } from './modal.js';
import { toast } from './toast.js';
import { register, rerender, icon, esc, uid, fmtDateTime, initials, val } from '../dom.js';

const now = () => new Date().toISOString();
const userRole = (id) => { const s = getState(); const u = s.users.find((x) => x.id === id); const r = u && s.roles.find((x) => x.id === u.roleId); return r ? r.name : ''; };

const STATUS_TAG = {
  draft: ['', '草稿'], pending: ['tag--warning', '審核中'], approved: ['tag--success', '已核准'],
  rejected: ['tag--danger', '已退回'], recalled: ['', '已拉回'],
};
const stag = (st) => { const [c, l] = STATUS_TAG[st] || ['', st]; return `<span class="tag ${c}"><i class="dot"></i>${l}</span>`; };

function withApproval(pid, idx, fn) {
  update((s) => { const p = s.pipelines.find((x) => x.id === pid); if (p) { fn(p, p.stages[idx], p.stages[idx].approval); p.updatedAt = new Date().toISOString(); } });
}
function pushAudit(s, p, store, action, comment, versionNo) {
  const u = s.currentUser;
  s.auditLog.push({
    id: uid('au'), ts: now(), userId: u.id, userName: u.name, kind: 'approval',
    pipelineId: p.id, pipelineName: p.name, stageKey: store, stageLabel: (stageByStore(store) || {}).short || store,
    action, comment: comment || '', versionNo,
  });
}

// ---- 文件卡片 ----
function docCard(pipeline, store, doc, canEdit) {
  if (isDocEditing(pipeline.id, store, doc.id)) return renderDocEditor(doc, { pid: pipeline.id, store });
  return renderDocView(doc, {
    pid: pipeline.id, store, canEdit,
    historyCount: entriesFor(pipeline.id, doc.id, store).length, collapsed: false,
  });
}

// ---- 審核鏈視覺 ----
function chainView(ap) {
  return `<div class="chain">${ap.chain.map((c, i) => {
    const state = c.status === 'approved' ? 'done' : c.status === 'rejected' ? 'reject' : (i === ap.currentIndex ? 'active' : 'wait');
    const badge = c.status === 'approved' ? '<span class="tag tag--success">已核准</span>'
      : c.status === 'rejected' ? '<span class="tag tag--danger">退回</span>'
        : i === ap.currentIndex ? '<span class="tag tag--warning">待簽</span>' : '<span class="tag">等待中</span>';
    return `<div class="chain__row chain__row--${state}">
      <div class="avatar">${esc(initials(c.name))}</div>
      <div style="flex:1"><b>${esc(c.name)}</b> <span class="muted" style="font-size:var(--fs-xs)">${esc(c.label || userRole(c.userId))}</span>
        ${c.comment ? `<div class="muted" style="font-size:var(--fs-xs)">「${esc(c.comment)}」</div>` : ''}
        ${c.decidedAt ? `<div class="muted" style="font-size:11px">${fmtDateTime(c.decidedAt)}</div>` : ''}</div>
      ${badge}
    </div>`;
  }).join('')}</div>`;
}

// ---- 版本 / 審核紀錄 ----
const actionLabel = (a) => ({ submit: '送出審核', approve: '核准', reject: '退回', recall: '拉回' }[a] || a);
function versionsPanel(pipeline, ap, idx, store) {
  if (!ap.versions.length) return '';
  const rows = [...ap.versions].reverse().map((v) => {
    const events = v.events.map((e) =>
      `<div class="muted" style="font-size:var(--fs-xs)">${fmtDateTime(e.ts)} · <b>${esc(e.name)}</b> ${esc(actionLabel(e.action))}${e.comment ? `：「${esc(e.comment)}」` : ''}</div>`).join('');
    return `<div class="result-block">
      <div class="result-block__head between"><span>版本 v${v.n} ${stag(v.status)}</span>
        <button class="btn btn--ghost btn--sm" data-action="wp-view-version" data-pid="${pipeline.id}" data-idx="${idx}" data-store="${store}" data-v="${v.n}">檢視此版</button></div>
      <div class="result-block__body">${events || '<span class="muted">—</span>'}</div>
    </div>`;
  }).join('');
  return `<div class="card doc-card" style="margin-top:14px"><div class="card__head"><h3>${icon('clock')}版本 / 審核紀錄</h3></div>
    <div class="card__body">${rows}</div></div>`;
}

// ---- 主渲染 ----
export function renderApprovalStage(pipeline, idx, cfg) {
  const pid = pipeline.id;
  const store = cfg.storeKey;
  const stage = pipeline.stages[idx];
  const ap = stage.approval;
  const docs = pipeline.docs[store];
  if (!ap || !docs) return '<div class="empty">此研究專案尚未初始化審核資料（請重置為範例資料）。</div>';
  const me = currentUser();
  const isCurrent = idx === pipeline.currentStageIndex;
  const isLast = idx === pipeline.stages.length - 1;
  const canEditContent = can('content.edit') && ap.status === 'draft';

  // 可編輯提案文件 + 審核
  const docCards = Object.values(docs).map((d) => docCard(pipeline, store, d, canEditContent)).join('');
  const docTitles = Object.values(docs).map((d) => `「${esc(d.title)}」`).join('、');

  let panel = '';
  if (stage.status === 'done' || ap.status === 'approved') {
    panel = `<div class="callout callout--success">${icon('check')}<div><b>審核完成（v${ap.versionNo}）。</b>${isLast ? '此研究專案已完成。' : '可進入下一步。'}</div></div>
      ${chainView(ap)}${isCurrent ? advanceBtn(pid, true) : ''}`;
  } else if (ap.status === 'pending') {
    const approver = ap.chain[ap.currentIndex];
    const iAmApprover = approver && approver.userId === me.id;
    const iAmProposer = ap.submittedBy === me.id;
    panel = `
      <div class="callout callout--warning mb-2">${icon('info')}<div>提案已送出（v${ap.versionNo}），文件已鎖定。待 <b>${esc(approver ? approver.name : '')}</b> 審核。</div></div>
      ${chainView(ap)}
      ${iAmApprover ? `
        <div class="stack" style="gap:8px;margin-top:12px">
          <textarea class="textarea" id="wp-comment" placeholder="審核意見（選填；退回建議填寫原因）"></textarea>
          <div class="btn-row">
            <button class="btn btn--success" data-action="wp-approve" data-pid="${pid}" data-store="${store}" data-idx="${idx}">${icon('check')}核准</button>
            <button class="btn btn--danger" data-action="wp-reject" data-pid="${pid}" data-store="${store}" data-idx="${idx}">${icon('back')}退回（前進新版修正）</button>
          </div>
        </div>` : ''}
      ${iAmProposer && !iAmApprover ? `<div class="btn-row" style="margin-top:10px"><button class="btn" data-action="wp-recall" data-pid="${pid}" data-store="${store}" data-idx="${idx}">${icon('refresh')}拉回（前進新版）</button></div>` : ''}
      ${!iAmApprover && !iAmProposer ? `<div class="muted mt-2" style="font-size:var(--fs-sm)">你不是目前的審核者。可於右上切換使用者為「${esc(approver ? approver.name : '')}」進行審核。</div>` : ''}`;
  } else { // draft
    const req = resolveRequiredChain(pipeline, getState().users, me.id);
    const miss = missingSlots(req);
    const dis = (canEditContent && !miss.length) ? '' : `disabled title="${miss.length ? '尚未指派：' + miss.map((m) => m.label).join('、') : '需研究員以上權限'}"`;
    const preview = req.map((r) => (r.name ? esc(r.name) : '（未指派）') + (r.auto ? '（本人自動通過）' : '')).join(' → ');
    panel = `
      <div class="callout callout--info mb-2">${icon('info')}<div>依審核政策，送出後將依序交由：<b>${preview}</b> 核准。送出後文件鎖定，除非被退回或拉回才可再修改。${ap.versionNo > 1 ? ` 目前為第 <b>${ap.versionNo}</b> 版。` : ''}</div></div>
      ${miss.length ? `<div class="callout callout--warning mb-2">${icon('warn')}<div>尚未指派：${miss.map((m) => esc(m.label)).join('、')}。請指派後再送出。</div></div>` : ''}
      <div class="btn-row"><button class="btn btn--primary" data-action="wp-open-submit" data-pid="${pid}" data-store="${store}" data-idx="${idx}" ${dis}>${icon('check')}送出審核</button></div>`;
  }

  return `<div class="stack">
    <div class="callout callout--info">${icon('doc')}<div>此步驟提出可編輯文件 ${docTitles}，經審核核准後才能${isLast ? '結案' : '進入下一步'}。</div></div>
    ${docCards}
    <div class="card doc-card"><div class="card__head">${icon('shield')}<h3>審核</h3><div class="spacer"></div>${stag(ap.status)}</div>
      <div class="card__body">${panel}</div></div>
    ${versionsPanel(pipeline, ap, idx, store)}
  </div>`;
}

// ---- 送出審核 modal（必經關卡唯讀 + 可加會辦）----
function ccRow(u) {
  return `<div class="chain-row" data-uid="${u.id}">
    <div class="avatar" style="width:26px;height:26px;font-size:11px">${esc(initials(u.name))}</div>
    <div style="flex:1"><b>${esc(u.name)}</b> <span class="muted" style="font-size:var(--fs-xs)">${esc(userRole(u.id))}</span></div>
    <button class="cellctl" data-action="wp-remove-cc" title="移除">×</button>
  </div>`;
}
function openSubmitModal(pid, idx, store) {
  const p = findPipeline(pid);
  const me = getState().currentUser;
  const req = resolveRequiredChain(p, getState().users, me.id);
  const miss = missingSlots(req);
  const reqRows = req.map((r) => `<div class="chain-row">
      <div class="avatar" style="width:26px;height:26px;font-size:11px">${r.name ? esc(initials(r.name)) : '?'}</div>
      <div style="flex:1"><b>${r.name ? esc(r.name) : '（未指派）'}</b> <span class="muted" style="font-size:var(--fs-xs)">${esc(r.label)}</span></div>
      ${r.auto ? '<span class="tag tag--success">本人自動通過</span>' : r.missing ? '<span class="tag tag--danger">未指派</span>' : '<span class="tag">必經</span>'}
    </div>`).join('');
  const addOptions = getState().users.filter((u) => u.active).map((u) => `<option value="${u.id}">${esc(u.name)}（${esc(userRole(u.id))}）</option>`).join('');
  openModal({
    title: '送出審核',
    size: 'lg',
    body: `
      <div class="callout callout--info mb-2">${icon('info')}<div>依審核政策的必經關卡依序核准；你可額外加會辦（附加在必經關卡之後），但不能移除必經關卡。送出後文件鎖定。</div></div>
      <div class="field"><label>必經關卡（政策）</label><div class="stack" style="gap:8px">${reqRows}</div></div>
      ${miss.length ? `<div class="callout callout--warning mb-2">${icon('warn')}<div>尚未指派：${miss.map((m) => esc(m.label)).join('、')}，無法送出。</div></div>` : ''}
      <div class="field"><label>加會辦（選填）</label><div id="cc-list" class="stack" style="gap:8px"></div>
        <div class="flex" style="gap:8px;margin-top:8px"><select class="select" id="cc-add" style="flex:1">${addOptions}</select>
          <button class="btn btn--sm" data-action="wp-add-cc">${icon('plus')}加入</button></div></div>`,
    footer: `<button class="btn" data-action="modal-close">取消</button>
      <button class="btn btn--primary" data-action="wp-submit" data-pid="${pid}" data-store="${store}" data-idx="${idx}" ${miss.length ? 'disabled' : ''}>${icon('check')}確認送出</button>`,
  });
}

// ---- 檢視某版本快照（泛型：各 doc 逐份還原）----
function openVersionModal(pid, idx, n, store) {
  const p = findPipeline(pid);
  const v = p.stages[idx].approval.versions.find((x) => x.n === n);
  if (!v) return;
  const docs = p.docs[store] || {};
  const blocks = Object.entries(v.snapshot).map(([k, md]) =>
    `<div class="result-block"><div class="result-block__head">${esc((docs[k] || {}).title || k)}</div><div class="result-block__body"><div class="doc md-body">${renderDocMd(md, undefined, store)}</div></div></div>`).join('');
  openModal({
    title: `版本 v${n} 快照`,
    size: 'lg',
    body: `<div class="muted mb-2" style="font-size:var(--fs-sm)">送出：${esc(v.submittedByName || '')} · ${fmtDateTime(v.submittedAt)} · ${stag(v.status)}</div>${blocks}`,
    footer: `<button class="btn btn--primary" data-action="modal-close">關閉</button>`,
  });
}

// ---- 動作 ----
register({
  'wp-open-submit': (ds) => openSubmitModal(ds.pid, Number(ds.idx), ds.store),
  'wp-add-cc': () => {
    const sel = document.getElementById('cc-add');
    const list = document.getElementById('cc-list');
    if (!sel || !list || !sel.value) return;
    if (list.querySelector(`.chain-row[data-uid="${sel.value}"]`)) { toast('此會辦者已在名單中', 'default'); return; }
    const u = getState().users.find((x) => x.id === sel.value);
    if (u) list.insertAdjacentHTML('beforeend', ccRow(u));
  },
  'wp-remove-cc': (_ds, e) => { const r = e.target.closest('.chain-row'); if (r) r.remove(); },
  'wp-submit': (ds) => {
    const idx = Number(ds.idx); const store = ds.store;
    const p0 = findPipeline(ds.pid);
    const me = getState().currentUser;
    const req = resolveRequiredChain(p0, getState().users, me.id);
    if (missingSlots(req).length) { toast('尚有必經關卡未指派，無法送出', 'error'); return; }
    const ccUids = [...document.querySelectorAll('#cc-list .chain-row')].map((r) => r.dataset.uid);
    withApproval(ds.pid, idx, (p, stage, ap) => {
      const chain = req.map((r) => ({
        userId: r.userId, name: r.name, label: r.label,
        status: r.auto ? 'approved' : 'pending',
        decidedAt: r.auto ? now() : null, comment: r.auto ? '（提案人本人，自動通過）' : '',
      }));
      ccUids.forEach((uid2) => {
        const u = getState().users.find((x) => x.id === uid2);
        if (u && !chain.some((c) => c.userId === u.id)) chain.push({ userId: u.id, name: u.name, label: '會辦', status: 'pending', decidedAt: null, comment: '' });
      });
      const snapshot = {};
      Object.entries(p.docs[store]).forEach(([k, d]) => { snapshot[k] = d.md; });
      const firstPending = chain.findIndex((c) => c.status === 'pending');
      const allApproved = firstPending === -1;
      ap.chain = chain; ap.currentIndex = allApproved ? chain.length : firstPending;
      ap.submittedBy = me.id; ap.submittedByName = me.name; ap.submittedAt = now();
      ap.status = allApproved ? 'approved' : 'pending';
      ap.versions.push({ n: ap.versionNo, status: ap.status, submittedBy: me.id, submittedByName: me.name, submittedAt: now(), snapshot, chain: JSON.parse(JSON.stringify(chain)), events: [{ ts: now(), userId: me.id, name: me.name, action: 'submit', comment: '' }] });
      if (allApproved) { stage.status = 'done'; stage.result = true; }
      pushAudit(getState(), p, store, 'submit', '', ap.versionNo);
    });
    closeModal();
    toast('已送出審核，文件已鎖定', 'success');
  },
  'wp-approve': (ds) => {
    const idx = Number(ds.idx); const store = ds.store;
    const comment = val('wp-comment');
    let done = false;
    withApproval(ds.pid, idx, (p, stage, ap) => {
      const me = getState().currentUser;
      const c = ap.chain[ap.currentIndex];
      if (!c || c.userId !== me.id || ap.status !== 'pending') return;
      c.status = 'approved'; c.decidedAt = now(); c.comment = comment;
      const v = ap.versions[ap.versions.length - 1];
      v.chain = JSON.parse(JSON.stringify(ap.chain));
      v.events.push({ ts: now(), userId: me.id, name: me.name, action: 'approve', comment });
      pushAudit(getState(), p, store, 'approve', comment, ap.versionNo);
      let n = ap.currentIndex + 1;
      while (n < ap.chain.length && ap.chain[n].status === 'approved') n++;
      ap.currentIndex = n;
      if (n >= ap.chain.length) { ap.status = 'approved'; v.status = 'approved'; stage.status = 'done'; stage.result = true; done = true; }
    });
    toast(done ? '已核准，本階段完成' : '已核准', 'success');
  },
  'wp-reject': (ds) => {
    const idx = Number(ds.idx); const store = ds.store;
    const comment = val('wp-comment');
    withApproval(ds.pid, idx, (p, stage, ap) => {
      const me = getState().currentUser;
      const c = ap.chain[ap.currentIndex];
      if (!c || c.userId !== me.id || ap.status !== 'pending') return;
      c.status = 'rejected'; c.decidedAt = now(); c.comment = comment;
      const v = ap.versions[ap.versions.length - 1];
      v.chain = JSON.parse(JSON.stringify(ap.chain)); v.status = 'rejected';
      v.events.push({ ts: now(), userId: me.id, name: me.name, action: 'reject', comment });
      pushAudit(getState(), p, store, 'reject', comment, ap.versionNo);
      ap.status = 'draft'; ap.versionNo += 1; ap.chain = []; ap.currentIndex = 0;
      ap.submittedBy = null; ap.submittedByName = null; ap.submittedAt = null;
    });
    toast('已退回，提案人可修正後送出新版本', 'default');
  },
  'wp-recall': (ds) => {
    const idx = Number(ds.idx); const store = ds.store;
    withApproval(ds.pid, idx, (p, stage, ap) => {
      const me = getState().currentUser;
      if (ap.submittedBy !== me.id || ap.status !== 'pending') return;
      const v = ap.versions[ap.versions.length - 1];
      v.status = 'recalled';
      v.events.push({ ts: now(), userId: me.id, name: me.name, action: 'recall', comment: '' });
      pushAudit(getState(), p, store, 'recall', '', ap.versionNo);
      ap.status = 'draft'; ap.versionNo += 1; ap.chain = []; ap.currentIndex = 0;
      ap.submittedBy = null; ap.submittedByName = null; ap.submittedAt = null;
    });
    toast('已拉回，可修改後送出新版本', 'success');
  },
  'wp-view-version': (ds) => openVersionModal(ds.pid, Number(ds.idx), Number(ds.v), ds.store),
});
