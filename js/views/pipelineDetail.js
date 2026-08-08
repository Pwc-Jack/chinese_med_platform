// 單一 Pipeline 詳情：Steps 進度 + 依 stage type 渲染當前 / 檢視中的階段
import { getState, findPipeline, update } from '../store.js';
import { can } from '../config/permissions.js';
import { stageCfgAt, stagesOf, stageConfig, scenarioOf } from '../config/pipelineStages.js';
import { renderSteps } from '../components/steps.js';
import { advanceBtn, renderBlocks } from '../components/hitlStage.js';
import { renderDocStage } from '../components/docStage.js';
import { renderApprovalStage } from '../components/approvalStage.js';
import { renderUploader } from '../components/uploader.js';
import { renderConsole, streamConsole, traceToggle } from '../components/agentConsole.js';
import { traceFor } from '../mock/agentTraces.js';
import { CANDIDATES, FILTER_VIEW, confTag, HYP_WEIGHTS, composite } from '../mock/candidates.js';
import { renderIndicationPicker, candidateById, radioName } from '../components/indicationPicker.js';
import { renderCompoundPicker, candidateById as compoundById, checkboxName } from '../components/compoundPicker.js';
import { PROPOSALS, clinicalReport } from '../mock/clinical.js';
import { buildWetlabProposal } from '../mock/proposalDocs.js';
import { openBranchModal } from '../components/branchModal.js';
import { openModal, closeModal } from '../components/modal.js';
import { toast } from '../components/toast.js';
import { register, rerender, icon, esc, val, fmtDate, statusTag } from '../dom.js';

// 檢視中的階段（UI 狀態，不需持久化）
const viewState = {};
const runId = (pid, key) => `p-${pid}-${key}-run`;

