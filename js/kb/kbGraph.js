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
import { buildAtlas } from './kbAtlas.js';
import { createSim, GROUP_MODE, RELATIONAL_MODE } from './kbForce.js';
import { GROUPS, visibleGroups, cohesionGroups, isExpandable } from './kbGroups.js';
import { regionPath, ribbonPath, boundsOf } from './kbHull.js';
import {
  PLANE_COLOR, PLANES_OF, BODIES_OF, LINES_OF_PLANE, relationalModel,
} from './kbRelational.js';
import {
  CARDS, CARD, EDGES, MENTIONS, ADJ, egoIds, shortLabel,
  DIM_BY_TYPE, REL_LABEL, RELATION_TYPE_LABEL,
} from '../lib/kbQuery.js';
import { cardHref } from '../lib/kbLinks.js';

const NS = 'http://www.w3.org/2000/svg';

// ---------- module-level 狀態（跨重繪存活）----------
const instances = new Map();   // key -> instance
const uiState = new Map();     // key -> { sel, hover, layers:Set, band, labels, match:Set|null }
const camState = new Map();    // key -> { k, tx, ty }
const nudges = new Map();      // key -> Map(id -> {x,y})
const modeState = new Map();   // key -> 'overview' | 'group' | 'relational' | 'atlas'
const expanded = new Map();    // key -> Set(groupId)
const focusState = new Map();  // key -> groupId | null
let dragging = null;           // { inst, mode:'pan'|'node', id?, ox, oy }

// 模式會改變節點集合，所以必須進 sigOf() 才會觸發重建。但它存在這裡而不是
// host 的 data 屬性上 —— 切換模式不能走 rerender()（違反「控制項不重繪整頁」
// 的紀律），改狀態後呼叫 schedule()，scan() 就會發現 sig 變了而重建。
export const MODES = ['overview', 'group', 'relational', 'atlas'];

// 側欄頁籤只列這幾個。總覽與關係兩個 renderer 仍然完整存在 —— 卡片頁那張沒有側欄的
// ego 圖就是用總覽渲染的 —— 只是不再開放給使用者切換。要放回來就把名字加回這個陣列。
export const RAIL_MODES = ['group', 'atlas'];

export function modeOf(key) {
  return modeState.get(key) || 'overview';
}

// 有側欄時的模式。預設值與舊狀態都可能停在已隱藏的模式上，那樣側欄會是一片空白，
// 而且沒有任何按鈕能切回來 —— 所以在輸出 host 之前就地校正並寫回狀態。
export function railModeOf(key) {
  const m = modeOf(key);
  if (RAIL_MODES.includes(m)) return m;
  modeState.set(key, RAIL_MODES[0]);
  return RAIL_MODES[0];
}

// 圖冊需要側欄（排法 / 篩選 / 詳情全在那）與足夠的高度（上下兩條帶加欄頭就要 238px）。
// 卡片頁的 ego 圖是 rail:false + 260px，兩個條件都不成立。modeState 是以 key 分隔的
// module Map，卡片用的是 'card'、兩個知識庫頁用 'global'，正常情況下不會互相污染 ——
// 但陳舊狀態不該讓一個承載不了的 host 卡在圖冊模式，所以這裡實際去問 DOM。
export function atlasAllowed(key) {
  const host = document.querySelector(`[data-kbg][data-kbg-key="${key}"]`);
  if (!host) return true;                       // host 還沒出現，交給輸出端把關
  if (!host.querySelector('[data-kbg-rail]')) return false;
  return host.dataset.kbgFill === '1' || Number(host.dataset.kbgHeight || 0) >= 560;
}

export function expandedOf(key) {
  if (!expanded.has(key)) expanded.set(key, new Set());
  return expanded.get(key);
}

export function focusOf(key) {
  return focusState.get(key) || null;
}

function POINTS_OF_BODY(id) {
  return GROUPS.get(id)?.points || [];
}

const DEFAULT_LAYERS = ['module', 'member', 'endpoint', 'causal', 'depends', 'hierarchy', 'adjacent'];
const ALL_LAYERS = [...DEFAULT_LAYERS, 'related', 'mention'];

