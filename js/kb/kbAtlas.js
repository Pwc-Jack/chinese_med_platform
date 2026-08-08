// ============================================================
// 知識圖譜 — 圖冊模式（帶狀欄式地圖）
//
// 另外三個模式共用一套力導向 SVG 引擎，這個模式不是。它沒有力學、沒有相機、
// 不能縮放，因為它的主張正好相反：**版面本身就是語意**。
//
//   x 軸永遠是面。點站在哪一欄 = 它屬於哪個面，不必畫任何一條線。
//   上方 sticky 的體帶是跨欄橫桿，下方 sticky 的線帶是欄間的弧。
//   三種排法（欄 / 矩陣 / 座標）只改「點在欄內怎麼站」，所以上下兩條帶完全不用重畫。
//
// 力導向圖給的是隨機的自由，這裡給的是可重現的自由 —— 同一份資料每次畫出來都一樣。
//
// 掛載機制沿用 kbGraph.js 的領養模式：build 出來的 inst 只要提供
// { key, host, sig, stage, loop, adopt, dispose, action, setMatch } 這幾樣，
// scan() 就能像對待力導向 instance 一樣搬移、保留、回收它。
// ============================================================
import { esc } from '../dom.js';
import { cardHref } from '../lib/kbLinks.js';
import {
  ATLAS, P, F, B, L, colOf, planePoints, planeRefs, bodiesOf, linesOf,
  out, inc, degree, arcs, selfL, bodyRow, bodyRows, shortId, LINE_TYPE_LABEL,
} from './kbAtlasModel.js';

const NS = 'http://www.w3.org/2000/svg';
const el = (t, a) => {
  const n = document.createElementNS(NS, t);
  for (const k in a) n.setAttribute(k, a[k]);
  return n;
};

// ---------- module-level 狀態（跨重繪存活）----------
const instances = new Map();   // key -> inst
const atlasState = new Map();  // key -> UI 狀態
let dragging = null;           // 正在被拖的 instance（window 監聽器靠它找對象）

// UI 狀態獨立於 kbGraph 的 uiState —— 側欄要在 build 之前就把 chip 的 on 畫對，
// 那時還沒有 instance，所以狀態不能藏在 instance 裡，也不能等注入。
export function atlasStateOf(key) {
  if (!atlasState.has(key)) {
    atlasState.set(key, {
      focus: null,            // "P:id" | "F:id" | "B:id" | "L:id" | "C:fa|fb"
      pinned: false,
      show: { b: true, l: true, e: true },
      f: { sf: false, orph: false, wip: false },
      layout: 'col',          // col | matrix | coord
      yaxis: 'deg',
      gutw: null,             // 使用者拖過就以他的為準
      match: null,            // 搜尋命中的卡片 id（null = 沒在篩）
    });
  }
  return atlasState.get(key);
}

export const LAYOUTS = [
  { id: 'col', label: '欄', title: '面是欄，點在欄內堆疊。歸屬用垂直對齊表達，不必畫線' },
  { id: 'matrix', label: '矩陣', title: '兩軸都是面：x = 歸屬、y = 引用。對角線是純粹的分割，對角外就是耦合' },
  { id: 'coord', label: '座標', title: 'x 還是面，但 y 綁一個真實欄位 —— 自由來自資料，不來自演算法' },
];

export const YAXES = [
  { id: 'deg', label: '外連度', num: 1, get: (p) => degree.get(p.id) },
  { id: 'lines', label: '參與線數', num: 1, get: (p) => linesOf.get(p.id).length },
  { id: 'status', label: '狀態', num: 0, levels: ['stable', 'wip'], get: (p) => p.status },
  { id: 'claim', label: 'claim 類型', num: 0, levels: ['methodological', 'empirical', 'hypothetical'], get: (p) => p.claim },
];
const YAX = Object.fromEntries(YAXES.map((y) => [y.id, y]));

// 版面常數。矮的 host（#/kb 的嵌入）用緊湊組 —— 上下兩條帶加欄頭在標準組下
// 就要吃掉 238px，520~620px 的容器裡磚區會只剩一點點。
function metricsFor(compact) {
  return compact
    ? { BROW: 20, BPAD: 6, LBAND: 74, PAD_T: 12, ROWSTEP: 21, TILEH: 19, AXIS_MIN: 260 }
    : { BROW: 23, BPAD: 9, LBAND: 126, PAD_T: 16, ROWSTEP: 23, TILEH: 21, AXIS_MIN: 400 };
}

// ============================================================
// 建立骨架
// ============================================================
function skeleton(inst) {
  const stage = document.createElement('div');
  stage.className = 'kbg__stage kba';
  stage.tabIndex = -1;   // Esc 綁在這裡，不綁 window（會跟 modal.js 打架）
  stage.innerHTML = `
    <div class="kba__canvas" data-kba-canvas>
      <div class="kba__content">
        <div class="kba__bband" data-kba-bband>
          <div class="kba__gut"><span class="kba__gutg">體</span><span class="kba__gutn">${ATLAS.bodies.length}</span></div>
          <div class="kba__bandw"><svg data-kba-bsvg></svg></div>
        </div>
        <div class="kba__colswrap" data-kba-colswrap>
          <div class="kba__cgut">
            <div class="kba__seghd" data-kba-seghd></div>
            <div class="kba__segpt" data-kba-segpt></div>
            <div class="kba__ghandle" data-kba-ghandle title="拖曳調整標尺寬度 · 雙擊還原"><span class="kba__gwtip" data-kba-gwtip></span></div>
          </div>
          <div class="kba__cols" data-kba-cols></div>
          <svg class="kba__ovp" data-kba-ovp></svg>
        </div>
        <div class="kba__lband" data-kba-lband>
          <div class="kba__gut"><span class="kba__gutg">線</span><span class="kba__gutn">${ATLAS.lines.length}</span></div>
          <div class="kba__bandw"><svg data-kba-lsvg></svg><span class="kba__lmsg" data-kba-lmsg></span></div>
        </div>
      </div>
    </div>`;
  const q = (sel) => stage.querySelector(sel);
  inst.stage = stage;
  inst.root = stage;          // CSS 變數與狀態 class 全部寫在這裡，不碰 <html>/<body>
  inst.canvas = q('[data-kba-canvas]');
  inst.cols = q('[data-kba-cols]');
  inst.colswrap = q('[data-kba-colswrap]');
  inst.ovp = q('[data-kba-ovp]');
  inst.bband = q('[data-kba-bband]');
  inst.lband = q('[data-kba-lband]');
  inst.bsvg = q('[data-kba-bsvg]');
  inst.lsvg = q('[data-kba-lsvg]');
  inst.lmsg = q('[data-kba-lmsg]');
  inst.seghd = q('[data-kba-seghd]');
  inst.segpt = q('[data-kba-segpt]');
  inst.ghandle = q('[data-kba-ghandle]');
  inst.gwtip = q('[data-kba-gwtip]');
}