// ---------- 小工具 ----------
const pct = (v) => (v == null ? '—' : `${Math.round(v * 100)}%`);
function scoreCell(v) {
  return `<div class="flex" style="gap:8px"><div class="progress" style="width:70px"><i style="width:${v * 100}%"></i></div><span class="mono muted" style="font-size:var(--fs-xs)">${v.toFixed(2)}</span></div>`;
}
const tblHtml = (headers, rows) => `<div class="table-wrap"><table class="tbl">
  <thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
  <tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

// 上一個「有數量」的 enabled stage 之保留數（作為本步輸入）
function inputCountFor(pipeline, idx) {
  for (let i = idx - 1; i >= 0; i--) {
    if (pipeline.stages[i].enabled === false) continue;
    const cfg = stageCfgAt(pipeline, i);
    if (cfg && cfg.keepTo) return cfg.keepTo;
  }
  return null;
}

// 初步假設：可展開的假說清單（摘要列 → 展開看完整說明 + 分數計算）
function hypScoreTable(scores, comp) {
  const rows = HYP_WEIGHTS.map((d) => {
    const s = scores[d.k] ?? 0;
    return `<tr>
      <td>${esc(d.side)}</td>
      <td>${esc(d.dim)}<div class="muted" style="font-size:var(--fs-xs)">${esc(d.src)}</div></td>
      <td class="num">${d.w.toFixed(2)}</td>
      <td class="num">${s.toFixed(2)}</td>
      <td class="num">${(d.w * s).toFixed(3)}</td>
    </tr>`;
  }).join('');
  return `<div class="table-wrap"><table class="tbl hyp-score">
    <thead><tr><th>面向</th><th>維度（來源）</th><th>權重</th><th>該假說得分</th><th>加權貢獻</th></tr></thead>
    <tbody>${rows}
      <tr class="hyp-score__sum"><td colspan="2"><b>綜合分數</b></td><td class="num">1.00</td><td class="num">—</td><td class="num"><b>${comp.toFixed(2)}</b></td></tr>
    </tbody></table></div>`;
}
function hypFormula(scores, comp) {
  const terms = HYP_WEIGHTS.map((d) => `${d.w.toFixed(2)}×${(scores[d.k] ?? 0).toFixed(2)}`).join(' + ');
  return `<div class="hyp-formula mono">綜合分數 ＝ ${terms} ＝ <b>${comp.toFixed(2)}</b></div>`;
}

// 假說總表的原始欄位。分數是由這些欄位換算出來的，把它們攤開，
// 「這個分數怎麼來的」才追得到底 —— 不然拆解表只是另一組看不出出處的數字。
function hypFieldsTable(c) {
  const rows = [
    ['假說編號', c.ref],
    ['分類 / 優先級', c.tier],
    ['藥材 · 化合物', c.cargo],
    ['影響部位 / 細胞 / 組織', c.tissue],
    ['影響靶蛋白 / 基因', c.target],
    ['作用方向', c.direction],
    ['作用機轉（分子鏈）/ 下游效應', c.mechanism],
    ['對應 AD 致病軸', c.axis],
    ['證據等級 / 命中強度', c.evidence],
    ['Reference（PMID）', c.pmid],
    ['論文標題 / 證據說明', c.title],
  ];
  return `<div class="table-wrap"><table class="tbl hyp-fields"><tbody>${rows
    .map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v || '—')}</td></tr>`).join('')}</tbody></table></div>`;
}
function renderHypotheses(pipeline, isCurrent) {
  const rows = CANDIDATES.slice(0, FILTER_VIEW.hypothesis.showRows);
  const saved = pipeline && Array.isArray(pipeline.wetlabSelection) ? pipeline.wetlabSelection : null;
  const isChecked = (c, i) => (saved ? saved.includes(i) : !!c.pick);
  const items = rows.map((c, i) => {
    const comp = composite(c.scores);
    const narr = (c.detail || []).map((p) => `<p>${esc(p)}</p>`).join('');
    const check = `<input type="checkbox" class="hyp-check" value="${i}" ${isChecked(c, i) ? 'checked' : ''} ${isCurrent ? '' : 'disabled'} title="納入 Wet Lab 提案" aria-label="選取此假說" />`;
    const warnTag = c.warn ? '<span class="tag tag--warning" title="總表標記為方向警示 / 毒性">⚠️ 警示</span>' : '';
    return `<div class="hyp-row">${check}<details class="hyp"${i === 0 ? ' open' : ''}>
      <summary class="hyp__sum">
        <span class="hyp__rank">${i + 1}</span>
        <span class="hyp__title">${esc(c.hyp)}</span>
        <span class="hyp__tags">
          <span class="tag mono">${esc(c.ref)}</span>
          <span class="tag">${esc(c.tier)}</span>
          <span class="tag">${esc(c.moa)}</span>
        </span>
        <span class="hyp__score">${scoreCell(comp)}</span>
        ${warnTag}
        <span class="tag ${confTag(c.conf)}">${esc(c.conf)}</span>
        <span class="hyp__chev">${icon('chevron')}</span>
      </summary>
      <div class="hyp__body">
        <section class="hyp__sec"><h4>假說詳細描述</h4><div class="hyp__narr">${narr}</div></section>
        <section class="hyp__sec"><h4>假說總表原始欄位</h4>${hypFieldsTable(c)}</section>
        <section class="hyp__sec"><h4>綜合分數計算方式（致病機轉 0.50 ＋ 作用機轉 0.50；每維讀總表的某一欄換算）</h4>${hypScoreTable(c.scores, comp)}</section>
        <section class="hyp__sec"><h4>最終分數怎麼得出</h4>${hypFormula(c.scores, comp)}</section>
      </div>
    </details></div>`;
  }).join('');
  const hint = isCurrent
    ? `<div class="callout callout--info mb-2">${icon('info')}<div>勾選要納入 <b>Wet Lab 提案</b> 的假說（左側核取方塊；預設已勾選建議項），再按下方「產生 Wet Lab 提案」。</div></div>`
    : '';
  return `${hint}<div class="hyp-list">${items}</div>`;
}

