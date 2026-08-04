// ============================================================
// 知識庫查詢引擎（純函式，不碰 DOM）
//
// 不烘焙搜尋索引：語料只有約 170 KB / 27 張卡，建 haystack 是一次幾毫秒的事，
// 而且中文沒有大小寫折疊，預先小寫化的索引買不到任何東西。
// ============================================================
import { KB_INDEX } from '../mock/kbIndex.js';
import { KB_DOCS } from '../mock/kbDocs.js';

export const CARDS = KB_INDEX.cards;
export const CARD = new Map(CARDS.map((c) => [c.id, c]));
export const EDGES = KB_INDEX.edges;
export const MENTIONS = KB_INDEX.mentions;
export const HEALTH = KB_INDEX.health;
export const FACETS = KB_INDEX.facets;
export const TREE = KB_INDEX.tree;

// 四層維度的顯示資料（點線面體）
export const DIMS = [
  { type: 'body',  d: '3D', zh: '體', label: '體 Body',  desc: '整個系統：模組如何組成可運作的整體，含回饋循環' },
  { type: 'plane', d: '2D', zh: '面', label: '面 Plane', desc: '理論模組：用固定五問描述一個子領域' },
  { type: 'line',  d: '1D', zh: '線', label: '線 Line',  desc: '被實體化成節點的關係：對立 / 演化 / 類比' },
  { type: 'point', d: '0D', zh: '點', label: '點 Point', desc: '原子知識單元：來源、主張、方法、發現、啟發' },
];
export const DIM_BY_TYPE = Object.fromEntries(DIMS.map((d) => [d.type, d]));
export const DIM_ORDER = { body: 0, plane: 1, line: 2, point: 3 };

export const REL_LABEL = {
  causal: '因果', hierarchy: '層級', depends: '依賴', endpoint: '端點',
  member: '成員', module: '模組', adjacent: '相鄰', related: '相關', mention: '內文提及',
};

export const RELATION_TYPE_LABEL = {
  debate: '對立', evolution: '演化', analogy: '類比',
  causal: '因果', hierarchy: '層級', dependency: '依賴',
};

export const CLAIM_TYPE_LABEL = {
  methodological: '方法論', empirical: '實測', theoretical: '理論', hypothetical: '假說',
};

// 短標籤：Point 取括號內中文、其餘取冒號後主體。
// 放在這裡而不是 kbGraph.js —— 它是純粹的卡片顯示輔助，圖譜、卡片版面、
// 查詢結果三邊都在用，掛在圖譜模組上會讓 kbGroups.js 跟 kbGraph.js 形成循環匯入。
export function shortLabel(c) {
  if (!c) return '—';
  const num = (c.id.match(/^([A-Za-z]+\d+)/) || [, c.id])[1];
  let t = c.h1 || c.name || c.id;
  const paren = t.match(/[(（]([^)）]*[一-鿿][^)）]*)[)）]\s*$/);
  if (paren) t = paren[1];
  else {
    const colon = t.match(/^[^:：]{1,12}[:：]\s*(.+)$/);
    if (colon) t = colon[1];
  }
  t = t.replace(/[(（][^)）]*[)）]/g, '').trim();
  if ([...t].length > 11) t = [...t].slice(0, 10).join('') + '…';
  return `${num} ${t}`;
}

// ---------- 鄰接（供圖譜與 ego 子圖用）----------
export const ADJ = new Map(CARDS.map((c) => [c.id, new Set()]));
for (const e of EDGES) {
  ADJ.get(e.from)?.add(e.to);
  ADJ.get(e.to)?.add(e.from);
}

export function egoIds(rootId, depth = 1) {
  const seen = new Set([rootId]);
  let frontier = [rootId];
  for (let d = 0; d < depth; d++) {
    const next = [];
    for (const id of frontier) {
      for (const n of ADJ.get(id) || []) if (!seen.has(n)) { seen.add(n); next.push(n); }
    }
    frontier = next;
  }
  return seen;
}

// ---------- 反向連結（由 edges + mentions 推導，不烘焙）----------
const BACKLINKS = new Map();
function buildBacklinks() {
  for (const c of CARDS) BACKLINKS.set(c.id, { typed: [], mentions: [] });
  for (const e of EDGES) {
    BACKLINKS.get(e.to)?.typed.push({ from: e.from, rel: e.rel, field: e.fields[0] });
    if (e.dir === '--') BACKLINKS.get(e.from)?.typed.push({ from: e.to, rel: e.rel, field: e.fields[0] });
  }
  for (const m of MENTIONS) {
    BACKLINKS.get(m.to)?.mentions.push({ from: m.from, count: m.count, sections: m.sections });
  }
}
buildBacklinks();

export function backlinksOf(id) {
  return BACKLINKS.get(id) || { typed: [], mentions: [] };
}

export function edgesOf(id) {
  return EDGES.filter((e) => e.from === id || e.to === id);
}

// ---------- 全文 haystack（延遲建立並記憶化）----------
const HAY = new Map();
function haystack(id) {
  if (!HAY.has(id)) {
    const c = CARD.get(id);
    const d = KB_DOCS[id] || { lead: '', sections: [] };
    HAY.set(id, [
      c.id, c.h1, c.name, c.description,
      ...c.tags, ...c.asjc_label, ...c.cpc_label, ...c.domain, ...c.field,
      d.lead, ...d.sections.map((s) => `${s.title}\n${s.md}`),
    ].join('\n').toLowerCase());
  }
  return HAY.get(id);
}

// ---------- 篩選 ----------
export function emptyQuery() {
  return {
    text: '',
    type: new Set(), status: new Set(), relation: new Set(), claim: new Set(),
    domain: new Set(), tags: new Set(), asjc: new Set(), cpc: new Set(),
    saved: null, sort: 'dim', showAllTags: false,
  };
}

