// ============================================================
// 知識庫卡片頁 —— 四種型別（點 0D / 線 1D / 面 2D / 體 3D）各自的版面
//
// 設計原則：固定欄位永遠全部顯示，缺的畫佔位。
// 固定性本身就是 schema，把缺漏藏起來就等於把 schema 藏起來。
// ============================================================
import { icon, esc, fmtDate } from '../dom.js';
import { getState } from '../store.js';
import { stageConfig } from '../config/pipelineStages.js';
import { KB_DOCS } from '../mock/kbDocs.js';
import {
  CARD, EDGES, backlinksOf, DIM_BY_TYPE, REL_LABEL,
  RELATION_TYPE_LABEL, CLAIM_TYPE_LABEL, savedHref,
} from '../lib/kbQuery.js';
import { renderCardMd, cardHref } from '../lib/kbLinks.js';
import { renderGraphHost } from '../kb/kbGraphView.js';
import { shortLabel } from '../kb/kbGraph.js';

const docOf = (id) => KB_DOCS[id] || { lead: '', sections: [] };
const secOf = (id, key) => docOf(id).sections.find((s) => s.key === key) || null;

const KB_STATUS = {
  stable: ['tag--success', '穩定'],
  wip: ['tag--warning', '施工中'],
  draft: ['', '草稿'],
};
function kbStatus(s) {
  if (!s) return '';
  const [cls, label] = KB_STATUS[s] || ['', s];
  return `<span class="tag ${cls}"><i class="dot"></i>${esc(label)}</span>`;
}

// ---------- 出處回連 pipeline（博物館 → 工地）----------
// KB 的 Point 帶 source 路徑，其中三個 session 已烘焙進 demo 的 pipeline，
// 可以直接連回去看原始研究步驟。
const SESSION_TO_STORE = {
  '20260729_qibaisan-indication-expansion': { storeKey: 'indication', label: '適應症研究' },
  '20260714_chinese_medicine_moa': { storeKey: 'moa', label: '作用機轉研究' },
  '20260714_ad-pathogenesis-batch': { storeKey: 'pathogenesis', label: '致病機轉研究' },
};

function sourceLink(source) {
  if (!source) return null;
  const hit = Object.keys(SESSION_TO_STORE).find((slug) => source.includes(slug));
  if (!hit) return null;
  const { storeKey, label } = SESSION_TO_STORE[hit];
  // pipeline 的 stage 實例只帶 key，storeKey 在 stage 設定裡
  const pipe = getState().pipelines.find((p) =>
    (p.stages || []).some((s) => (stageConfig(s.key) || {}).storeKey === storeKey));
  if (!pipe) return null;
  return { href: `#/projects/${pipe.id}`, label, pipeline: pipe.name };
}

// ---------- 共用區塊 ----------
function tagRow(label, items, facet) {
  if (!items || !items.length) return '';
  return `<div class="kb-tier">
    <span class="kb-tier__k">${esc(label)}</span>
    <span class="chip-list">${items.map((t) =>
      `<a class="tag" href="${savedHref(`${facet}:${t}`)}">${esc(t)}</a>`).join('')}</span>
  </div>`;
}