function setVar(inst, name, value) {
  inst.root.style.setProperty(name, value);
}

// 欄區總寬：明確算、明確寫。這是整張地圖唯一的寬度來源 ——
// 兩條帶的 SVG 都跟著它走，絕不反過來影響它。
function sizeCols(inst) {
  const w = Math.max(
    Math.max(240, inst.canvas.clientWidth - inst.GUTW - 1),
    ATLAS.planes.length * inst.COLW,
  );
  const s = `${Math.round(w)}px`;
  if (inst.cols.style.width !== s) inst.cols.style.width = s;
}

// ============================================================
// 建欄（面 + 點）
// ============================================================
function visible(inst, p) {
  const st = inst.st;
  if (st.f.sf && !p.safety) return false;
  if (st.f.wip && p.status !== 'wip') return false;
  if (st.f.orph && degree.get(p.id) !== 0) return false;
  return true;
}

function yScale(inst) {
  const a = YAX[inst.st.yaxis] || YAX.deg;
  if (a.num) {
    const max = Math.max(1, ...ATLAS.points.map((p) => a.get(p)));
    const n = Math.min(6, max + 1);
    return {
      ticks: Array.from({ length: n }, (_, i) => {
        const t = n > 1 ? i / (n - 1) : 0;
        return { v: Math.round(t * max), t };
      }),
      norm: (p) => a.get(p) / max,
      lb: a.label,
    };
  }
  const lv = a.levels;
  return {
    ticks: lv.map((v, i) => ({ v, t: lv.length > 1 ? i / (lv.length - 1) : 0 })),
    norm: (p) => {
      const i = lv.indexOf(a.get(p));
      return lv.length > 1 ? Math.max(0, i) / (lv.length - 1) : 0;
    },
    lb: a.label,
  };
}