function stateOf(key) {
  if (!uiState.has(key)) {
    uiState.set(key, {
      sel: null, hover: null,
      layers: new Set(DEFAULT_LAYERS),
      band: true, labels: 'auto', match: null,
      // 右下角詳情面板顯示的卡片。刻意跟 sel 分開 —— sel 專指「圖上被選取的節點」，
      // applyHi 用它算 1-hop 高亮；但群組 / 關係模式點的是側欄裡的線面體，
      // 那些在圖上根本沒有對應節點，混用會讓兩套淡化邏輯打架。
      detail: null,
      // 關係圖模式專用
      cluster: true,      // 依面聚攏
      body: null,         // 視角（null = 全部）
      pick: null,         // 圖例點選的面或線 { kind:'plane'|'line', id }
    });
  }
  return uiState.get(key);
}

// ---------- 節點外觀 ----------
const NODE_R = { body: 30, plane: 25, line: 15 };
function radiusOf(c, mode) {
  if (c.type === 'point') {
    const deg = (c.outDeg || 0) + (c.inDeg || 0);
    let r = Math.max(9, Math.min(20, 8 + 2.2 * Math.sqrt(deg)));
    // 關係圖模式把多重歸屬的點切成扇形。半徑 9px 切三段每段只有 120°×9px，
    // 會糊成一團，所以依段數給下限 —— 讀得出來比尺寸忠實重要。
    if (mode === 'relational') {
      const k = (PLANES_OF.get(c.id) || []).length;
      if (k >= 3) r = Math.max(r, 16);
      else if (k === 2) r = Math.max(r, 13);
    }
    return r;
  }
  return NODE_R[c.type] || 14;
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

function buildModel(scope, root, depth, mode) {
  // 群組模式：只有「點」是節點，線 / 面 / 體 改由外框表達，所以
  // member / endpoint / module 這些「容器 → 成員」的邊不再畫成線。
  // 剩下的是點與點之間真正的知識關係：causal 14 / depends 8 / hierarchy 1。
  const onlyPoints = mode === 'group' || mode === 'relational';
  const cards = onlyPoints
    ? CARDS.filter((c) => c.type === 'point')
    : scopeCards(scope, root, depth);
  const ids = new Set(cards.map((c) => c.id));
  const nodes = cards.map((c) => ({ id: c.id, type: c.type, r: radiusOf(c, mode), card: c, mode }));
  const typed = EDGES.filter((e) => ids.has(e.from) && ids.has(e.to));
  const ment = MENTIONS
    .filter((m) => ids.has(m.from) && ids.has(m.to) && m.count >= 2)
    .map((m) => ({ from: m.from, to: m.to, rel: 'mention', dir: '->', sym: true, fields: ['wikilink'], count: m.count }));

  if (mode === 'relational') {
    // 線在這個模式裡是邊不是節點，所以它跟知識邊一起進物理 ——
    // 兩者都是真的點對點關係，拉扯起來語意站得住。
    const rm = relationalModel(typed);
    return { nodes, edges: [...rm.all, ...ment], physics: rm.all, groups: rm.groups };
  }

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

// 扇形分割：一個點同屬 k 個面時切成 k 段，各段染上該面的顏色。
// P13 的三色分割就是「它橫跨 F02/F03/F05」，不需要任何說明文字。
// k=1 退回整圓（絕大多數點都是這樣），只有多重歸屬才付出扇形的複雜度。
function pieWedges(r, planeIds) {
  const k = planeIds.length;
  if (k <= 1) {
    const c = el('circle', { r }, 'kbg-shape');
    if (k === 1) c.classList.add(`kbg-f${PLANE_COLOR.get(planeIds[0])}`);
    return [c];
  }
  const out = [];
  for (let i = 0; i < k; i++) {
    // 從正上方開始順時針切，順序固定（PLANES_OF 已依色票排序），
    // 重繪時同一個點的分割不會轉來轉去
    const a0 = (i / k) * Math.PI * 2 - Math.PI / 2;
    const a1 = ((i + 1) / k) * Math.PI * 2 - Math.PI / 2;
    const x0 = (Math.cos(a0) * r).toFixed(1);
    const y0 = (Math.sin(a0) * r).toFixed(1);
    const x1 = (Math.cos(a1) * r).toFixed(1);
    const y1 = (Math.sin(a1) * r).toFixed(1);
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const p = el('path', { d: `M0,0 L${x0},${y0} A${r},${r} 0 ${large},1 ${x1},${y1} Z` },
      `kbg-shape kbg-wedge kbg-f${PLANE_COLOR.get(planeIds[i])}`);
    out.push(p);
  }
  return out;
}

// 一律回傳陣列 —— 關係圖模式的扇形分割會有多個元素
function nodeShape(n) {
  const c = n.card;
  if (n.mode === 'relational' && c.type === 'point') {
    return pieWedges(n.r, PLANES_OF.get(c.id) || []);
  }
  if (c.type === 'body') {
    const w = 128, h = 42;
    const g = el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10 }, 'kbg-shape');
    if (c.body_role === 'prescriptive') g.classList.add('is-prescriptive');
    return [g];
  }
  if (c.type === 'plane') return [el('polygon', { points: hexPoints(n.r) }, 'kbg-shape')];
  if (c.type === 'line') {
    const r = n.r;
    return [el('polygon', { points: `0,${-r} ${r},0 0,${r} ${-r},0` }, 'kbg-shape')];
  }
  return [el('circle', { r: n.r }, 'kbg-shape')];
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
  // 外框在最底層 —— SVG 沒有 z-index，先 append 的就在下面。
  const gHulls = el('g', {}, 'kbg-hulls');
  const gEdges = el('g', {}, 'kbg-edges');
  const gNodes = el('g', {}, 'kbg-nodes');
  vp.appendChild(gHulls);
  vp.appendChild(gEdges);
  vp.appendChild(gNodes);
  svg.appendChild(vp);
  inst.gHulls = gHulls;
  inst.hullEls = [];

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
    if (e.rel === 'lineedge') {
      // 線邊：型別靠圖案與箭頭區分，顏色只多用「對立」一個紅色，
      // 五個色相整個讓給面，兩套編碼才不會打架
      p.classList.add(`kbg-le--${e.kind}`);
      p.setAttribute('data-line', e.lineId);
      if (e.kind === 'evolution') p.setAttribute('marker-end', 'url(#kbg-arrow)');
      if (e.kind === 'debate') {
        p.setAttribute('marker-end', 'url(#kbg-arrow)');
        p.setAttribute('marker-start', 'url(#kbg-arrow)');
      }
    }
    gEdges.appendChild(p);
    return { e, p, bow: k === 0 ? 0 : (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 16 };
  });

  // 演化線的序號 —— 箭頭已經給了方向，序號是為了讓「這是一條時間軸」
  // 一眼成立（E01 是三週的方法論演化）。只有 4 個，每 tick 更新成本可忽略。
  const gSeq = el('g', {}, 'kbg-seqs');
  vp.appendChild(gSeq);
  inst.seqEls = inst.edgeEls
    .filter(({ e }) => e.rel === 'lineedge' && e.kind === 'evolution')
    .map(({ e, bow }) => {
      const t = el('text', { 'text-anchor': 'middle', dy: '0.32em' }, 'kbg-seq');
      t.textContent = String(e.seq);
      gSeq.appendChild(t);
      return { e, t, bow };
    });

  inst.nodeEls = simNodes.map((n) => {
    const c = n.card;
    const g = el('g', { 'data-id': c.id }, `kbg-n kbg-n--${c.type}`);
    if (c.type === 'line' && c.relation_type) g.classList.add(`kbg-rel--${c.relation_type}`);
    if (c.status && c.status !== 'stable') g.classList.add('is-wip');
    for (const s of nodeShape(n)) g.appendChild(s);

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

// ---------- 群組外框 ----------
// 依展開狀態同步外框元素，並把凝聚力換到「最深的可見群組」。
// 只在模式 / 展開狀態改變時呼叫，不是每 tick。
function syncHulls(inst) {
  if (inst.mode !== 'group') return;
  const exp = expandedOf(inst.key);
  const groups = visibleGroups(exp);
  const want = new Map(groups.map((g) => [g.id, g]));

  // 移除已不可見的
  inst.hullEls = inst.hullEls.filter((h) => {
    if (want.has(h.id)) return true;
    h.el.remove();
    return false;
  });
  const have = new Set(inst.hullEls.map((h) => h.id));

  // 依 visibleGroups 的順序（外層在前）新增缺的，順序就是繪製層次
  for (const g of groups) {
    if (have.has(g.id)) continue;
    const isLine = g.type === 'line';
    const el2 = el('path', { 'data-gid': g.id },
      `kbg-hull kbg-hull--${g.type}${isLine ? ' kbg-hull--ribbon' : ''}`);
    inst.gHulls.appendChild(el2);
    inst.hullEls.push({ id: g.id, el: el2, g, isLine });
  }
  // 重排 DOM 順序，讓體在最底、線在最上
  inst.hullEls.sort((a, b) => a.g.level - b.g.level);
  for (const h of inst.hullEls) inst.gHulls.appendChild(h.el);

  for (const h of inst.hullEls) {
    h.el.classList.toggle('is-open', exp.has(h.id));
    h.nodes = h.g.points.map((id) => inst.sim.byId.get(id)).filter(Boolean);
  }

  inst.sim.setGroups(cohesionGroups(exp));
  startLoop(inst);
}

function paintHulls(inst) {
  for (const h of inst.hullEls) {
    if (!h.nodes || !h.nodes.length) continue;
    // 線畫成穿過端點的緞帶（endpoints 的順序即時間軸），體 / 面畫成區域凸包。
    // 線若也畫凸包，E01 那條橫跨全部五個面的演化線會變成蓋住整張圖的大團塊。
    const d = h.isLine ? ribbonPath(h.nodes) : regionPath(h.nodes, h.g.level === 0 ? 34 : 22);
    if (d) h.el.setAttribute('d', d);
  }
}

// ---------- 繪製 ----------
function paint(inst) {
  for (const { n, g } of inst.nodeEls) {
    g.setAttribute('transform', `translate(${n.x.toFixed(1)},${n.y.toFixed(1)})`);
  }
  if (inst.mode === 'group') paintHulls(inst);
  for (const { e, t, bow } of inst.seqEls || []) {
    const a = inst.sim.byId.get(e.from);
    const b = inst.sim.byId.get(e.to);
    if (!a || !b) continue;
    const dx = b.x - a.x, dy = b.y - a.y;
    const d = Math.hypot(dx, dy) || 1;
    // 跟著邊的曲率偏移，序號才會落在線上而不是飄在旁邊
    t.setAttribute('x', ((a.x + b.x) / 2 - (dy / d) * bow * 0.5).toFixed(1));
    t.setAttribute('y', ((a.y + b.y) / 2 + (dx / d) * bow * 0.5).toFixed(1));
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
  // LOD 的門檻要低於「預設視角」的縮放係數。fit() 收斂後的 k 依舞台長寬比落在
  // 0.79–1.05，關掉維度重力時是 0.64；門檻設在 0.55 表示預設視角一律顯示全部標籤，
  // 只有使用者主動縮小（相機下限 0.25）才會逐級簡化。
  inst.svg.dataset.lod = k < 0.36 ? '0' : k < 0.55 ? '1' : '2';
}

// 把相機對到一個世界座標矩形。聚焦某個容器時就是餵它那一群的外接矩形。
function fitBounds(inst, b) {
  if (!b || !(b.maxX > b.minX) || !(b.maxY > b.minY)) return;
  const rect = inst.stage.getBoundingClientRect();
  const w = rect.width || inst.w;
  const h = rect.height || inst.h;
  const k = Math.max(0.25, Math.min(2.4, Math.min(w / (b.maxX - b.minX), h / (b.maxY - b.minY))));
  inst.cam = {
    k,
    tx: w / 2 - ((b.minX + b.maxX) / 2) * k,
    ty: h / 2 - ((b.minY + b.maxY) / 2) * k,
  };
  camState.set(inst.key, { ...inst.cam });
  applyCam(inst);
}

function fit(inst, pad = 60) {
  const ns = inst.sim.nodes;
  if (!ns.length) return;
  const xs = ns.map((d) => d.x), ys = ns.map((d) => d.y);
  fitBounds(inst, {
    minX: Math.min(...xs) - pad, maxX: Math.max(...xs) + pad,
    minY: Math.min(...ys) - pad, maxY: Math.max(...ys) + pad,
  });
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
  // 聚焦某個容器＝「點開後裡面顯示點與連結」：屬於它的點與內部連結留亮，
  // 其餘淡化。跟搜尋命中一樣走 class，不改節點集合、不重新佈局。
  const fid = inst.mode === 'group' ? focusOf(inst.key) : null;
  let fset = fid ? new Set(GROUPS.get(fid)?.points || []) : null;
  // 關係圖模式的「在焦點內」是體視角與圖例點選的交集。
  // 圖例點選某個面時，除了成員點，它宣告的線邊也要一起亮 ——
  // 面⊃線 是這個編碼方式唯一表達不出來的層級，靠這個互動補回來。
  let pickLines = null;
  if (inst.mode === 'relational') {
    const sets = [];
    if (st.body) sets.push(new Set(POINTS_OF_BODY(st.body)));
    if (st.pick?.kind === 'plane') {
      sets.push(new Set(GROUPS.get(st.pick.id)?.points || []));
      pickLines = new Set(LINES_OF_PLANE.get(st.pick.id) || []);
    }
    if (st.pick?.kind === 'line') {
      sets.push(new Set(GROUPS.get(st.pick.id)?.points || []));
      pickLines = new Set([st.pick.id]);
    }
    if (sets.length) {
      fset = sets.reduce((acc, s) => new Set([...acc].filter((x) => s.has(x))));
    }
  }
  inst.svg.classList.toggle('is-focusing', !!fset);

  for (const { n, g } of inst.nodeEls) {
    g.classList.toggle('is-match', !!m && m.has(n.id));
    g.classList.toggle('is-nomatch', !!m && !m.has(n.id));
    g.classList.toggle('is-outside', !!fset && !fset.has(n.id));
  }
  for (const { e, p } of inst.edgeEls) {
    p.classList.toggle('is-nomatch', !!m && !(m.has(e.from) && m.has(e.to)));
    // 被點選的面所宣告的線邊，即使端點跨出該面也留亮 —— 那正是「這條線屬於這個面」
    const kept = pickLines && e.rel === 'lineedge' && pickLines.has(e.lineId);
    p.classList.toggle('is-outside', !!fset && !kept && !(fset.has(e.from) && fset.has(e.to)));
    p.classList.toggle('is-picked', !!kept);
  }
  for (const { e, t } of inst.seqEls || []) {
    t.classList.toggle('is-outside', !!fset && !(fset.has(e.from) && fset.has(e.to))
      && !(pickLines && pickLines.has(e.lineId)));
  }
  for (const h of inst.hullEls || []) {
    h.el.classList.toggle('is-focus', h.id === fid);
    h.el.classList.toggle('is-outside', !!fid && h.id !== fid);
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
  if (!st.detail) {
    const hint = inst.mode === 'atlas'
      ? '點一下磚、欄頭，或帶上的線'
      : inst.mode === 'overview'
        ? '點一下任一節點看內容'
        : '點一下節點，或側欄裡的線 / 面 / 體';
    const tip = inst.mode === 'atlas' ? '拖曳可以拉扯鄰近的磚' : '拖曳可以拉扯整張圖';
    host.innerHTML = `<div class="kbg-detail__empty">${hint}<br><span class="muted">${tip}</span></div>`;
    return;
  }
  const c = CARD.get(st.detail);
  if (!c) return;
  const dim = DIM_BY_TYPE[c.type];
  const meta = [];
  if (c.type === 'line' && c.relation_type) meta.push(RELATION_TYPE_LABEL[c.relation_type] || c.relation_type);
  if (c.type === 'body') meta.push(c.body_role === 'prescriptive' ? '個人押注' : '客觀重建');
  if (c.status) meta.push(c.status);

  // 線面體多給一行「它裝了什麼」—— 那正是這三層跟點的差別所在
  const grp = GROUPS.get(c.id);
  const holds = grp ? [
    grp.type === 'body' ? `${grp.childIds.length} 個面` : '',
    grp.type === 'plane' ? `${grp.childIds.length} 條線` : '',
    `${grp.points.length} 個點`,
  ].filter(Boolean).join(' · ') : '';

  host.innerHTML = `
    <div class="kbg-detail__head">
      <span class="kbg-dim kbg-dim--${c.type}">${dim.d} ${dim.zh}</span>
      ${meta.map((m) => `<span class="kbg-detail__meta">${esc(m)}</span>`).join('')}
    </div>
    <h4 class="kbg-detail__title">${esc(c.h1)}</h4>
    ${holds ? `<div class="kbg-detail__holds">內含 ${esc(holds)}</div>` : ''}
    <p class="kbg-detail__desc">${esc(c.description)}</p>
    <div class="kbg-detail__tags">${c.tags.slice(0, 6).map((t) => `<span class="pill">${esc(t)}</span>`).join('')}</div>
    <div class="kbg-detail__rels">${relChips(c.id)}</div>
    <a class="btn btn--primary btn--sm w-100" href="${cardHref(c.id)}">開啟完整卡片 →</a>`;
}

function setSel(inst, id) {
  const st = stateOf(inst.key);
  st.sel = id;
  st.detail = id;   // 點節點 → 詳情面板跟著換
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
  // 圖冊是另一個 renderer：沒有力學、沒有相機、沒有 SVG 舞台，跟底下這一整段
  // 完全無關。分流放在這裡而不是 scan() —— scan() 扛的是領養不變式，
  // 它必須對 renderer 無知，只認 buildX() 回傳的那個介面。
  // stateOf / renderDetail 是用注入的，不讓 kbAtlas 反向 import 回來 ——
  // 匯入方向保持單向，四個模式才共用得了同一個詳情面板而不繞成循環。
  if (modeOf(key) === 'atlas') return buildAtlas(host, sig, { stateOf, renderDetail });
  const scope = host.dataset.kbgScope || 'all';
  const root = host.dataset.kbgRoot || null;
  const depth = Number(host.dataset.kbgDepth || 1);
  const st = stateOf(key);
  // 滿版模式的高度由版面決定，不是寫死的參數 —— 量 host 自己（它已經在 DOM 裡，
  // 且在 flex 版面下高度已經確定），舞台的高度交給 CSS，不設行內樣式。
  const fill = host.dataset.kbgFill === '1';
  const hostRect = host.getBoundingClientRect();
  const h = fill
    ? Math.max(320, Math.round(hostRect.height) || 560)
    : Number(host.dataset.kbgHeight || 560);
  const mode = modeOf(key);

  const model = buildModel(scope, root, depth, mode);
  const w = Math.max(320, hostRect.width || 900);

  const inst = { key, host, sig, model, w, h, state: st, mode, fill };
  const stage = document.createElement('div');
  stage.className = 'kbg__stage';
  if (!fill) stage.style.height = `${h}px`;
  inst.stage = stage;

  // 模擬要先建立 —— buildSvg 綁的是 sim 產生的節點物件（帶 x/y），不是 model.nodes。
  // bandGravity 只在關閉時覆寫；傳 undefined 會蓋掉預設值並讓每個座標變成 NaN。
  const simOpts = { width: w, height: h };
  if (!st.band) simOpts.bandGravity = 0;
  if (mode === 'group') {
    Object.assign(simOpts, GROUP_MODE);
    simOpts.groups = cohesionGroups(expandedOf(key));
  }
  if (mode === 'relational') {
    Object.assign(simOpts, RELATIONAL_MODE);
    // 依面聚攏：節點染了色卻散在各處的話，面還是看不出來。
    // 關掉就是純自由浮動，顏色仍在但星座散開。
    if (st.cluster !== false) simOpts.groups = model.groups;
  }
  inst.sim = createSim(
    model.nodes,
    model.physics.map((e) => ({ source: e.from, target: e.to, rel: e.rel })),
    simOpts,
  );

  // 還原先前拖曳的位移
  const nud = nudges.get(key);
  if (nud) for (const d of inst.sim.nodes) { const p = nud.get(d.id); if (p) { d.x = p.x; d.y = p.y; } }

  buildSvg(inst);
  if (mode === 'group') syncHulls(inst);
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

  // 兩個 renderer 共通的介面。scan() 與 setMatch() 只透過這幾個鉤子跟 instance
  // 說話，於是加第二種畫法不必在四處 apply* 裡各埋一個「不是我就 return」。
  inst.adopt = () => { applyCam(inst); applyVis(inst); applyHi(inst); renderDetail(inst); };
  inst.setMatch = () => applyVis(inst);
  inst.action = null;   // 力導向的控制項繼續走 graphAction 既有的 switch

  // 收斂後自動 fit（只在沒有既存相機時）
  if (!camState.has(key)) {
    inst.fitTimer = setTimeout(() => { if (inst.host?.isConnected) fit(inst); }, 900);
  }

  inst.dispose = () => {
    if (inst.loop) cancelAnimationFrame(inst.loop);
    if (inst.fitTimer) clearTimeout(inst.fitTimer);
    inst.loop = 0;
    // 舊的 stage 必須從 DOM 拿掉。sig 改變時 scan() 會 build 一個新的插進同一個
    // host，只停迴圈不移除的話兩張 SVG 會疊在一起 —— 切模式時會同時看到兩張圖。
    inst.stage?.remove();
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
  //
  // 模式要進來（它換掉整個節點集合，非重建不可），但展開狀態不進來 ——
  // 展開只換凝聚力綁在哪一層，走 sim.setGroups()，節點物件原地保留。
  return [
    ds.kbgScope || 'all', ds.kbgRoot || '', ds.kbgDepth || '1',
    ds.kbgHeight || '560', modeOf(ds.kbgKey || 'global'),
  ].join('|');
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
        inst.adopt();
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
  // 'mode' 永遠留在這裡處理 —— 它管的是跨 renderer 的切換，
  // 連同 modeState / camState / nudges / focusState 與 data-kbg-mode 的同步。
  // 其餘動作若當前 renderer 自己有處理器就交給它。
  if (action !== 'mode' && inst?.action) return inst.action(action, ds, ev);
  switch (action) {
    // 相機類的動作對沒有相機的 renderer 沒有意義。CSS 把按鈕藏起來不算防護 ——
    // 重繪的空檔裡仍可能有陳舊的 DOM 節點把事件送進來。
    case 'zoom-in': if (inst?.sim) zoomAt(inst, 1.25, ...center(inst)); break;
    case 'zoom-out': if (inst?.sim) zoomAt(inst, 0.8, ...center(inst)); break;
    case 'fit': if (inst?.sim) fit(inst); break;
    case 'reset':
      nudges.delete(key);
      camState.delete(key);
      if (inst?.sim) { inst.sim.reset(); startLoop(inst); setTimeout(() => inst.host?.isConnected && fit(inst), 900); }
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
      // 兩套 rail 同時存在於 DOM（只是其中一套被 CSS 藏起來），所以要更新
      // 同 key 同 rel 的全部 chip，否則切模式後另一套的 on 狀態會跟實際不符。
      for (const b of document.querySelectorAll(`[data-action="kbg-layer"][data-key="${key}"]`)) {
        if (b.dataset.rel === rel) b.classList.toggle('on', st.layers.has(rel));
      }
      break;
    }
    case 'labels':
      st.labels = st.labels === 'auto' ? 'all' : st.labels === 'all' ? 'off' : 'auto';
      if (inst) applyVis(inst);
      if (ev?.currentTarget) ev.currentTarget.textContent = `標籤：${{ auto: '自動', all: '全開', off: '關' }[st.labels]}`;
      break;
    case 'select': if (inst) setSel(inst, ds.id || null); break;

    // 切模式：改 module-level 狀態後排一次 scan()。sigOf 含模式，
    // scan() 會發現 sig 變了而重建 —— 不需要 rerender() 整頁。
    case 'mode': {
      let next = MODES.includes(ds.mode) ? ds.mode : RAIL_MODES[0];
      // 承載不了圖冊的 host 只可能是有側欄但太矮的那種，退回看得見的第一個頁籤
      if (next === 'atlas' && !atlasAllowed(key)) next = RAIL_MODES[0];
      if (modeOf(key) === next) break;
      modeState.set(key, next);
      st.pick = null;         // 圖例點選是關係圖模式專屬的，換模式就清掉
      st.body = null;
      st.sel = null;
      st.detail = null;
      camState.delete(key);   // 兩個模式的節點集合不同，相機不能沿用
      nudges.delete(key);
      focusState.delete(key);
      // rail 兩套都已在 HTML 裡，靠這個屬性切換顯示哪一套。
      // 模組狀態才是真相來源（host 每次重繪都會被換掉），屬性只是給 CSS 用。
      for (const h of document.querySelectorAll(`[data-kbg][data-kbg-key="${key}"]`)) {
        h.dataset.kbgMode = next;
      }
      for (const b of document.querySelectorAll(`[data-action="kbg-mode"][data-key="${key}"]`)) {
        b.classList.toggle('on', b.dataset.mode === next);
      }
      scheduleMount();
      break;
    }

    // 展開 / 收合：節點不動，只換凝聚力綁在哪一層 + 重新同步外框。
    case 'expand': {
      const gid = ds.gid;
      if (!gid || !isExpandable(gid)) break;
      const exp = expandedOf(key);
      if (exp.has(gid)) {
        // 收合時把後代一併收起，否則它們會變成沒有父項卻仍在展開集合裡的孤兒
        exp.delete(gid);
        for (const g of GROUPS.values()) {
          if (exp.has(g.id) && !g.parentIds.some((p) => exp.has(p)) && g.level > 0) exp.delete(g.id);
        }
      } else {
        // 只打開被點的那一條路徑上的祖先，不是它所有的父項
        for (const a of (ds.chain ? ds.chain.split('/') : [])) if (a) exp.add(a);
        exp.add(gid);
      }
      if (inst) { syncHulls(inst); applyVis(inst); }
      syncTreeDom(key);
      break;
    }

    // 聚焦某個容器：淡化其餘、相機移過去。不動模擬。
    case 'focus': {
      const gid = ds.gid || null;
      focusState.set(key, focusOf(key) === gid ? null : gid);
      st.detail = focusOf(key);   // 聚焦哪個容器，右下角就介紹哪個
      if (inst) {
        applyVis(inst);
        renderDetail(inst);
        const now = focusOf(key);
        if (now) {
          const ns = (GROUPS.get(now)?.points || [])
            .map((id) => inst.sim.byId.get(id)).filter(Boolean);
          fitBounds(inst, boundsOf(ns, 40));
        } else fit(inst);
      }
      syncTreeDom(key);
      break;
    }

    // ---- 以下三個是關係圖模式的，全部走 class 切換，不動模擬 ----

    // 體＝視角。B01 涵蓋全部 15 點、B99 涵蓋 11 點，所以這是「全系統 ↔ 研究路線層」。
    case 'body': {
      const id = ds.gid || null;
      st.body = st.body === id ? null : id;
      st.detail = st.body;
      if (inst) { applyVis(inst); renderDetail(inst); }
      for (const b of document.querySelectorAll(`[data-action="kbg-body"][data-key="${key}"]`)) {
        b.classList.toggle('on', b.dataset.gid === (st.body || ''));
      }
      break;
    }

    // 圖例點選面或線 —— 再點一次取消
    case 'pick': {
      const kind = ds.kind;
      const id = ds.gid || null;
      const same = st.pick && st.pick.kind === kind && st.pick.id === id;
      st.pick = same || !id ? null : { kind, id };
      st.detail = st.pick ? st.pick.id : null;
      if (inst) { applyVis(inst); renderDetail(inst); }
      for (const b of document.querySelectorAll(`[data-action="kbg-pick"][data-key="${key}"]`)) {
        b.classList.toggle('on', !!st.pick && b.dataset.gid === st.pick.id);
      }
      break;
    }

    // 依面聚攏：換的是凝聚群組，不重建 —— 星座會平滑地聚攏或散開
    case 'cluster': {
      st.cluster = st.cluster === false;
      if (inst) {
        inst.sim.setGroups(st.cluster ? (inst.model.groups || []) : []);
        startLoop(inst);
      }
      ev?.currentTarget?.classList.toggle('on', st.cluster);
      break;
    }
    default: break;
  }
}

// 樹狀清單的展開狀態直接改 DOM class，不走 rerender()。
// HTML 一律輸出所有層級，收合的用 class 藏起來 —— 這樣重繪時
// renderGraphHost() 從同一份 module 狀態重出，兩條路徑不會漂移。
function syncTreeDom(key) {
  const exp = expandedOf(key);
  const foc = focusOf(key);
  for (const row of document.querySelectorAll(`[data-kbg-tree="${key}"] [data-gid]`)) {
    const gid = row.dataset.gid;
    const chain = row.dataset.chain ? row.dataset.chain.split('/') : [];
    row.classList.toggle('is-open', exp.has(gid));
    // 祖先鏈上每一環都展開了才看得見（同一個容器會出現在多條路徑上）
    row.classList.toggle('is-shown', chain.every((id) => exp.has(id)));
    row.classList.toggle('is-focus', gid === foc);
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
  // 必須走 renderer 的鉤子。這個函式由 knowledgeBase.js 在每次 render 的最前面
  // 同步呼叫，而 applyVis 會取 inst.svg —— 圖冊沒有 svg，直接呼叫會在 render()
  // 裡丟 TypeError 並清空整個 #app。
  instances.get(key)?.setMatch?.(ids);
}

export { ALL_LAYERS, DEFAULT_LAYERS };