const FACET_FIELD = {
  type: (c) => [c.type],
  status: (c) => [c.status],
  relation: (c) => [c.relation_type],
  claim: (c) => [c.claim_type],
  domain: (c) => c.domain,
  tags: (c) => c.tags,
  asjc: (c) => c.asjc_label,
  cpc: (c) => c.cpc_label,
};

function facetPass(c, Q, ignore) {
  for (const key of Object.keys(FACET_FIELD)) {
    if (key === ignore) continue;
    const sel = Q[key];
    if (!sel || !sel.size) continue;
    const vals = FACET_FIELD[key](c).filter(Boolean);
    if (!vals.some((v) => sel.has(v))) return false;   // facet 內 OR、跨 facet AND
  }
  return true;
}

function textPass(c, terms) {
  if (!terms.length) return true;
  const h = haystack(c.id);
  return terms.every((t) => h.includes(t));            // 詞之間 AND
}

function terms(text) {
  return String(text || '').toLowerCase().split(/\s+/).map((t) => t.trim()).filter(Boolean);
}

export function matchIds(Q) {
  const ts = terms(Q.text);
  const out = new Set();
  for (const c of CARDS) if (facetPass(c, Q) && textPass(c, ts)) out.add(c.id);
  return out;
}

export function isFiltered(Q) {
  if (Q.text.trim()) return true;
  return Object.keys(FACET_FIELD).some((k) => Q[k] && Q[k].size);
}

// 命中片段：只在有文字查詢時計算
function snippetsFor(id, ts) {
  if (!ts.length) return [];
  const d = KB_DOCS[id];
  if (!d) return [];
  const out = [];
  for (const s of [{ key: 'lead', title: '摘要', md: d.lead }, ...d.sections]) {
    const low = s.md.toLowerCase();
    const at = low.indexOf(ts[0]);
    if (at < 0) continue;
    const from = Math.max(0, at - 60);
    const raw = s.md.slice(from, at + ts[0].length + 60).replace(/\s+/g, ' ').trim();
    out.push({ sectionKey: s.key, title: s.title, text: raw, term: s.md.slice(at, at + ts[0].length) });
    if (out.length >= 2) break;
  }
  return out;
}

export function search(Q) {
  const ts = terms(Q.text);
  const ids = matchIds(Q);
  let hits = CARDS.filter((c) => ids.has(c.id)).map((c) => ({ card: c, snippets: snippetsFor(c.id, ts) }));

  const sorters = {
    dim: (a, b) => (DIM_ORDER[a.card.type] - DIM_ORDER[b.card.type]) || a.card.id.localeCompare(b.card.id),
    updated: (a, b) => String(b.card.updated).localeCompare(String(a.card.updated)),
    degree: (a, b) => (b.card.outDeg + b.card.inDeg) - (a.card.outDeg + a.card.inDeg),
    name: (a, b) => a.card.h1.localeCompare(b.card.h1, 'zh-Hant'),
  };
  hits.sort(sorters[Q.sort] || sorters.dim);
  return { hits, total: hits.length, ids };
}

// 計算某 facet 的數量時忽略它自己的選取（標準 faceted 語意，避免選完全部歸零）
export function facetCounts(Q) {
  const ts = terms(Q.text);
  const out = {};
  for (const key of Object.keys(FACET_FIELD)) {
    const m = new Map();
    for (const c of CARDS) {
      if (!facetPass(c, Q, key) || !textPass(c, ts)) continue;
      for (const v of FACET_FIELD[key](c).filter(Boolean)) m.set(v, (m.get(v) || 0) + 1);
    }
    out[key] = m;
  }
  return out;
}

// ---------- 預存查詢 ----------
export const SAVED_QUERIES = [
  { key: 'safety', label: '安全否決卡', hint: '會否決候選的安全性發現',
    apply: (Q) => { ['toxicology', 'safety', 'phototoxicity'].forEach((t) => Q.tags.add(t)); } },
  { key: 'methodology', label: '方法論資產', hint: '可複用的做法，不綁特定疾病',
    apply: (Q) => Q.claim.add('methodological') },
  { key: 'debates', label: '爭論卡', hint: '兩種立場的正面交鋒',
    apply: (Q) => { Q.type.add('line'); Q.relation.add('debate'); } },
  { key: 'cross-domain', label: '跨域類比', hint: '從別的領域借來的結構',
    apply: (Q) => { Q.type.add('line'); Q.relation.add('analogy'); } },
  { key: 'roadmap', label: '研究計畫（押注）', hint: 'prescriptive 的體，不是客觀重建',
    apply: (Q) => Q.type.add('body') },
  { key: 'wip', label: '尚未穩定', hint: 'status 還在 wip / draft',
    apply: (Q) => { Q.status.add('wip'); Q.status.add('draft'); } },
];

// #/kb/q/<key> 同時吃預存查詢 id 與 facet:value 配對
const FACET_ALIAS = { tag: 'tags', tags: 'tags', type: 'type', status: 'status',
  relation: 'relation', claim: 'claim', domain: 'domain', asjc: 'asjc', cpc: 'cpc' };

export function applySavedKey(Q, key) {
  const saved = SAVED_QUERIES.find((s) => s.key === key);
  if (saved) { saved.apply(Q); Q.saved = key; return true; }
  const i = String(key).indexOf(':');
  if (i > 0) {
    const facet = FACET_ALIAS[key.slice(0, i)];
    const value = key.slice(i + 1);
    if (facet && Q[facet]) { Q[facet].add(value); return true; }
  }
  return false;
}

export function savedHref(key) {
  return `#/kb/q/${encodeURIComponent(key)}`;
}