function buildCols(inst) {
  const st = inst.st;
  const M = inst.M;
  inst.tileEl.clear(); inst.colEl.clear(); inst.hdEl.clear();
  inst.cellEl.clear(); inst.rowLbEl.clear();
  const isM = st.layout === 'matrix';
  const isC = st.layout === 'coord';
  const nP = ATLAS.planes.length;

  inst.COLW = isM ? Math.max(44, Math.min(96, 900 / nP)) : (nP <= 8 ? 200 : 172);
  setVar(inst, '--kba-colw', `${inst.COLW}px`);
  inst.GUTW = st.gutw != null ? st.gutw : (isM ? 128 : isC ? 58 : 46);
  setVar(inst, '--kba-gutw', `${inst.GUTW}px`);
  const sc = isC ? yScale(inst) : null;

  // 各欄的可見點先算好，座標排法要用它決定實際需要多高
  const visBy = new Map();
  for (const f of ATLAS.planes) {
    visBy.set(f.id, (planePoints.get(f.id) || []).filter((id) => visible(inst, P.get(id))));
  }

  // 座標排法：軸高跟著「最密的那一欄」走，否則刻度間距塞不下同值的點
  let maxCol = 1;
  if (isC) for (const f of ATLAS.planes) maxCol = Math.max(maxCol, visBy.get(f.id).length);
  const AXIS = isC ? Math.max(M.AXIS_MIN, Math.min(2000, maxCol * M.ROWSTEP)) : M.AXIS_MIN;
  const yAt = (t) => M.PAD_T + (1 - t) * AXIS;

  // 碰撞下推：先照真值排位，撞到上一張就往下推一格
  // —— 保證不重疊、且順序仍等於數值順序
  const coordPos = new Map();
  let bottom = yAt(0) + M.TILEH / 2;
  if (isC) {
    for (const f of ATLAS.planes) {
      const arr = visBy.get(f.id).map((id) => ({ id, v: sc.norm(P.get(id)) }))
        .sort((a, b) => b.v - a.v || (a.id < b.id ? -1 : 1));
      let prev = -1e9;
      const list = arr.map((o) => {
        let y = yAt(o.v) - M.TILEH / 2;
        if (y < prev + M.ROWSTEP) y = prev + M.ROWSTEP;
        prev = y;
        return { id: o.id, y, v: o.v };
      });
      if (list.length) bottom = Math.max(bottom, list[list.length - 1].y + M.TILEH);
      coordPos.set(f.id, list);
    }
  }
  const PLOTH = Math.ceil(bottom + 14);

  // 體帶高度也在這裡同步，不要等 repaint —— 欄頭的 sticky top 靠它。
  setVar(inst, '--kba-bbh', `${st.show.b ? bodyRows * M.BROW + M.BPAD * 2 + 1 : 0}px`);
  setVar(inst, '--kba-lbandh', `${M.LBAND}px`);
  // 磚高 CSS 與 JS 兩邊都要用（座標排法拿它算碰撞下推），只能有一個來源
  setVar(inst, '--kba-tileh', `${M.TILEH}px`);

  // ---- 左側量尺 ----
  inst.seghd.innerHTML = isM
    ? `<span class="kba__gutg kba__gutg--wide">面×面</span><span class="kba__gutn">歸屬 → 引用</span>`
    : `<span class="kba__gutg">面</span><span class="kba__gutn">${nP}</span>`;
  if (isM) {
    inst.segpt.className = 'kba__segpt kba__segpt--rows';
    inst.segpt.innerHTML = ATLAS.planes.map((f) => `
      <button class="kba-rowlb" data-k="F:${f.id}" data-row="${f.id}" title="${esc(`${f.sid} ${f.name}`)}">${f.sid}
        <span class="kba-rowlb__n">${esc(f.name)}</span></button>`).join('');
    for (const b of inst.segpt.querySelectorAll('.kba-rowlb')) inst.rowLbEl.set(b.dataset.row, b);
  } else if (isC) {
    inst.segpt.className = 'kba__segpt kba__segpt--y';
    inst.segpt.innerHTML = `<span class="kba__ytitle">${esc(sc.lb)}</span>`
      + sc.ticks.map((t) => `<span class="kba__ygl" style="top:${yAt(t.t).toFixed(1)}px">${esc(String(t.v))}</span>`).join('');
  } else {
    inst.segpt.className = 'kba__segpt';
    inst.segpt.innerHTML = `<span class="kba__gutg">點</span><span class="kba__gutn">${ATLAS.points.length}</span>`;
  }

  // ---- 欄 ----
  const frag = document.createDocumentFragment();
  let shown = 0;
  let hidden = 0;
  for (const f of ATLAS.planes) {
    const ids = planePoints.get(f.id) || [];
    const vis = visBy.get(f.id);
    shown += vis.length;
    hidden += ids.length - vis.length;
    const c = document.createElement('div');
    c.className = `kba-col${f.veto ? ' is-veto' : ''}`;
    const xr = (planeRefs.get(f.id) || []).length;
    c.innerHTML = `<button class="kba-hd" data-k="F:${f.id}">
        <span class="kba-hd__r1"><span class="kba-hd__id">${f.sid}</span>
          <span class="kba-hd__cnt">${ids.length}${xr ? ` ↗${xr}` : ''}</span></span>
        <span class="kba-hd__n">${esc(f.name)}</span>
        <span class="kba-hd__rl">${esc(f.role)}</span></button>`;

    if (isM) {
      // 一欄 = 一個「歸屬面」；欄內每一格 = 該面的點裡「引用某面」的那些。
      // 對角線 = 純屬本面（無跨面引用）—— 分割在對角，耦合在對角外。
      const box = document.createElement('div');
      box.className = 'kba__mrows';
      for (const g of ATLAS.planes) {
        const inCell = vis.filter((id) => {
          const p = P.get(id);
          return g.id === f.id ? p.xrefs.length === 0 : p.xrefs.includes(g.id);
        });
        const cell = document.createElement('button');
        cell.className = `kba-cell${g.id === f.id ? ' is-diag' : ''}${inCell.length ? '' : ' is-empty'}`;
        cell.dataset.cell = `${f.id}|${g.id}`;
        if (inCell.length) {
          cell.dataset.k = `C:${f.id}|${g.id}`;
          const dots = inCell.slice(0, 10).map((id) => {
            const p = P.get(id);
            return `<span class="kba-cell__d${p.safety ? ' is-safety' : ''}${p.status === 'wip' ? ' is-wip' : ''}"></span>`;
          }).join('');
          cell.innerHTML = `<span class="kba-cell__dots">${dots}</span>`
            + (inCell.length > 10 ? `<span class="kba-cell__c">+${inCell.length - 10}</span>`
              : inCell.length > 3 ? `<span class="kba-cell__c">${inCell.length}</span>` : '');
        }
        box.appendChild(cell);
        inst.cellEl.set(`${f.id}|${g.id}`, { el: cell, ids: inCell });
      }
      c.appendChild(box);
    } else if (isC) {
      const plot = document.createElement('div');
      plot.className = 'kba__plot';
      plot.style.height = `${PLOTH}px`;
      for (const t of sc.ticks) {
        const g = document.createElement('div');
        g.className = 'kba__gl';
        g.style.top = `${yAt(t.t).toFixed(1)}px`;
        plot.appendChild(g);
      }
      for (const o of (coordPos.get(f.id) || [])) {
        const p = P.get(o.id);
        const d = degree.get(o.id);
        const drift = Math.abs(o.y - (yAt(o.v) - M.TILEH / 2)) > 2;   // 被推開過就標示
        const b = tileButton(p, d, `kba-tile kba-tile--plot${drift ? ' is-drift' : ''}`);
        b.style.top = `${o.y.toFixed(1)}px`;
        plot.appendChild(b);
        inst.tileEl.set(o.id, b);
      }
      if (!vis.length) {
        plot.insertAdjacentHTML('beforeend',
          `<span class="kba__none kba__none--plot">${ids.length ? `${ids.length} 點被篩掉` : '無點'}</span>`);
      }
      c.appendChild(plot);
    } else {
      const stack = document.createElement('div');
      stack.className = 'kba__stack';
      if (!vis.length) {
        stack.innerHTML = `<span class="kba__none">${ids.length ? `${ids.length} 點被篩掉` : '無點'}</span>`;
      } else {
        for (const id of vis) {
          const b = tileButton(P.get(id), degree.get(id), 'kba-tile');
          stack.appendChild(b);
          inst.tileEl.set(id, b);
        }
      }
      c.appendChild(stack);
    }
    inst.colEl.set(f.id, c);
    inst.hdEl.set(f.id, c.querySelector('.kba-hd'));
    frag.appendChild(c);
  }
  inst.cols.replaceChildren(frag);
  sizeCols(inst);

  // 欄頭高度量出來、不寫死 —— 換字體或系統縮放時左標尺才跟得上
  const h0 = inst.cols.querySelector('.kba-hd');
  if (h0) setVar(inst, '--kba-chdh', `${h0.offsetHeight}px`);
  return { shown, hidden };
}

function tileButton(p, d, cls) {
  const b = document.createElement('button');
  b.className = cls
    + (p.safety ? ' is-safety' : '')
    + (p.status === 'wip' ? ' is-wip' : '')
    + (d === 0 ? ' is-orphan' : '');
  b.dataset.k = `P:${p.id}`;
  b.title = `${p.sid} ${p.name}`;
  b.innerHTML = `<span class="kba-tile__id">${p.sid}</span>`
    + `<span class="kba-tile__n">${esc(p.name)}</span>`
    + `<span class="kba-tile__dg">${d}</span>`;
  return b;
}

// ============================================================
// 幾何
// ============================================================
function colX(inst, fid) {
  const c = inst.colEl.get(fid);
  if (!c) return null;
  const R = inst.colswrap.getBoundingClientRect();
  const r = c.getBoundingClientRect();
  return r.left - R.left - inst.GUTW + r.width / 2;   // 相對「欄區」左緣（扣掉 gutter）
}
function ctr(inst, e) {
  const R = inst.colswrap.getBoundingClientRect();
  const r = e.getBoundingClientRect();
  return [r.left - R.left - inst.GUTW + r.width / 2, r.top - R.top + r.height / 2];
}
// 停靠點：欄頭「下緣」而不是中心。欄頭是 sticky 的 chrome，圖層在它之上，
// 連到中心的話整段會被蓋住 —— 停在下緣才看得到線真的接上去了。
function dock(inst, e) {
  const R = inst.colswrap.getBoundingClientRect();
  const r = e.getBoundingClientRect();
  return [r.left - R.left - inst.GUTW + r.width / 2, r.bottom - R.top + 3];
}
function curve(inst, a, b, k = 0.42) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const d = Math.hypot(dx, dy) || 1;
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const off = Math.min(110, d * k * 0.5);
  // 兩點接近水平時，垂直偏移會把控制點推進 sticky 欄頭那一帶，整段弧就被蓋掉
  const cy = Math.max(my + (dx / d) * off, inst.clampY);
  return `M ${a[0]},${a[1]} Q ${mx - (dy / d) * off},${cy} ${b[0]},${b[1]}`;
}
// 面 → 點：從欄頭下緣垂直落下再彎向目標。永遠不會往上鑽回欄頭。
function drop(a, b) {
  const g = Math.min(90, Math.max(22, (b[1] - a[1]) * 0.55));
  return `M ${a[0]},${a[1]} C ${a[0]},${a[1] + g} ${b[0]},${b[1] - g} ${b[0]},${b[1]}`;
}