// ---------- 各類型 stage 渲染 ----------
function renderFilter(pipeline, vi, cfg, allowed, uploadAllowed) {
  const stage = pipeline.stages[vi];
  const isCurrent = vi === pipeline.currentStageIndex;
  const pid = pipeline.id;
  const dis = allowed ? '' : 'disabled title="需研究員以上權限"';
  const inCount = inputCountFor(pipeline, vi);
  const inLabel = inCount == null ? '致病機轉 × 作用機轉' : '上一步篩選後的候選假設';
  const view = FILTER_VIEW[cfg.key];

  // optional 停用狀態
  if (cfg.optional && stage.enabled === false) {
    return `
      <div class="callout callout--warning mb-2">${icon('warn')}<div>
        <b>此步驟已停用。</b>上一步的假設（${inLabel}）將<b>直接放行</b>至下一步，不經此步篩選。
      </div></div>
      <div class="btn-row">
        <button class="btn" data-action="toggle-stage" data-pid="${pid}" data-idx="${vi}" ${dis}>${icon('cpu')}重新啟用此步驟</button>
        ${isCurrent ? `<button class="btn btn--primary" data-action="advance-stage" data-pid="${pid}" data-pass="1" ${dis}>放行並進入下一步${icon('chevron')}</button>` : ''}
      </div>`;
  }

  const toggle = cfg.optional ? `<button class="btn btn--sm" data-action="toggle-stage" data-pid="${pid}" data-idx="${vi}" ${dis}>${icon('x')}停用此步驟</button>` : '';

  // 已完成 → 顯示縮減後結果
  if (stage.status === 'done') {
    const genBtn = isCurrent
      ? `<div class="btn-row"><button class="btn btn--primary" data-action="gen-wetlab" data-pid="${pid}" data-idx="${vi}" ${dis}>${icon('flask')}以選取假設產生 Wet Lab 提案並進入下一步${icon('chevron')}</button></div>`
      : '';
    return `
      <div class="callout callout--success mb-2">${icon('check')}<div>${esc(view.note)} 由 <b>${inLabel}</b> 生成（下列為代表性排名，點各列展開看完整假說與分數計算）。</div></div>
      ${renderHypotheses(pipeline, isCurrent)}
      ${traceToggle(runId(pid, cfg.key), stage.trace || traceFor(cfg.key, 'run'))}
      ${genBtn}`;
  }

  if (stage.thinking) return renderConsole(runId(pid, cfg.key), [], { done: false });

  // 需上傳但尚未上傳
  const needUpload = cfg.needsUpload && (!stage.uploads || stage.uploads.length === 0);
  const uploaderBox = cfg.needsUpload ? `<div class="mb-2">${renderUploader(pid, vi, stage.uploads, uploadAllowed, '上傳 Wet Lab 實驗結果（如 ELISA / qPCR / 影像）')}</div>` : '';

  return `
    <div class="callout callout--info mb-2">${icon('info')}<div>${esc(view.note)}<br>輸入：<b>${inLabel}</b> → AI 依綜合分數篩選候選假設</div></div>
    ${uploaderBox}
    ${toggle ? `<div class="mb-2">${toggle}</div>` : ''}
    <div class="btn-row">
      <button class="btn btn--primary" data-action="run-filter" data-pid="${pid}" data-idx="${vi}" ${needUpload || !allowed ? 'disabled' : ''} ${needUpload ? 'title="請先上傳結果"' : ''}>
        ${icon(cfg.key === 'wetlab' ? 'flask' : 'filter')}${cfg.key === 'wetlab' ? 'AI 分析並篩選' : '執行篩選'}
      </button>
    </div>`;
}

// analysis 步驟的「分析產出」（結果上傳後產出，供回看）
const ANALYSIS_OUTPUT = {
  rwd: () => `<div class="callout callout--success mb-2">${icon('check')}<div>已導入 RWD 並以 Digital Twins 模擬，產出可驗證的臨床試驗提案。</div></div>` +
    tblHtml(['#', '可驗證路徑假設', '對應藥物 / 給藥', '有效受試族群描述', '主要試驗終點', 'Twin 信心'],
      PROPOSALS.map((p, i) => [`<b>#${i + 1}</b>`, esc(p.pathway), esc(p.drug), esc(p.population), esc(p.endpoint), `<span class="mono">${pct(p.twinConf)}</span>`])),
  clinical: () => `<div class="callout callout--success mb-2">${icon('check')}<div>臨床結果已分析完成，產出生物分佈、PKPD、藥效與安全性 / 免疫原性報告。</div></div>` +
    renderBlocks(clinicalReport()),
};

