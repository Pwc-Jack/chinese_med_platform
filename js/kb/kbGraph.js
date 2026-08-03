// ============================================================
// 知識圖譜 — SVG 引擎（掛載、渲染、相機、拖曳、hover、選取）
//
// 掛載機制：app.js 的 render() 會把整個 #app 的 innerHTML 換掉，且沒有任何
// post-render 生命週期鉤子。沿用 js/components/docStage.js:136-162 的做法 ——
// module-level 函式掛在 app:rerender / hashchange / resize / subscribe 上，
// 全部走 requestAnimationFrame（render() 是同步的，故 rAF 保證在新 DOM 之後跑）。
//
// 關鍵技巧：重繪時「領養」既有的 SVG 子樹而非重建。舊 host <div> 被丟棄，但
// SVG 還被 module-level 的 instance 參照著，連同所有監聽器都活著 —— 一次
// appendChild 就把相機、選取、拖曳位移、模擬狀態全部帶回來。
// ============================================================
import { subscribe } from '../store.js';
import { esc } from '../dom.js';
import { createSim } from './kbForce.js';
import {
  CARDS, CARD, EDGES, MENTIONS, ADJ, egoIds,
  DIM_BY_TYPE, REL_LABEL, RELATION_TYPE_LABEL,
} from '../lib/kbQuery.js';
import { cardHref } from '../lib/kbLinks.js';

const NS = 'http://www.w3.org/2000/svg';

// ---------- module-level 狀態（跨重繪存活）----------
const instances = new Map();   // key -> instance
const uiState = new Map();     // key -> { sel, hover, layers:Set, band, labels, match:Set|null }
const camState = new Map();    // key -> { k, tx, ty }
const nudges = new Map();      // key -> Map(id -> {x,y})
let dragging = null;           // { inst, mode:'pan'|'node', id?, ox, oy }

const DEFAULT_LAYERS = ['module', 'member', 'endpoint', 'causal', 'depends', 'hierarchy', 'adjacent'];
const ALL_LAYERS = [...DEFAULT_LAYERS, 'related', 'mention'];

function stateOf(key) {
  if (!uiState.has(key)) {
    uiState.set(key, {
      sel: null, hover: null,
      layers: new Set(DEFAULT_LAYERS),
      band: true, labels: 'auto', match: null,
    });
  }
  return uiState.get(key);
}

// ---------- 節點外觀 ----------
const NODE_R = { body: 30, plane: 25, line: 15 };
function radiusOf(c) {
  if (c.type === 'point') {
    const deg = (c.outDeg || 0) + (c.inDeg || 0);
    return Math.max(9, Math.min(20, 8 + 2.2 * Math.sqrt(deg)));
  }
  return NODE_R[c.type] || 14;
}