// ============================================================
// 體帶
// ============================================================
function paintBodies(inst) {
  const st = inst.st;
  const M = inst.M;
  const H = bodyRows * M.BROW + M.BPAD * 2;
  inst.bband.style.display = st.show.b ? 'flex' : 'none';
  setVar(inst, '--kba-bbh', `${st.show.b ? H + 1 : 0}px`);
  if (!st.show.b) { inst.bsvg.replaceChildren(); return; }
  inst.bband.style.height = `${H}px`;   // SVG 已脫離流，帶高要自己給
  const W = inst.cols.getBoundingClientRect().width || 1;
  inst.bsvg.setAttribute('width', W);
  inst.bsvg.setAttribute('height', H);
  inst.bsvg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  // 哪些體該亮：直接選到它、或選到它涵蓋的面／點
  const litB = new Set();
  if (st.focus) {
    const t = st.focus[0];
    const id = st.focus.slice(2);
    if (t === 'B') litB.add(id);
    else {
      const { C } = litSet(inst, st.focus);
      for (const b of ATLAS.bodies) if (b.planes.some((f) => C.has(f))) litB.add(b.id);
    }
  }

  const g = document.createDocumentFragment();
  for (const b of ATLAS.bodies) {
    const xsAll = b.planes.map((f) => colX(inst, f)).filter((x) => x !== null);
    if (!xsAll.length) continue;
    const on = litB.has(b.id) ? ' is-lit' : '';
    const y = M.BPAD + bodyRow.get(b.id) * M.BROW + M.BROW / 2;
    const lo = Math.min(...xsAll);
    const hi = Math.max(...xsAll);
    g.appendChild(el('path', {
      d: `M ${lo},${y} L ${hi},${y}`,
      class: `kba-bar${b.role === 'prescriptive' ? ' kba-bar--pres' : ''}${on}`,
      'data-k': `B:${b.id}`,
    }));
    for (const x of xsAll) {
      g.appendChild(el('rect', {
        x: x - 2.5, y: y - (on ? 6 : 4), width: 5, height: on ? 12 : 8,
        class: `kba-tick${on}`, 'data-k': `B:${b.id}`,
      }));
    }
    g.appendChild(el('path', { d: `M ${lo},${y} L ${hi},${y}`, class: 'kba-hit', 'data-k': `B:${b.id}` }));
    const t = el('text', { x: lo + 4, y: y - 6, class: `kba-lab${on}`, 'data-k': `B:${b.id}` });
    t.textContent = `${b.sid} ${b.name}`;
    g.appendChild(t);
  }
  inst.bsvg.replaceChildren(g);

  // 標籤是變寬的（選取時會加粗），量完真實寬度再把超出右緣的收回來
  for (const t of inst.bsvg.querySelectorAll('.kba-lab')) {
    let w = 0;
    try { w = t.getComputedTextLength(); } catch (_) { /* 未上版面時量不到，跳過 */ }
    if (!w) continue;
    let x = parseFloat(t.getAttribute('x'));
    if (x + w > W - 4) x = Math.max(2, W - 4 - w);
    t.setAttribute('x', x.toFixed(1));
  }
}

// ============================================================
// 線帶
// ============================================================
function paintLines(inst) {
  const st = inst.st;
  inst.lband.style.display = st.show.l ? 'flex' : 'none';
  if (!st.show.l) { inst.lsvg.replaceChildren(); return; }
  const W = inst.cols.getBoundingClientRect().width || 1;
  const H = inst.M.LBAND;
  inst.lband.style.height = `${H}px`;
  inst.lsvg.setAttribute('width', W);
  inst.lsvg.setAttribute('height', H);
  inst.lsvg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  const lit = new Set();
  if (st.focus) {
    const t = st.focus[0];
    const id = st.focus.slice(2);
    if (t === 'L') lit.add(id);
    else if (t === 'P') for (const x of (linesOf.get(id) || [])) lit.add(x);
    else if (t === 'F') {
      for (const p of (planePoints.get(id) || [])) for (const x of linesOf.get(p)) lit.add(x);
    }
  }

  const g = document.createDocumentFragment();
  const maxN = Math.max(1, ...[...arcs.values()].map((a) => a.length));
  arcs.forEach((ids, k) => {
    const [a, b] = k.split('|');
    const xa = colX(inst, a);
    const xb = colX(inst, b);
    if (xa === null || xb === null) return;
    const on = ids.some((i) => lit.has(i));
    const dep = 14 + (Math.abs(xb - xa) / W) * (H - 30);   // 依跨度歸一化，弧不會擠在一起
    const d = `M ${xa},6 C ${xa},${6 + dep} ${xb},${6 + dep} ${xb},6`;
    g.appendChild(el('path', {
      d, class: `kba-arc${on ? ' is-lit' : ''}`,
      'stroke-width': (1.2 + Math.sqrt(ids.length / maxN) * 4.2).toFixed(2),
    }));
    g.appendChild(el('path', { d, class: 'kba-hit', 'data-k': `L:${ids[0]}` }));
  });
  selfL.forEach((ids, f) => {
    const x = colX(inst, f);
    if (x === null) return;
    const on = ids.some((i) => lit.has(i));
    const d = `M ${x - 9},6 C ${x - 9},34 ${x + 9},34 ${x + 9},6`;
    g.appendChild(el('path', {
      d, class: `kba-arc kba-arc--self${on ? ' is-lit' : ''}`,
      'stroke-width': (1.2 + ids.length * 0.5).toFixed(2),
    }));
    g.appendChild(el('path', { d, class: 'kba-hit', 'data-k': `L:${ids[0]}` }));
  });
  inst.lsvg.replaceChildren(g);
  inst.lmsg.textContent = `${ATLAS.lines.length} 條線 → ${arcs.size} 組跨面弧 + ${selfL.size} 組面內環`;
}

