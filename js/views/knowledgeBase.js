// ============================================================
// 知識庫 —— 點線面體四層知識系統的瀏覽、查詢與圖譜
// 資料來源：PharmAI_KB/Knowledge_TCM/（由 tools/build_kb.mjs 烘焙）
// ============================================================
import { register, icon, esc, rerender, fmtDate } from '../dom.js';
import {
  CARDS, CARD, TREE, HEALTH, DIMS, DIM_BY_TYPE, DIM_ORDER, shortLabel,
  RELATION_TYPE_LABEL, CLAIM_TYPE_LABEL,
  emptyQuery, search, matchIds, facetCounts, isFiltered,
  SAVED_QUERIES, applySavedKey, savedHref,
} from '../lib/kbQuery.js';
import { renderCardMd, cardHref } from '../lib/kbLinks.js';
import { renderGraphHost } from '../kb/kbGraphView.js';
import { setMatch } from '../kb/kbGraph.js';
import { renderKbCard } from '../components/kbCard.js';

// 篩選狀態沿用 js/views/pipelines.js 的 module-level 慣例（跨重繪存活）
let Q = emptyQuery();

const CRUMB = { label: '知識庫', href: '#/kb' };

// ---------- 維度階梯 ----------
// 自由佈局下位置不再編碼維度，這條階梯讓四層結構仍然一目了然
function dimLadder() {
  return `<div class="kb-dims">${DIMS.map((d) => {
    const items = CARDS.filter((c) => c.type === d.type);
    const on = Q.type.has(d.type);
    const chips = d.type === 'point'
      ? CARDS.filter((c) => c.type === 'point')
        .flatMap((c) => c.tags).reduce((m, t) => m.set(t, (m.get(t) || 0) + 1), new Map())
      : null;
    const chipHtml = chips
      ? [...chips.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4)
        .map(([t, n]) => `<span class="tag">${esc(t)} ${n}</span>`).join('')
      : items.map((c) => `<span class="tag">${esc(shortLabel(c))}</span>`).join('');
    return `<a class="kb-dim ${on ? 'is-on' : ''}" href="#" data-action="kb-dim" data-type="${d.type}">
      <div class="kb-dim__head">
        <span class="kb-dim__d">${d.d}</span>
        <span class="kb-dim__zh">${esc(d.zh)}</span>
        <span class="kb-dim__n">${items.length}</span>
      </div>
      <div class="kb-dim__desc">${esc(d.desc)}</div>
      <div class="kb-dim__items">${chipHtml}</div>
    </a>`;
  }).join('')}</div>`;
}

// ---------- 查詢列 ----------
function queryBar() {
  const chips = SAVED_QUERIES.map((s) =>
    `<a class="tag ${Q.saved === s.key ? 'tag--brand' : ''}" href="${savedHref(s.key)}"
        title="${esc(s.hint)}">${esc(s.label)}</a>`).join('');
  return `<div class="kb-qbar">
    <input class="input" id="kb-q" type="search" placeholder="搜尋卡片內容、標籤、主張…"
           value="${esc(Q.text)}" data-action-input="kb-search" autocomplete="off" />
    <select class="select" style="width:auto" data-action="kb-sort">
      ${[['dim', '依維度'], ['degree', '依連結數'], ['updated', '依更新日'], ['name', '依名稱']]
        .map(([v, l]) => `<option value="${v}" ${Q.sort === v ? 'selected' : ''}>${l}</option>`).join('')}
    </select>
    ${isFiltered(Q) ? `<button class="btn btn--ghost btn--sm" data-action="kb-clear">${icon('x')}清除篩選</button>` : ''}
    <div class="kb-saved">${chips}</div>
  </div>`;
}

// ---------- facet 側欄 ----------
const FACET_DEFS = [
  ['type', '維度', (v) => (DIM_BY_TYPE[v] ? `${DIM_BY_TYPE[v].zh} ${DIM_BY_TYPE[v].d}` : v)],
  ['status', '狀態', (v) => ({ stable: '穩定', wip: '施工中', draft: '草稿' }[v] || v)],
  ['claim', '主張型別', (v) => CLAIM_TYPE_LABEL[v] || v],
  ['relation', '關係型別', (v) => RELATION_TYPE_LABEL[v] || v],
  ['domain', '領域', (v) => v],
  ['asjc', '學科 ASJC', (v) => v],
  ['cpc', '專利 CPC', (v) => v],
  ['tags', '標籤', (v) => v],
];