// analysis：上傳結果 → 執行分析 → 產出（提案表 / PKPD 報告）+ 執行紀錄
function renderAnalysis(pipeline, vi, cfg, allowed, uploadAllowed) {
  const stage = pipeline.stages[vi];
  const isCurrent = vi === pipeline.currentStageIndex;
  const pid = pipeline.id;
  const out = ANALYSIS_OUTPUT[cfg.outputKey] || (() => '');

  // 已完成 → 顯示產出 + 執行紀錄
  if (stage.status === 'done' || stage.output) {
    return `
      ${out()}
      ${traceToggle(runId(pid, cfg.key), stage.trace || traceFor(cfg.outputKey, 'run'))}
      ${isCurrent ? advanceBtn(pid, allowed) : ''}`;
  }

  if (stage.thinking) return renderConsole(runId(pid, cfg.key), [], { done: false });

  const needUpload = cfg.needsUpload && (!stage.uploads || stage.uploads.length === 0);
  const uploadHint = cfg.outputKey === 'clinical' ? '上傳臨床試驗結果（如受試者數據、生物樣本分析）' : '上傳取得的 RWD（如病患族群 / 用藥史 / 檢驗 / outcome，去識別化）';
  const uploaderBox = cfg.needsUpload ? `<div class="mb-2">${renderUploader(pid, vi, stage.uploads, uploadAllowed, uploadHint)}</div>` : '';

  return `
    <div class="callout callout--info mb-2">${icon('info')}<div>${esc(cfg.subtitle)}</div></div>
    ${uploaderBox}
    <div class="btn-row">
      <button class="btn btn--primary" data-action="run-filter" data-pid="${pid}" data-idx="${vi}" ${needUpload || !allowed ? 'disabled' : ''} ${needUpload ? 'title="請先上傳結果"' : ''}>
        ${icon(cfg.outputKey === 'clinical' ? 'chart' : 'hospital')}執行分析
      </button>
    </div>`;
}

// 下游語料以 AD 為例；若使用者選了其他適應症，誠實標註而不假裝內容會跟著換
// （不看步驟位置：情境 A 的適應症要到探索步驟跑完才有值，B/C 在第一步就有）
//
// 但這張警告要逐步驟判斷：乾癬 / 痤瘡的致病機轉是真的有自己的語料，那一步掛警告就成了假話。
// 判準是該步驟的文件自己帶的 corpus —— 與環節同名代表是預設語料，不同名代表有專屬語料。
const AD_LIKE = /異位性皮膚炎|atopic|\bAD\b/i;
function corpusNote(pipeline, cfg) {
  const name = pipeline.indicationName;
  if (!name || AD_LIKE.test(name)) return '';
  const ds = cfg && cfg.storeKey && pipeline.docs && pipeline.docs[cfg.storeKey];
  if (ds && ds.corpus && ds.corpus !== cfg.storeKey) return ''; // 這一步有自己的語料
  return `<div class="callout callout--warning mb-2">${icon('warn')}<div>本步驟的示範語料以<b>異位性皮膚炎</b>為例；本研究專案已選定的適應症為 <b>${esc(name)}</b>。實際執行時 Agent 會以該適應症重跑，此處內容僅供流程演示。</div></div>`;
}

function renderStagePanel(pipeline, vi, allowed, uploadAllowed) {
  const cfg = stagesOf(pipeline)[vi] || stageCfgAt(pipeline, vi);
  const stage = pipeline.stages[vi];
  if (stage.status === 'locked') {
    return `<div class="empty">${icon('clock')}<div>此階段尚未開始，請先完成前面的步驟。</div></div>`;
  }
  switch (cfg.type) {
    case 'scope': return renderScope(pipeline, vi, cfg, allowed); // 研究標的：依情境填 1–2 個欄位
    case 'discovery': return corpusNote(pipeline, cfg) + renderDiscovery(pipeline, vi, cfg, allowed); // 適應症 / 化合物探索
    case 'docstage': return corpusNote(pipeline, cfg) + renderDocStage(pipeline, vi, cfg); // 致病機轉 / 作用機轉：每條 Pipeline 各自可編輯文件
    case 'approval': return renderApprovalStage(pipeline, vi, cfg); // Wet Lab 提案（含審核）
    case 'analysis': return renderAnalysis(pipeline, vi, cfg, allowed, uploadAllowed); // 結果上傳 → 分析產出
    case 'filter': return corpusNote(pipeline, cfg) + renderFilter(pipeline, vi, cfg, allowed, uploadAllowed);
    default: return '';
  }
}