// ============================================================
// 點層連線（僅聚焦時）
// ============================================================
function paintEdges(inst) {
  inst.ovp.replaceChildren();
  const W = inst.cols.getBoundingClientRect().width || 1;
  const H = inst.colswrap.getBoundingClientRect().height || 1;
  inst.ovp.setAttribute('width', W);
  inst.ovp.setAttribute('height', H);
  inst.ovp.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const h0 = inst.cols.querySelector('.kba-hd');
  inst.clampY = h0
    ? h0.getBoundingClientRect().bottom - inst.colswrap.getBoundingClientRect().top + 6
    : 0;
  if (!inst.st.show.e) return;
  const key = inst.drag || inst.st.focus;
  if (!key) return;
  const t = key[0];
  const id = key.slice(2);

  const E = [];
  const add = (a, b, c) => {
    const x = inst.tileEl.get(a);
    const y = inst.tileEl.get(b);
    if (x && y) E.push({ d: curve(inst, ctr(inst, x), ctr(inst, y)), c });
  };
  if (t === 'P') {
    for (const i of out.get(id) || []) add(id, ATLAS.rels[i].to, 'kba-ed');
    for (const i of inc.get(id) || []) add(ATLAS.rels[i].from, id, 'kba-ed');
    for (const l of linesOf.get(id) || []) {
      const ln = L.get(l);
      for (let i = 0; i < ln.ep.length - 1; i++) add(ln.ep[i], ln.ep[i + 1], 'kba-ed kba-ed--line');
    }
    // 只畫跨面引用。「歸屬」已經由「它站在哪一欄」表達，再畫一條線是噪音。
    const p = P.get(id);
    const tl = inst.tileEl.get(id);
    if (tl && p) {
      for (const f of p.xrefs) {
        const h = inst.hdEl.get(f);
        if (h) {
          const a = dock(inst, h);
          E.push({ d: drop(a, ctr(inst, tl)), c: 'kba-ed kba-ed--xref', dot: a });
        }
      }
    }
  } else if (t === 'L') {
    const ln = L.get(id);
    if (ln) for (let i = 0; i < ln.ep.length - 1; i++) add(ln.ep[i], ln.ep[i + 1], 'kba-ed kba-ed--line');
  } else if (t === 'R') {
    const r = ATLAS.rels[+id];
    if (r) add(r.from, r.to, 'kba-ed');
  } else if (t === 'F') {
    const h = inst.hdEl.get(id);
    if (h) {
      const a = dock(inst, h);
      for (const p of (planeRefs.get(id) || [])) {
        const tl = inst.tileEl.get(p);
        if (tl) E.push({ d: drop(a, ctr(inst, tl)), c: 'kba-ed kba-ed--xref', dot: a });
      }
    }
  }

  const g = document.createDocumentFragment();
  for (const e of E) {
    g.appendChild(el('path', { d: e.d, class: e.c }));
    if (e.dot) {
      g.appendChild(el('circle', {
        cx: e.dot[0].toFixed(1), cy: e.dot[1].toFixed(1), r: 3.4, class: 'kba-eddot',
      }));
    }
  }
  inst.ovp.appendChild(g);
}

function repaint(inst) {
  sizeCols(inst);
  paintBodies(inst);
  paintLines(inst);
  paintEdges(inst);
}

// ============================================================
// 高亮
// ============================================================
function litSet(inst, k) {
  const N = new Set();
  const C = new Set();
  if (!k) return { N, C };
  const t = k[0];
  const id = k.slice(2);
  if (t === 'P') {
    const p = P.get(id);
    if (!p) return { N, C };
    N.add(id);
    C.add(p.plane);
    for (const f of p.xrefs) C.add(f);
    for (const i of out.get(id) || []) N.add(ATLAS.rels[i].to);
    for (const i of inc.get(id) || []) N.add(ATLAS.rels[i].from);
    for (const l of linesOf.get(id) || []) for (const x of L.get(l).ep) N.add(x);
    for (const x of N) if (P.get(x)) C.add(P.get(x).plane);
  } else if (t === 'F') {
    C.add(id);
    for (const x of (planePoints.get(id) || [])) N.add(x);
    for (const x of (planeRefs.get(id) || [])) { N.add(x); if (P.get(x)) C.add(P.get(x).plane); }
  } else if (t === 'B') {
    for (const f of (B.get(id)?.planes || [])) {
      C.add(f);
      for (const x of (planePoints.get(f) || [])) N.add(x);
    }
  } else if (t === 'L') {
    for (const x of (L.get(id)?.ep || [])) { N.add(x); if (P.get(x)) C.add(P.get(x).plane); }
  } else if (t === 'R') {
    const r = ATLAS.rels[+id];
    if (r) for (const x of [r.from, r.to]) { N.add(x); if (P.get(x)) C.add(P.get(x).plane); }
  } else if (t === 'C') {
    const cell = inst.cellEl.get(id);
    if (cell) {
      for (const x of cell.ids) N.add(x);
      for (const f of id.split('|')) C.add(f);
    }
  }
  return { N, C };
}

function applyLit(inst) {
  for (const e of inst.litNow) e.classList.remove('is-lit');
  inst.litNow = [];
  const on = !!inst.st.focus;
  inst.cols.classList.toggle('is-focusing', on);
  if (on) {
    const { N, C } = litSet(inst, inst.st.focus);
    for (const id of N) {
      const e = inst.tileEl.get(id);
      if (e) { e.classList.add('is-lit'); inst.litNow.push(e); }
    }
    for (const id of C) {
      const e = inst.colEl.get(id);
      if (e) { e.classList.add('is-lit'); inst.litNow.push(e); }
      const r = inst.rowLbEl.get(id);
      if (r) { r.classList.add('is-lit'); inst.litNow.push(r); }
    }
    if (inst.st.layout === 'matrix') {   // 矩陣：亮起含有這些點的格
      inst.cellEl.forEach((c) => {
        if (c.ids.some((x) => N.has(x))) { c.el.classList.add('is-lit'); inst.litNow.push(c.el); }
      });
    }
  }
  repaint(inst);
}

// 搜尋連動：淡化不符合者，但絕不移除節點
// （移除會改變版面，把使用者剛剛記住的位置整個打散）
function applyMatch(inst) {
  const ids = inst.st.match;
  inst.cols.classList.toggle('is-matching', !!ids);
  inst.tileEl.forEach((e, id) => {
    e.classList.toggle('is-nomatch', !!ids && !ids.has(id));
  });
  inst.colEl.forEach((e, id) => {
    const pts = planePoints.get(id) || [];
    const anyHit = !ids || pts.some((p) => ids.has(p)) || ids.has(id);
    e.classList.toggle('is-nomatch', !anyHit);
  });
}