// 短標籤：Point 取括號內中文、其餘取冒號後主體
export function shortLabel(c) {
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

// ---------- 建立圖資料 ----------
function scopeCards(scope, root, depth) {
  if (scope === 'ego' && root) {
    const ids = egoIds(root, depth);
    return CARDS.filter((c) => ids.has(c.id));
  }
  if (scope === 'plane' && root) {
    const plane = CARD.get(root);
    const keep = new Set([root, ...(plane?.memberPoints || []), ...(plane?.adjacentPlanes || [])]);
    // 加上碰到這些成員點的線
    for (const c of CARDS) {
      if (c.type === 'line' && c.endpoints.some((e) => keep.has(e))) keep.add(c.id);
    }
    return CARDS.filter((c) => keep.has(c.id));
  }
  return CARDS;
}

function buildModel(scope, root, depth) {
  const cards = scopeCards(scope, root, depth);
  const ids = new Set(cards.map((c) => c.id));
  const nodes = cards.map((c) => ({ id: c.id, type: c.type, r: radiusOf(c), card: c }));
  const typed = EDGES.filter((e) => ids.has(e.from) && ids.has(e.to));
  const ment = MENTIONS
    .filter((m) => ids.has(m.from) && ids.has(m.to) && m.count >= 2)
    .map((m) => ({ from: m.from, to: m.to, rel: 'mention', dir: '->', sym: true, fields: ['wikilink'], count: m.count }));
  // 提及邊只畫、不參與物理：它預設是隱藏的，讓看不見的彈簧拉扯佈局既難解釋，
  // 實測也會把四層的上下順序拉反（線被吸到點雲下方）。
  return { nodes, edges: [...typed, ...ment], physics: typed };
}

// ---------- SVG 建構 ----------
function el(tag, attrs = {}, cls) {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (cls) e.setAttribute('class', cls);
  return e;
}

function hexPoints(r) {
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    pts.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`);
  }
  return pts.join(' ');
}

function nodeShape(n) {
  const c = n.card;
  if (c.type === 'body') {
    const w = 128, h = 42;
    const g = el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10 }, 'kbg-shape');
    if (c.body_role === 'prescriptive') g.classList.add('is-prescriptive');
    return g;
  }
  if (c.type === 'plane') return el('polygon', { points: hexPoints(n.r) }, 'kbg-shape');
  if (c.type === 'line') {
    const r = n.r;
    return el('polygon', { points: `0,${-r} ${r},0 0,${r} ${-r},0` }, 'kbg-shape');
  }
  return el('circle', { r: n.r }, 'kbg-shape');
}

// 必須在 createSim 之後呼叫 —— createSim 會 map 出「新的」節點物件（帶 x/y），
// 這裡要綁到那些物件上，綁回 model.nodes 的話 paint() 會讀到 undefined 的座標。
function buildSvg(inst) {
  const { model } = inst;
  const simNodes = inst.sim.nodes;
  const svg = el('svg', { class: 'kbg__svg', 'data-lod': '2' });
  const defs = el('defs');
  for (const [id, cls] of [['kbg-arrow', 'solid'], ['kbg-arrow-open', 'open']]) {
    const mk = el('marker', {
      id, viewBox: '0 0 10 10', refX: '9', refY: '5',
      markerWidth: '6', markerHeight: '6', orient: 'auto-start-reverse',
    });
    mk.appendChild(el('path', { d: 'M 0 1 L 9 5 L 0 9 z' }, `kbg-mk kbg-mk--${cls}`));
    defs.appendChild(mk);
  }
  svg.appendChild(defs);

  const vp = el('g', {}, 'kbg-vp');
  const gEdges = el('g', {}, 'kbg-edges');
  const gNodes = el('g', {}, 'kbg-nodes');
  vp.appendChild(gEdges);
  vp.appendChild(gNodes);
  svg.appendChild(vp);

  // 同一對節點若有多條邊，用曲率錯開
  const pairSeen = new Map();
  inst.edgeEls = model.edges.map((e) => {
    const pk = [e.from, e.to].sort().join('|');
    const k = pairSeen.get(pk) || 0;
    pairSeen.set(pk, k + 1);
    const p = el('path', {}, `kbg-e kbg-e--${e.rel}`);
    if (!e.sym) p.classList.add('kbg-e--asym');
    if (['causal', 'depends', 'hierarchy'].includes(e.rel)) {
      p.setAttribute('marker-end', e.sym ? 'url(#kbg-arrow)' : 'url(#kbg-arrow-open)');
    }
    gEdges.appendChild(p);
    return { e, p, bow: k === 0 ? 0 : (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 16 };
  });

  inst.nodeEls = simNodes.map((n) => {
    const c = n.card;
    const g = el('g', { 'data-id': c.id }, `kbg-n kbg-n--${c.type}`);
    if (c.type === 'line' && c.relation_type) g.classList.add(`kbg-rel--${c.relation_type}`);
    if (c.status && c.status !== 'stable') g.classList.add('is-wip');
    g.appendChild(nodeShape(n));

    if (c.type === 'line') {
      const ch = (c.id.match(/^([A-Za-z]+)/) || [, '?'])[1];
      const t = el('text', { y: 4, 'text-anchor': 'middle' }, 'kbg-glyph');
      t.textContent = ch;
      g.appendChild(t);
    }

    const lbl = el('text', {
      y: c.type === 'body' ? 4 : n.r + 14,
      'text-anchor': 'middle',
    }, 'kbg-lbl');
    lbl.textContent = c.type === 'body' ? shortLabel(c) : shortLabel(c);
    g.appendChild(lbl);
    if (((c.outDeg || 0) + (c.inDeg || 0)) >= 8) g.classList.add('is-hub');

    gNodes.appendChild(g);
    return { n, g, lbl };
  });

  inst.svg = svg;
  inst.vp = vp;
  return svg;
}

// ---------- 繪製 ----------
function paint(inst) {
  for (const { n, g } of inst.nodeEls) {
    g.setAttribute('transform', `translate(${n.x.toFixed(1)},${n.y.toFixed(1)})`);
  }
  for (const { e, p, bow } of inst.edgeEls) {
    const a = inst.sim.byId.get(e.from);
    const b = inst.sim.byId.get(e.to);
    if (!a || !b) continue;
    let dx = b.x - a.x, dy = b.y - a.y;
    const d = Math.hypot(dx, dy) || 1;
    const ux = dx / d, uy = dy / d;
    // 端點縮到節點邊緣，箭頭才不會被節點蓋住
    const x1 = a.x + ux * (a.r + 2);
    const y1 = a.y + uy * (a.r + 2);
    const x2 = b.x - ux * (b.r + 4);
    const y2 = b.y - uy * (b.r + 4);
    if (bow) {
      const mx = (x1 + x2) / 2 - uy * bow;
      const my = (y1 + y2) / 2 + ux * bow;
      p.setAttribute('d', `M${x1.toFixed(1)},${y1.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`);
    } else {
      p.setAttribute('d', `M${x1.toFixed(1)},${y1.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)}`);
    }
  }
}

// ---------- 相機 ----------
function applyCam(inst) {
  const { k, tx, ty } = inst.cam;
  inst.vp.setAttribute('transform', `translate(${tx.toFixed(1)},${ty.toFixed(1)}) scale(${k.toFixed(3)})`);
  inst.svg.dataset.lod = k < 0.5 ? '0' : k < 0.85 ? '1' : '2';
}

function fit(inst, pad = 60) {
  const ns = inst.sim.nodes;
  if (!ns.length) return;
  const xs = ns.map((d) => d.x), ys = ns.map((d) => d.y);
  const minX = Math.min(...xs) - pad, maxX = Math.max(...xs) + pad;
  const minY = Math.min(...ys) - pad, maxY = Math.max(...ys) + pad;
  const rect = inst.stage.getBoundingClientRect();
  const w = rect.width || inst.w;
  const h = rect.height || inst.h;
  const k = Math.max(0.25, Math.min(2.4, Math.min(w / (maxX - minX), h / (maxY - minY))));
  inst.cam = {
    k,
    tx: w / 2 - ((minX + maxX) / 2) * k,
    ty: h / 2 - ((minY + maxY) / 2) * k,
  };
  camState.set(inst.key, { ...inst.cam });
  applyCam(inst);
}

function zoomAt(inst, factor, clientX, clientY) {
  const rect = inst.svg.getBoundingClientRect();
  const cx = clientX - rect.left;
  const cy = clientY - rect.top;
  const k0 = inst.cam.k;
  const k = Math.max(0.25, Math.min(3.5, k0 * factor));
  inst.cam.tx = cx - ((cx - inst.cam.tx) / k0) * k;
  inst.cam.ty = cy - ((cy - inst.cam.ty) / k0) * k;
  inst.cam.k = k;
  camState.set(inst.key, { ...inst.cam });
  applyCam(inst);
}

function toWorld(inst, clientX, clientY) {
  const rect = inst.svg.getBoundingClientRect();
  return {
    x: (clientX - rect.left - inst.cam.tx) / inst.cam.k,
    y: (clientY - rect.top - inst.cam.ty) / inst.cam.k,
  };
}

// ---------- 可見性 / 高亮（純 class 切換，不重繪整頁）----------
function applyVis(inst) {
  const st = stateOf(inst.key);
  inst.svg.dataset.layers = [...st.layers].join(' ');
  inst.svg.dataset.labels = st.labels;
  const m = st.match;
  for (const { n, g } of inst.nodeEls) {
    g.classList.toggle('is-match', !!m && m.has(n.id));
    g.classList.toggle('is-nomatch', !!m && !m.has(n.id));
  }
  for (const { e, p } of inst.edgeEls) {
    p.classList.toggle('is-nomatch', !!m && !(m.has(e.from) && m.has(e.to)));
  }
}

function applyHi(inst) {
  const st = stateOf(inst.key);
  const focus = st.hover || st.sel;
  if (!focus) {
    for (const { g } of inst.nodeEls) g.classList.remove('is-hot', 'is-dim', 'is-sel');
    for (const { p } of inst.edgeEls) p.classList.remove('is-hot', 'is-dim');
    return;
  }
  const near = ADJ.get(focus) || new Set();
  for (const { n, g } of inst.nodeEls) {
    const hot = n.id === focus || near.has(n.id);
    g.classList.toggle('is-hot', hot);
    g.classList.toggle('is-dim', !hot);
    g.classList.toggle('is-sel', n.id === st.sel);
  }
  for (const { e, p } of inst.edgeEls) {
    const hot = e.from === focus || e.to === focus;
    p.classList.toggle('is-hot', hot);
    p.classList.toggle('is-dim', !hot);
  }
}

// ---------- 選取詳情（直接寫進 rail，不觸發整頁重繪）----------
function relChips(id) {
  const rows = [];
  for (const e of EDGES) {
    if (e.from === id) rows.push({ other: e.to, rel: e.rel, dir: '→' });
    else if (e.to === id) rows.push({ other: e.from, rel: e.rel, dir: e.dir === '--' ? '↔' : '←' });
  }
  return rows.slice(0, 14).map((r) => {
    const c = CARD.get(r.other);
    if (!c) return '';
    return `<a class="kbg-ref" href="${cardHref(r.other)}" title="${esc(c.h1)}">
      <span class="kbg-ref__rel">${esc(REL_LABEL[r.rel] || r.rel)} ${r.dir}</span>
      <span class="kbg-ref__id">${esc(shortLabel(c))}</span></a>`;
  }).join('');
}

function renderDetail(inst) {
  const host = inst.host?.querySelector(`[data-kbg-detail]`);
  if (!host) return;
  const st = stateOf(inst.key);
  if (!st.sel) {
    host.innerHTML = `<div class="kbg-detail__empty">點一下任一節點看內容<br><span class="muted">拖曳可以拉扯整張圖</span></div>`;
    return;
  }
  const c = CARD.get(st.sel);
  if (!c) return;
  const dim = DIM_BY_TYPE[c.type];
  const meta = [];
  if (c.type === 'line' && c.relation_type) meta.push(RELATION_TYPE_LABEL[c.relation_type] || c.relation_type);
  if (c.type === 'body') meta.push(c.body_role === 'prescriptive' ? '個人押注' : '客觀重建');
  if (c.status) meta.push(c.status);
  host.innerHTML = `
    <div class="kbg-detail__head">
      <span class="kbg-dim kbg-dim--${c.type}">${dim.d} ${dim.zh}</span>
      ${meta.map((m) => `<span class="kbg-detail__meta">${esc(m)}</span>`).join('')}
    </div>
    <h4 class="kbg-detail__title">${esc(c.h1)}</h4>
    <p class="kbg-detail__desc">${esc(c.description)}</p>
    <div class="kbg-detail__tags">${c.tags.slice(0, 6).map((t) => `<span class="pill">${esc(t)}</span>`).join('')}</div>
    <div class="kbg-detail__rels">${relChips(c.id)}</div>
    <a class="btn btn--primary btn--sm w-100" href="${cardHref(c.id)}">開啟完整卡片 →</a>`;
}

function setSel(inst, id) {
  const st = stateOf(inst.key);
  st.sel = id;
  applyHi(inst);
  renderDetail(inst);
  const cnt = inst.host?.querySelector('[data-kbg-selname]');
  if (cnt) cnt.textContent = id ? shortLabel(CARD.get(id)) : '—';
}

// ---------- 模擬迴圈 ----------
function startLoop(inst) {
  if (inst.loop) return;
  const step = () => {
    inst.loop = 0;
    inst.sim.tick();
    paint(inst);
    if (inst.sim.running() || dragging?.inst === inst) inst.loop = requestAnimationFrame(step);
  };
  inst.loop = requestAnimationFrame(step);
}

// ---------- 建立 instance ----------
function build(host, sig) {
  const key = host.dataset.kbgKey;
  const scope = host.dataset.kbgScope || 'all';
  const root = host.dataset.kbgRoot || null;
  const depth = Number(host.dataset.kbgDepth || 1);
  const h = Number(host.dataset.kbgHeight || 560);
  const st = stateOf(key);

  const model = buildModel(scope, root, depth);
  const rect = host.getBoundingClientRect();
  const w = Math.max(320, rect.width || 900);

  const inst = { key, host, sig, model, w, h, state: st };
  const stage = document.createElement('div');
  stage.className = 'kbg__stage';
  stage.style.height = `${h}px`;
  inst.stage = stage;

  // 模擬要先建立 —— buildSvg 綁的是 sim 產生的節點物件（帶 x/y），不是 model.nodes。
  // bandGravity 只在關閉時覆寫；傳 undefined 會蓋掉預設值並讓每個座標變成 NaN。
  const simOpts = { width: w, height: h };
  if (!st.band) simOpts.bandGravity = 0;
  inst.sim = createSim(
    model.nodes,
    model.physics.map((e) => ({ source: e.from, target: e.to, rel: e.rel })),
    simOpts,
  );

  // 還原先前拖曳的位移
  const nud = nudges.get(key);
  if (nud) for (const d of inst.sim.nodes) { const p = nud.get(d.id); if (p) { d.x = p.x; d.y = p.y; } }

  buildSvg(inst);
  stage.appendChild(inst.svg);

  const tip = document.createElement('div');
  tip.className = 'kbg__tip';
  stage.appendChild(tip);
  inst.tip = tip;

  inst.cam = camState.get(key) || { k: 1, tx: 0, ty: 0 };
  wire(inst);

  // 先跑一段讓入場動畫從已鋪開的狀態開始，而不是全部疊在圓周上
  paint(inst);
  applyCam(inst);
  applyVis(inst);
  applyHi(inst);
  renderDetail(inst);
  startLoop(inst);

  // 收斂後自動 fit（只在沒有既存相機時）
  if (!camState.has(key)) {
    inst.fitTimer = setTimeout(() => { if (inst.host?.isConnected) fit(inst); }, 900);
  }

  inst.dispose = () => {
    if (inst.loop) cancelAnimationFrame(inst.loop);
    if (inst.fitTimer) clearTimeout(inst.fitTimer);
    inst.loop = 0;
  };
  return inst;
}

// ---------- 互動 ----------
function wire(inst) {
  const svg = inst.svg;

  svg.addEventListener('mousedown', (ev) => {
    const g = ev.target.closest('.kbg-n');
    if (g) {
      const id = g.dataset.id;
      const p = toWorld(inst, ev.clientX, ev.clientY);
      const d = inst.sim.byId.get(id);
      dragging = { inst, mode: 'node', id, ox: p.x - d.x, oy: p.y - d.y, moved: false };
      inst.sim.pin(id, d.x, d.y);
      inst.sim.reheat(0.35);         // ← 「拉扯」：鄰居被彈簧帶著跟過來
      startLoop(inst);
    } else {
      dragging = { inst, mode: 'pan', ox: ev.clientX - inst.cam.tx, oy: ev.clientY - inst.cam.ty };
      svg.classList.add('is-panning');
    }
    ev.preventDefault();
  });

  svg.addEventListener('wheel', (ev) => {
    ev.preventDefault();
    zoomAt(inst, ev.deltaY < 0 ? 1.12 : 1 / 1.12, ev.clientX, ev.clientY);
  }, { passive: false });

  svg.addEventListener('mouseover', (ev) => {
    const g = ev.target.closest('.kbg-n');
    if (!g) return;
    const st = stateOf(inst.key);
    st.hover = g.dataset.id;
    applyHi(inst);
    showTip(inst, g.dataset.id, ev.clientX, ev.clientY);
  });

  svg.addEventListener('mousemove', (ev) => {
    if (inst.tip.classList.contains('is-on')) positionTip(inst, ev.clientX, ev.clientY);
  });

  svg.addEventListener('mouseout', (ev) => {
    if (ev.relatedTarget && ev.relatedTarget.closest && ev.relatedTarget.closest('.kbg-n')) return;
    const st = stateOf(inst.key);
    st.hover = null;
    applyHi(inst);
    inst.tip.classList.remove('is-on');
  });

  svg.addEventListener('click', (ev) => {
    const g = ev.target.closest('.kbg-n');
    if (!g) { setSel(inst, null); return; }
    setSel(inst, g.dataset.id);
  });

  svg.addEventListener('dblclick', (ev) => {
    const g = ev.target.closest('.kbg-n');
    if (g) location.hash = cardHref(g.dataset.id);
  });
}

function showTip(inst, id, cx, cy) {
  const c = CARD.get(id);
  if (!c) return;
  const dim = DIM_BY_TYPE[c.type];
  inst.tip.innerHTML = `<b>${esc(c.h1)}</b>
    <span class="kbg__tip-meta">${dim.d} ${dim.zh} · 出 ${c.outDeg} / 入 ${c.inDeg}</span>
    <span class="kbg__tip-desc">${esc(c.description)}</span>`;
  inst.tip.classList.add('is-on');
  positionTip(inst, cx, cy);
}

function positionTip(inst, cx, cy) {
  const rect = inst.stage.getBoundingClientRect();
  let x = cx - rect.left + 16;
  let y = cy - rect.top + 16;
  const tw = inst.tip.offsetWidth || 260;
  const th = inst.tip.offsetHeight || 90;
  if (x + tw > rect.width - 8) x = cx - rect.left - tw - 16;
  if (y + th > rect.height - 8) y = cy - rect.top - th - 16;
  inst.tip.style.transform = `translate(${Math.max(4, x)}px,${Math.max(4, y)}px)`;
}

// window 上的 mousemove / mouseup 只在 module scope 註冊一次 ——
// 每個 instance 各自註冊的話，在這個動輒重繪數百次的 app 裡會累積成洩漏。
if (typeof window !== 'undefined') {
  window.addEventListener('mousemove', (ev) => {
    if (!dragging) return;
    const inst = dragging.inst;
    if (!inst.host?.isConnected) { dragging = null; return; }
    dragging.moved = true;
    if (dragging.mode === 'pan') {
      inst.cam.tx = ev.clientX - dragging.ox;
      inst.cam.ty = ev.clientY - dragging.oy;
      camState.set(inst.key, { ...inst.cam });
      applyCam(inst);
    } else {
      const p = toWorld(inst, ev.clientX, ev.clientY);
      inst.sim.pin(dragging.id, p.x - dragging.ox, p.y - dragging.oy);
      inst.sim.reheat(0.28);
    }
  });

  window.addEventListener('mouseup', () => {
    if (!dragging) return;
    const inst = dragging.inst;
    if (dragging.mode === 'node') {
      inst.sim.unpin(dragging.id);
      inst.sim.reheat(0.2);
      // 記住位移，重繪後不會跳回去
      let nud = nudges.get(inst.key);
      if (!nud) { nud = new Map(); nudges.set(inst.key, nud); }
      for (const d of inst.sim.nodes) nud.set(d.id, { x: d.x, y: d.y });
    }
    inst.svg?.classList.remove('is-panning');
    dragging = null;
  });
}

// ---------- 掛載掃描 ----------
function sigOf(ds) {
  // 絕不可包含查詢 / 篩選狀態 —— 搜尋每打一個字就重繪一次，
  // 若 sig 變動就會整張圖重建。篩選一律走 applyVis()。
  return [ds.kbgScope || 'all', ds.kbgRoot || '', ds.kbgDepth || '1', ds.kbgHeight || '560'].join('|');
}

let raf = 0;
export function scheduleMount() {
  if (raf) return;
  raf = requestAnimationFrame(() => { raf = 0; scan(); });
}

function scan() {
  const live = new Set();
  document.querySelectorAll('[data-kbg]').forEach((host) => {
    const key = host.dataset.kbgKey;
    live.add(key);
    const sig = sigOf(host.dataset);
    const inst = instances.get(key);
    if (inst && inst.sig === sig) {
      if (inst.stage.parentNode !== host) {
        // 領養：O(1)，不重建、不重跑入場動畫、不 reheat
        const rail = host.querySelector('[data-kbg-rail]');
        host.insertBefore(inst.stage, rail || null);
        host.querySelector('.kbg__boot')?.remove();
        inst.host = host;
        applyCam(inst);
        applyVis(inst);
        applyHi(inst);
        renderDetail(inst);
      }
      return;
    }
    if (inst) inst.dispose();
    const built = build(host, sig);
    instances.set(key, built);
    const rail = host.querySelector('[data-kbg-rail]');
    host.insertBefore(built.stage, rail || null);
    host.querySelector('.kbg__boot')?.remove();
  });
  // 已離開畫面的 instance 停掉迴圈（狀態保留，回來時可領養）
  for (const [key, inst] of instances) {
    if (!live.has(key) && inst.loop) { cancelAnimationFrame(inst.loop); inst.loop = 0; }
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('resize', scheduleMount);
  window.addEventListener('app:rerender', scheduleMount);
  window.addEventListener('hashchange', scheduleMount);
  subscribe(scheduleMount);
  scheduleMount();
}

// ---------- 對外控制（由 kbGraphView 的 kbg-* 動作呼叫）----------
export function graphAction(key, action, ds, ev) {
  const inst = instances.get(key);
  const st = stateOf(key);
  switch (action) {
    case 'zoom-in': if (inst) zoomAt(inst, 1.25, ...center(inst)); break;
    case 'zoom-out': if (inst) zoomAt(inst, 0.8, ...center(inst)); break;
    case 'fit': if (inst) fit(inst); break;
    case 'reset':
      nudges.delete(key);
      camState.delete(key);
      if (inst) { inst.sim.reset(); startLoop(inst); setTimeout(() => inst.host?.isConnected && fit(inst), 900); }
      break;
    case 'band':
      st.band = !st.band;
      if (inst) { inst.sim.setBandGravity(st.band); startLoop(inst); }
      ev?.currentTarget?.classList.toggle('on', st.band);
      break;
    case 'layer': {
      const rel = ds.rel;
      if (st.layers.has(rel)) st.layers.delete(rel); else st.layers.add(rel);
      if (inst) applyVis(inst);
      ev?.currentTarget?.classList.toggle('on', st.layers.has(rel));
      break;
    }
    case 'labels':
      st.labels = st.labels === 'auto' ? 'all' : st.labels === 'all' ? 'off' : 'auto';
      if (inst) applyVis(inst);
      if (ev?.currentTarget) ev.currentTarget.textContent = `標籤：${{ auto: '自動', all: '全開', off: '關' }[st.labels]}`;
      break;
    case 'select': if (inst) setSel(inst, ds.id || null); break;
    default: break;
  }
}

function center(inst) {
  const r = inst.svg.getBoundingClientRect();
  return [r.left + r.width / 2, r.top + r.height / 2];
}

// 搜尋 / facet 連動：淡化不符合者，但絕不移除節點
// （移除會改變節點集合、觸發重新佈局，把使用者記住的圖打散）
export function setMatch(key, ids) {
  stateOf(key).match = ids;
  const inst = instances.get(key);
  if (inst) applyVis(inst);
}

export { ALL_LAYERS, DEFAULT_LAYERS };