function cardHead(c) {
  const dim = DIM_BY_TYPE[c.type];
  const meta = [];
  if (c.created) meta.push(`建立 ${fmtDate(c.created)}`);
  if (c.updated && c.updated !== c.created) meta.push(`更新 ${fmtDate(c.updated)}`);
  meta.push(`出 ${c.outDeg} · 入 ${c.inDeg} 連結`);

  // asjc / cpc 的 chip 掛上數字碼當 title
  const coded = (labels, codes, facet) => {
    if (!labels.length) return '';
    return `<span class="chip-list">${labels.map((l, i) =>
      `<a class="tag" href="${savedHref(`${facet}:${l}`)}" title="${esc(codes[i] || '')}">${esc(l)}</a>`).join('')}</span>`;
  };

  return `
    <div class="page-head">
      <div style="min-width:0">
        <div class="kb-ribbon">
          <span class="kb-ribbon__d">${dim.d}</span>
          <span class="kb-ribbon__zh">${esc(dim.label)}</span>
          ${kbStatus(c.status)}
        </div>
        <h1>${esc(c.h1)}</h1>
        <div class="sub mono">${esc(c.id)}</div>
      </div>
      <div class="page-head__actions">
        <a class="btn btn--ghost btn--sm" href="#/kb">${icon('back')}回知識庫</a>
      </div>
    </div>

    ${c.description ? `<div class="callout callout--info mb-2">${icon('info')}<div>${esc(c.description)}</div></div>` : ''}

    <div class="grid cols-2" style="margin-bottom:16px">
      <div class="card">
        <div class="card__head">${icon('layers')}<h3>分類</h3></div>
        <div class="card__body">
          <div class="kb-tiers">
            ${tagRow('領域', c.domain, 'domain')}
            ${c.field.length ? `<div class="kb-tier"><span class="kb-tier__k">學門</span><span class="chip-list">${c.field.map((f) => `<span class="tag">${esc(f)}</span>`).join('')}</span></div>` : ''}
            ${c.asjc_label.length ? `<div class="kb-tier"><span class="kb-tier__k">學科 ASJC</span>${coded(c.asjc_label, c.asjc, 'asjc')}</div>` : ''}
            ${c.cpc_label.length ? `<div class="kb-tier"><span class="kb-tier__k">專利 CPC</span>${coded(c.cpc_label, c.cpc, 'cpc')}</div>` : ''}
            ${tagRow('標籤', c.tags, 'tag')}
          </div>
          <div class="divider"></div>
          <div class="sub">${meta.map(esc).join(' · ')}</div>
        </div>
      </div>
      <div class="card">
        <div class="card__head">${icon('flow')}<h3>鄰域</h3><span class="sub">這張卡在圖上的形狀</span></div>
        <div class="card__body tight">
          ${renderGraphHost({ key: 'card', scope: 'ego', root: c.id, depth: 1, height: 260, rail: false })}
        </div>
      </div>
    </div>`;
}

function sectionCard(c, key, fallbackTitle, n) {
  const s = secOf(c.id, key);
  const title = s ? s.title : fallbackTitle;
  const num = n ? `<span class="kb-sec__n">${n}</span>` : '';
  if (!s) {
    return `<div class="card kb-sec--empty" id="kb-sec-${key}">
      <div class="card__head">${num}<h3>${esc(title)}</h3></div>
      <div class="card__body"><div class="empty">本卡未填寫此欄位</div></div>
    </div>`;
  }
  return `<div class="card" id="kb-sec-${key}">
    <div class="card__head">${num}<h3>${esc(title)}</h3></div>
    <div class="card__body"><div class="md-body">${renderCardMd(s.md, `kb-${key}`)}</div></div>
  </div>`;
}

function extraSections(c, usedKeys) {
  return docOf(c.id).sections
    .filter((s) => !usedKeys.includes(s.key))
    .map((s) => `<div class="card" id="kb-sec-${esc(s.key)}">
      <div class="card__head">${icon('warn')}<h3>${esc(s.title)}</h3></div>
      <div class="card__body"><div class="md-body">${renderCardMd(s.md, `kb-${s.key}`)}</div></div>
    </div>`).join('');
}

// ---------- 關係面板 ----------
const REL_GROUPS = [
  ['層級 / 成員', ['hierarchy', 'member', 'module']],
  ['依賴', ['depends']],
  ['因果', ['causal']],
  ['端點 / 相鄰', ['endpoint', 'adjacent']],
  ['跨層相關', ['related']],
];

function relationPanel(c) {
  const rows = [];
  for (const e of EDGES) {
    if (e.from === c.id) rows.push({ other: e.to, rel: e.rel, arrow: e.dir === '--' ? '↔' : '→', sym: e.sym, field: e.fields[0] });
    else if (e.to === c.id) rows.push({ other: e.from, rel: e.rel, arrow: e.dir === '--' ? '↔' : '←', sym: e.sym, field: e.fields[0] });
  }
  if (!rows.length) return '';

  const groups = REL_GROUPS.map(([label, rels]) => {
    const items = rows.filter((r) => rels.includes(r.rel));
    if (!items.length) return '';
    return `<div class="kb-facet">
      <div class="kb-facet__head">${esc(label)}</div>
      <div class="kb-refs">${items.map((r) => {
        const t = CARD.get(r.other);
        if (!t) return '';
        return `<a class="kb-ref2" href="${cardHref(r.other)}">
          <span class="kb-ref2__rel">${esc(REL_LABEL[r.rel] || r.rel)} ${r.arrow}</span>
          <span class="kb-ref2__t">${esc(t.h1)}</span>
          ${r.sym ? '' : '<span class="kb-ref2__warn" title="對側未回填此關係">⚠ 單向</span>'}
        </a>`;
      }).join('')}</div>
    </div>`;
  }).join('');

  return `<div class="card">
    <div class="card__head">${icon('flow')}<h3>關係</h3><span class="sub">${rows.length} 條型別化連結</span></div>
    <div class="card__body">${groups}</div>
  </div>`;
}