function setFocus(inst, k, pin) {
  const st = inst.st;
  if (st.pinned && !pin && k !== st.focus) return;
  // 沒有變化就不要重畫 —— repaint 會重建體帶/線帶的 SVG，把游標底下的元素換掉，
  // 新元素立刻再發一次 mouseenter，於是無限迴圈。
  if (k === st.focus && (pin === undefined || pin === st.pinned)) return;
  st.focus = k;
  if (pin !== undefined) st.pinned = pin;
  applyLit(inst);
  syncDetail(inst);
  if (k && pin) {
    const t = k[0];
    const id = k.slice(2);
    const e = t === 'P' ? inst.tileEl.get(id) : t === 'F' ? inst.hdEl.get(id) : null;
    if (e) e.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }
}

function clearFocus(inst) {
  inst.st.focus = null;
  inst.st.pinned = false;
  applyLit(inst);
  syncDetail(inst);
}

// 詳情走平台共用的面板，不自己蓋一個。焦點鍵去掉前綴就是卡片 id ——
// 除了矩陣格（那是兩個面的交集，沒有對應卡片），退回顯示它的歸屬面。
function syncDetail(inst) {
  const st = inst.st;
  const shared = inst.deps.stateOf(inst.key);
  const k = st.focus;
  let detail = null;
  if (k) {
    const t = k[0];
    const id = k.slice(2);
    if (t === 'C') detail = id.split('|')[0];
    else if (t === 'R') detail = ATLAS.rels[+id]?.from || null;
    else detail = id;
  }
  shared.detail = detail;
  shared.sel = null;   // 圖冊沒有力導向那種「選取節點」，別讓 1-hop 淡化邏輯誤動
  inst.deps.renderDetail(inst);
  const cnt = inst.host?.querySelector('[data-kbg-selname]');
  if (cnt) {
    const c = detail && (P.get(detail) || F.get(detail) || B.get(detail) || L.get(detail));
    cnt.textContent = c ? `${c.sid} ${c.name}` : '—';
  }
}

// ============================================================
// 彈性拖拽
// 版面是唯一權威。位移只寫 transform，不動 layout，放手一定回原位。
// ============================================================
const KS = 0.17;
const KD = 0.76;

function ph(inst, e) {
  let s = inst.live.get(e);
  if (!s) {
    s = { dx: 0, dy: 0, vx: 0, vy: 0, tx: 0, ty: 0, lead: false };
    inst.live.set(e, s);
    e.style.willChange = 'transform';
  }
  return s;
}

function tick(inst) {
  inst.loop = 0;
  let alive = false;
  inst.live.forEach((s, e) => {
    if (s.lead) { s.dx = s.tx; s.dy = s.ty; s.vx = 0; s.vy = 0; } else {
      s.vx = (s.vx + (s.tx - s.dx) * KS) * KD;
      s.vy = (s.vy + (s.ty - s.dy) * KS) * KD;
      s.dx += s.vx;
      s.dy += s.vy;
    }
    if (!inst.drag && Math.abs(s.dx) < 0.12 && Math.abs(s.dy) < 0.12
        && Math.abs(s.vx) < 0.12 && Math.abs(s.vy) < 0.12) {
      e.style.transform = '';
      e.style.willChange = '';
      inst.live.delete(e);
    } else {
      e.style.transform = `translate(${s.dx.toFixed(2)}px,${s.dy.toFixed(2)}px)`;
      alive = true;
    }
  });
  paintEdges(inst);
  if (alive) inst.loop = requestAnimationFrame(() => tick(inst));
}

// rAF id 必須叫 inst.loop —— scan() 在 instance 離場時只認這個名字去 cancel，
// 藏在別的欄位裡就會留下一個永遠不停的迴圈。
function kick(inst) {
  if (!inst.loop) inst.loop = requestAnimationFrame(() => tick(inst));
}

function tugSet(inst, k) {
  const res = [];
  const t = k[0];
  const id = k.slice(2);
  if (t === 'P') {
    const self = inst.tileEl.get(id);
    if (!self) return res;
    res.push([self, 0.86, true]);
    const h = inst.hdEl.get(P.get(id)?.plane);
    if (h) res.push([h, 0.14, false]);
    const h1 = new Set();
    for (const i of out.get(id) || []) h1.add(ATLAS.rels[i].to);
    for (const i of inc.get(id) || []) h1.add(ATLAS.rels[i].from);
    for (const l of linesOf.get(id) || []) for (const x of L.get(l).ep) if (x !== id) h1.add(x);
    for (const x of h1) { const e = inst.tileEl.get(x); if (e) res.push([e, 0.40, false]); }
    const h2 = new Set();
    for (const a of h1) {
      for (const i of out.get(a) || []) h2.add(ATLAS.rels[i].to);
      for (const i of inc.get(a) || []) h2.add(ATLAS.rels[i].from);
    }
    let n = 0;
    for (const x of h2) {
      if (n >= 80) break;
      if (x === id || h1.has(x)) continue;
      const e = inst.tileEl.get(x);
      if (e) { res.push([e, 0.14, false]); n++; }
    }
  } else if (t === 'F') {
    const h = inst.hdEl.get(id);
    if (!h) return res;
    res.push([h, 1, true]);
    for (const p of (planePoints.get(id) || [])) { const e = inst.tileEl.get(p); if (e) res.push([e, 0.55, false]); }
    for (const p of (planeRefs.get(id) || [])) { const e = inst.tileEl.get(p); if (e) res.push([e, 0.30, false]); }
    inst.cellEl.forEach((c, k2) => {
      const pr = k2.split('|');
      if (pr[0] === id) res.push([c.el, 0.5, false]);
      else if (pr[1] === id && c.ids.length) res.push([c.el, 0.3, false]);
    });
    arcs.forEach((v, k2) => {
      const pr = k2.split('|');
      if (!pr.includes(id)) return;
      const e = inst.hdEl.get(pr[0] === id ? pr[1] : pr[0]);
      if (e) res.push([e, Math.min(0.18, 0.04 + v.length * 0.03), false]);
    });
  } else if (t === 'C') {
    const cell = inst.cellEl.get(id);
    if (!cell) return res;
    res.push([cell.el, 0.9, true]);
    const [fr, fc] = id.split('|');
    for (const e of [inst.hdEl.get(fr), inst.hdEl.get(fc)]) if (e) res.push([e, 0.16, false]);
    inst.cellEl.forEach((c, k2) => {
      if (k2 === id || !c.ids.length) return;
      const pr = k2.split('|');
      if (pr[0] === fr || pr[1] === fc || pr[0] === fc || pr[1] === fr) res.push([c.el, 0.22, false]);
    });
  }
  return res;
}