// ---------- 研究標的設定（scope）：依情境填 1–2 個欄位 ----------
// 「使用者已知什麼」在這一步具體落地：A 只填化合物、B 只填適應症、C 兩個都填。
const SCOPE_FIELDS = {
  compound: {
    prop: 'compoundName',
    label: '研究配方 / 化合物',
    def: '七白散（白朮、白芨、白蘞、白茯苓、白附子、白芷、細辛）',
    placeholder: '輸入已知的配方或化合物，例如：七白散',
    hint: '後續靶點譜與作用機轉皆以此配方的化合物池為研究範疇。',
  },
  indication: {
    prop: 'indicationName',
    label: '研究適應症',
    def: '異位性皮膚炎 (AD)',
    placeholder: '輸入要研究的適應症，例如：異位性皮膚炎 (AD)',
    hint: '此適應症會作為後續所有步驟的研究範疇。',
  },
};
const scopeFieldId = (pid, f) => `scope-${pid}-${f}`;

function renderScope(pipeline, vi, cfg, allowed) {
  const stage = pipeline.stages[vi];
  const isCurrent = vi === pipeline.currentStageIndex;
  const pid = pipeline.id;
  const dis = allowed ? '' : 'disabled title="需研究員以上權限"';
  const sc = scenarioOf(pipeline);
  const fields = cfg.fields || [];

  if (stage.status === 'done') {
    const items = fields.map((f) => {
      const fd = SCOPE_FIELDS[f];
      return `<li><b>${esc(fd.label)}</b>：${esc(pipeline[fd.prop] || '—')}</li>`;
    }).join('');
    return `
      <div class="callout callout--success mb-2">${icon('check')}<div>本研究專案的標的已設定：<ul style="margin:6px 0 0;padding-left:18px">${items}</ul></div></div>
      <div class="btn-row">
        ${isCurrent ? `<button class="btn" data-action="edit-scope" data-pid="${pid}" data-idx="${vi}" ${dis}>${icon('edit')}修改研究標的</button>` : ''}
        ${isCurrent ? advanceBtn(pid, allowed) : ''}
      </div>`;
  }

  const inputs = fields.map((f) => {
    const fd = SCOPE_FIELDS[f];
    const value = pipeline[fd.prop] || fd.def;
    return `<div class="field"><label>${esc(fd.label)} *</label>
      <input class="input" id="${scopeFieldId(pid, f)}" value="${esc(value)}" placeholder="${esc(fd.placeholder)}" />
      <div class="hint">${esc(fd.hint)}</div>
    </div>`;
  }).join('');

  return `
    <div class="callout callout--info mb-2">${icon('info')}<div>
      本研究採「<b>${esc(sc.label)}</b>」情境：你已知的是<b>${esc(sc.known)}</b>，想得到的是<b>${esc(sc.want)}</b>。<br>${esc(cfg.subtitle)}。
    </div></div>
    ${inputs}
    <div class="btn-row">
      <button class="btn btn--primary" data-action="set-scope" data-pid="${pid}" data-idx="${vi}" ${dis}>${icon('check')}確認研究標的</button>
    </div>`;
}

// ---------- 探索步驟（discovery）：docstage 跑完 → 尾端接分級候選清單 ----------
// 適應症探索與化合物探索共用同一套流程，只換 picker。
const PICKERS = {
  indication: { render: renderIndicationPicker, anchor: 'pick-indication', label: '選定適應症' },
  compound: { render: renderCompoundPicker, anchor: 'pick-compound', label: '選定候選化合物' },
};

function renderDiscovery(pipeline, vi, cfg, allowed) {
  const stage = pipeline.stages[vi];
  if (stage.status !== 'done') return renderDocStage(pipeline, vi, cfg);
  const isCurrent = vi === pipeline.currentStageIndex;
  const pk = PICKERS[cfg.pickerKind];
  if (!pk) return renderDocStage(pipeline, vi, cfg);
  // 唯一的前進路徑是候選清單裡的「確認」，所以壓掉 docstage 預設的「進入下一步」
  return renderDocStage(pipeline, vi, cfg, {
    hideAdvance: true,
    doneTail: {
      html: pk.render(pipeline, vi, { locked: !isCurrent, allowed }),
      entry: { a: pk.anchor, l: pk.label, key: `${pipeline.id}:${cfg.storeKey}:pick` },
    },
  });
}