function backlinkPanel(c) {
  const bl = backlinksOf(c.id);
  if (!bl.typed.length && !bl.mentions.length) return '';
  const ment = bl.mentions.map((m) => {
    const t = CARD.get(m.from);
    if (!t) return '';
    // 摘錄不烘焙，渲染時現切（一次 indexOf）
    const d = docOf(m.from);
    let ex = '';
    for (const s of d.sections) {
      const at = s.md.indexOf(`[[${c.id}`);
      if (at >= 0) { ex = s.md.slice(Math.max(0, at - 70), at + 90).replace(/\s+/g, ' ').trim(); break; }
    }
    return `<a class="kb-ref2" href="${cardHref(m.from)}">
      <span class="kb-ref2__rel">×${m.count}</span>
      <span class="kb-ref2__t"><b>${esc(t.h1)}</b>${ex ? `<br><span class="muted">…${esc(ex)}…</span>` : ''}</span>
    </a>`;
  }).join('');

  return `<div class="card">
    <div class="card__head">${icon('back')}<h3>被引用</h3><span class="sub">${bl.mentions.length} 張卡在內文提到這張</span></div>
    <div class="card__body"><div class="kb-refs">${ment || '<div class="empty">尚無內文引用</div>'}</div></div>
  </div>`;
}

// ---------- 點 0D ----------
const POINT_SLOTS = [
  ['source', '來源'], ['purpose', '目的'], ['claim', '核心主張'],
  ['method', '方法'], ['findings', '發現'], ['inspiration', '啟發'],
];