function endDrag(inst) {
  if (!inst.drag) return;
  for (const [le] of inst.tug) { const s = ph(inst, le); s.tx = 0; s.ty = 0; s.lead = false; }
  inst.swallow = inst.moved > 4;
  inst.drag = null;
  inst.tug = null;
  inst.start = null;
  inst.root.classList.remove('is-dragging');
  kick(inst);
}

// 拖曳中途被 rerender 打斷時，彈簧狀態要整個歸零 —— 元素會隨 stage 一起活下來，
// 但 setPointerCapture 已經失效，殘留的 transform 會變成不會回彈的殘影。
function resetSprings(inst) {
  inst.drag = null;
  inst.tug = null;
  inst.start = null;
  inst.root.classList.remove('is-dragging');
  inst.live.forEach((s, e) => { e.style.transform = ''; e.style.willChange = ''; });
  inst.live.clear();
}

// ============================================================
// 事件（全部綁在 stage 內部的元素上，隨 stage 一起回收）
// ============================================================
function wire(inst) {
  const { cols, canvas, ghandle, stage } = inst;

  cols.addEventListener('pointerdown', (ev) => {
    if (ev.button !== 0) return;
    const t = ev.target.closest('.kba-tile,.kba-hd,.kba-cell');
    if (!t || !t.dataset.k) return;
    const tug = tugSet(inst, t.dataset.k);
    if (!tug.length) return;
    inst.tug = tug;
    inst.drag = t.dataset.k;
    inst.moved = 0;
    inst.start = { x: ev.clientX, y: ev.clientY };
    for (const [le, , ld] of tug) ph(inst, le).lead = ld;
    try { t.setPointerCapture(ev.pointerId); } catch (_) { /* 捕捉不到就退回 window 的 pointerup */ }
    inst.root.classList.add('is-dragging');
    dragging = inst;
    kick(inst);
  });

  cols.addEventListener('pointermove', (ev) => {
    if (!inst.drag) return;
    const dx = ev.clientX - inst.start.x;
    const dy = ev.clientY - inst.start.y;
    inst.moved = Math.max(inst.moved, Math.hypot(dx, dy));
    for (const [le, w] of inst.tug) { const s = ph(inst, le); s.tx = dx * w; s.ty = dy * w; }
    kick(inst);
  });
  cols.addEventListener('pointerup', () => endDrag(inst));
  cols.addEventListener('pointercancel', () => endDrag(inst));

  cols.addEventListener('mouseover', (ev) => {
    if (inst.drag) return;
    const t = ev.target.closest('[data-k]');
    if (!t || inst.st.pinned) return;
    if (t.dataset.k !== inst.st.focus) setFocus(inst, t.dataset.k, false);
  });
  cols.addEventListener('click', (ev) => {
    if (inst.swallow) { inst.swallow = false; ev.stopPropagation(); return; }
    const t = ev.target.closest('[data-k]');
    if (!t) { clearFocus(inst); return; }
    ev.stopPropagation();
    if (inst.st.pinned && inst.st.focus === t.dataset.k) clearFocus(inst);
    else setFocus(inst, t.dataset.k, true);
  });
  // 磚上雙擊直接開卡 —— 跟力導向模式的節點雙擊一致
  cols.addEventListener('dblclick', (ev) => {
    const t = ev.target.closest('[data-k]');
    if (!t || t.dataset.k[0] !== 'P') return;
    location.hash = cardHref(t.dataset.k.slice(2));
  });

  // 兩條帶上的弧與橫桿：命中區與視覺線是分開的元素（見 .kba-hit 的註解），
  // 這裡用委派接住它們，不必逐條掛監聽器。
  for (const svg of [inst.bsvg, inst.lsvg]) {
    svg.addEventListener('mouseover', (ev) => {
      const t = ev.target.closest('[data-k]');
      if (!t || inst.st.pinned || inst.drag) return;
      setFocus(inst, t.dataset.k, false);
    });
    svg.addEventListener('click', (ev) => {
      const t = ev.target.closest('[data-k]');
      if (!t) return;
      ev.stopPropagation();
      if (inst.st.pinned && inst.st.focus === t.dataset.k) clearFocus(inst);
      else setFocus(inst, t.dataset.k, true);
    });
  }

  canvas.addEventListener('click', (ev) => {
    if (!inst.drag && !ev.target.closest('[data-k]')) clearFocus(inst);
  });
  canvas.addEventListener('mouseleave', () => {
    if (!inst.drag && !inst.st.pinned && inst.st.focus) clearFocus(inst);
  });
  canvas.addEventListener('scroll', () => {
    if (inst.st.focus || inst.drag) paintEdges(inst);
  }, { passive: true });

  stage.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') { clearFocus(inst); ev.stopPropagation(); }
  });

  // ---- 左標尺寬度可拖 ----
  ghandle.addEventListener('pointerdown', (ev) => {
    inst.gh = { x: ev.clientX, w: inst.GUTW };
    ghandle.classList.add('is-on');
    inst.root.classList.add('is-gresize');
    try { ghandle.setPointerCapture(ev.pointerId); } catch (_) { /* 同上 */ }
    inst.gwtip.textContent = `${inst.GUTW}px`;
    dragging = inst;
    ev.preventDefault();
    ev.stopPropagation();
  });
  ghandle.addEventListener('pointermove', (ev) => {
    if (!inst.gh) return;
    inst.st.gutw = Math.round(Math.max(34, Math.min(360, inst.gh.w + (ev.clientX - inst.gh.x))));
    inst.GUTW = inst.st.gutw;
    setVar(inst, '--kba-gutw', `${inst.GUTW}px`);
    inst.gwtip.textContent = `${inst.GUTW}px`;
    if (!inst.ghRaf) {
      inst.ghRaf = requestAnimationFrame(() => { inst.ghRaf = 0; repaint(inst); });
    }
  });
  ghandle.addEventListener('pointerup', () => ghEnd(inst));
  ghandle.addEventListener('pointercancel', () => ghEnd(inst));
  ghandle.addEventListener('dblclick', (ev) => {
    ev.stopPropagation();
    inst.st.gutw = null;
    refresh(inst);
  });
}

function ghEnd(inst) {
  if (!inst.gh) return;
  inst.gh = null;
  inst.ghandle.classList.remove('is-on');
  inst.root.classList.remove('is-gresize');
  repaint(inst);
}