// ---------- 主 render ----------
export function render(pid) {
  const p = findPipeline(pid);
  if (!p) return { crumbs: [{ label: '研究流程', href: '#/projects' }, { label: '找不到' }], body: '<div class="empty">找不到此研究專案</div>' };
  const allowed = can('pipeline.run');
  const uploadAllowed = can('data.upload');
  const finished = p.currentStageIndex >= p.stages.length;

  // 檢視中的階段
  let vi = viewState[pid];
  if (vi == null) vi = Math.min(p.currentStageIndex, p.stages.length - 1);
  vi = Math.max(0, Math.min(vi, p.stages.length - 1));
  const cfg = stagesOf(p)[vi] || stageCfgAt(p, vi);
  const sc = scenarioOf(p);
  const stage = p.stages[vi];
  const doneCount = p.stages.filter((s) => s.status === 'done' || s.status === 'skipped').length;

  const stageStatus = stage.enabled === false ? 'skipped' : stage.status;

  // 目前分支的來源分支（由哪一條分支建立而來）
  const parent = p.parentId ? getState().pipelines.find((x) => x.id === p.parentId) : null;
  const branchBar = `
    <div class="sub flex" style="gap:10px;margin-top:8px;align-items:center;flex-wrap:wrap">
      ${p.parentId
    ? `<span class="muted" style="font-size:var(--fs-xs)">${icon('layers')} 由分支 <b>${esc(parent ? parent.branchName : '（來源已刪除）')}</b> 建立${p.branchFromLabel ? `（從 ${esc(p.branchFromLabel)} 起）` : ''}</span>`
    : `<span class="muted" style="font-size:var(--fs-xs)">${icon('layers')} 起始分支</span>`}
    </div>`;

  const body = `
    <div class="page-head">
      <div>
        <h1>${esc(p.researchName)}</h1>
        <div class="sub flex" style="gap:8px;margin-top:6px;align-items:center;flex-wrap:wrap">
          <span class="tag tag--info" title="研究情境：已知${esc(sc.known)}，求${esc(sc.want)}">${icon(sc.icon)}${esc(sc.label)}</span>
          <span class="tag">${icon('layers')}${esc(p.branchName)}</span>
          ${can('pipeline.create') ? `<button class="btn btn--ghost btn--sm" data-action="rename-branch" data-pid="${pid}" title="分支改名">${icon('edit')}</button>` : ''}
          <span class="muted">建立者 ${esc(p.createdBy)} · ${fmtDate(p.createdAt)}</span>
        </div>
        ${branchBar}
      </div>
      <div class="page-head__actions">
        ${can('pipeline.create') ? `<button class="btn" data-action="open-branch" data-pid="${pid}" data-idx="${vi}">${icon('layers')}開分支</button>` : ''}
        <a class="btn" href="#/projects">${icon('back')}返回列表</a>
      </div>
    </div>

    ${finished ? `<div class="callout callout--success mb-2">${icon('check')}<div><b>此研究專案已完成全部 ${p.stages.length} 個步驟。</b>可點擊下方步驟回顧各階段產出。</div></div>` : ''}

    <div class="card mb-2">
      <div class="card__head"><h3>研究流程進度</h3><span class="sub">已完成 ${doneCount} / ${p.stages.length} 步 · 點擊步驟可回顧</span></div>
      <div class="card__body">${renderSteps(p, vi, pid)}</div>
    </div>

    <div class="card">
      <div class="card__head">
        <div class="stat__ic">${icon(cfg.icon)}</div>
        <div><h3>步驟 ${vi + 1}／${p.stages.length}：${esc(cfg.title)}</h3>
        <div class="sub">${esc(cfg.subtitle)}</div></div>
        <div class="spacer"></div>
        ${statusTag(stageStatus)}
      </div>
      <div class="card__body"><div class="stage-panel">${renderStagePanel(p, vi, allowed, uploadAllowed)}</div></div>
    </div>`;

  return { crumbs: [{ label: '研究流程', href: '#/projects' }, { label: `${p.researchName}｜${p.branchName}` }], body };
}

// ---------- 動作 ----------
function withStage(pid, idx, fn) {
  update((s) => {
    const p = s.pipelines.find((x) => x.id === pid);
    if (p) { fn(p, p.stages[idx]); p.updatedAt = new Date().toISOString(); }
  });
}