function facetRail() {
  const counts = facetCounts(Q);
  const blocks = FACET_DEFS.map(([key, label, fmt]) => {
    let rows = [...(counts[key] || new Map()).entries()]
      .sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0])));
    if (!rows.length) return '';
    const many = key === 'tags' && rows.length > 12 && !Q.showAllTags;
    const shown = many ? rows.slice(0, 12) : rows;
    return `<div class="kb-facet">
      <div class="kb-facet__head">${esc(label)}</div>
      ${shown.map(([v, n]) => `<button class="kb-facet__row ${Q[key].has(v) ? 'on' : ''}"
          data-action="kb-facet" data-facet="${key}" data-value="${esc(v)}">
        <span>${esc(fmt(v))}</span><span class="n">${n}</span></button>`).join('')}
      ${many ? `<button class="kb-facet__row" data-action="kb-more-tags">
        <span class="muted">顯示全部（${rows.length}）</span></button>` : ''}
    </div>`;
  }).join('');
  return `<nav class="moa-toc kb-facets">${blocks}</nav>`;
}

// ---------- 結果 ----------
function hitRow(h) {
  const c = h.card;
  const dim = DIM_BY_TYPE[c.type];
  const snip = h.snippets.map((s) => {
    const i = s.text.indexOf(s.term);
    if (i < 0) return `<div class="kb-hit__snip">${esc(s.text)}</div>`;
    return `<div class="kb-hit__snip"><span class="muted">${esc(s.title)}：</span>…${esc(s.text.slice(0, i))}<mark>${esc(s.term)}</mark>${esc(s.text.slice(i + s.term.length))}…</div>`;
  }).join('');
  return `<a class="kb-hit" href="${cardHref(c.id)}">
    <div class="kb-hit__head">
      <span class="kb-dim kbg-dim--${c.type}" style="background:var(--brand-050);color:var(--brand-700);font-family:var(--mono);font-size:10px;padding:2px 7px;border-radius:999px">${dim.d}</span>
      <span class="pill">${esc((c.id.match(/^([A-Za-z]+\d+)/) || [, c.id])[1])}</span>
      <span class="kb-hit__title">${esc(c.h1)}</span>
      <span class="kb-hit__deg">${c.outDeg}↗ ${c.inDeg}↘</span>
    </div>
    <div class="kb-hit__desc">${esc(c.description)}</div>
    ${snip}
  </a>`;
}

function results() {
  const { hits, total } = search(Q);
  if (!total) return `<div class="empty">沒有符合的卡片，試著放寬條件。</div>`;
  if (Q.sort !== 'dim') return hits.map(hitRow).join('');
  // 依維度排序時加群組標題
  let out = '';
  let last = null;
  for (const h of hits) {
    if (h.card.type !== last) {
      last = h.card.type;
      const d = DIM_BY_TYPE[last];
      out += `<div class="kb-group">${d.d} ${esc(d.label)}</div>`;
    }
    out += hitRow(h);
  }
  return out;
}

// ---------- 首頁 ----------
export function renderIndex() {
  setMatch('global', isFiltered(Q) ? matchIds(Q) : null);

  const h = HEALTH;
  const clean = h.brokenLinks === 0 && h.noOutbound === 0;
  const filtered = isFiltered(Q);
  const { total } = search(Q);

  const body = `
    <div class="page-head">
      <div>
        <h1>知識庫</h1>
        <div class="sub">${esc(TREE.label)} · 點線面體四層知識系統 · ${CARDS.length} 張卡片 · ${h.typedEdges} 條關係</div>
      </div>
      <div class="page-head__actions">
        <a class="btn btn--ghost btn--sm" href="#/kb/graph">${icon('layers')}全螢幕圖譜</a>
      </div>
    </div>

    ${/* 620 而不是 520：圖冊模式的上下兩條帶加欄頭就要吃掉約 180px，
          矮一點磚區會只剩一點點。這一頁本來就會捲，多 100px 不花什麼成本。 */''}
    ${renderGraphHost({ key: 'global', scope: 'all', height: 620, rail: true })}

    <div style="height:16px"></div>
    ${queryBar()}

    ${filtered ? `
      <div class="moa-layout">
        ${facetRail()}
        <div class="moa-content">
          <div class="sub" style="margin-bottom:10px">符合 <b>${total}</b> / ${CARDS.length} 張卡片　圖上已同步高亮</div>
          ${results()}
        </div>
      </div>
      <div style="height:20px"></div>
    ` : ''}

    ${dimLadder()}

    <div class="card" style="margin-bottom:16px">
      <div class="card__head">${icon(clean ? 'check' : 'warn')}<h3>知識庫健康度</h3>
        <span class="sub">${clean ? '全數通過' : '有待修補'}</span></div>
      <div class="card__body">
        <div class="kb-health">
          <span class="tag ${h.brokenLinks ? 'tag--danger' : 'tag--success'}">斷鏈連結 <b class="kb-health__n">${h.brokenLinks}</b></span>
          <span class="tag ${h.asymmetric ? 'tag--warning' : 'tag--success'}">單向宣告 <b class="kb-health__n">${h.asymmetric}</b></span>
          <span class="tag ${h.noOutbound ? 'tag--warning' : 'tag--success'}">無外連卡片 <b class="kb-health__n">${h.noOutbound}</b></span>
          <span class="tag">內文提及 <b class="kb-health__n">${h.mentions}</b></span>
        </div>
        ${h.issues.length ? `<div class="divider"></div>
          <div class="kb-refs">${h.issues.slice(0, 8).map((it) => {
            const c = CARD.get(it.card);
            return `<a class="kb-ref2" href="${c ? cardHref(it.card) : '#/kb'}">
              <span class="kb-ref2__rel">${esc(it.kind)}</span>
              <span class="kb-ref2__t">${esc(c ? c.h1 : it.card)}${it.target ? ` → <span class="mono">${esc(it.target)}</span>` : ''}
                <br><span class="muted">${esc(it.note)}</span></span></a>`;
          }).join('')}</div>` : `<div class="sub" style="margin-top:10px">這棵樹的每個 wikilink 都解析得到，每張卡都至少有一條外連。</div>`}
      </div>
    </div>

    <details class="hyp" style="margin-bottom:10px">
      <summary class="hyp__sum"><span class="hyp__rank">導</span>
        <span class="hyp__title">本樹導讀（README）</span>
        <span class="hyp__chev">${icon('chevron')}</span></summary>
      <div class="hyp__body"><div class="md-body">${renderCardMd(TREE.readmeMd, 'kb-readme')}</div></div>
    </details>
    <details class="hyp">
      <summary class="hyp__sum"><span class="hyp__rank">憲</span>
        <span class="hyp__title">本樹憲法（範疇、ID 命名、關係的形式經濟）</span>
        <span class="hyp__chev">${icon('chevron')}</span></summary>
      <div class="hyp__body"><div class="md-body">${renderCardMd(TREE.metaMd, 'kb-meta')}</div></div>
    </details>`;

  return { crumbs: [{ label: '知識庫' }], body };
}