function provenance(c) {
  const link = sourceLink(c.source);
  const rows = [
    ['出處', c.source ? `<span class="mono" style="word-break:break-all">${esc(c.source)}</span>` : '—'],
    ['年份', c.year ? esc(c.year) : '—'],
    ['主張型別', c.claim_type ? `<a class="tag tag--brand" href="${savedHref(`claim:${c.claim_type}`)}">${esc(CLAIM_TYPE_LABEL[c.claim_type] || c.claim_type)}</a>` : '—'],
  ];
  return `<div class="card">
    <div class="card__head">${icon('doc')}<h3>出處與證據層級</h3></div>
    <div class="card__body">
      <dl class="kv">${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${v}</dd>`).join('')}</dl>
      ${link ? `<div class="callout callout--success" style="margin-top:12px">${icon('flow')}
        <div>這份來源文件已收錄在平台的研究流程裡 ——
          <a href="${link.href}"><b>${esc(link.pipeline)}</b>／${esc(link.label)}</a>，可直接回頭看原始步驟。</div>
      </div>` : ''}
    </div>
  </div>`;
}

function renderPoint(c) {
  const used = [...POINT_SLOTS.map(([k]) => k), 'related'];
  return `
    ${cardHead(c)}
    ${provenance(c)}
    <div class="stack" style="margin-top:16px">
      ${POINT_SLOTS.map(([k, label], i) => sectionCard(c, k, label, i + 1)).join('')}
      ${secOf(c.id, 'related') ? sectionCard(c, 'related', '相關') : ''}
      ${extraSections(c, used)}
      ${relationPanel(c)}
      ${backlinkPanel(c)}
    </div>`;
}

// ---------- 線 1D ----------
const REL_OP = { debate: '⟷', evolution: '→', analogy: '≅' };

function endpointViz(c) {
  const ends = c.endpoints.map((id) => CARD.get(id)).filter(Boolean);
  if (!ends.length) return '';
  const chip = (t) => `<a class="kb-end" href="${cardHref(t.id)}">${esc(shortLabel(t))}</a>`;

  let body;
  if (c.relation_type === 'evolution') {
    // 演化卡的 endpoints 順序即時間軸，畫成編號串鏈
    body = `<div class="kb-ends">${ends.map((t, i) =>
      `${i ? `<span class="kb-ends__op">→</span>` : ''}
       <a class="kb-end" href="${cardHref(t.id)}"><span class="kb-ends__n">${i + 1}</span>${esc(shortLabel(t))}</a>`
    ).join('')}</div>
    <div class="sub" style="margin-top:9px">端點順序即時間軸 —— 這條線記錄的是方法論的演化次序。</div>`;
  } else {
    const op = REL_OP[c.relation_type] || '·';
    body = `<div class="kb-ends">${ends.map((t, i) =>
      `${i ? `<span class="kb-ends__op">${op}</span>` : ''}${chip(t)}`).join('')}</div>`;
  }

  return `<div class="card">
    <div class="card__head">${icon('target')}<h3>端點</h3>
      <span class="sub">${ends.length} 個 · 這條關係之所以獨立成卡的理由</span></div>
    <div class="card__body">${body}</div>
  </div>`;
}

function renderLine(c) {
  const rt = RELATION_TYPE_LABEL[c.relation_type] || c.relation_type;
  const cls = { debate: 'tag--danger', evolution: 'tag--info', analogy: 'tag--success' }[c.relation_type] || '';
  const open = c.debate_status === 'open';
  const secs = docOf(c.id).sections;

  return `
    ${cardHead(c)}
    ${open ? `<div class="callout callout--warning mb-2">${icon('warn')}<div>本爭論尚未收斂。</div></div>` : ''}
    <div class="card" style="margin-bottom:16px">
      <div class="card__head">${icon('layers')}<h3>關係型別</h3></div>
      <div class="card__body">
        <div class="flex" style="gap:8px;flex-wrap:wrap">
          <span class="tag ${cls}">${esc(rt)}</span>
          ${c.debate_status ? `<span class="tag">${esc(c.debate_status === 'converged' ? '已收斂' : c.debate_status === 'resolved' ? '已解決' : c.debate_status)}</span>` : ''}
        </div>
        ${c.resolution ? `<div class="sub" style="margin-top:9px">${esc(c.resolution)}</div>` : ''}
      </div>
    </div>
    ${endpointViz(c)}
    <div class="stack" style="margin-top:16px">
      ${secs.map((s) => `<div class="card" id="kb-sec-${esc(s.key)}">
        <div class="card__head"><h3>${esc(s.title)}</h3></div>
        <div class="card__body"><div class="md-body">${renderCardMd(s.md, `kb-${s.key}`)}</div></div>
      </div>`).join('')}
      ${relationPanel(c)}
      ${backlinkPanel(c)}
    </div>`;
}

// ---------- 面 2D ----------
const PLANE_SLOTS = [
  ['q1', 'Q1. 解決什麼問題？'], ['q2', 'Q2. 核心概念有哪些？'], ['q3', 'Q3. 概念之間的關係'],
  ['q4', 'Q4. 常用方法'], ['q5', 'Q5. 常見錯誤'],
];

function memberPanel(c) {
  const pts = (c.memberPoints || []).map((id) => CARD.get(id)).filter(Boolean);
  if (!pts.length) return '';
  const groups = new Map();
  for (const p of pts) {
    const k = p.claim_type || 'other';
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(p);
  }
  return `<div class="card">
    <div class="card__head">${icon('target')}<h3>成員點</h3><span class="sub">${pts.length} 張 · 依主張型別分組</span></div>
    <div class="card__body">
      ${[...groups.entries()].map(([k, arr]) => `<div class="kb-facet">
        <div class="kb-facet__head">${esc(CLAIM_TYPE_LABEL[k] || k)}</div>
        <div class="kb-refs">${arr.map((p) => `<a class="kb-ref2" href="${cardHref(p.id)}">
          <span class="kb-ref2__rel">${esc((p.id.match(/^([A-Za-z]+\d+)/) || [, ''])[1])}</span>
          <span class="kb-ref2__t">${esc(p.h1)}</span></a>`).join('')}</div>
      </div>`).join('')}
    </div>
  </div>`;
}

function renderPlane(c) {
  const adj = (c.adjacentPlanes || []).map((id) => CARD.get(id)).filter(Boolean);
  return `
    ${cardHead(c)}
    ${adj.length ? `<div class="card" style="margin-bottom:16px">
      <div class="card__head">${icon('layers')}<h3>相鄰的面</h3><span class="sub">2D 的鄰域</span></div>
      <div class="card__body"><div class="kb-ends">${adj.map((p) =>
        `<a class="kb-end" href="${cardHref(p.id)}">${esc(shortLabel(p))}</a>`).join('')}</div></div>
    </div>` : ''}
    ${memberPanel(c)}
    <div class="stack" style="margin-top:16px">
      ${PLANE_SLOTS.map(([k, label], i) => sectionCard(c, k, label, i + 1)).join('')}
      ${extraSections(c, PLANE_SLOTS.map(([k]) => k))}
      ${relationPanel(c)}
      ${backlinkPanel(c)}
    </div>`;
}

// ---------- 體 3D ----------
const BODY_SLOTS = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7'];

function moduleChain(c) {
  const mods = (c.modules || []).map((id) => CARD.get(id)).filter(Boolean);
  if (!mods.length) return '';
  return `<div class="card" style="margin-bottom:16px">
    <div class="card__head">${icon('flow')}<h3>模組（面）</h3>
      <span class="sub">${mods.length} 個 · 順序即系統的資料流</span></div>
    <div class="card__body">
      <div class="steps">${mods.map((m, i) => `
        <a class="step step--done" href="${cardHref(m.id)}" style="text-decoration:none">
          <span class="step__dot">${i + 1}</span>
          <span class="step__body"><span class="step__title">${esc(shortLabel(m))}</span></span>
        </a>`).join('')}</div>
    </div>
  </div>`;
}

function loopPanel(c) {
  const loops = c.feedbackLoops || [];
  if (!loops.length) return '';
  return `<div class="card">
    <div class="card__head">${icon('refresh')}<h3>回饋循環</h3>
      <span class="sub">${loops.length} 條 · 這是「體」有別於「面」的地方</span></div>
    <div class="card__body">
      ${loops.map((t, i) => {
        const head = String(t).split(/[:：(（]/)[0].trim();
        const chain = String(t).includes('→')
          ? String(t).split('→').map((s) => s.trim()).filter(Boolean)
          : null;
        return `<details class="hyp">
          <summary class="hyp__sum">
            <span class="hyp__rank">${i + 1}</span>
            <span class="hyp__title">${esc(head)}</span>
            <span class="hyp__chev">${icon('chevron')}</span>
          </summary>
          <div class="hyp__body">
            <div class="md-body">${renderCardMd(String(t), `kb-loop${i}`)}</div>
            ${chain && chain.length > 2 ? `<div class="kb-loop__chain">
              ${chain.map((s, j) => `${j ? '<span class="kb-loop__arrow">→</span>' : ''}<span class="pill">${esc(s.length > 22 ? `${s.slice(0, 21)}…` : s)}</span>`).join('')}
              <span class="kb-loop__arrow">↺</span><span class="tag tag--warning">循環</span>
            </div>` : ''}
          </div>
        </details>`;
      }).join('')}
    </div>
  </div>`;
}

function renderBody(c) {
  const isPre = c.body_role === 'prescriptive';
  const sibling = [...CARD.values()].find((x) => x.type === 'body' && x.id !== c.id);
  return `
    ${cardHead(c)}
    <div class="callout ${isPre ? 'callout--warning' : 'callout--info'} mb-2">
      ${icon(isPre ? 'bulb' : 'grid')}
      <div><b>${isPre ? 'prescriptive — 個人押注' : 'descriptive — 客觀重建'}</b>：
        ${isPre
          ? '這份是研究計畫，記錄押注在哪裡與判準；它不修改客觀重建那一份。'
          : '這份重建領域客觀長什麼樣，不含個人偏好。'}
        ${sibling ? ` 對照版本：<a href="${cardHref(sibling.id)}">${esc(sibling.h1)}</a>` : ''}
      </div>
    </div>
    ${moduleChain(c)}
    ${loopPanel(c)}
    <div class="stack" style="margin-top:16px">
      ${BODY_SLOTS.map((k, i) => sectionCard(c, k, `Q${i + 1}`, i + 1)).join('')}
      ${extraSections(c, BODY_SLOTS)}
      ${relationPanel(c)}
      ${backlinkPanel(c)}
    </div>`;
}

// ---------- 對外 ----------
export function renderKbCard(c) {
  if (c.type === 'point') return renderPoint(c);
  if (c.type === 'line') return renderLine(c);
  if (c.type === 'plane') return renderPlane(c);
  if (c.type === 'body') return renderBody(c);
  return '<div class="empty">未知的卡片型別</div>';
}