// 前進到下一個 enabled 的 stage（advance-stage / gen-wetlab / confirm-indication 共用）
//   pass=true：目前 stage 標為 skipped（放行未執行）
//   本函式只動 store；呼叫端負責 viewState 與重繪
function advanceFrom(pid, { pass = false } = {}) {
  update((s) => {
    const p = s.pipelines.find((x) => x.id === pid);
    if (!p) return;
    const cur = p.currentStageIndex;
    if (pass || p.stages[cur].enabled === false) p.stages[cur].status = 'skipped';
    let next = cur + 1;
    while (next < p.stages.length && p.stages[next].enabled === false) { p.stages[next].status = 'skipped'; next++; }
    p.currentStageIndex = next;
    if (next < p.stages.length && p.stages[next].status === 'locked') p.stages[next].status = 'active';
    p.updatedAt = new Date().toISOString();
  });
  viewState[pid] = findPipeline(pid).currentStageIndex;
}

// filter / analysis：串流終端 → 完成後標記 done 並保存 trace 供回看
function runStage(pid, idx) {
  const cfg = stageCfgAt(findPipeline(pid), idx);
  const traceKey = cfg.outputKey || cfg.key; // analysis 沿用 rwd/clinical 的產出紀錄
  const lines = traceFor(traceKey, 'run');
  withStage(pid, idx, (p, st) => { st.thinking = true; });
  streamConsole(runId(pid, cfg.key), lines, () => withStage(pid, idx, (p, st) => {
    st.thinking = false; st.output = true; st.status = 'done'; st.trace = lines;
  }));
}