// window 上的 pointerup 只註冊一次 —— 每個 instance 各自註冊的話，在這個
// 動輒重繪數百次的 app 裡會累積成洩漏（同 kbGraph.js 對 mousemove 的處理）。
if (typeof window !== 'undefined') {
  const up = () => {
    const inst = dragging;
    if (!inst) return;
    dragging = null;
    // stage 可能已經被丟出 DOM（換路由時 instance 是刻意留著不 dispose 的）
    if (!inst.stage?.isConnected) { resetSprings(inst); return; }
    endDrag(inst);
    ghEnd(inst);
  };
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', up);
}

// ============================================================
// 重建 / 重繪
// ============================================================
function refresh(inst) {
  // 彈簧狀態以 element 為 key，而 buildCols 會把每一塊磚重建。
  // 不清就會一直抓著已經脫離 DOM 的節點不放。
  resetSprings(inst);
  inst.litNow = [];
  buildCols(inst);
  applyMatch(inst);
  requestAnimationFrame(() => {
    if (!inst.stage.isConnected) return;
    applyLit(inst);
    syncDetail(inst);
  });
}

// ============================================================
// 對外：建立 instance
// ============================================================
export function buildAtlas(host, sig, deps) {
  const key = host.dataset.kbgKey;
  const fill = host.dataset.kbgFill === '1';
  const h = fill
    ? Math.max(320, Math.round(host.getBoundingClientRect().height) || 560)
    : Number(host.dataset.kbgHeight || 560);

  const inst = {
    key, host, sig, deps,
    mode: 'atlas',            // renderDetail 會讀它決定空狀態提示
    st: atlasStateOf(key),
    M: metricsFor(!fill && h < 700),
    fill,
    COLW: 180,
    GUTW: 46,
    clampY: 0,
    loop: 0,
    litNow: [],
    live: new Map(),
    drag: null, tug: null, start: null, moved: 0, swallow: false, gh: null, ghRaf: 0,
    tileEl: new Map(), colEl: new Map(), hdEl: new Map(), cellEl: new Map(), rowLbEl: new Map(),
  };

  skeleton(inst);
  // 非滿版時舞台高度要明確寫死（同 kbGraph build() 的做法）。.kbg 是 flex row，
  // 高度取兩個子項的最大值 —— 舞台若只有 height:100% 就是 auto，會縮成內容高，
  // 於是側欄比它高的那一段變成一塊空背景，sticky 的線帶也不會沉到底部。
  if (!fill) inst.stage.style.height = `${h}px`;
  wire(inst);
  buildCols(inst);
  applyMatch(inst);

  // 觀察捲動容器而不是內容 —— 觀察內容會被自己造成的尺寸變化再次觸發。
  // isConnected 的防護是必要的：stage 脫離 DOM 時 RO 會送一筆 0×0 進來，
  // sizeCols 會據此把欄寬寫成最小值，兩條帶的 SVG 寬度跟著一起被打壞。
  inst.ro = new ResizeObserver(() => { if (inst.stage.isConnected) repaint(inst); });
  inst.ro.observe(inst.canvas);

  // 兩段：先讓版面落定再量帶寬，再補一幀確認（欄寬會因捲軸出現與否再變一次）
  requestAnimationFrame(() => {
    if (!inst.stage.isConnected) return;
    repaint(inst);
    applyLit(inst);
    syncDetail(inst);
    requestAnimationFrame(() => { if (inst.stage.isConnected) repaint(inst); });
  });

  // ---- scan() 認得的介面 ----
  inst.adopt = () => {
    resetSprings(inst);
    syncDetail(inst);
    requestAnimationFrame(() => { if (inst.stage.isConnected) repaint(inst); });
  };

  inst.setMatch = (ids) => {
    inst.st.match = ids;
    applyMatch(inst);
  };

  inst.action = (action, ds, ev) => atlasAction(inst, action, ds, ev);

  inst.dispose = () => {
    if (inst.loop) cancelAnimationFrame(inst.loop);
    if (inst.ghRaf) cancelAnimationFrame(inst.ghRaf);
    inst.loop = 0;
    inst.ro?.disconnect();
    if (dragging === inst) dragging = null;
    // 舊 stage 必須從 DOM 拿掉：sig 變了會 build 一個新的插進同一個 host，
    // 只停迴圈不移除的話兩張圖會疊在一起。
    inst.stage?.remove();
  };

  instances.set(key, inst);
  return inst;
}

// ============================================================
// 側欄控制項
// 一律不呼叫 rerender()：改狀態 → 切 class → 重建欄。
// ============================================================
function atlasAction(inst, action, ds, ev) {
  const st = inst.st;
  const key = inst.key;
  const syncPressed = (act, on) => {
    for (const b of document.querySelectorAll(`[data-action="${act}"][data-key="${key}"]`)) {
      b.classList.toggle('on', on(b.dataset));
    }
  };

  switch (action) {
    case 'atlas-layout': {
      const next = LAYOUTS.some((l) => l.id === ds.layout) ? ds.layout : 'col';
      if (st.layout === next) break;
      st.layout = next;
      // 換排法等於換一張版面，釘選的焦點跟著失效（矩陣格在欄式版面裡不存在）
      st.focus = null;
      st.pinned = false;
      syncPressed('kbg-atlas-layout', (d) => d.layout === next);
      for (const s of document.querySelectorAll(`[data-kba-yaxis][data-key="${key}"]`)) {
        s.classList.toggle('is-hidden', next !== 'coord');
      }
      refresh(inst);
      break;
    }
    case 'atlas-y': {
      // <select> 走 app.js 的 change 委派，而委派只帶 dataset —— 值要自己從事件取。
      const v = ev?.target?.value;
      if (!YAX[v] || v === st.yaxis) break;
      st.yaxis = v;
      refresh(inst);
      break;
    }
    case 'atlas-layer': {
      const k = ds.layer;
      if (!(k in st.show)) break;
      st.show[k] = !st.show[k];
      syncPressed('kbg-atlas-layer', (d) => !!st.show[d.layer]);
      repaint(inst);
      break;
    }
    case 'atlas-filter': {
      const k = ds.filter;
      if (!(k in st.f)) break;
      st.f[k] = !st.f[k];
      syncPressed('kbg-atlas-filter', (d) => !!st.f[d.filter]);
      refresh(inst);
      break;
    }
    case 'atlas-clear':
      clearFocus(inst);
      break;
    case 'select':
      // 側欄的線清單點下去 —— 沿用力導向那邊既有的 kbg-select 動作名
      if (ds.id) setFocus(inst, `L:${ds.id}`, true);
      break;
    default:
      break;
  }
}

export function atlasYaxisValue(key) {
  return atlasStateOf(key).yaxis;
}

export { shortId, LINE_TYPE_LABEL };