// ---------- 全螢幕圖譜 ----------
export function renderGraphPage() {
  setMatch('global', isFiltered(Q) ? matchIds(Q) : null);
  // 滿版頁：標題、搜尋、回上頁擠成一條工具列，其餘高度全部給圖。
  // full:true 讓 shell 把 .content 的 max-width 與 padding 拿掉（見 styles/main.css）。
  const body = `
    <div class="kb-full">
      <div class="kb-full__bar">
        <div class="kb-full__title">
          <h1>知識圖譜</h1>
          <span class="sub">拖曳節點會拉扯鄰居；點一下看內容，點兩下開啟完整卡片</span>
        </div>
        ${queryBar()}
        <a class="btn btn--ghost btn--sm" href="#/kb">${icon('back')}回知識庫</a>
      </div>
      ${renderGraphHost({ key: 'global', scope: 'all', rail: true, fill: true })}
    </div>`;
  return { crumbs: [CRUMB, { label: '知識圖譜' }], body, full: true };
}

// ---------- 卡片頁 ----------
export function renderCard(id) {
  const c = CARD.get(id);
  if (!c) {
    return { crumbs: [CRUMB, { label: '找不到' }],
      body: `<div class="empty">找不到卡片「${esc(id)}」</div>` };
  }
  const dim = DIM_BY_TYPE[c.type];
  return {
    crumbs: [CRUMB, { label: `${dim.d} ${dim.zh}`, href: savedHref(`type:${c.type}`) }, { label: c.h1 }],
    body: renderKbCard(c),
  };
}

// ---------- 預存查詢 / facet 直達 ----------
export function renderSaved(key) {
  Q = emptyQuery();
  applySavedKey(Q, key);
  return renderIndex();
}

// ---------- 動作 ----------
let searchTimer = 0;

register({
  'kb-search': (_ds, e) => {
    const v = e.target.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      Q.text = v;
      Q.saved = null;
      rerender();
      // rerender 換掉整個 #app，輸入框與游標一起消失 —— 還原之
      const el = document.getElementById('kb-q');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    }, 140);
  },
  'kb-sort': (_ds, e) => { Q.sort = e.target.value; rerender(); },
  'kb-facet': (ds) => {
    const set = Q[ds.facet];
    if (!set) return;
    if (set.has(ds.value)) set.delete(ds.value); else set.add(ds.value);
    Q.saved = null;
    rerender();
  },
  'kb-dim': (ds, e) => {
    e.preventDefault();
    if (Q.type.has(ds.type)) Q.type.delete(ds.type); else Q.type.add(ds.type);
    Q.saved = null;
    rerender();
  },
  'kb-more-tags': () => { Q.showAllTags = true; rerender(); },
  'kb-clear': () => { Q = emptyQuery(); rerender(); },
});