register({
  'view-stage': (ds) => {
    const p = findPipeline(ds.pid);
    const i = Number(ds.i);
    // 只能檢視已開始（reached）的階段
    if (p && i <= p.currentStageIndex && p.stages[i].status !== 'locked') {
      viewState[ds.pid] = i; rerender();
    }
  },

  // ---- 探索 / 機轉（docstage）的產計畫、逐步核對、編輯、審計動作在 components/docStage.js ----

  // ---- 研究標的設定：確認 / 修改 ----
  'set-scope': (ds) => {
    const idx = Number(ds.idx);
    const cfg = stageCfgAt(findPipeline(ds.pid), idx);
    const entries = (cfg.fields || []).map((f) => [SCOPE_FIELDS[f], (val(scopeFieldId(ds.pid, f)) || '').trim()]);
    const miss = entries.find(([, v]) => !v);
    if (miss) { toast(`請輸入${miss[0].label}`, 'error'); return; }
    withStage(ds.pid, idx, (p, st) => {
      entries.forEach(([fd, v]) => { p[fd.prop] = v; });
      st.status = 'done'; st.output = true; st.result = true;
    });
    toast('已設定研究標的', 'success');
  },
  'edit-scope': (ds) => {
    withStage(ds.pid, Number(ds.idx), (p, st) => { st.status = 'active'; });
  },

  // ---- 適應症探索：從分級候選清單擇一 → 寫入專案適應症並前進 ----
  'confirm-indication': (ds) => {
    const el = document.querySelector(`input[name="${radioName(ds.pid)}"]:checked`);
    const c = el ? candidateById(el.value) : null;
    if (!c) { toast('請先選擇一個適應症', 'error'); return; }
    if (c.culled) { toast('此候選已被刷除，不可選取', 'error'); return; }
    withStage(ds.pid, Number(ds.idx), (p, st) => { p.indicationName = c.name; st.indicationPick = c.id; });
    advanceFrom(ds.pid);
    toast(`已將研究適應症設為「${c.name}」`, 'success');
    rerender();
  },

  // ---- 化合物探索：從分級候選清單複選 → 寫入專案化合物標的並前進 ----
  'confirm-compound': (ds) => {
    const ids = [...document.querySelectorAll(`input[name="${checkboxName(ds.pid)}"]:checked`)].map((el) => el.value);
    const picks = ids.map(compoundById).filter(Boolean).filter((c) => !c.culled);
    if (!picks.length) { toast('請至少勾選一個候選化合物', 'error'); return; }
    const label = picks.map((c) => c.name).join('、');
    withStage(ds.pid, Number(ds.idx), (p, st) => { p.compoundName = label; st.compoundPicks = picks.map((c) => c.id); });
    advanceFrom(ds.pid);
    toast(`已選定 ${picks.length} 項候選，將於作用機轉步驟驗證`, 'success');
    rerender();
  },

  // ---- filter / analysis（串流終端 → 完成後存 trace 與產出）；approval 動作在 approvalStage.js ----
  'run-filter': (ds) => runStage(ds.pid, Number(ds.idx)),

  // ---- 初步假設：依勾選的假說產生 Wet Lab 提案並前進 ----
  'gen-wetlab': (ds) => {
    const idxs = [...document.querySelectorAll('.hyp-check:checked')].map((el) => Number(el.value));
    if (!idxs.length) { toast('請至少選取一項假說', 'error'); return; }
    const p0 = findPipeline(ds.pid);
    const wlIdx = p0.stages.findIndex((s) => (stageConfig(s.key) || {}).storeKey === 'wetlabProposal');
    if (wlIdx >= 0) {
      const ap = p0.stages[wlIdx].approval;
      if (ap && ap.status !== 'draft') { toast('Wet Lab 提案已送審，不覆蓋內容', 'default'); return; }
    }
    const selected = idxs.map((i) => ({ ...CANDIDATES[i], score: composite(CANDIDATES[i].scores) })).sort((a, b) => b.score - a.score);
    const { report, requirements } = buildWetlabProposal(selected);
    update((s) => {
      const p = s.pipelines.find((x) => x.id === ds.pid);
      if (!p) return;
      const wp = p.docs && p.docs.wetlabProposal;
      if (wp) {
        if (wp.report) wp.report.md = report;
        if (wp.requirements) wp.requirements.md = requirements;
      }
      p.wetlabSelection = idxs.slice().sort((a, b) => a - b);
    });
    advanceFrom(ds.pid); // 不 pass：目前 stage 維持 done
    toast(`已依選取的 ${idxs.length} 項假說產生 Wet Lab 提案`, 'success');
    rerender();
  },

  // ---- 開分支（就地從目前檢視的環節）；create-branch 在 components/branchModal.js ----
  'open-branch': (ds) => openBranchModal(ds.pid, Number(ds.idx)),

  // ---- 分支改名 ----
  'rename-branch': (ds) => {
    const p = findPipeline(ds.pid);
    if (!p) return;
    openModal({
      title: '分支改名',
      body: `<div class="field"><label>分支名稱</label><input class="input" id="br-rename" value="${esc(p.branchName)}" /></div>`,
      footer: `<button class="btn" data-action="modal-close">取消</button>
        <button class="btn btn--primary" data-action="save-branch-name" data-pid="${ds.pid}">${icon('check')}儲存</button>`,
    });
  },
  'save-branch-name': (ds) => {
    const name = (val('br-rename') || '').trim();
    if (!name) { toast('請輸入分支名稱', 'error'); return; }
    update((s) => {
      const p = s.pipelines.find((x) => x.id === ds.pid);
      if (p) { p.branchName = name; p.name = `${p.researchName}｜${name}`; p.updatedAt = new Date().toISOString(); }
    });
    closeModal();
    toast('已更新分支名稱', 'success');
  },

  'toggle-stage': (ds) => {
    const idx = Number(ds.idx);
    withStage(ds.pid, idx, (p, st) => {
      st.enabled = !st.enabled;
      if (st.enabled && st.status === 'skipped') st.status = 'active';
    });
  },

  'advance-stage': (ds) => {
    advanceFrom(ds.pid, { pass: ds.pass === '1' });
    const p = findPipeline(ds.pid);
    if (p.currentStageIndex >= p.stages.length) toast('研究專案已全部完成 🎉', 'success');
    rerender();
  },

  // ---- 上傳 ----
  'pick-file': (ds, e) => {
    const files = [...(e.target.files || [])].map((f) => f.name);
    if (!files.length) return;
    withStage(ds.pid, Number(ds.idx), (p, st) => { st.uploads = [...(st.uploads || []), ...files]; });
    toast(`已加入 ${files.length} 個檔案`, 'success');
  },
  'del-upload': (ds) => {
    withStage(ds.pid, Number(ds.idx), (p, st) => { st.uploads.splice(Number(ds.file), 1); });
  },
});
