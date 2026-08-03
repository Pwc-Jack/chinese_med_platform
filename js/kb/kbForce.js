// ============================================================
// 知識圖譜的力導向物理引擎（純運算，不碰 DOM）
//
// 27 個節點 → 斥力 O(n²) 只有 729 次計算，直接算，不需要四叉樹。
// 無隨機數：初始位置用節點索引鋪在圓周上，佈局完全可重現
// （重新整理不會每次長不一樣，但仍保有力導向的動態感）。
// ============================================================

// 四層的目標高度（畫布高度的比例）—— 供「維度重力」把體往上拉、點往下沉。
// 實測結果：體與面會清楚浮到上方，線與點則共處同一區。那是資料本質使然
// （線被 endpoint 彈簧綁在它的端點群裡），硬把兩者拉開只會反轉順序，不要調。
export const BAND_Y = { body: 0.16, plane: 0.38, line: 0.60, point: 0.82 };

// 節點質量：體最重、點最輕，拖曳時輕的先被帶動
const MASS = { body: 3.2, plane: 2.2, line: 1.3, point: 1 };

// 連線的自然長度依關係型別而異 —— 結構邊拉緊、相關邊放鬆。
// endpoint 刻意不設太短：線節點本來就該浮在它的端點群之上，設成 74 會被吸進點雲裡。
export const REST_LENGTH = {
  module: 96, member: 92, endpoint: 100,
  causal: 132, depends: 132, hierarchy: 126,
  adjacent: 150, related: 178,
};

// 以下數值由 27 節點 / 120 條型別化邊的實際資料掃參數決定：
// 展開約 527×401、體 167 → 面 240 → 線/點 338、節點間隙 25px 不重疊、
// 351 tick（約 20ms）收斂、拖曳單一節點會帶動 25/26 個鄰居。改資料量時值得重掃。
const DEFAULTS = {
  width: 900,
  height: 560,
  repulsion: 26000,    // Coulomb 斥力係數
  spring: 0.05,        // Hooke 彈力係數
  damping: 0.84,       // 速度阻尼
  center: 0.0055,      // 向心重力（避免整團飄走）
  bandGravity: 0.03,   // 維度重力：弱到不影響拖曳手感，但足以讓體與面浮到上方
  minDist: 36,         // 斥力的最小距離夾制，避免兩點重疊時噴飛
  alphaDecay: 0.985,
  alphaMin: 0.005,
};

export function createSim(rawNodes, rawLinks, opts = {}) {
  const cfg = { ...DEFAULTS, ...opts };
  let alpha = 1;
  let bandOn = cfg.bandGravity > 0;
  const listeners = [];

  const n = rawNodes.length;
  const cx = cfg.width / 2;
  const cy = cfg.height / 2;
  const spread = Math.min(cfg.width, cfg.height) * 0.34;

  // 初始位置：依索引均勻鋪在圓周上（決定性，無 Math.random）
  const nodes = rawNodes.map((d, i) => {
    const a = (i / Math.max(1, n)) * Math.PI * 2;
    return {
      ...d,
      x: cx + Math.cos(a) * spread,
      y: cy + Math.sin(a) * spread,
      vx: 0, vy: 0,
      fx: null, fy: null,                       // 釘住時的座標
      m: MASS[d.type] || 1,
    };
  });
  const byId = new Map(nodes.map((d) => [d.id, d]));

  const links = rawLinks
    .map((l) => ({
      source: byId.get(l.source),
      target: byId.get(l.target),
      rest: l.rest ?? REST_LENGTH[l.rel] ?? 130,
      rel: l.rel,
    }))
    .filter((l) => l.source && l.target);

  function tick() {
    if (alpha < cfg.alphaMin) return alpha;

    // 斥力
    for (let i = 0; i < n; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < n; j++) {
        const b = nodes[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let d2 = dx * dx + dy * dy;
        if (d2 < 1e-6) { dx = (i - j) * 0.5 || 0.5; dy = 0.5; d2 = dx * dx + dy * dy; }
        const d = Math.sqrt(d2);
        const eff = Math.max(d, cfg.minDist);
        // 大節點推得更開，避免體/面互相壓在一起
        const q = cfg.repulsion * (0.6 + (a.r + b.r) / 44);
        const f = (q / (eff * eff)) * alpha;
        const ux = dx / d;
        const uy = dy / d;
        a.vx -= (ux * f) / a.m;
        a.vy -= (uy * f) / a.m;
        b.vx += (ux * f) / b.m;
        b.vy += (uy * f) / b.m;
      }
    }

    // 連線彈力
    for (const l of links) {
      const a = l.source;
      const b = l.target;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.sqrt(dx * dx + dy * dy) || 0.001;
      const f = (d - l.rest) * cfg.spring * alpha;
      const ux = dx / d;
      const uy = dy / d;
      a.vx += (ux * f) / a.m;
      a.vy += (uy * f) / a.m;
      b.vx -= (ux * f) / b.m;
      b.vy -= (uy * f) / b.m;
    }

    // 向心 + 維度重力
    for (const d of nodes) {
      d.vx += (cx - d.x) * cfg.center * alpha;
      d.vy += (cy - d.y) * cfg.center * alpha;
      if (bandOn) {
        const ty = (BAND_Y[d.type] ?? 0.5) * cfg.height;
        d.vy += (ty - d.y) * cfg.bandGravity * alpha;
      }
    }

    // 積分
    for (const d of nodes) {
      if (d.fx !== null) { d.x = d.fx; d.y = d.fy; d.vx = 0; d.vy = 0; continue; }
      d.vx *= cfg.damping;
      d.vy *= cfg.damping;
      d.x += d.vx;
      d.y += d.vy;
    }

    alpha *= cfg.alphaDecay;
    for (const fn of listeners) fn(alpha);
    return alpha;
  }

  return {
    nodes,
    links,
    byId,
    tick,
    alpha: () => alpha,
    running: () => alpha >= cfg.alphaMin,
    // 拖曳時重新加熱 —— 這是「拉扯」手感的關鍵：
    // 鄰居會被彈簧拉著跟過來，整張圖跟著晃動再慢慢安定
    reheat(a = 0.3) { alpha = Math.max(alpha, a); },
    pin(id, x, y) { const d = byId.get(id); if (d) { d.fx = x; d.fy = y; } },
    unpin(id) { const d = byId.get(id); if (d) { d.fx = null; d.fy = null; } },
    setBandGravity(on) { bandOn = !!on; this.reheat(0.35); },
    bandGravity: () => bandOn,
    resize(w, h) { cfg.width = w; cfg.height = h; },
    onTick(fn) { listeners.push(fn); },
    // 把所有節點推回初始圓周並重跑
    reset() {
      nodes.forEach((d, i) => {
        const a = (i / Math.max(1, n)) * Math.PI * 2;
        d.x = cfg.width / 2 + Math.cos(a) * spread;
        d.y = cfg.height / 2 + Math.sin(a) * spread;
        d.vx = 0; d.vy = 0; d.fx = null; d.fy = null;
      });
      alpha = 1;
    },
  };
}
